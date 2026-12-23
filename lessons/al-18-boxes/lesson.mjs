// lessons/al-18-boxes/lesson.json from this file: node lessons/al-18-boxes/lesson.mjs (from the repository root).
// Arrays of arrays (docs/array-languages-video-series-plan.md, row 18): boxes, how many there are and what one holds,
// d_isclose of one box (and the rank error of many), e_nclose and c_at, e_ach with a train, m_ap for ragged results,
// m_ix and e_nlist, p_artition into words; then words.xtl, the lengths of the words of a text and the longest.
// stages/NN.xtl is each step; words.xtl the finished program. Every output shown is what the pinned xetal prints: each
// is run in work/al-18-boxes/run/ when this file writes the lesson. It starts as the episode 21 preview showed (the
// users as boxes; 3 5 3). Next time (row 19): errors, assertions, and Never (next/).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, chmodSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const XTL = "{X_eTaL|@xtl}";
const l = JSON.parse(readFileSync("lessons/al-17-tuples/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);

const D = "lessons/al-18-boxes", RUN = resolve("work/al-18-boxes/run"), BIN = resolve("bin");
mkdirSync(RUN, { recursive: true });
const stage = (n) => readFileSync(`${D}/stages/${n}.xtl`, "utf8");
// run a command in a shell in RUN, the pinned xetal first on PATH; stage n is copied in as file (if given)
const shell = (n, file, cmd, status = 0, { cwd = RUN } = {}) => {
  if (n) { copyFileSync(`${D}/stages/${n}.xtl`, `${RUN}/${file}`); chmodSync(`${RUN}/${file}`, 0o755); }
  const env = { ...process.env, PATH: `${BIN}:${process.env.PATH}` }; delete env.XETAL_PATH;
  const r = spawnSync("bash", ["-c", `{ ${cmd} ; } 2>&1`], { cwd, env, encoding: "utf8" });
  if (r.status !== status) throw new Error(`${cmd}: exit ${r.status}, expected ${status}:\n${r.stdout}`);
  if (/\n\n$/.test(r.stdout)) throw new Error(`${cmd}: its output ends with an empty line`);
  return [`$ ${cmd}`, ...r.stdout.replace(/\n$/, "").split("\n").map((s) => s.replace(/ +$/, ""))];
};
const sh = (s) => ({ code: s }), x = (s) => ({ xtl: s });
// a panel holds at most eight rows (84 px each under the heading)
const panel = (lines, focus = [[]]) => {
  if (lines.length > 8) throw new Error(`a panel of ${lines.length} rows: ${JSON.stringify(lines).slice(0, 200)}`);
  return { type: "code", lines, focus };
};
const src = (n) => stage(n).split("\n").filter((s) => s && !s.startsWith("#"));
// an error: the command, its first line and the line it points at
const err = (r) => [r[0], r.find((s) => /^error/.test(s)), r.find((s) => /^\d+ \|/.test(s.trim()))];

const r1 = shell("01", "boxes.xtl", "xetal run boxes.xtl");
const r2 = shell("02", "boxes.xtl", "xetal run boxes.xtl");
const r2w = err(shell("02-wrong", "boxes.xtl", "xetal run boxes.xtl", 1));
const r3 = shell("03", "boxes.xtl", "xetal run boxes.xtl");
const r4 = shell("04", "boxes.xtl", "xetal run boxes.xtl");
const r5 = shell("05", "boxes.xtl", "xetal run boxes.xtl");
const r6 = shell("06", "boxes.xtl", "xetal run boxes.xtl");
const r7 = shell("07", "words.xtl", "xetal run words.xtl");
// a real file: X_eTaL's README at the pin (copied into RUN, never tracked here)
copyFileSync(resolve("work/xetal/README.md"), `${RUN}/README.md`);
const r9 = shell("09", "rank.xtl", "xetal run rank.xtl").slice(1), r9b = shell("09b", "rank.xtl", "xetal run rank.xtl");
const f1 = shell("10", "lines.xtl", "xetal run lines.xtl"), f2 = shell("11", "lines.xtl", "xetal run lines.xtl");
const f3 = shell("12", "common.xtl", "./common.xtl README.md"), fdoc = shell(null, null, "xetal doc --test common.xtl");
const com = src("12"), from = (re, n) => { const i = com.findIndex((s) => re.test(s)); return com.slice(i, i + n); };
const r8 = shell("08", "words.xtl", "./words.xtl \"arrays of arrays are boxes\"");
const doc = shell(null, null, "xetal doc --test words.xtl"), types = shell(null, null, "xetal type words.xtl");
const NX = resolve(`${D}/next`);
const nb = shell(null, null, "xetal run begin.xtl", 1, { cwd: NX }).slice(0, 3), ne = shell(null, null, "xetal run end.xtl", 0, { cwd: NX });
const fin = src("08");
const fnOf = (name) => { const i = fin.findIndex((s) => s.startsWith(name)); return fin[i].trim().endsWith("}") ? [fin[i]] : fin.slice(i, fin.indexOf("}", i) + 1); };

const scenes = [
  { id: "title", seconds: 8, heading: "Arrays of Arrays in X_eTaL", lines: ["Boxes, and how", "to open them"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/al-18-boxes/title-escher.png"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: `Last time, tuples, and files that hold only data. Today, arrays that hold other arrays. Boxes.`, lines: [], slide: pts([1, 2], ["Last time", "tuples, and .xtln data files"], ["Today", "arrays of arrays: boxes"]) },
  { id: "plan", seconds: 14, heading: "The plan", narration: "First, what a box is, and how to open one. Then a function on every box. Results of different lengths. A matrix from boxes, and one long list. And last, a program that splits a text into words, and finds the longest.", lines: [], slide: pts([0, 1, 2, 3, 4], ["Boxes", "an array as one item"], ["Each", "a function on every box"], ["Ragged results", "m_ap"], ["Back to flat", "m_ix, e_nlist"], ["Words", "p_artition, and the longest word"]) },
  { id: "s01", seconds: 14, heading: "A list of boxes", narration: "Three names, of different lengths. Each name is a list of letters, so the three are put in boxes. The frames show it. An arrow along the top, and a mark at the bottom, for boxes.", lines: [], panel: panel([...src("01").map(x), ...r1.map(sh)]) },
  { id: "s02", seconds: 18, heading: "How many, and what is inside", narration: "Tally counts the boxes, three. Select takes the second box, and disclose opens it, grace. Inside, a tally counts the letters, five.", lines: [], panel: panel([...src("02").map(x), ...r2.map(sh)]) },
  { id: "s02w", seconds: 12, heading: "One box at a time", narration: "The disclose function opens one box. Give it all three, and it says so. A shape of three, where one box was wanted.", lines: [], panel: panel([...src("02-wrong").map(x), ...r2w.map(sh)]) },
  { id: "s03", seconds: 16, heading: "Make a box", narration: "Enclose makes a box. Here, two lists of numbers, each enclosed, and joined with cat. The list holds two items, and each is a whole list.", lines: [], panel: panel([...src("03").map(x), ...r3.map(sh)]) },
  { id: "s04", seconds: 16, heading: "Each", narration: "To open every box, use each. It applies a function to every item. Here, the function opens a box, and counts. Three, five, three.", lines: [], panel: panel([...src("04").map(x), ...r4.map(sh)]) },
  { id: "s05", seconds: 18, heading: "Ragged results", narration: "Each wants one value from every item. When the results have different lengths, use map. It boxes every result. Here, range of one, two, and three. Three lists, of three lengths.", lines: [], panel: panel([...src("05").map(x), ...r5.map(sh)]) },
  { id: "s06", seconds: 18, heading: "Back to flat", narration: "Mix turns the boxes into a matrix, one row each. The shorter names are padded with spaces. Enlist joins them into one long text.", lines: [], panel: panel([...src("06").map(x), ...r6.map(sh)]) },
  { id: "s06r", seconds: 12, heading: "Higher rank", narration: "Boxes can sit in a matrix too. Here, two rows of three, each box a range of a different length.", lines: [], panel: panel(r9.map(sh)) },
  { id: "s06m", seconds: 16, heading: "Mix raises the rank", narration: "The matrix of boxes has shape two by three. Mix makes it one array, of rank three. Two by three by six, for the longest range, and the shorter ones are padded with zeros.", lines: [], panel: panel([...src("09b").map(x), ...r9b.map(sh)]) },
  { id: "s07", seconds: 18, heading: "Words", narration: "Now a text. Partition cuts it into pieces, one box each. A mask marks the letters that are not spaces. Each run of ones is a word.", lines: [], panel: panel([...src("07").map(x), ...r7.map(sh)]) },
  { id: "s08", seconds: 18, heading: "Their lengths", narration: "Lengths is the train from before, on the words. And longest finds where the largest length is, and opens that word.", lines: [], panel: panel([...fnOf("u:l_engths"), ...fnOf("u:l_ongest")].map(x)) },
  { id: "s08r", seconds: 14, heading: "Run it", narration: "The text comes from the command line. Six, two, six, three, five. And the longest word is arrays, the first of the two.", lines: [], panel: panel([...src("08").slice(-3).map(x), ...r8.map(sh)]) },
  { id: "doctest", seconds: 12, heading: "Doc test", narration: "Words has an example in its comment. Doc, test, runs it, and it passes.", lines: [], panel: panel(doc.map(sh)) },
  { id: "types", seconds: 14, heading: "Types", narration: "And the types. Words takes a text, and gives boxed texts. Lengths gives whole numbers. Longest gives a text.", lines: [], panel: panel(types.map(sh)) },
  { id: "f1", seconds: 16, heading: "A real file", narration: `Now a real file, the {README|reed me} of the ${XTL} repository. Get gives the whole text. Partition on the newlines cuts it into lines, six hundred and fourteen with text in them.`, lines: [], panel: panel([...src("10").map(x), ...f1.map(sh)]) },
  { id: "f2", seconds: 18, heading: "Boxes in boxes", narration: "Then map cuts every line into words. Each line becomes a box of word boxes, so the boxes are nested two deep. Here, one line, opened. Its words, without the commas, or the question mark.", lines: [], panel: panel([...src("11").slice(-2).map(x), ...f2.map(sh)]) },
  { id: "f3", seconds: 16, heading: "A word, without punctuation", narration: "A word is now a run of letters, digits, and underscores. Member marks them, so commas and other punctuation fall away. Its example still passes.", lines: [], panel: panel([...from(/^letters/, 1), ...from(/^u:w_ords/, 1)].map(x).concat(fdoc.map(sh))) },
  { id: "f4", seconds: 26, heading: "The most common words", narration: "All the words of the file, then only those longer than four letters. Unique gives each word once. Index of numbers every word by its place among them. Table, an outer product, compares every word with every number at once, and a sum counts them. Grade puts the counts in order, largest first.", lines: [], panel: panel(from(/^w := /, 8).map(x)) },
  { id: "f5", seconds: 16, heading: "Run it on the README", narration: "Over six thousand words. The most common long ones are the name, in lower case, and as written. Then literate, and library.", lines: [], panel: panel(f3.map(sh)) },
  { id: "f6", seconds: 14, heading: "All at once", narration: "Counting one word at a time, with each, took over twelve seconds here. The outer product does all of it at once, in a quarter of a second.", lines: [], slide: pts([0, 1], ["One word at a time", "'{ k -> '+ r_/ k = i } e_ach ...: 12.6 s"], ["All at once", "'+ r_/ i '= t_able ...: 0.26 s, the same counts"]) },
  { id: "sum", seconds: 18, heading: "In short", narration: "So, a box holds a whole array as one item. Disclose opens one. Each applies a function to every item, and map keeps ragged results in boxes. Mix and enlist make it flat again. And partition cuts a text into words.", lines: [], slide: pts([0, 1, 2, 3, 4], ["Boxes", "e_nclose makes one, d_isclose opens one"], ["Each", "'[t_ally d_isclose] e_ach w"], ["Map", "results of different lengths, boxed"], ["Flat again", "m_ix (a matrix), e_nlist (one list)"], ["Words", "p_artition"]) },
  { id: "next", seconds: 10, heading: "Next time", narration: "Next time, errors. How a program stops, and how it can catch an error and go on.", lines: [], slide: pts([1], ["Next time", "errors, assertions, and Never"]) },
  { id: "next-begin", seconds: 12, heading: "A program that stops", narration: "An age is never negative. Panic stops the program, with a message.", lines: [], panel: panel([...src("../next/begin").map(x), ...nb.map(sh)]) },
  { id: "next-end", seconds: 12, heading: "And one that goes on", narration: "A trap catches the error, and recovers with a value of its own.", lines: [], panel: panel([...src("../next/end").map(x), ...ne.map(sh)]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, change words to give the shortest word too, and the words sorted by length. The links are in the description.", lines: ["start from words.xtl", "add the shortest word", "and the words sorted by length (g_rade)"] },
  S("cta"), S("close"),
];
// focus, sentence by sentence (scripts/props.mjs moves it at each sentence start); [] lights all
const F = {
  s01: [[0], [0], [3, 4, 5, 6, 7], [3, 7]], s02: [[1, 5], [2, 6], [3, 7]], s02w: [[1], [1, 3], [3]],
  s03: [[0], [0], [3, 4, 5, 6, 7]], s04: [[1], [1], [1], [1, 3]], s05: [[0], [0], [0], [0], [2, 3, 4, 5, 6]],
  s06: [[1, 4, 5, 6], [4, 6], [2, 7]], s07: [[1], [0], [0], [3, 4, 5, 6, 7]], s08: [[0], [1, 2, 3, 4]],
  s08r: [[0], [3, 4], [5]], doctest: [[0, 1, 2], [3]], types: [[0], [1], [2], [3]],
  s06r: [[], [1, 2, 3, 4, 5, 6]], s06m: [[1, 4], [2, 5], [2, 5]],
  f1: [[0], [0, 4], [1, 2, 4]], f2: [[0], [0], [1, 3, 4, 5, 6, 7], [5]], f3: [[0, 1], [1], [2, 3, 4, 5]],
  f4: [[0, 1, 2], [3], [4], [4], [5, 6, 7]], f5: [[0, 1], [2, 3, 4, 5, 6], [7]],
  "next-begin": [[0, 1, 4], [2, 5]], "next-end": [[]],
};
for (const sc of scenes) if (F[sc.id]) { const n = sc.panel.lines.length; if (F[sc.id].flat().some((j) => j >= n)) throw new Error(`focus past the panel: ${sc.id}`); sc.panel.focus = F[sc.id]; }
try { const v = JSON.parse(readFileSync(`${D}/voice.json`, "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { ...h.music, file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/bell-carol.wav" };
const lesson = { ...h, slug: "al-18-boxes", title: "Arrays of Arrays in X_eTaL", summary: "Array languages: arrays of arrays in X_eTaL, boxes: how many and what one holds, d_isclose and e_nclose, e_ach with a train, m_ap for ragged results, m_ix and e_nlist, and p_artition into words; then words.xtl, the lengths of the words of a text and the longest.", order: 121, youtube: "U_9_-nRSwvU", published: "2026-12-19", brand: "Array Languages: episode 22", thumbnail: 200, scenes };
writeFileSync(`${D}/lesson.json`, JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
