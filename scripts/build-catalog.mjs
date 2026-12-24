#!/usr/bin/env node
// Write the live site's landing page, pages/index.html: a card for
// every committed lesson (lessons/*/lesson.json tracked by git, so a
// draft never shows), its thumbnail, what it is and, once on YouTube,
// the date YouTube gives it ("published"). The cards are grouped by
// series: the Array Languages episodes (numbered from "brand", oldest
// first), the Stack Languages episodes (likewise), the short demonstrations, the assembly cell, Throwback
// Thursday; within a group, in the order of "order". A lesson linked to
// YouTube ("youtube", set by just link) plays in YouTube's player on its
// card: the videos are hosted by YouTube only, never here or in git (the
// author, 2026-11-18). The lessons not on YouTube are other video
// experiments, not coming to YouTube (the author, 2026-12-13): they go
// on a page of their own, experiments.html beside OUT, as thumbnails;
// served locally (scripts/serve-pages.mjs) a card plays its render from
// out/, which is never in git or published. The thumbnails are put
// beside them by scripts/build-pages.sh.
//   scripts/build-catalog.mjs OUT.html COMMIT XETAL
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [out, commit = "", xetal = ""] = process.argv.slice(2);
if (!out) { console.error("usage: build-catalog.mjs OUT.html [COMMIT] [XETAL]"); process.exit(2); }
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const repo = "https://github.com/softwarewrighter/X_eTaL-video";

const tracked = execFileSync("git", ["ls-files", "lessons/*/lesson.json"], { cwd: root, encoding: "utf8" }).split("\n").filter(Boolean).map((p) => p.split("/")[1]);
const lessons = tracked
  .map((d) => ({ ...JSON.parse(readFileSync(join(root, "lessons", d, "lesson.json"), "utf8")), timing: JSON.parse(readFileSync(join(root, "lessons", d, "timing.json"), "utf8")) }))
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.slug.localeCompare(b.slug));

// The series a lesson belongs to, from its brand (a story's title card),
// in two groups (the author, 2026-12-13): videos about X_eTaL, and
// videos on other subjects built using X_eTaL.
const GROUPS = [
  { key: "about", title: "About X_eTaL", about: "The language, its libraries and its extensions." },
  { key: "built", title: "Built using X_eTaL", about: "Videos on other subjects: X_eTaL computes their timing and animation, and here made their 3D models." },
];
const SERIES = [
  { group: "about", title: "Array Languages", about: "The tutorial series: array programming, and the X_eTaL language, an episode at a time.", has: (l) => /^Array Languages: episode \d+$/.test(l.brand ?? "") },
  { group: "about", title: "Short demonstrations", about: "Short videos, most built from one live demo page.", has: (l) => !l.brand },
  { group: "about", title: "The assembly cell", about: "A robot cell, written as an X_eTaL extension, builds circuits.", has: (l) => /^X_eTaL extensions: the assembly cell/.test(l.brand ?? "") },
  { group: "built", title: "Stack Languages", about: "The tutorial series on stack languages: Forth, from COR24 Forth through Reva to Forthlet, an episode at a time.", has: (l) => /^Stack Languages: episode \d+$/.test(l.brand ?? "") },
  { group: "built", title: "APL timeline", about: "A tour of the APLs I used, from 1970 to now, each running live on a 3D model of its machine.", has: (l) => /^APL timeline/.test(l.brand ?? "") },
  { group: "built", title: "Throwback Thursday", about: "Computing history, with 3D models made in X_eTaL.", has: (l) => /^Throwback Thursday/.test(l.brand ?? "") },
];
const missed = lessons.filter((l) => !SERIES.some((g) => g.has(l)));
if (missed.length) { console.error(`build-catalog: no series for ${missed.map((l) => l.slug).join(", ")}`); process.exit(1); }
const episode = (l) => Number(/episode (\d+)$/.exec(l.brand ?? "")?.[1]) || null;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const day = (d) => { const [y, m, dd] = d.split("-").map(Number); return `${MONTHS[m - 1]} ${dd}, ${y}`; };

