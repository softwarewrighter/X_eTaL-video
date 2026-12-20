// lessons/al-19-errors/lesson.json from this file: node lessons/al-19-errors/lesson.mjs (from the repository root).
// Errors, assertions, and Never (docs/array-languages-video-series-plan.md, row 19), the last episode of 2026: how a
// program stops ([]P_ANIC, []S_IGNAL, []E_XIT; Never), checks and assertions (c_heck<, a_ssert<), then try, catch and
// finally ([]T_RAP, []E_CODE, []H_ALT, []E_MESSAGE, []E_NSURE, []R_ETRY; t_ry<, f_inally<), and ages.xtl using them
// all. stages/NN.xtl is each step; ages.xtl the finished program. Every output shown is what the pinned xetal prints:
// each is run in work/al-19-errors/run/ when this file writes the lesson. It starts as the episode 22 preview showed.
// Next time: the series pauses, and resumes in 2027 with strings and glyphs (the author, 2026-12-19).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, chmodSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const XTL = "{X_eTaL|@xtl}";
const l = JSON.parse(readFileSync("lessons/al-18-boxes/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);

const D = "lessons/al-19-errors", RUN = resolve("work/al-19-errors/run"), BIN = resolve("bin");
mkdirSync(RUN, { recursive: true });
for (const f of ["ages.txt", "bad.txt", "old.txt"]) copyFileSync(`${D}/${f}`, `${RUN}/${f}`);
const stage = (n) => readFileSync(`${D}/stages/${n}.xtl`, "utf8");
const shell = (n, file, cmd, status = 0) => {
  if (n) { copyFileSync(`${D}/stages/${n}.xtl`, `${RUN}/${file}`); chmodSync(`${RUN}/${file}`, 0o755); }
  const env = { ...process.env, PATH: `${BIN}:${process.env.PATH}` }; delete env.XETAL_PATH;
  const r = spawnSync("bash", ["-c", `{ ${cmd} ; } 2>&1`], { cwd: RUN, env, encoding: "utf8" });
  if (r.status !== status) throw new Error(`${cmd}: exit ${r.status}, expected ${status}:\n${r.stdout}`);
  if (/\n\n$/.test(r.stdout)) throw new Error(`${cmd}: its output ends with an empty line`);
  return [`$ ${cmd}`, ...r.stdout.replace(/\n$/, "").split("\n").map((s) => s.replace(/ +$/, ""))];
};
const sh = (s) => ({ code: s }), x = (s) => ({ xtl: s });
const panel = (lines, focus = [[]]) => {
  if (lines.length > 8) throw new Error(`a panel of ${lines.length} rows: ${JSON.stringify(lines).slice(0, 200)}`);
  return { type: "code", lines, focus };
};
const src = (n) => stage(n).split("\n").filter((s) => s && !s.startsWith("#"));
// an error's report, shortened: the lines before it, its first line, and the source line it points at
const err = (r) => { const i = r.findIndex((s) => /^error/.test(s)); return [...r.slice(0, i + 1), r.slice(i).find((s) => /^\d+ \|/.test(s.trim()))]; };

const p1 = err(shell("01", "age.xtl", "xetal run age.xtl", 1));
const p2 = shell("02", "age.xtl", "xetal type age.xtl");
const p3 = err(shell("03", "age.xtl", "xetal run age.xtl", 1));
const p4 = shell("04", "exit.xtl", "xetal run exit.xtl; echo $?");
const c5 = shell("05", "check.xtl", "xetal run check.xtl");
const c6 = err(shell("06", "check.xtl", "xetal run check.xtl", 1));
const t7 = shell("07", "trap.xtl", "xetal run trap.xtl");
const t8 = err(shell("08", "trap.xtl", "xetal run trap.xtl", 1));
const t9 = shell("09", "trap.xtl", "xetal run trap.xtl");
const t10 = shell("10", "trap.xtl", "xetal run trap.xtl", 1).slice(0, 6);
const t11 = shell("11", "trap.xtl", "xetal run trap.xtl | paste -sd ' ' -");
const t12 = shell("12", "trap.xtl", "xetal run trap.xtl", 1).slice(0, 5);
const a1 = [...shell("13", "ages.xtl", "./ages.xtl ages.txt"), ...shell(null, null, "./ages.xtl bad.txt")];
const a2 = [...shell(null, null, "./ages.xtl old.txt"), ...shell(null, null, "./ages.xtl none.txt")];
const types = shell(null, null, "xetal type ages.xtl");
const fin = src("13"), fnOf = (name) => { const i = fin.findIndex((s) => s.startsWith(name)); return fin.slice(i, fin.indexOf("}", i) + 1); };

const scenes = [
  { id: "title", seconds: 8, heading: "Errors in X_eTaL", lines: ["Stop, check, catch:", "try, catch and finally"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/al-19-errors/block-bosch-chutes.jpg"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: "Last time, arrays of arrays, and boxes. Today, errors. How a program stops, and how it can catch an error, and go on.", lines: [], slide: pts([1, 2], ["Last time", "arrays of arrays: boxes"], ["Today", "errors: stop, check, catch"]) },
  { id: "plan", seconds: 14, heading: "The plan", narration: "First, the ways a program stops, and the type of what never returns. Then checks, and assertions. Then catching errors, with try, catch, and finally. And last, a program that uses them all.", lines: [], slide: pts([0, 1, 2, 3], ["Stop", "panic, signal, exit; the type Never"], ["Check", "c_heck< reports, a_ssert< stops"], ["Catch", "try, catch and finally: []T_RAP, []E_NSURE"], ["A program", "ages.xtl"]) },
  { id: "p1", seconds: 14, heading: "A panic", narration: "A panic stops the program. The guard asks whether the age is negative. Forty two passes. Minus one stops, with the message, and the place.", lines: [], panel: panel([...src("01").map(x), ...p1.map(sh)]) },
  { id: "p2", seconds: 18, heading: "Never", narration: "The type of a panic is Never, because it never gives a value. So a function that only panics gives Never. And age still gives a number, because Never fits beside any type.", lines: [], panel: panel([...src("02").map(x), ...p2.map(sh)]) },
  { id: "p3", seconds: 14, heading: "An error of your own", narration: "Signal stops with an error of your own. The code on the left, bad age, names the kind of error. So a handler can tell it from the others.", lines: [], panel: panel([...src("03").map(x), ...p3.map(sh)]) },
  { id: "p4", seconds: 12, heading: "An exit status", narration: "Exit stops quietly, with a status for the shell. Nothing is printed. An exit is not an error.", lines: [], panel: panel([...src("04").map(x), ...p4.map(sh)]) },
  { id: "c5", seconds: 12, heading: "A check", narration: "A check tests a condition. When it fails, it reports it, with the place, and the program goes on.", lines: [], panel: panel([...src("05").map(x), ...c5.map(sh)]) },
  { id: "c6", seconds: 10, heading: "An assertion", narration: "An assertion stops instead, as assert does in Rust.", lines: [], panel: panel([...src("06").map(x), ...c6.map(sh)]) },
  { id: "t7", seconds: 18, heading: "Try and catch", narration: "Now, catching errors. A trap runs a body, the try. If it stops with an error, the handler gets the error, and answers. Here, recover, with a value of its own.", lines: [], panel: panel([...src("07").map(x), ...t7.map(sh)]) },
  { id: "t8", seconds: 18, heading: "Catch by code", narration: "The load function catches only one kind of error. When the code is {io|eye, oh}, it recovers, with no text. Any other error goes on, as it was. Halt is a rethrow.", lines: [], panel: panel(src("08").slice(0, 5).map(x)) },
  { id: "t8r", seconds: 14, heading: "Caught, and not caught", narration: "A missing file gives no text, so the tally is zero. But a division by zero is not caught, and it still stops the program.", lines: [], panel: panel([...src("08").slice(5).map(x), ...t8.map(sh)]) },
  { id: "t9", seconds: 12, heading: "What went wrong", narration: "The error carries a code, and a message. Here, the handler joins them into a text.", lines: [], panel: panel([...src("09").map(x), ...t9.map(sh)]) },
  { id: "t10", seconds: 18, heading: "Finally", narration: "The ensure function is finally. The cleanup runs after the body, whatever happens. A value, two, after cleaning up. And for a division by zero, it cleans up, and then the error goes on.", lines: [], panel: panel([...src("10").map(x), ...t10.map(sh)]) },
  { id: "t11", seconds: 14, heading: "Retry", narration: "A handler can also retry. This body fails twice, while it is busy. The third time, it is done. After a thousand tries, a trap gives up.", lines: [], panel: panel([...src("11").map(x), ...t11.map(sh)]) },
  { id: "t12", seconds: 16, heading: "The macros", narration: "System macros write the same traps, shorter. Try, with recover. Catch, by the code of the error. And finally. Each macro takes its code as a code string. A code string inside another one takes one more hash, so the quotes inside need no escapes. And the code inside is checked before the program runs, like the rest.", lines: [], panel: panel([...src("12").map(x), ...t12.map(sh)]) },
  { id: "a13", seconds: 16, heading: "A program: the mean age", narration: "Now a program, ages. The mean function turns the text into numbers, and checks each age. It checks for an age over one hundred and twenty. And it divides the sum by the count, as decimals.", lines: [], panel: panel(fnOf("u:m_ean").map(x)) },
  { id: "a14", seconds: 20, heading: "Try, catch and finally", narration: "The main function is try, catch, and finally. It catches a bad age, and tells it. Any other error goes on. And finally prints checked, whatever happens. The exclamation mark marks a function with an effect.", lines: [], panel: panel(fnOf("u:m_ain!").map(x)) },
  { id: "a15", seconds: 16, heading: "Run it", narration: "A good file gives thirty five. Checked comes first, because finally runs before the answer is printed. And a bad age is caught, and told.", lines: [], panel: panel(a1.map(sh)) },
  { id: "a16", seconds: 14, heading: "And again", narration: "An age over a hundred and twenty is reported, and the mean is still given. And a missing file has no ages.", lines: [], panel: panel(a2.map(sh)) },
  { id: "types", seconds: 14, heading: "Types", narration: "And the types. Age keeps the type of its number. Load and mean give texts. And the main function takes the boxed words.", lines: [], panel: panel(types.map(sh)) },
  { id: "sum", seconds: 20, heading: "In short", narration: "So, a program stops with a panic, a signal of its own, or an exit, and what never returns has the type Never. A check reports, and an assertion stops. And a trap is try and catch. It can recover, catch by code, halt, or retry. And the ensure function is finally.", lines: [], slide: pts([0, 1, 2, 3], ["Stop", "[]P_ANIC, []S_IGNAL, []E_XIT: the type Never"], ["Check", "c_heck< reports, a_ssert< stops"], ["Try and catch", "[]T_RAP: []R_ECOVER, []E_CODE, []H_ALT, []R_ETRY"], ["Finally", "[]E_NSURE"]) },
  { id: "next", seconds: 14, heading: "Next time", narration: "This is the last video in this series, this year. The series comes back next year, with strings, glyphs, and more.", lines: [], slide: pts([0, 1], ["The last video of this series this year", "Array Languages pauses"], ["Next year", "strings, glyphs, and more"]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, make ages exit with status two on a bad age, after telling it, and still print checked. The links are in the description.", lines: ["start from ages.xtl", "on a bad age: tell it, then exit with status 2", "and still print checked (finally)"] },
  S("cta"), S("close"),
];
// focus, sentence by sentence (scripts/props.mjs moves it at each sentence start); [] lights all
const F = {
  p1: [[0], [0], [1, 4], [2, 5, 6]], p2: [[0], [3], [0, 3], [1, 4]], p3: [[0, 3], [0], [3, 4]], p4: [[0, 2, 3], [1], [0]],
  c5: [[0], [3, 5]], c6: [[]], t7: [[0], [0], [0], [0, 2]], t8: [[0], [2], [3], [3]], t8r: [[0, 3], [1, 4, 5]],
  t9: [[0, 1], [1, 3]], t10: [[0, 1], [0], [0, 3, 4, 5], [1, 6, 7]], t11: [[1, 2, 3, 4], [3, 6], [4, 6], [4]],
  t12: [[0, 1, 2], [0, 4], [1, 5], [2, 6, 7], [1], [1], [1]], a13: [[0], [1], [3], [4]], a14: [[0, 3, 4, 5, 6, 7], [4], [5], [6], [0]],
  a15: [[0, 2], [1], [3, 4, 5]], a16: [[0, 1, 3], [4, 5, 6]], types: [[0], [1], [2, 3], [4]],
};
for (const sc of scenes) if (F[sc.id]) { const n = sc.panel.lines.length; if (F[sc.id].flat().some((j) => j >= n)) throw new Error(`focus past the panel: ${sc.id}`); sc.panel.focus = F[sc.id]; }
try { const v = JSON.parse(readFileSync(`${D}/voice.json`, "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { ...h.music, file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/evergreen-box.wav" };
const lesson = { ...h, slug: "al-19-errors", title: "Errors in X_eTaL", summary: "Array languages: errors in X_eTaL, the last episode of 2026: how a program stops ([]P_ANIC, []S_IGNAL, []E_XIT) and the type Never, checks and assertions, then try, catch and finally with traps ([]T_RAP, catch by code, []H_ALT, []R_ETRY, []E_NSURE), and ages.xtl using them all.", order: 122, youtube: "3X-2Z4vrxYw", published: "2026-12-19", brand: "Array Languages: episode 23", thumbnail: 200, scenes };
writeFileSync(`${D}/lesson.json`, JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
