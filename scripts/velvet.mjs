#!/usr/bin/env node
// A lesson narrated by velvetvoice (scripts/velvetq.sh, on large12.local), a
// scene a job, beside the VoxCPM narration, to compare the two.
//   scripts/velvet.mjs add SLUG     # add every scene's narration to the queue
//   scripts/velvet.mjs use SLUG     # what is made: work/SLUG/velvet/ID.wav at the narration's level, what whisper
//                                   # heard and each sentence's times (voice.json there)
//   scripts/velvet.mjs swap SLUG [--partial]   # (--partial: the scenes made so far) the lesson's voice becomes velvetvoice: work/SLUG/voice/ID.wav, voice.json,
//                                   # the scenes' seconds; the VoxCPM narration is kept in work/SLUG/voxcpm/
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
const [cmd, slug] = process.argv.slice(2);
if (!["add", "use", "swap"].includes(cmd) || !slug) { console.error("usage: velvet.mjs add|use|swap SLUG"); process.exit(2); }
const J = (f) => JSON.parse(readFileSync(f, "utf8"));
const file = `lessons/${slug}/lesson.json`, lesson = J(file), dir = `work/${slug}/velvet`, vox = `work/${slug}/voxcpm`;
mkdirSync(dir, { recursive: true });
// What is sent: a word clip (VoxCPM's) has no place here, so the name is spelled; other marks as marked.
// X_eTaL: "Ex, tee, el" until 2026-12-11 (a long pause before the last letter), then "XTL" (heard STO), then the
// author picked "Ex-tee-ell" from ten spellings (out/review/xtl-test/, whisper: XTL).
const SAID = { xtl: "Ex-tee-ell" };
const sent = (t) => t.replace(/\{([^{}|]+)\|([^{}|]*)\}/g, (_, w, s) => s.startsWith("@") ? (SAID[s.slice(1)] ?? w) : s);
const written = (t) => t.replace(/\{([^{}|]+)\|([^{}|]*)\}/g, "$1");
// a run of letters with periods between (A. P. L, spelled so the voice says each letter), or one letter with its period
// before a word (E. ninety five), is one word, not sentence ends
const sentences = (t) => t.replace(/\b(?:[A-Z]\. )+[A-Z]\b\.?|\b[A-Z]\.(?= [a-z])/g, (m) => m.replace(/\./g, "\u2024")).match(/[^.?!]+[.?!]/g).map((s) => s.trim().replace(/\u2024/g, "."));
const scenes = lesson.scenes.filter((s) => s.narration);
const keyOf = (s) => `${s.id}-${createHash("sha256").update(sent(s.narration)).digest("hex").slice(0, 10)}`;
const made = (s) => `work/velvetq/done/${slug}-${keyOf(s)}.wav`;
const lev = (f) => Number(execFileSync("soxi", ["-D", f], { encoding: "utf8" }));
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");

