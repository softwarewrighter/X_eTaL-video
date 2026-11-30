// lessons/cell-mv/lesson.json from this file: node lessons/cell-mv/lesson.mjs (from the repository root).
// The assembly cell (X_eTaL-extensions, extensions/cell) building the two-transistor multivibrator
// (programs/multivibrator.cell, 644 steps, 2098.5 simulated s), recorded from the live page at 32x
// (just cell-run multivibrator 32: the camera gliding between clear vantage points). The recording
// is fixed, so each scene is a stretch of it, timed from run.json (Play pressed at playAt; a step's
// simulated time t shows at playAt + t / 32), and its narration fits that stretch.
// Facts: extensions/cell/docs/README.md (The two-transistor multivibrator), circuits/multivibrator.toml.
import { readFileSync, writeFileSync } from "node:fs";
const l = JSON.parse(readFileSync("lessons/al-02-loops/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);
const run = JSON.parse(readFileSync("lessons/cell-mv/run.json", "utf8"));
const at = (sim) => run.playAt + sim / run.speed;                    // a simulated time, in the recording
const step = (n) => run.steps[n - 1].from;
// the stretches: [id, heading, the step that starts it, narration]
const parts = [
  ["intro", "The assembly cell", null, "A simulated robot cell builds a two transistor multivibrator. It plays at thirty two times speed."],
  ["tile", "The tile and the resistors", 3, "The tile goes in the vise, posts up, and a jumper joins its two supply posts. Then each resistor is laid on its post, and {soldered|soddered}."],
  ["jumpers", "Jumpers to the supply", 138, "Thin jumpers join each resistor to the supply. Each end is laid along its {lead|leed}, {soldered|soddered}, and inspected."],
  ["transistors", "The two transistors", 242, "Next, the two transistors. A pincer holds each {lead|leed} as a heat sink, while it is {soldered|soddered}. Then the emitter and base are jumped across."],
  ["left", "The left side: red light and capacitor", 386, "On the left, the red light, then a capacitor, each jumped to its collector post."],
  ["right", "The right side, turned half round", 482, "The stage turns half round. The right side gets the green light, and the other capacitor."],
  ["battery", "The battery, and the check", 582, "Last, the battery snap and its two jumpers. Eight of eight nets are made."],
];
const starts = parts.map(([, , n]) => (n === null ? 0 : at(step(n))));
const ends = [...starts.slice(1), run.recording];
const scenes = [
  { id: "title", seconds: 6, heading: "A robot cell builds a multivibrator", lines: ["Simulated in the browser, at thirty-two times speed"] },
  ...parts.map(([id, heading, , narration], i) => {
    const secs = +(ends[i] - starts[i]).toFixed(2);
    return { id, seconds: secs, atLeast: secs, heading, narration, lines: [], capture: { recorder: "scripts/cell-run.mjs" } };
  }),
  S("cta"), S("close"),
];
const { scenes: _, youtube, poster, ...h } = l;
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/game-music/march-C.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "cell-mv", title: "A robot cell builds a multivibrator", summary: "The X_eTaL assembly cell, simulated in the browser, builds a two-transistor astable multivibrator on a ground-plane tile at 32 times speed: the resistors, jumpers to the supply, the transistors with a pincer as heat sink, the red and green lights and capacitors on each side, the battery snap, and eight of eight nets made.", order: 201, brand: "X_eTaL extensions: the assembly cell", scenes };
writeFileSync("lessons/cell-mv/lesson.json", JSON.stringify(lesson, null, 2) + "\n");
