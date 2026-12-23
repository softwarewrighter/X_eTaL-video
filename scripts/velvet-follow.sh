#!/usr/bin/env bash
# Keep a lesson's review page current while velvetvoice narrates it
# (scripts/velvetq.sh): each clip checked by whisper as it arrives, its
# scene's video clip rebuilt, the page updated; when every scene is
# made, the browser recordings at the narration's lengths, the whole
# video, and the last clips and stills.
#   scripts/velvet-follow.sh SLUG
set -uo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"; cd "$root"
slug="${1:?usage: velvet-follow.sh SLUG}"
say() { echo "$(date +%H:%M:%S) $slug: $*"; }
timing() { local t; t="$(mktemp)"; scripts/schedule.sh "$slug" --timing > "$t" && cp "$t" "lessons/$slug/timing.json"; rm -f "$t"; }
captured() { node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1])).scenes.filter((s) => s.capture).map((s) => s.id).join(" "))' "lessons/$slug/lesson.json"; }
while :; do
  out="$(node scripts/velvet.mjs use "$slug")" || { say "FAILED: $out"; sleep 5; continue; }
  new="$(echo "$out" | sed -n 's/^velvet: \([a-z0-9-]*\): [0-9.]* s.*/\1/p')"
  # scenes made but with no clip of this voice yet (a restart)
  for id in $(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1])).scenes.map((s) => s.id).join(" "))' "work/$slug/velvet/voice.json"); do [ "out/review/$slug/clips/$id.mp4" -nt "work/$slug/velvet/$id.wav" ] || case " $(captured) " in *" $id "*) ;; *) new="$new $id" ;; esac; done
  new="$(echo $new | tr ' ' '\n' | sort -u | tr '\n' ' ')"
  if [ -n "${new// /}" ]; then
    node scripts/velvet.mjs swap "$slug" --partial >/dev/null && timing
    node scripts/review.mjs "$slug" >/dev/null; say "audio and whisper on the page: $new"
    web=" $(captured) "; ids=""
    for id in $new; do case "$web" in *" $id "*) ;; *) ids="$ids $id" ;; esac; done
    # shellcheck disable=SC2086
    [ -n "${ids// /}" ] && scripts/review-clips.sh "$slug" $ids
    node scripts/review.mjs "$slug" >/dev/null
  fi
  made="$(echo "$out" | tail -1)"
  if [[ "$made" =~ ^velvet:\ ([0-9]+)\ of\ ([0-9]+) ]] && [ "${BASH_REMATCH[1]}" = "${BASH_REMATCH[2]}" ]; then break; fi
  sleep 4
done
say "every scene narrated"
node scripts/velvet.mjs swap "$slug" && timing || { say "FAILED: swap"; exit 1; }
scripts/capture.mjs "$slug" landscape || { say "FAILED: recording"; exit 1; }
say "browser recordings done"
XETAL_PARTIAL=1 scripts/props.sh "$slug" >/dev/null 2>&1
# shellcheck disable=SC2046
scripts/review-clips.sh "$slug" $(captured); node scripts/review.mjs "$slug" >/dev/null; say "browser scenes on the page"
scripts/render.sh "$slug" landscape > "work/$slug/render.log" 2>&1 || { say "FAILED: render (work/$slug/render.log)"; exit 1; }
node scripts/review.mjs "$slug" >/dev/null; say "full video on the page"
scripts/review-stills.sh "$slug" >/dev/null 2>&1; node scripts/review.mjs "$slug" >/dev/null; say "DONE"
