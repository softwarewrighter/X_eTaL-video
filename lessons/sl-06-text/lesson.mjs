// lessons/sl-06-text/lesson.json from this file: node lessons/sl-06-text/lesson.mjs (from the repository root).
// Stack Languages, episode 6 (docs/stack-languages-video-series-plan.md, lessons/sl-06-text/outline.md): text and
// numbers. So far the title only, for its preview: the title picture is a moving one (the author, 2026-12-24),
// sl-text-numbers-yawn-dragon.mp4 from the author images, copied to work/sl-06-text/title.mp4, looped and muted.
// Music: kalimba-path, not used before, not a holiday piece (the author, 2026-12-24).
import { readFileSync, writeFileSync } from "node:fs";
const l = JSON.parse(readFileSync("lessons/al-19-errors/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);
const D = "lessons/sl-06-text";
const scenes = [
  { id: "title", seconds: 8, heading: "Text and Numbers", lines: ["EMIT, TYPE, BASE,", "and numbers in columns"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/sl-06-text/title.mp4"] },
  S("cta"), S("close"),
];
try { const v = JSON.parse(readFileSync(`${D}/voice.json`, "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { ...h.music, file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/kalimba-path.wav" };
const lesson = { ...h, slug: "sl-06-text", title: "Text and Numbers", summary: "Stack languages: text and numbers in Forth. EMIT, CR, SPACE and SPACES, strings with .\" S\" and TYPE, CHAR and COUNT, BASE, HEX and DECIMAL, pictured numbers and .R defined, and a number table in columns.", order: 205, palette: "green", brand: "Stack Languages: episode 6", scenes };
writeFileSync(`${D}/lesson.json`, JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60);
