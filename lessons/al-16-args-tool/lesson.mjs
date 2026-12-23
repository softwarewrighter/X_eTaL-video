// lessons/al-16-args-tool/lesson.json from this file: node lessons/al-16-args-tool/lesson.mjs (from the repository root).
// A second X_eTaL program (docs/array-languages-video-series-plan.md, row 16): a command-line tool, head, built step by
// step and run from the shell after every step, with the Args library of X_eTaL-libraries. stages/NN.xtl is the whole
// program after step NN; head.xtl is the finished one. Every output shown is what the pinned xetal prints: this file
// runs each stage as head.xtl in a shell (in work/al-16-args-tool/run/) when it writes the lesson. No user-defined macros and no
// Rust extensions (the author, 2026-12-14). Next time (row 17): tuples and .xtln data files (next/).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, chmodSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const XTL = "{X_eTaL|@xtl}";
const l = JSON.parse(readFileSync("lessons/al-02-loops/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);


// running a stage as head.xtl in a shell, with the pinned xetal first on PATH (a #! line finds it there) and Args on
// XETAL_PATH (or without it): the command as typed, then what the shell shows, stdout and stderr together
const D = "lessons/al-16-args-tool", RUN = resolve("work/al-16-args-tool/run"), BIN = resolve("bin");
const ARGS = resolve("../X_eTaL-libraries/libs/Args/src");
mkdirSync(RUN, { recursive: true });
copyFileSync(`${D}/notes.txt`, `${RUN}/notes.txt`);
const stage = (n) => readFileSync(`${D}/stages/${n}.xtl`, "utf8");
const shell = (n, cmd, status = 0, { lib = true, cwd = RUN } = {}) => {
  if (n) { copyFileSync(`${D}/stages/${n}.xtl`, `${RUN}/head.xtl`); chmodSync(`${RUN}/head.xtl`, 0o755); }
  const env = { ...process.env, PATH: `${BIN}:${process.env.PATH}` }; delete env.XETAL_PATH; if (lib) env.XETAL_PATH = ARGS;
  const r = spawnSync("bash", ["-c", `{ ${cmd} ; } 2>&1`], { cwd, env, encoding: "utf8" });
  if (r.status !== status) throw new Error(`${cmd}: exit ${r.status}, expected ${status}:\n${r.stdout}`);
  // an output never ends with an empty line on screen (the author, 2026-12-17): notes.txt has no final newline, so none is dropped
  if (/\n\n$/.test(r.stdout)) throw new Error(`${cmd}: its output ends with an empty line`);
  return [`$ ${cmd}`, ...r.stdout.replace(/\n$/, "").split("\n")];
};
const sh = (s) => ({ code: s }), x = (s) => ({ xtl: s });
// a panel holds at most eight rows (84 px each under the heading); a multi-line raw string is one entry of several rows
const panel = (lines, focus) => {
  const rows = lines.reduce((a, l) => a + (l.xtl ? l.xtl.split("\n").length : 1), 0);
  if (rows > 8) throw new Error(`a panel of ${rows} rows: ${JSON.stringify(lines).slice(0, 200)}`);
  return { type: "code", lines, focus };
};
const range = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
// a panel: X_eTaL entries, then a shell's lines; focus on the code (or the entries named), then on the shell
const step = (code, out, codeFocus) => panel([...code.map(x), ...out.map(sh)], [codeFocus ?? range(0, code.length), range(code.length, code.length + out.length)]);
// a definition of a stage, as entries: a raw string whole (one entry), a function line by line
const def = (n, name) => {
  const t = stage(n).split("\n"), i = t.findIndex((s) => s.startsWith(`${name} :=`));
  if (i < 0) throw new Error(`${name} not in stage ${n}`);
  if (/:= r#?"/.test(t[i])) { const close = t[i].includes('r#"') ? '"#' : '"'; let j = i; while (!(j > i || t[i].lastIndexOf(close) > t[i].indexOf('r'))) j++; while (!t[j].endsWith(close)) j++; return [t.slice(i, j + 1).join("\n")]; }
  if (t[i].trim().endsWith("{") || t[i].includes("->") && !t[i].trim().endsWith("}")) return t.slice(i, t.indexOf("}", i) + 1);
  return [t[i]];
};
const line = (n, re) => { const s = stage(n).split("\n").find((l) => re.test(l)); if (!s) throw new Error(`${re} not in stage ${n}`); return s; };

const r1 = shell("01", "xetal run head.xtl -3 notes.txt");
const r2 = shell("02", "xetal run head.xtl notes.txt | tail -3");
const r3 = shell("03", "xetal run head.xtl notes.txt | tail -3");
const r3b = shell("03", "xetal run head.xtl -3 notes.txt", 1);
const r4a = shell("04", "xetal run head.xtl -3 notes.txt", 1, { lib: false }).slice(0, 2);
const r5 = shell("04", "xetal run head.xtl -3 notes.txt");
const r6 = shell("05", "xetal run head.xtl -n 2 notes.txt");
const r7 = shell("06", "xetal run head.xtl --help");
const r9 = [...shell("07", "xetal run head.xtl notes.txt notes.txt 2>&1 | head -1"), ...shell("07", "xetal run head.xtl notes.txt notes.txt 2>/dev/null; echo $?")];
const r10 = [...shell("08", "cat notes.txt | xetal run head.xtl -2"), ...shell("08", "xetal run head.xtl -2 < notes.txt")];
const r12 = [...shell("09", "xetal run head.xtl --help"), ...shell("09", "xetal run head.xtl --version")];
const r11 = shell("10", "seq 1000 | ./head.xtl -3");
const doc = shell("10", "xetal doc --test head.xtl"), types = shell("10", "xetal type head.xtl");
// the next tutorial, previewed (next/): a tuple, and a .xtln data file read by a program
const NX = resolve(`${D}/next`);
const nb = shell(null, "xetal run begin.xtl", 0, { cwd: NX }), nd = shell(null, "xetal data --types settings.xtln", 0, { cwd: NX }), ne = shell(null, "xetal run end.xtl", 0, { cwd: NX });
const nfile = (f) => readFileSync(`${D}/next/${f}`, "utf8").split("\n").filter((s) => s && !s.startsWith("##"));

const scenes = [
  { id: "title", seconds: 8, heading: "A Command-Line Tool in X_eTaL", lines: ["Your second program,", "step by step"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/al-16-args-tool/title-glass-prompt-dark.webp"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: `Last time, your first ${XTL} program, two dice. Today, a second program. A command line tool, built step by step.`, lines: [], slide: pts([1, 2], ["Last time", "your first program: two dice"], ["Today", "a second program: a command-line tool"]) },
  { id: "plan", seconds: 16, heading: "head", narration: "The tool is head. It prints the first lines of a file, ten unless you ask for more or fewer. It has help, and a version. It works in a pipe. And it says clearly when it is used wrong. We build it in the shell, and run it after every step.", lines: [], slide: pts([0, 1, 2, 3, 4], ["head", "the first lines of a file"], ["A count", "-3, or -n 3"], ["Help and a version", "text of several lines"], ["Pipes", "standard input when no file is named"], ["Mistakes", "a clear message, and a failing exit code"]) },
  { id: "s01", seconds: 14, heading: "Step 1: the words", narration: "First, the words on the command line. They come as a list of boxed texts. Here, dash three, and the name of the file.", lines: [], panel: step(stage("01").trim().split("\n"), r1) },
  { id: "s02", seconds: 14, heading: "Step 2: open the file", narration: "Now open the file the first word names. The get function gives back a whole file, as text. The last lines it printed end at the twelfth line, the whole file.", lines: [], panel: step(stage("02").trim().split("\n"), r2) },
  { id: "s03", seconds: 16, heading: "Step 3: the first ten lines", narration: "Now only the first ten lines. Head finds where each line ends, the positions of the newlines, and takes the text up to the tenth one. A shorter file is printed whole.", lines: [], panel: panel([...def("03", "u:h_ead"), line("03", /^10 u:h_ead/)].map(x), [[1], [2], [3, 5]]) },
  { id: "s03r", seconds: 8, heading: "Step 3: run it", narration: "Run it, and the output now ends at the tenth line.", lines: [], panel: step([line("03", /^10 u:h_ead/)], r3) },
  { id: "s03b", seconds: 14, heading: "A count breaks it", narration: "Now ask for three lines. Dash three is taken as the name of the file. Reading the words by hand gets hard fast. A library does it for us.", lines: [], panel: panel(r3b.map(sh), [[0], range(1, r3b.length)]) },
  { id: "s04", seconds: 18, heading: "Step 4: a library", narration: `Use brings in a library, the arguments library, with a short prefix. Run it, and the library is not found. ${XTL} looks beside the file, in a folder of user libraries, in a path variable, and among its standard libraries. So add its folder to the path.`, lines: [], panel: panel([x(line("04", /u_se</)), ...r4a.map(sh), sh("$ export XETAL_PATH=~/X_eTaL-libraries/libs/Args/src")], [[0], [1, 2], [3]]) },
  { id: "s05", seconds: 14, heading: "Step 5: a count and a file", narration: "The main function takes the words. Count gives the number after a dash, or ten. Rest gives the words that are not options, here the one file.", lines: [], panel: panel([...def("04", "u:m_ain"), line("04", /^u:m_ain \[\]ARGS/)].map(x), [[0, 5], [1], [2], [3]]) },
  { id: "s05r", seconds: 8, heading: "Step 5: run it", narration: "Now dash three gives three lines.", lines: [], panel: panel(r5.map(sh), [[0], range(1, r5.length)]) },
  { id: "s06", seconds: 18, heading: "Step 6: dash n", narration: "Head also takes dash, {n|en}, and a number. Or gives the value of dash, {n|en}, or a default, here the count, as text. Numbers turns it into a number. Dash, {n|en}, two, gives two lines.", lines: [], panel: step([line("05", /^ {2}d := /), line("05", /^ {2}n := /)], r6) },
  { id: "s07", seconds: 16, heading: "Step 7: help", narration: "Help. The usage is one line of text, in double quotes. Dash {h|aitch}, or dash dash help, returns it early, before anything else is done.", lines: [], panel: step([line("06", /^usage := /), line("06", /ar:h_elp\?/)], r7, [0, 1]) },
  { id: "s08", seconds: 18, heading: "Step 8: mistakes", narration: "Two files is a mistake, and so is none, for now. Panic stops the program with a short message. And the exit code is one, so a script can tell that it failed.", lines: [], panel: step([line("07", /^ {2}f := /), line("07", /P_ANIC/)], r9, [1]) },
  { id: "s09", seconds: 16, heading: "Step 9: standard input", narration: "Now no file means standard input. Text gets the file, or standard input when no file is named. More than one file is still a mistake.", lines: [], panel: panel([...def("08", "u:t_ext"), line("08", /P_ANIC/), line("08", /u:h_ead u:t_ext/)].map(x), [[0, 1, 2, 3], [4], [5]]) },
  { id: "s09r", seconds: 14, heading: "Pipes and redirection", narration: "So head works in a pipe, after cat. And with a redirect, from a file. Each time, the first two lines.", lines: [], panel: panel(r10.map(sh), [[0, 1, 2], [3, 4, 5]]) },
  { id: "s10", seconds: 24, heading: "Step 10: help on several lines", narration: "Now fuller help, on several lines, and a version. The help is a raw string. An {r|ar}, a hash sign, and a quote, and the text runs over as many lines as it needs, exactly as typed. It even holds quotes of its own, because it ends only at a quote followed by a hash. The version is one line, in plain quotes.", lines: [], panel: panel([...def("09", "usage"), line("09", /^version := /), line("09", /--version" ar:f_lag\?/)].map(x), [[0], [1, 2]]) },
  { id: "s10r", seconds: 12, heading: "Step 10: run it", narration: "Dash dash help prints all four lines, quotes and all. Dash dash version prints one.", lines: [], panel: panel(r12.map(sh), [range(0, r12.length - 2), [r12.length - 2, r12.length - 1]]) },
  { id: "s11", seconds: 16, heading: "Step 11: a command", narration: `Last, make it a command. A first line names ${XTL} as the program that runs it. Make the file executable, and it takes its place in a pipe, like any other tool. The first three of a thousand numbers.`, lines: [], panel: panel([x(line("10", /^#!/)), sh("$ chmod +x head.xtl"), ...r11.map(sh)], [[0], [1], [2, 3, 4, 5]]) },
  { id: "doctest", seconds: 14, heading: "Doc tests", narration: "Head has an example in its comment, with the answer. Doc, test, runs every example in the file. One passed.", lines: [], panel: step(stage("10").split("\n").filter((s) => /^## (u:h_ead|>>|a$|b$)/.test(s)), doc) },
  { id: "types", seconds: 16, heading: "Types", narration: "Type lists the type of every definition. Head takes a whole number and a text, and gives a text. Text takes the boxed words. None of these types was written.", lines: [], panel: panel(types.map(sh), [[0], range(1, types.length)]) },
  { id: "sum", seconds: 18, heading: "In short", narration: `So, a second ${XTL} program. A command line tool, built step by step. A library handles the words. Strings hold one line, or many, quotes and all. Standard input makes it work in a pipe. And it runs like any other command.`, lines: [], slide: pts([0, 1, 2, 3, 4], ["Step by step", "run from the shell after every step"], ["A library", "Args handles the words"], ["Strings", "one line in quotes; many lines, quotes and all, in r#\"...\"#"], ["Standard input", "pipes and redirection"], ["A command", "#! and chmod +x"]) },
  { id: "next", seconds: 10, heading: "Next time", narration: `Next time, tuples, and structured data. And files that hold only data, written in ${XTL} itself.`, lines: [], slide: pts([1], ["Next time", "tuples, and structured data in .xtln files"]) },
  { id: "next-begin", seconds: 12, heading: "It starts with a pair", narration: "It starts with a tuple. A name and a number, together in parentheses.", lines: [], panel: panel([...nfile("begin.xtl").map(x), ...nb.map(sh)], [[0], [1, 2, 3]]) },
  { id: "next-end", seconds: 12, heading: "And ends with a data file", narration: `And it ends with a data file. Settings, written as ${XTL} values, with their types worked out.`, lines: [], panel: panel([...nfile("settings.xtln").map(x), ...nd.map(sh)], [[0, 1], [2, 3, 4]]) },
  { id: "next-read", seconds: 10, heading: "Read by a program", narration: "A program brings in the file, and takes one field. The port, eight zero eight zero.", lines: [], panel: panel([...nfile("end.xtl").map(x), ...ne.map(sh)], [[0, 1], [2, 3]]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, write tail. The last lines of a file, from head. The links are in the description.", lines: ["start from head.xtl", "write tail.xtl: the last N lines of a file or of standard input", "the same options: -N, -n N, --help, --version"] },
  S("cta"), S("close"),
];
// what is in focus, sentence by sentence (a panel moves its focus at each sentence start, scripts/props.mjs): the
// lines a sentence talks about stay bright until the next sentence moves on (the author, 2026-12-17); [] lights all
const F = {
  s01: [[0], [2, 3, 4, 5, 6], [1, 4]], s02: [[0], [0], [1, 2, 3, 4]], s03: [[5], [1, 3], [2]], s03r: [[0, 1, 2, 3, 4]],
  s03b: [[0], [1, 4, 5], [4, 5], []], s04: [[0], [1, 2], [2], [3]], s05: [[0, 5], [1], [2]], s05r: [[0, 1, 2, 3]],
  s06: [[1], [0, 1], [1], [2, 3, 4]], s07: [[0, 1], [0], [1, 2, 3]], s08: [[1], [1, 2, 3], [4, 5]],
  s09: [[0, 1, 2, 3], [0, 1, 2, 3, 5], [4]], s09r: [[0, 1, 2], [3, 4, 5], [1, 2, 4, 5]], s10: [[0, 1, 2], [0], [0], [0], [1, 2]],
  s11: [[0], [0], [1, 2], [2, 3, 4, 5]], doctest: [[0, 1, 2, 3], [4, 5, 6, 7], [7]], types: [[0], [3], [4], [1, 2, 3, 4, 5, 6]],
};
for (const sc of scenes) if (F[sc.id]) { const n = sc.panel.lines.length; if (F[sc.id].flat().some((j) => j >= n)) throw new Error(`focus past the panel: ${sc.id}`); sc.panel.focus = F[sc.id]; }
try { const v = JSON.parse(readFileSync(`${D}/voice.json`, "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/sleigh-swing.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "al-16-args-tool", title: "A Command-Line Tool in X_eTaL", summary: "Array languages: a second X_eTaL program, head, a command-line tool built step by step and run from the shell after every step: the words of the command line, a file read, the first lines found by the newlines, the Args library for a count, -n, help and mistakes, then a command of its own with a doc test and its types.", order: 119, poster: 200, youtube: "wdnYm4t_FjM", published: "2026-12-17", brand: "Array Languages: episode 20", thumbnail: 200, scenes };
writeFileSync(`${D}/lesson.json`, JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
