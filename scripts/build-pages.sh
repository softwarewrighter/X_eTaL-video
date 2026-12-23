#!/usr/bin/env bash
# Build the live site into pages/ (not tracked; scripts/publish-pages.sh
# publishes it): the landing page (scripts/build-catalog.mjs), the logo
# and favicon, and for every lesson a thumbnail (the lesson's "poster"
# frame, or its middle, in its format: scripts/format.sh). No video:
# videos are hosted on YouTube, never in git (the author, 2026-11-18);
# the page embeds a lesson's YouTube player once it is linked (just
# link SLUG URL). A lesson that shows a recorded page is recorded first
# when it has no recording yet (that needs the network).
#   scripts/build-pages.sh
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"
cd "$root"
rm -rf pages; mkdir -p pages out
# Only committed lessons (a draft never shows), as on the landing page.
for d in $(git ls-files "lessons/*/lesson.json" | xargs -n1 dirname); do
  slug="$(basename "$d")"
  mkdir -p "pages/$slug"
  read -r poster captures < <(node -e '
    const l = JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"));
    const t = JSON.parse(require("fs").readFileSync(process.argv[2], "utf8"));
    console.log(l.poster ?? Math.floor(t.total / 2), l.scenes.some((s) => s.capture) ? 1 : 0);
  ' "$d/lesson.json" "$d/timing.json")
  format="$(scripts/format.sh "$slug")"
  if [ "$captures" = 1 ] && [ ! -f "remotion/public/captures/$slug-$format.mp4" ]; then
    scripts/capture.mjs "$slug" "$format"
  fi
  # The thumbnail: the poster frame, fitted into 960x540 (a portrait
  # frame centered on the page's background).
  scripts/render.sh "$slug" "$format" --still "$poster" >/dev/null
  magick "out/$slug-$format-$poster.png" -resize 960x540 -background "#0d1117" -gravity center -extent 960x540 -quality 86 "pages/$slug/poster.jpg"
done
cp images/favicon.ico images/xetal-logo-gray.png pages/
touch pages/.nojekyll
scripts/build-catalog.mjs pages/index.html "$(git rev-parse --short HEAD)" "$(cut -c1-7 XETAL_COMMIT)"
echo "build-pages: pages/ ($(du -sh pages | cut -f1))"
