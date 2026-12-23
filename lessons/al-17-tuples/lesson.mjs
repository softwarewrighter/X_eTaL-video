// lessons/al-17-tuples/lesson.json from this file: node lessons/al-17-tuples/lesson.mjs (from the repository root).
// Tuples and structured data (docs/array-languages-video-series-plan.md, row 17): a pair, taken apart by a pattern, a
// function that gives two values, the type error of a tuple used as an array, a record of name-value pairs; then the
// same record in a .xtln data file, shown by xetal data, imported with d_ata< and f_ield<, read with a typed []X_GET,
// and written by a small tool, adduser.xtl, with []X_PUT. stages/NN.xtl is each step; adduser.xtl the finished tool.
// Every output shown is what the pinned xetal prints: each is run in work/al-17-tuples/run/ when this file writes the
// lesson. It starts and ends as the episode 20 preview promised. Next time (row 18): arrays of arrays (next/).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, chmodSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const XTL = "{X_eTaL|@xtl}";
const l = JSON.parse(readFileSync("lessons/al-16-args-tool/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);

const D = "lessons/al-17-tuples", RUN = resolve("work/al-17-tuples/run"), BIN = resolve("bin");
mkdirSync(RUN, { recursive: true });
const stage = (n) => readFileSync(`${D}/stages/${n}.xtl`, "utf8");
const fresh = () => { copyFileSync(`${D}/settings.xtln`, `${RUN}/settings.xtln`); copyFileSync(`${D}/settings.toml`, `${RUN}/settings.toml`); };
// the converter demonstration of the pinned X_eTaL (demos/xtln/: JSON, TOML, YAML and .xtln through one untyped node table)
const DEMO = resolve("work/xetal/demos/xtln");
copyFileSync(`${DEMO}/roundtrip.xtl`, `${RUN}/roundtrip.xtl`);
// run a command in a shell in RUN, the pinned xetal first on PATH; stage n is copied in as file (if given)
const shell = (n, file, cmd, status = 0, { cwd = RUN, path } = {}) => {
  if (n) { copyFileSync(`${D}/stages/${n}.xtl`, `${RUN}/${file}`); chmodSync(`${RUN}/${file}`, 0o755); }
  const env = { ...process.env, PATH: `${BIN}:${process.env.PATH}` }; delete env.XETAL_PATH; if (path) env.XETAL_PATH = path;
  const r = spawnSync("bash", ["-c", `{ ${cmd} ; } 2>&1`], { cwd, env, encoding: "utf8" });
  if (r.status !== status) throw new Error(`${cmd}: exit ${r.status}, expected ${status}:\n${r.stdout}`);
  if (/\n\n$/.test(r.stdout)) throw new Error(`${cmd}: its output ends with an empty line`);
  return [`$ ${cmd}`, ...r.stdout.replace(/\n$/, "").split("\n")];
};
const sh = (s) => ({ code: s }), x = (s) => ({ xtl: s });
// a panel holds at most eight rows (84 px each under the heading)
const panel = (lines, focus = []) => {
  if (lines.length > 8) throw new Error(`a panel of ${lines.length} rows: ${JSON.stringify(lines).slice(0, 200)}`);
  return { type: "code", lines, focus };
};
const src = (n) => stage(n).split("\n").filter((s) => s && !s.startsWith("#"));
const file = (f) => readFileSync(f, "utf8").split("\n").filter((s) => s && !s.startsWith("##"));
// an error: its first line and the line it points at
const err = (r) => [r[0], r.find((s) => /^error/.test(s)), r.find((s) => /^\d+ \|/.test(s.trim()))];

fresh();
const r1 = shell("01", "pair.xtl", "xetal run pair.xtl"), t1 = shell(null, null, "xetal type pair.xtl");
const r2 = shell("02", "pair.xtl", "xetal run pair.xtl");
const r3 = shell("03", "span.xtl", "xetal run span.xtl"), t3 = shell(null, null, "xetal type span.xtl").slice(0, 2);
const r4 = err(shell("04", "pair.xtl", "xetal run pair.xtl", 1));
const r5 = shell("05", "server.xtl", "xetal run server.xtl"), t5 = shell(null, null, "xetal type server.xtl").slice(0, 2);
const d1 = shell(null, null, "xetal data settings.xtln");
const d2 = shell(null, null, "xetal data --types settings.xtln"), d3 = shell(null, null, "xetal data --json settings.xtln");
shell(null, null, "xetal data --json settings.xtln > settings.json");
const rt = (pipe) => shell(null, null, `xetal run roundtrip.xtl settings.json | ${pipe}`, 0, { path: DEMO });
const c1 = rt("grep -A2 '^== toml'"), c2 = rt("grep -A5 '^== yaml'"), c3 = rt("tail -5");
const tl = shell("06-toml", "toml.xtl", "xetal run toml.xtl");
const r7 = shell("07", "read.xtl", "xetal run read.xtl");
const r8 = shell("08", "read.xtl", "xetal run read.xtl");
const r8w = err(shell("08-wrong", "read.xtl", "xetal run read.xtl", 1));
const a1 = shell("09", "adduser.xtl", "./adduser.xtl linus");
const a2 = err(shell(null, null, "./adduser.xtl linus", 1)).slice(0, 2), a4 = shell(null, null, "./adduser.xtl linus 2>/dev/null; echo $?");
const a3 = shell(null, null, "tail -1 settings.xtln");
const types = shell(null, null, "xetal type adduser.xtl");
fresh();
const NX = resolve(`${D}/next`);
const nb = shell(null, null, "xetal run begin.xtl", 0, { cwd: NX }), ne = shell(null, null, "xetal run end.xtl", 0, { cwd: NX });
const add = src("09");
const fn = add.slice(add.findIndex((s) => s.startsWith("u:a_dd")), add.indexOf("}") + 1);

const scenes = [
  { id: "title", seconds: 8, heading: "Tuples and Data Files in X_eTaL", lines: ["Values that belong together,", "and files that hold only data"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/al-17-tuples/block-notations.jpg"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: `Last time, a command line tool, head. Today, tuples, and files that hold only data, written in ${XTL} itself.`, lines: [], slide: pts([1, 2], ["Last time", "a command-line tool: head"], ["Today", "tuples, and .xtln data files"]) },
  { id: "plan", seconds: 14, heading: "The plan", narration: "First, tuples. A few values of different types, held together. Then a data file, its values and their types. And last, a small tool that opens the file, and changes it.", lines: [], slide: pts([0, 1, 2], ["Tuples", "values of different types, together"], ["A data file", ".xtln: values, and their types"], ["A tool", "reads the file, and writes it"]) },
  { id: "s01", seconds: 14, heading: "A pair", narration: "A tuple is values in parentheses, separated by commas. This one is a pair. A name, and a number. Its type says so. A text, then a whole number.", lines: [], panel: panel([...src("01").map(x), ...r1.map(sh), ...t1.map(sh)]) },
  { id: "s02", seconds: 14, heading: "Take it apart", narration: "A pattern takes the pair apart. Name gets the first part, port the second. Each part keeps its own type, so port plus one is a number.", lines: [], panel: panel([...src("02").map(x), ...r2.map(sh)]) },
  { id: "s03", seconds: 18, heading: "Two values back", narration: "A function can give back a tuple. Span gives the smallest and the largest, as a pair. A pattern takes them apart again, into low and high.", lines: [], panel: panel([...src("03").map(x), ...r3.map(sh)]) },
  { id: "s03t", seconds: 10, heading: "Its type", narration: "Its type was worked out. Span takes numbers, and gives a pair of the same kind of number.", lines: [], panel: panel(t3.map(sh)) },
  { id: "s04", seconds: 14, heading: "A tuple is not an array", narration: "But a tuple is not an array. Add one to it, and the program does not run. The types say why. Plus wants an array, and found a tuple.", lines: [], panel: panel([...src("04").map(x), ...r4.map(sh)]) },
  { id: "s05", seconds: 18, heading: "A record", narration: "Pairs of a name and a value make a {record|record}. Here, a server. A host, a port, and whether it uses encryption. A pattern of the same shape takes out the values, and an underscore skips each name.", lines: [], panel: panel([...src("05").map(x), ...r5.map(sh)]) },
  { id: "s05t", seconds: 10, heading: "Its type", narration: "Its type is the shape. Three pairs, each a name and a value. The last value is true or false.", lines: [], panel: panel(t5.map(sh)) },
  { id: "s06", seconds: 18, heading: "A data file", narration: `Now put the settings in a file of their own. The file type, ex tee el en, stands for ${XTL} notation. It holds only data, written as ${XTL} values, with comments. A server, and a list of users. Data prints every value.`, lines: [], panel: panel([...file(`${D}/settings.xtln`).map(x), ...d1.slice(0, 3).map(sh)]) },
  { id: "s06b", seconds: 12, heading: "Its values", narration: "The users are a list of texts, each in a box.", lines: [], panel: panel(d1.slice(3).map(sh)) },
  { id: "s06t", seconds: 16, heading: "Types and JSON", narration: "With types, data gives the type of each value, worked out. And with {JSON|jay, son}, the same values as {JSON|jay, son}, for any other program.", lines: [], panel: panel([...d2.map(sh), ...d3.slice(0, 1).map(sh), ...d3.slice(2, 4).map(sh)]) },
  { id: "conv", seconds: 18, heading: "Other formats", narration: `${XTL} comes with a demonstration program that changes data from one form to another. It takes {JSON|jay, son}, {TOML|tom, el}, {YAML|yam, el}, or ${XTL} data, and writes all four. From the {JSON|jay, son} of the settings, here they are as {TOML|tom, el}.`, lines: [], panel: panel([sh("$ xetal data --json settings.xtln > settings.json"), ...c1.map(sh)]) },
  { id: "conv-yaml", seconds: 10, heading: "As YAML", narration: "And as {YAML|yam, el}. The same values, written another way.", lines: [], panel: panel(c2.map(sh)) },
  { id: "conv-back", seconds: 16, heading: "Checked both ways", narration: "Each form is checked by converting it back. All four come out the same. But on the way, the values have no types. Each is only text, with its kind.", lines: [], panel: panel(c3.map(sh)) },
  { id: "toml", seconds: 14, heading: "A TOML list", narration: "A {TOML|tom, el} list of texts goes straight in. List gives the users, as boxed texts. Three of them.", lines: [], panel: panel([sh("$ cat settings.toml"), ...file(`${D}/settings.toml`).map(sh), ...src("06-toml").map(x), ...tl.map(sh)]) },
  { id: "serde", seconds: 22, heading: "Compared with serde", narration: `In Rust, the {serde|sir, dee} crate turns typed values into many formats, and back. Here, data files keep their types, both ways. {JSON|jay, son}, {TOML|tom, el}, and {YAML|yam, el} work too, but for now without types. Typed {JSON|jay, son} is the next step, asked of ${XTL}.`, lines: [], slide: pts([0, 1, 2, 3], ["Rust: serde", "typed values to and from many formats"], [".xtln", "typed both ways: d_ata<, []X_GET, []X_PUT"], ["JSON, TOML, YAML", "converted, untyped: demos/xtln/roundtrip.xtl"], ["Next", "JSON straight to a typed value (asked)"]) },
  { id: "s07", seconds: 18, heading: "Bring it in", narration: "A program brings in the file with a prefix, as it would a library. Field takes one part of the {record|record} by its name. The port, eight zero eight zero. And the users are three.", lines: [], panel: panel([...src("07").map(x), ...r7.map(sh)]) },
  { id: "s08", seconds: 18, heading: "Read it, typed", narration: "Or get one entry while the program runs. The get function takes the file, the name of the entry, and an example of the type you expect. Here, a list of texts. It finds three.", lines: [], panel: panel([...src("08").map(x), ...r8.map(sh)]) },
  { id: "s08w", seconds: 14, heading: "The wrong type", narration: "Ask for a number instead, and get refuses. The file holds a list of texts, and the program asks for a number. Nothing wrong gets in.", lines: [], panel: panel([...src("08-wrong").map(x), ...r8w.map(sh)]) },
  { id: "s09", seconds: 22, heading: "A tool that writes", narration: "Now a tool that adds a user. It wants exactly one name. It gets the users, typed. A name already there is a mistake. Otherwise, put writes the list back, with the new name at the end.", lines: [], panel: panel(fn.map(x)) },
  { id: "s09r", seconds: 16, heading: "Run it", narration: "Add linus, and the file now ends with four users. Add linus again, and the tool refuses. The exit code is one, so a script can tell.", lines: [], panel: panel([...a1, ...a3, ...a2, ...a4].map(sh)) },
  { id: "types", seconds: 12, heading: "Types", narration: "And its types, all worked out. The file name is a text. Add takes the boxed words, and gives a text.", lines: [], panel: panel(types.map(sh)) },
  { id: "sum", seconds: 18, heading: "In short", narration: `So, tuples hold values of different types together. Patterns take them apart. A {record|record} is pairs of a name and a value. And an ex tee el en file holds only data, loaded and saved with its types checked.`, lines: [], slide: pts([0, 1, 2, 3], ["Tuples", "(\"port\", 8080) : (Char, Int)"], ["Patterns", "(name, port) := p"], ["Records", "pairs of a name and a value"], [".xtln files", "data only: d_ata<, []X_GET, []X_PUT, xetal data"]) },
  { id: "next", seconds: 10, heading: "Next time", narration: "Next time, arrays of arrays. Boxes, and how to open them.", lines: [], slide: pts([1], ["Next time", "arrays of arrays: boxes, d_isclose, e_ach"]) },
  { id: "next-begin", seconds: 10, heading: "Boxes", narration: "The users were a list of boxes, each holding a text.", lines: [], panel: panel([...src("../next/begin").map(x), ...nb.map(sh)]) },
  { id: "next-end", seconds: 10, heading: "Each, opened", narration: "Open each box, and count the letters in each name. Ada has three, grace has five, and ken has three.", lines: [], panel: panel([...src("../next/end").map(x), ...ne.map(sh)]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, write the opposite tool. It removes a user, and refuses a name that is not there. The links are in the description.", lines: ["start from adduser.xtl", "write deluser.xtl NAME: remove a user from settings.xtln", "refuse a name that is not there, with a failing exit code"] },
  S("cta"), S("close"),
];
// focus, sentence by sentence (scripts/props.mjs moves it at each sentence start); [] lights all
const F = {
  s01: [[0], [0, 2], [0, 1, 2], [3, 4, 5]], s02: [[1], [1, 2, 4]], s03: [[0], [0, 1, 5], [2, 3, 6]], s03t: [[0, 1], [1]],
  s04: [[0, 1], [1, 2, 3], [3, 4], [3]], s05: [[0], [0], [0], [1, 2, 3, 4, 5]], s05t: [[0, 1], [1], [1]],
  s06: [[0, 1], [0, 1], [0, 1], [0, 1], [2, 3, 4]], s06b: [[]], s06t: [[0, 1, 2], [3, 4, 5]],
  conv: [[0], [0], [1, 2, 3, 4]], "conv-yaml": [[]], "conv-back": [[1, 2, 3, 4, 5], [1, 2, 3, 4, 5], [], []], toml: [[0, 2], [3], [4, 5, 6]],
  s07: [[0], [1, 3, 4], [1, 4], [2, 5]], s08: [[0], [0], [0], [1, 2, 3]], s08w: [[0], [2, 3, 4], [3], [3]],
  s09: [[0, 6], [1], [2], [3], [4, 5]], s09r: [[0, 1, 2, 3], [4, 5], [6, 7]], types: [[0], [1], [2, 3]],
  "next-begin": [[]], "next-end": [[1, 3]],
};
for (const sc of scenes) if (F[sc.id]) { const n = sc.panel.lines.length; if (F[sc.id].flat().some((j) => j >= n)) throw new Error(`focus past the panel: ${sc.id}`); sc.panel.focus = F[sc.id]; }
try { const v = JSON.parse(readFileSync(`${D}/voice.json`, "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { ...h.music, file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/merry-waltz.wav" };
const lesson = { ...h, slug: "al-17-tuples", title: "Tuples and Data Files in X_eTaL", summary: "Array languages: tuples in X_eTaL, a pair, patterns that take it apart, a function that gives two values, and a record of name-value pairs; then the same record in a .xtln data file, shown by xetal data, imported with d_ata< and f_ield<, read with a typed []X_GET, and written by a small tool with []X_PUT.", order: 120, youtube: "KyMOgbmSgB4", published: "2026-12-18", brand: "Array Languages: episode 21", thumbnail: 200, scenes };
writeFileSync(`${D}/lesson.json`, JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
