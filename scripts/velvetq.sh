#!/usr/bin/env bash
# The velvetvoice queue: the one client of the velvetvoice voice on
# large12.local. The author starts it (it uses ssh) and leaves it
# running; everything else only adds jobs. One request at a time, the
# oldest first; a lock on large12.local makes any other caller that
# takes the same lock wait its turn. It runs beside VoxCPM's queue
# (voxq, on queenbee.local): different machines, so the two overlap.
#   scripts/velvetq.sh serve         # the runner (Ctrl-C stops it)
#   scripts/velvetq.sh start         # the runner in the background, in a session of its own (an interrupt
#                                    # here does not stop it); its log, work/velvetq/serve.log
#   scripts/velvetq.sh add KEY FILE  # add FILE's text as job KEY (prints where its audio will be)
#   scripts/velvetq.sh status
# A job is work/velvetq/queue/TIME-KEY.txt; its audio, done/KEY.wav.
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"
q="$root/work/velvetq"
host="${XETAL_VELVET:-mike@large12.local}"
mkdir -p "$q/queue" "$q/running" "$q/done" "$q/failed"

# What runs on large12.local, the text on its standard input, the wav on
# its standard output.
remote='set -eu
cd /home/mike/tools/velvetvoice
command -v flock >/dev/null || { echo "velvetq: no flock on this machine" >&2; exit 9; }
exec 9>/tmp/velvetvoice.lock
flock 9
job=$(mktemp -d); trap "rm -rf -- \"$job\"" EXIT
cat > "$job/new.txt"
ffmpeg -nostdin -v error -i ref.wav -t 10 "$job/ref.wav"
./clone.sh "$job/ref.wav" ref.txt "$job/new.txt" >&2 </dev/null
cat "$job/new.wav"'

count() { find "$q/$1" -name "$2" | wc -l | tr -d ' '; }
case "${1:-}" in
  add)
    key="${2:?add KEY FILE}"; file="${3:?add KEY FILE}"
    [[ "$key" =~ ^[a-z0-9-]+$ ]] || { echo "velvetq: bad key $key" >&2; exit 2; }
    echo "$q/done/$key.wav"
    [ -s "$q/done/$key.wav" ] && exit 0
    [ -n "$(find "$q/queue" "$q/running" -name "*-$key.txt" -o -name ".*-$key.txt" | head -1)" ] && exit 0
    rm -f "$q/failed/"*"-$key.txt"
    t="$(perl -MTime::HiRes=time -e 'printf "%.6f", time')-$key"
    cp "$file" "$q/.$t.tmp" && mv "$q/.$t.tmp" "$q/queue/$t.txt" ;;
  status) echo "velvetq: $(count queue '*.txt') waiting, $(count running '*.txt') running, $(count done '*.wav') done, $(count failed '*.txt') failed" ;;
  start)
    perl -MPOSIX -e 'fork and exit; POSIX::setsid(); open STDIN, "<", "/dev/null"; open STDOUT, ">", $ARGV[1]; open STDERR, ">&", \*STDOUT; exec $ARGV[0], "serve"' "$root/scripts/velvetq.sh" "$q/serve.log"
    sleep 2; cat "$q/serve.log" ;;
  serve)
    if ! mkdir "$q/lock" 2>/dev/null; then
      pid="$(cat "$q/lock/pid" 2>/dev/null || true)"
      [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null && { echo "velvetq: already serving (pid $pid)" >&2; exit 1; }
    fi
    echo $$ > "$q/lock/pid"
    trap 'rm -rf "$q/lock"; exit 0' INT TERM
    trap 'rm -rf "$q/lock"' EXIT
    # A job a stopped runner left goes back.
    find "$q/running" -name '*.txt' -exec mv {} "$q/queue/" \;
    echo "velvetq: serving $host, one request at a time (Ctrl-C stops it)"
    while :; do
      job="$(find "$q/queue" -name '*.txt' | sort | head -1)"
      [ -n "$job" ] || { sleep 1; continue; }
      name="$(basename "$job" .txt)"; key="${name#*-}"
      mv "$job" "$q/running/"; ok=""
      for try in 1 2 3; do
        at=$(date +%s)
        if ssh -o BatchMode=yes -o ConnectTimeout=15 -o ServerAliveInterval=15 -o ServerAliveCountMax=8 "$host" "$remote" < "$q/running/$name.txt" > "$q/$key.part.wav" 2> "$q/$key.err" && soxi -D "$q/$key.part.wav" >/dev/null 2>&1; then
          mv "$q/$key.part.wav" "$q/done/$key.wav"; ok=1
          echo "$(date +%H:%M:%S) $key: made in $(( $(date +%s) - at )) s, $(soxi -D "$q/done/$key.wav") s of audio; $(count queue '*.txt') waiting"
          rm -f "$q/$key.err"; break
        fi
        echo "$(date +%H:%M:%S) $key: failed (try $try): $(tail -1 "$q/$key.err")"
        rm -f "$q/$key.part.wav"; sleep 5
      done
      [ -n "$ok" ] && rm -f "$q/running/$name.txt" || mv "$q/running/$name.txt" "$q/failed/"
    done ;;
  *) sed -n '2,16p' "${BASH_SOURCE[0]}" >&2; exit 2 ;;
esac