const card = (l) => {
  const seconds = Math.round(l.timing.total / l.timing.fps);
  const format = l.timing.total / l.timing.fps > 150 ? "landscape" : "portrait";
  const length = seconds >= 60 ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}` : `${seconds} s`;
  const demo = l.demo ? `https://softwarewrighter.github.io/${l.demo.repo}/${l.demo.slug}/` : null;
  const watch = l.youtube ? (format === "portrait" ? `https://www.youtube.com/shorts/${l.youtube}` : `https://www.youtube.com/watch?v=${l.youtube}`) : null;
  const img = `<img src="${esc(l.slug)}/poster.jpg" alt="${esc(l.title)}: a frame of the video" width="960" height="540" loading="lazy">`;
  const thumb = l.youtube
    ? `<button class="thumb" data-youtube="${esc(l.youtube)}" aria-label="Play ${esc(l.title)} (YouTube)">
    ${img}
    <span class="play" aria-hidden="true"></span><span class="length">${length}</span>
  </button>`
    : `<div class="thumb soon" data-local="${esc(l.slug)}-${format}-remotion.mp4" aria-label="Play ${esc(l.title)} (local only)">
    ${img}
    <span class="badge">Not on YouTube</span><span class="length">${length}</span>
  </div>`;
  return `<article class="card" id="${esc(l.slug)}">
  ${thumb}
  <div class="about">
    ${episode(l) || l.published ? `<p class="meta">${[episode(l) ? `Episode ${episode(l)}` : "", l.published ? `<time datetime="${esc(l.published)}">${day(l.published)}</time>` : ""].filter(Boolean).join(" &middot; ")}</p>` : ""}
    <h2>${esc(l.title)}</h2>
    <p>${esc(l.summary ?? "")}</p>
    <p class="links">
      ${watch ? `<a href="${esc(watch)}">${format === "portrait" ? "Watch the short on YouTube" : "Watch on YouTube"}</a>` : ""}
      ${demo ? `<a href="${esc(demo)}">The live demo</a>` : ""}
      <a href="${repo}/tree/main/lessons/${esc(l.slug)}">The lesson, as data</a>
    </p>
  </div>
</article>`;
};

