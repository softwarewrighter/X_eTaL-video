#!/usr/bin/env node
// What a YouTube upload of a narrated lesson needs, in one folder,
// out/SLUG-youtube/: its video in its one format (portrait for 150 s or
// less, landscape for longer; rendered by just render), the title
// and description (lessons/SLUG/title.txt, description.txt, written
// for the lesson), the closed captions (SLUG.srt: the exact sentences
// of voice.json, each at its time in the video: its scene's start from
// the schedule X_eTaL computed, timing.json, plus its offset in the
// scene's audio), and the narration as plain text (narration.txt; a
// {read|red} pronunciation mark shows as the written word).
//   scripts/youtube.mjs SLUG
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const slug = process.argv[2];
const fail = (m) => { console.error(`youtube: ${m}`); process.exit(1); };
if (!slug) fail("usage: youtube.mjs SLUG");
const dir = join(root, "lessons", slug);
const read = (f) => { if (!existsSync(join(dir, f))) fail(`no lessons/${slug}/${f}`); return readFileSync(join(dir, f), "utf8"); };
const lesson = JSON.parse(read("lesson.json"));
const timing = JSON.parse(read("timing.json"));
const voice = JSON.parse(read("voice.json"));
const title = read("title.txt").trim();
const description = read("description.txt");
if (title.length > 100) fail(`title.txt is ${title.length} characters (YouTube allows 100)`);
if (description.length > 5000) fail("description.txt is over 5000 characters");

const stamp = (s) => {
  const ms = Math.round(s * 1000);
  const p = (n, w) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000), 2)}:${p(Math.floor(ms / 60000) % 60, 2)}:${p(Math.floor(ms / 1000) % 60, 2)},${p(ms % 1000, 3)}`;
};
const cues = [];
lesson.scenes.forEach((s, i) => {
  // A reused clip's own words (its "transcript", seconds into the clip).
  for (const t of s.transcript || []) cues.push({ from: timing.starts[i] / timing.fps + t.start, to: timing.starts[i] / timing.fps + t.end, text: t.text });
  if (!s.narration) return;
  const v = voice.scenes.find((x) => x.id === s.id);
  if (!v || v.narration !== s.narration) fail(`scene ${s.id}: its narration changed since it was spoken (just voice ${slug})`);
  const start = timing.starts[i] / timing.fps;
  let prev = null;
  for (const t of v.sentences) {
    if (t.start === undefined) fail(`voice.json has no sentence times (just voice ${slug})`);
    // A sentence whisper heard as part of the one before it has no time of its own: it joins that caption.
    if (prev && !(t.end > t.start)) { prev.text += " " + t.text; continue; }
    prev = { from: start + t.start, to: start + t.end, text: t.text };
    cues.push(prev);
  }
});
// A cue ends after it starts and before the next one starts (YouTube refuses the file otherwise).
cues.forEach((c, k) => { const next = cues[k + 1]?.from ?? Infinity; c.to = Math.min(Math.max(c.to, c.from + 0.8), next - 0.001); if (!(c.to > c.from)) fail(`caption ${k + 1} (${c.text}): it ends at ${c.to.toFixed(3)} s, before it starts at ${c.from.toFixed(3)} s`); });
const srt = cues.map((c, k) => `${k + 1}\n${stamp(c.from)} --> ${stamp(c.to)}\n${c.text}\n`).join("\n");

const out = join(root, "out", `${slug}-youtube`);
mkdirSync(out, { recursive: true });
writeFileSync(join(out, `${slug}.srt`), srt);
writeFileSync(join(out, "narration.txt"), lesson.scenes.filter((s) => s.narration || s.transcript).map((s) => s.narration ? s.narration.replace(/\{([^{}|]+)\|[^{}|]*\}/g, "$1") : s.transcript.map((t) => t.text).join(" ")).join("\n") + "\n");
writeFileSync(join(out, "title.txt"), title + "\n");
writeFileSync(join(out, "description.txt"), description);
const format = timing.total / timing.fps > 150 ? "landscape" : "portrait";
const video = join(root, "out", `${slug}-${format}-remotion.mp4`);
if (!existsSync(video)) fail(`no ${format} video yet (just render ${slug})`);
if (statSync(video).mtimeMs < statSync(join(dir, "voice.json")).mtimeMs) fail(`the ${format} video is older than the narration (just render ${slug})`);
for (const f of ["portrait", "landscape"]) rmSync(join(out, `${slug}-${f}.mp4`), { force: true });
copyFileSync(video, join(out, `${slug}-${format}.mp4`));
// The thumbnail: work/SLUG/thumbnail.jpg when a lesson makes its own (a picture of the
// work, not the title: lessons/SLUG/thumbnail.mjs, the author 2026-11-30), else a frame of the
// video through Remotion at 1280 by 720 (YouTube's size), the lesson's "thumbnail" frame, else
// its title card.
const own = join(root, "work", slug, "thumbnail.jpg");
if (existsSync(own)) copyFileSync(own, join(out, "thumbnail.jpg"));
else {
  const { execFileSync } = await import("node:child_process");
  const frame = lesson.thumbnail ?? Math.min(90, timing.total - 1);
  const props = join(root, "work", slug, "props.json");
  const comp = `${lesson.kind === "story" ? "Story" : "Lesson"}${format === "portrait" ? "Portrait" : "Landscape"}`;
  execFileSync("npx", ["remotion", "still", "src/index.ts", comp, join(out, "thumbnail.jpg"), `--frame=${frame}`, `--props=${props}`,
    "--image-format=jpeg", `--scale=${format === "portrait" ? 1280 / 1920 : 1280 / 1920}`, "--log=error"], { cwd: join(root, "remotion"), stdio: "inherit" });
}
console.log(`youtube: out/${slug}-youtube/ (${format}, ${cues.length} captions, ${(timing.total / timing.fps).toFixed(1)} s)`);
