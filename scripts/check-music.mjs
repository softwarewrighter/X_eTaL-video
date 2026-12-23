#!/usr/bin/env node
// A music track is used in one video only (docs/music.json, the author,
// 2026-12-11): every lesson's track is listed there, as used by that
// lesson, and by no other but the pairs made before the rule.
//   scripts/check-music.mjs
import { existsSync, readFileSync, readdirSync } from "node:fs";
const J = (f) => JSON.parse(readFileSync(f, "utf8"));
const BEFORE = ["al-03-shape,al-08-bindings", "al-04-broadcast,al-09-functions", "al-12-eager-lazy,al-13-read"];
const { tracks } = J("docs/music.json");
const bad = [], uses = new Map(tracks.map((t) => [t.track, []]));
for (const slug of readdirSync("lessons")) {
  const f = `lessons/${slug}/lesson.json`;
  const file = existsSync(f) && J(f).music?.file;
  if (!file) continue;
  const t = tracks.find((r) => file.endsWith("/" + r.track));
  if (!t) bad.push(`${slug}: ${file} is not in docs/music.json`);
  else { uses.get(t.track).push(slug); if (!t.used.includes(slug)) bad.push(`${slug}: ${t.track} is not recorded as used by it${t.planned ? ` (planned: ${t.planned})` : ""}`); }
}
for (const t of tracks) {
  const all = [...new Set([...t.used, ...uses.get(t.track)])].sort().join(",");
  if (all.includes(",") && !BEFORE.includes(all)) bad.push(`${t.track}: one video only, not ${all}`);
}
if (bad.length) { console.error("FAIL: music\n  " + bad.join("\n  ")); process.exit(1); }
console.log(`check-music: ok (${tracks.filter((t) => t.used.length).length} used, ${tracks.filter((t) => !t.used.length).length} unused)`);