const page = (experiments) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>X_eTaL Video${experiments ? ": experiments" : ""}</title>
<meta name="description" content="Short videos about X_eTaL, the eXperimental Extensible Typed Array Language, built from its live demos: scheduled by X_eTaL, rendered with Remotion.">
<link rel="icon" href="favicon.ico">
<style>
:root { --bg: #0d1117; --panel: #161b22; --rule: #30363d; --ink: #e6edf3; --dim: #8b949e; --accent: #e9ecef; --link: #58a6ff; }
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.55 system-ui, -apple-system, "Segoe UI", sans-serif; }
main { max-width: 1120px; margin: 0 auto; padding: 28px 20px 56px; }
a { color: var(--link); }
.brand { display: flex; align-items: center; gap: 16px; }
.logo { height: 56px; width: auto; border-radius: 8px; }
h1 { margin: 0; font-size: 1.9rem; color: var(--accent); }
.lede { color: var(--ink); max-width: 46rem; margin: 14px 0 6px; }
.how { color: var(--dim); max-width: 46rem; margin: 0 0 26px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 22px; }
.card { background: var(--panel); border: 1px solid var(--rule); border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; }
.thumb { all: unset; display: block; position: relative; cursor: pointer; aspect-ratio: 16 / 9; background: #000; }
.thumb:focus-visible { outline: 3px solid var(--link); outline-offset: -3px; }
.thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
.card iframe { display: block; width: 100%; aspect-ratio: 16 / 9; border: 0; background: #000; }
.soon { cursor: default; }
.badge { position: absolute; left: 10px; top: 10px; background: rgba(13, 17, 23, .85); color: var(--ink); padding: 2px 10px; border-radius: 6px; font-size: .85rem; border: 1px solid var(--rule); }
.play { position: absolute; left: 50%; top: 50%; width: 64px; height: 64px; margin: -32px 0 0 -32px; border-radius: 50%; background: rgba(13, 17, 23, .78); border: 2px solid var(--accent); }
.play::after { content: ""; position: absolute; left: 25px; top: 18px; border-left: 20px solid var(--accent); border-top: 13px solid transparent; border-bottom: 13px solid transparent; }
.thumb:hover .play { background: rgba(13, 17, 23, .95); }
.length { position: absolute; right: 10px; bottom: 10px; background: rgba(13, 17, 23, .85); color: var(--ink); padding: 1px 8px; border-radius: 6px; font-size: .85rem; }
.about { padding: 14px 16px 16px; }
.group-title { margin: 40px 0 4px; font-size: 1.7rem; color: var(--accent); border-bottom: 1px solid var(--rule); padding-bottom: 6px; }
.series-title { margin: 26px 0 4px; font-size: 1.3rem; color: var(--accent); }
.series-about { margin: 0 0 16px; color: var(--dim); }
.meta { font-size: .85rem; margin: 0 0 4px !important; color: var(--dim); }
.about h2 { margin: 0 0 6px; font-size: 1.15rem; }
.about p { margin: 0 0 10px; color: var(--dim); }
.links { display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: .92rem; margin: 0 !important; }
h3 { margin: 40px 0 10px; font-size: 1.1rem; }
table { border-collapse: collapse; width: 100%; font-size: .95rem; }
td, th { text-align: left; padding: 6px 10px 6px 0; border-bottom: 1px solid var(--rule); vertical-align: top; }
th { color: var(--dim); font-weight: 600; }
footer { margin-top: 40px; color: var(--dim); font-size: .88rem; }
</style>
</head>
<body>
<main>
<div class="brand"><img class="logo" src="xetal-logo-gray.png" alt="X_eTaL"><h1>X_eTaL Video</h1></div>
${experiments ? `<p class="lede">Other video experiments, made here but not published: they are not on YouTube. Their thumbnails show here; served on the author's own machine (just serve-pages), a thumbnail plays its video. <a href="./">The published videos</a>.</p>` : `<p class="lede">Videos made with <a href="https://github.com/softwarewrighter/X_eTaL">X_eTaL</a>, the eXperimental Extensible Typed Array Language: some are about X_eTaL, a tutorial series and its extensions; others are on other subjects, built using it. They play from the softwarewrighter channel on YouTube.</p>
<p class="how">Every video here is data: a lesson file, a schedule and animation computed by X_eTaL itself for every frame at once, drawn by one Remotion composition, and narrated in the author's cloned voice. Shorts (two and a half minutes or less) are portrait; longer videos are landscape. <a href="experiments.html">Other video experiments</a>, not on YouTube.</p>`}
${GROUPS.map((G) => { const gs = SERIES.filter((g) => g.group === G.key).map((g) => [g, lessons.filter((l) => g.has(l) && !l.youtube === experiments)]).filter(([, ls]) => ls.length); return gs.length ? `<h2 class="group-title">${esc(G.title)}</h2>
<p class="series-about">${esc(G.about)}</p>
` + gs.map(([g, ls]) => `<section class="series">
<h2 class="series-title">${esc(g.title)}</h2>
<p class="series-about">${esc(g.about)}</p>
<div class="grid">
${ls.map(card).join("\n")}
</div>
</section>`).join("\n") : ""; }).join("\n")}

${experiments ? "" : `<h3>The X_eTaL ecosystem</h3>
<table>
<tr><th>Repository</th><th>What it holds</th><th>Live</th></tr>
<tr><td><a href="https://github.com/softwarewrighter/X_eTaL">X_eTaL</a></td><td>the language: interpreter, REPL, editor, notebook, browser playground</td><td><a href="https://softwarewrighter.github.io/X_eTaL/">playground</a></td></tr>
<tr><td><a href="https://github.com/softwarewrighter/X_eTaL-demos">X_eTaL-demos</a></td><td>visual array and scientific programs</td><td><a href="https://softwarewrighter.github.io/X_eTaL-demos/">catalog</a></td></tr>
<tr><td><a href="https://github.com/softwarewrighter/X_eTaL-ML">X_eTaL-ML</a></td><td>machine learning demos</td><td><a href="https://softwarewrighter.github.io/X_eTaL-ML/">catalog</a></td></tr>
<tr><td><a href="https://github.com/softwarewrighter/X_eTaL-games">X_eTaL-games</a></td><td>games and puzzles</td><td><a href="https://softwarewrighter.github.io/X_eTaL-games/">games</a></td></tr>
<tr><td><a href="https://github.com/softwarewrighter/X_eTaL-libraries">X_eTaL-libraries</a></td><td>reusable libraries and macro libraries</td><td><a href="https://softwarewrighter.github.io/X_eTaL-libraries/">libraries</a></td></tr>
<tr><td><a href="${repo}">X_eTaL-video</a> (here)</td><td>these videos, and how they are made</td><td>this page</td></tr>
</table>`}

<footer>
Copyright (c) 2026 Michael A Wright &middot; MIT License &middot; <a href="${repo}">Repository</a>${commit ? ` &middot; built from ${esc(commit)}` : ""}${xetal ? ` &middot; X_eTaL ${esc(xetal)}` : ""}
</footer>
</main>
<script>
// A thumbnail becomes YouTube's player when chosen (the video is
// hosted by YouTube, not here).
for (const b of document.querySelectorAll(".thumb[data-youtube]")) b.addEventListener("click", () => {
  const f = document.createElement("iframe");
  f.src = "https://www.youtube-nocookie.com/embed/" + b.dataset.youtube + "?autoplay=1&rel=0";
  f.title = b.getAttribute("aria-label");
  f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  f.allowFullscreen = true;
  b.replaceWith(f);
});
// A video not on YouTube plays only where it is served locally, from out/.
if (["127.0.0.1", "localhost"].includes(location.hostname)) for (const b of document.querySelectorAll(".thumb[data-local]")) {
  b.classList.remove("soon");
  b.insertAdjacentHTML("beforeend", '<span class="play" aria-hidden="true"></span>');
  b.addEventListener("click", () => {
    const v = document.createElement("video");
    v.src = "local/" + b.dataset.local; v.controls = true; v.autoplay = true;
    v.style.cssText = "display:block;width:100%;aspect-ratio:16/9;background:#000";
    b.replaceWith(v);
  });
}
</script>
</body>
</html>
`;
writeFileSync(out, page(false));
writeFileSync(join(dirname(out), "experiments.html"), page(true));
console.log(`build-catalog: ${lessons.length} lessons`);
