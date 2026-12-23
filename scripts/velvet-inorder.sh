#!/usr/bin/env bash
# A lesson's review page filled scene by scene, in order, each scene
# complete before the next (the author, 2026-12-14): its audio from
# velvetvoice (scripts/velvetq.sh, queued by velvet.mjs add), what
# whisper heard, and its picture: a slide's clip at once, a browser
# scene's page recorded as soon as every scene of its recording is
# narrated, then its clip. While the author reviews scene N, scene N+1
# is being made. At the end, the whole video.
#   scripts/velvet-inorder.sh SLUG
set -uo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"; cd "$root"
slug="${1:?usage: velvet-inorder.sh SLUG}"
say() { echo "$(date +%H:%M:%S) $slug: $*"; }
timing() { local t; t="$(mktemp)"; scripts/schedule.sh "$slug" --timing > "$t" && cp "$t" "lessons/$slug/timing.json"; rm -f "$t"; }
# id, then the recording run it is in (0: not a browser scene), then whether it ends its run (1) -- one scene a line
plan() { node --input-type=module -e '
  import { readFileSync } from "node:fs"; import { runsOf } from "./scripts/capture-runs.mjs";
  const l = JSON.parse(readFileSync(process.argv[1], "utf8")); const at = {};
  runsOf(l).forEach((r, k) => r.scenes.forEach((s, j) => { at[s.id] = [k + 1, j === r.scenes.length - 1 ? 1 : 0]; }));
  for (const s of l.scenes) console.log(s.id, ...(at[s.id] || [0, 0]));' "lessons/$slug/lesson.json"; }
narrated() { [ -z "$(node -e 'const l=JSON.parse(require("fs").readFileSync(process.argv[1]));process.stdout.write(l.scenes.find((s)=>s.id===process.argv[2])?.narration||"")' "lessons/$slug/lesson.json" "$1")" ] || [ -s "work/$slug/velvet/$1.words.json" ]; }
pending=""
while read -r id run last; do
  # its audio and whisper (velvet.mjs use fetches what velvetvoice has made and has whisper hear it)
  until narrated "$id"; do node scripts/velvet.mjs use "$slug" >/dev/null 2>&1 || true; narrated "$id" || sleep 4; done
  node scripts/velvet.mjs swap "$slug" --partial >/dev/null && timing
  # already complete on the page (a restart): its clip is newer than its audio (remove a clip to have it made again)
  clip="out/review/$slug/clips/$id.mp4"
  if [ -s "$clip" ] && { [ ! -e "work/$slug/velvet/$id.wav" ] || [ "$clip" -nt "work/$slug/velvet/$id.wav" ]; }; then
    [ "$run" != 0 ] && [ "$last" = 1 ] && pending=""
    say "already on the page: $id"; continue
  fi
  if [ "$run" = 0 ]; then
    scripts/review-clips.sh "$slug" "$id" 2>&1 | tail -1
    node scripts/review.mjs "$slug" >/dev/null; say "complete on the page: $id"
  else
    pending="$pending $id"
    if [ "$last" = 1 ]; then
      CAPTURE_RUNS="$run" node scripts/capture.mjs "$slug" landscape 2>&1 | grep -E "^capture:|rror" || { say "FAILED: recording run $run"; exit 1; }
      for p in $pending; do
        scripts/review-clips.sh "$slug" "$p" 2>&1 | tail -1
        node scripts/review.mjs "$slug" >/dev/null; say "complete on the page: $p"
      done
      pending=""
    fi
  fi
done < <(plan)
say "every scene on the page"
node scripts/velvet.mjs swap "$slug" && timing || { say "FAILED: swap"; exit 1; }
scripts/render.sh "$slug" landscape > "work/$slug/render.log" 2>&1 || { say "FAILED: render (work/$slug/render.log)"; exit 1; }
node scripts/review.mjs "$slug" >/dev/null; say "full video on the page"