if (cmd === "add") {
  // a word docs/voice-words.json says velvetvoice gets wrong as written is never sent so: mark it {word|respelling}, or reword
  const bad = J("docs/voice-words.json").words.filter((w) => w.voice === "velvetvoice" && !w.ok).map((w) => w.use.toLowerCase());
  const hit = scenes.flatMap((s) => bad.filter((w) => new RegExp(`\\b${w}\\b`, "i").test(sent(s.narration))).map((w) => `${s.id}: ${w}`));
  if (hit.length) { console.error(`velvet: said wrong by velvetvoice (docs/voice-words.json), mark {word|respelling} or reword:\n  ${hit.join("\n  ")}`); process.exit(1); }
  for (const s of scenes) { const f = `${dir}/${s.id}.txt`; writeFileSync(f, sent(s.narration) + "\n"); execFileSync("scripts/velvetq.sh", ["add", `${slug}-${keyOf(s)}`, f]); }
  console.log(`velvet: ${scenes.length} scenes`); execFileSync("scripts/velvetq.sh", ["status"], { stdio: "inherit" });
}
// whisper's words with their times
function words(wav) {
  const w16 = wav.replace(/\.wav$/, ".16k.wav");
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", wav, "-ar", "16000", "-ac", "1", w16]);
  const model = process.env.XETAL_WHISPER_MODEL || `${homedir()}/.local/share/whisper-cpp/models/ggml-medium.en.bin`;
  const p = spawnSync("whisper-cli", ["-m", model, "-f", w16, "-np", "-ml", "1", "-sow", "-oj", "-of", wav.replace(/\.wav$/, ".words")], { encoding: "utf8" });
  if (p.status !== 0) throw new Error("whisper: " + p.stderr);
  return J(wav.replace(/\.wav$/, ".words.json")).transcription.map((t) => ({ w: t.text.trim(), from: t.offsets.from / 1000, to: t.offsets.to / 1000 })).filter((t) => t.w);
}
// the pauses in a take: [from, to]
const pauses = (wav) => [...spawnSync("ffmpeg", ["-i", wav, "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-"], { encoding: "utf8" }).stderr.matchAll(/silence_start: ([\d.-]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
if (cmd === "use") {
  const record = { voice: "velvetvoice (large12.local)", scenes: existsSync(`${dir}/voice.json`) ? J(`${dir}/voice.json`).scenes : [] };
  record.scenes = record.scenes.filter((r) => scenes.some((s) => s.id === r.id && keyOf(s) === r.key)); // a changed scene is made again
  let wait = 0;
  for (const s of scenes) {
    if (!existsSync(made(s))) { wait++; continue; }
    const key = keyOf(s), out = `${dir}/${s.id}.wav`;
    if (record.scenes.find((r) => r.id === s.id && r.key === key) && existsSync(out)) continue;
    // 0.4 s before and 0.7 s after, at the level the other narration has (peaks at -1 dB), silence trimmed
    execFileSync("sox", [made(s), "-r", "44100", "-c", "1", out, "norm", "-1", "silence", "1", "0.05", "-45d", "reverse", "silence", "1", "0.05", "-45d", "reverse", "pad", "0.4", "0.7", "norm", "-1"]);
    const len = Math.ceil(lev(out) * 10) / 10, heard = words(out), ps = pauses(out), texts = sentences(written(s.narration)), sents = sentences(sent(s.narration));
    // each sentence's end: where its share of the words ends, at the longest pause near it
    const counts = sents.map((t) => t.split(/\s+/).length), total = counts.reduce((a, b) => a + b, 0);
    const ends = []; let n = 0, start = 0.4;
    for (let k = 0; k < sents.length - 1; k++) {
      n += counts[k]; const i = Math.min(heard.length - 1, Math.round((n / total) * heard.length) - 1);
      // prefer whisper's own full stop nearest
      const near = heard.map((h, j) => [h, j]).filter(([h, j]) => /[.?!]$/.test(h.w) && Math.abs(j - i) <= 4).sort((a, b) => Math.abs(a[1] - i) - Math.abs(b[1] - i))[0];
      // whisper can place a word past the end of the take: the boundary is within what is spoken
      const t = Math.min(near ? near[0].to : heard[i].to, len - 1.2);
      // never the silence after the last word (the 0.7 s pad): that is no pause between sentences
      const p = ps.filter(([a, b]) => a > start + 0.3 && a < len - 1.0 && Math.abs((a + b) / 2 - t) < 0.9).sort((a, b) => Math.abs((a[0] + a[1]) / 2 - t) - Math.abs((b[0] + b[1]) / 2 - t))[0];
      const e = p ? p : [t, t]; ends.push(e); start = e[1];
    }
    let at = 0.4;
    const said = sents.map((t, k) => { const from = at, to = k < ends.length ? ends[k][0] : len - 0.7; at = k < ends.length ? ends[k][1] : to; const h = heard.filter((q) => (q.from + q.to) / 2 >= from - 0.05 && (q.from + q.to) / 2 < (k < ends.length ? ends[k][1] : 1e9)).map((q) => q.w).join(" "); return { text: texts[k], heard: h, sent: t, start: +from.toFixed(3), end: +to.toFixed(3) }; });
    const all = heard.map((h) => h.w).join(" ");
    const same = all.split(/\s+/).map(norm).filter(Boolean).join(" ") === written(s.narration).split(/\s+/).map(norm).filter(Boolean).join(" ");
    record.scenes = record.scenes.filter((r) => r.id !== s.id).concat({ id: s.id, key, narration: s.narration, seconds: len, heard: all, same, sentences: said });
    console.log(`velvet: ${s.id}: ${len} s${same ? "" : `, heard: ${all}`}`);
  }
  record.scenes.sort((a, b) => scenes.findIndex((s) => s.id === a.id) - scenes.findIndex((s) => s.id === b.id));
  writeFileSync(`${dir}/voice.json`, JSON.stringify(record, null, 2) + "\n");
  console.log(`velvet: ${record.scenes.length} of ${scenes.length} scenes made`);
}
if (cmd === "swap") {
  const v = existsSync(`${dir}/voice.json`) ? J(`${dir}/voice.json`) : { scenes: [] }, old = existsSync(`lessons/${slug}/voice.json`) ? J(`lessons/${slug}/voice.json`) : { scenes: [] };
  if (!process.argv.includes("--partial") && scenes.some((s) => v.scenes.find((r) => r.id === s.id)?.key !== keyOf(s))) { console.error("velvet: not every scene is made (velvet.mjs use)"); process.exit(1); }
  mkdirSync(vox, { recursive: true });
  if (!/velvet/.test(old.voice || "") && old.scenes.length) { writeFileSync(`${vox}/voice.json`, JSON.stringify(old, null, 2) + "\n"); for (const s of scenes) if (existsSync(`work/${slug}/voice/${s.id}.wav`)) copyFileSync(`work/${slug}/voice/${s.id}.wav`, `${vox}/${s.id}.wav`); }
  mkdirSync(`work/${slug}/voice`, { recursive: true });
  v.scenes = v.scenes.filter((r) => scenes.some((s) => s.id === r.id && keyOf(s) === r.key));
  for (const r of v.scenes) { copyFileSync(`${dir}/${r.id}.wav`, `work/${slug}/voice/${r.id}.wav`); const s = scenes.find((z) => z.id === r.id); s.seconds = Math.max(r.seconds, s.atLeast || 0); }
  writeFileSync(`lessons/${slug}/voice.json`, JSON.stringify({ ...v, scenes: v.scenes.map(({ key, heard, same, ...r }) => ({ ...r, seconds: scenes.find((z) => z.id === r.id).seconds })) }, null, 2) + "\n");
  writeFileSync(file, JSON.stringify(lesson, null, 2) + "\n");
  console.log("velvet: the lesson's voice is velvetvoice; run scripts/schedule.sh --timing, the recordings and the render");
}
