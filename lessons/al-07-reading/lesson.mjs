// lessons/al-07-reading/lesson.json from this file: node lessons/al-07-reading/lesson.mjs (from the repository root).
// Episode 07, Reading and writing X_eTaL (research2 Video 08): the syntax poster (../X_eTaL/pages/poster),
// previewed in episode 06, explained panel by panel. Every X_eTaL line is drawn ({ xtl }); every result is
// what the pinned bin/xetal --box prints, never typed. The import sample is 42 c:K_ 17 (K_ applied to one
// strand gives a function; between two values it gives the left one: the blog lab, 2026-11-28).
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
const prelude = [
  '"c:" u_se< "Combinators"',
  "A := 2 3 r_eshape r_ange 6",
  "x := 5",
  "u:d_ouble := { 2 * _r }",
  "u:f_act := { n -> n <= 1 ? 1; n * u:f_act n - 1 }",
].join("\n") + "\n";
const dir = mkdtempSync(tmpdir() + "/al07-");
const out = (expr) => {
  writeFileSync(dir + "/b.xtl", prelude + expr + "\n");
  try { return execFileSync("bin/xetal", ["--box", "run", dir + "/b.xtl"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).replace(/\n+$/, ""); }
  catch (e) { throw new Error(`${expr}: ${String(e.stderr).split("\n")[0]}`); }
};
const l = JSON.parse(readFileSync("lessons/al-02-loops/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);
const x = (s, label) => ({ xtl: s, ...(label ? { label } : {}) }), o = (s, label) => ({ code: s, ...(label ? { label } : {}) });
const r = (expr) => ({ box: out(expr), label: "" });                // a result, as the pinned xetal prints it
// several results side by side, each centered on the tallest
const rr = (...exprs) => {
  const cols = exprs.map((e) => out(e).split("\n")), tall = Math.max(...cols.map((c) => c.length));
  const pad = (c) => { const w = Math.max(...c.map((t) => [...t].length)), top = Math.floor((tall - c.length) / 2); return Array.from({ length: tall }, (_, i) => { const t = c[i - top] ?? ""; return t + " ".repeat(w - [...t].length); }); };
  const p = cols.map(pad);
  return { box: Array.from({ length: tall }, (_, i) => p.map((c) => c[i]).join("    ").replace(/\s+$/, "")).join("\n"), label: "" };
};
const panel = (lines, focus) => ({ type: "code", lines, focus });
const X_ = "{X_eTaL|@xtl}", APL = "{APL|@apl}";
const scenes = [
  { id: "title", seconds: 8, heading: "Reading and writing X_eTaL", lines: ["The syntax poster, one panel at a time"] },
  { id: "recap", seconds: 12, heading: "Last time", narration: `Last time, we compared five array languages. We ended on one page, the syntax guide of ${X_}. Today, we {read|reed} it, one panel at a time.`, lines: [], slide: { type: "points", steps: [0, 1, 2], items: [{ text: "Last time", sub: "five array languages" }, { text: "One page", sub: "the syntax poster" }, { text: "Today", sub: "each panel, explained" }] } },
  // research2 Video 08, scene 1: two views of one program
  { id: "two-views", seconds: 20, heading: "Two views of one program", narration: `Here is one program, twice. First, as you type it, in plain {ASCII|ass key}. Then, as ${X_} draws it. It is not a second program. The drawing adds marks, and each mark carries meaning.`, lines: [], panel: panel([o("u:m_ean := ['+ r_/ / t_ally]", "typed"), o("u:m_ean 1 2 3 4", "typed"), x("u:m_ean := ['+ r_/ / t_ally]", "drawn"), x("u:m_ean 1 2 3 4", "drawn")], [[], [0, 1], [2, 3], [2, 3], [2, 3]]) },
  { id: "break-1", seconds: 5, heading: "Names", lines: [], slide: { type: "points", items: [{ text: "Function or value" }, { text: "Where it came from" }, { text: "Imports" }, { text: "Definitions" }] } },
  { id: "names", seconds: 18, heading: "1. Function or value", narration: "Start with the first letter of a name. When it is underlined, the name is a function, like reverse. With no underline, the name is a value. A number, a list, or a table.", lines: [], panel: panel([x("r_ev", "function"), x("x", "value"), x("r_ev 1 2 3"), r("r_ev 1 2 3")], [[], [0], [0, 2, 3], [1], [1]]) },
  { id: "where", seconds: 20, heading: "1. Where a name came from", narration: "A small letter above a name says where it came from. One mark for your own program. One for a library. One for a helper, seen only in this file. And one for a macro library. So you never hunt for a definition.", lines: [], panel: panel([x("u:s_quare", "your program"), x("l:m_ean", "a library"), x("h:j_oin", "a helper"), x("m:w_hen<", "a macro library")], [[], [0], [1], [2], [3], [0, 1, 2, 3]]) },
  { id: "import", seconds: 18, heading: "2. Import a library", narration: "Importing a library gives it a short name of your choosing. Here, {c|see}. That name then shows above every name it gives you. So a reader knows which library to open.", lines: [], panel: panel([x('"c:" u_se< "Combinators"'), x("42 c:K_ 17"), r("42 c:K_ 17")], [[0], [0], [1, 2], [1, 2]]) },
  { id: "define", seconds: 18, heading: "3. Definitions", narration: "The arrow binds a name, to a value or to a function. You type it as a colon and an equals sign. The equals sign alone never binds. It compares, and gives ones and zeros.", lines: [], panel: panel([x("limit := 100"), x("u:s_quare := { _r * _r }"), o("limit := 100", "typed"), x("3 = 3 4"), r("3 = 3 4")], [[0, 1], [2], [3, 4], [3, 4]]) },
  { id: "break-2", seconds: 5, heading: "Functions", lines: [], slide: { type: "points", items: [{ text: "Apply or pass" }, { text: "Axes" }, { text: "Power" }, { text: "Lambdas" }] } },
  { id: "pass", seconds: 22, heading: "4. Apply or pass", narration: "Write a function next to a value, and it applies to it. Put a quote in front of a function, and you pass the function itself, as a value. That is how each and reduce get their work. Each negates every item. Reduce puts plus between them.", lines: [], panel: panel([x("r_ev 1 2 3", "apply"), x("'n_eg e_ach 1 2 3", "pass"), r("'n_eg e_ach 1 2 3"), x("'+ r_/ 1 2 3 4", "pass"), r("'+ r_/ 1 2 3 4")], [[0], [1], [1], [1, 2], [3, 4]]) },
  { id: "axes", seconds: 24, heading: "5. Axes", narration: "Here is a table, two rows of three. A small number below a function picks the axis it works along. Reduce sums down the first axis by default. With a two below it, it sums along each row instead.", lines: [], panel: panel([x("A := 2 3 r_eshape r_ange 6"), r("A"), x("'+ r_/ A", "axis 1"), x("'+ r_/_2 A", "axis 2"), rr("'+ r_/ A", "'+ r_/_2 A")], [[0, 1], [2, 3], [2, 4], [3, 4]]) },
  { id: "rotate", seconds: 20, heading: "5. Rotate and transpose", narration: "The same mark works for rotate. Rotate along axis two shifts every row by one. Transpose with no axis reverses them all, so rows become columns.", lines: [], panel: panel([x("1 o_-_2 A"), r("1 o_-_2 A"), x("o_\\ A"), r("o_\\ A")], [[0, 1, 2, 3], [0, 1], [2, 3]]) },
  { id: "power", seconds: 22, heading: "6. Power", narration: "A small number above a value is a power. So {x|ex} squared looks the way it does on paper. Above a function, it applies the function that many times. Doubling, three times, turns one into eight.", lines: [], panel: panel([x("x := 5"), x("x^2"), r("x^2"), x("u:d_ouble := { 2 * _r }"), x("u:d_ouble^3 1"), r("u:d_ouble^3 1")], [[0, 1, 2], [0, 1, 2], [3, 4], [3, 4, 5], [3, 4, 5]]) },
  { id: "lambdas", seconds: 24, heading: "7. Lambdas", narration: `Braces make a function with no name. Alpha is its left argument, and omega its right, as in ${APL}. You type them as underscore {l|el}, and underscore {r|are}. Or name the arguments with an arrow, and even take a pair apart.`, lines: [], panel: panel([x("1 2 3 { _l + _r } 10 20 30"), r("1 2 3 { _l + _r } 10 20 30"), o("{ _l + _r }", "typed"), x("{ (a, b) -> (b, a) } (1, 2)"), r("{ (a, b) -> (b, a) } (1, 2)")], [[0], [0, 1], [2], [3], [3, 4]]) },
  { id: "break-3", seconds: 5, heading: "The rest of the page", lines: [], slide: { type: "points", items: [{ text: "System names" }, { text: "The guard" }, { text: "Typed as ASCII" }, { text: "Trains" }] } },
  { id: "system", seconds: 20, heading: "8. System names", narration: "A box in front of a name marks the system. These are what a program asks of the world outside. Reading a file, reading a typed line, drawing cells, or showing a picture. The name is still underlined. It is still a function.", lines: [], panel: panel([x("[]R_EAD", "read a file"), x("[]N_GET", "read a typed line"), x("[]G_RID", "draw cells"), x("[]S_HOW", "show a picture")], [[0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3]]) },
  { id: "guard", seconds: 24, heading: "9. The question mark", narration: "Between a test and a result, a question mark is a guard. When {n|en} is at most one, the answer is one. A semicolon separates the cases, and is drawn as a diamond. Here is factorial, for one to five. At the end of a name, the same mark is just part of the name.", lines: [], panel: panel([x("u:f_act := { n -> n <= 1 ? 1; n * u:f_act n - 1 }"), x("'u:f_act e_ach 1 2 3 4 5"), r("'u:f_act e_ach 1 2 3 4 5"), x("e_mpty?", "a name")], [[0], [0], [0], [1, 2], [3]]) },
  { id: "ascii", seconds: 24, heading: "10. Typed as ASCII", narration: "You type all of this on an ordinary keyboard, with no special keys. An underscore after the first letter makes the underline. A caret makes the small number above. Two square brackets make the box. The editor draws the rest.", lines: [], panel: panel([o("u:s_quare", "typed"), x("u:s_quare", "drawn"), o("u:l_ife^4", "typed"), x("u:l_ife^4", "drawn"), o("[]R_EAD", "typed"), x("[]R_EAD", "drawn")], [[0, 2, 4], [0, 1], [2, 3], [4, 5], [1, 3, 5]]) },
  { id: "trains", seconds: 20, heading: "11. Trains", narration: "Square brackets build a train, functions joined with no argument named. We met them last time. Two functions run one after the other. Three make a fork, so the sum divided by the count is the mean.", lines: [], panel: panel([x("[n_eg a_bs] -3 4"), r("[n_eg a_bs] -3 4"), x("['+ r_/ / t_ally] 1 2 3 4"), r("['+ r_/ / t_ally] 1 2 3 4")], [[0, 1, 2, 3], [0, 1, 2, 3], [0, 1], [2, 3]]) },
  // research2 Video 08, scene 5: the live editor (X_eTaL README: the live demo)
  { id: "live", seconds: 18, heading: "Try it in your browser", narration: `The page in your browser shows all three views at once. The {ASCII|ass key} you type, the program as drawn, and the type of every line below. You can run it there, with nothing to install.`, lines: [], images: ["../X_eTaL/images/live-demo.png"] },
  // research2 Video 08, scene 6: a reading challenge
  { id: "challenge", seconds: 18, heading: "A reading challenge", narration: "Before moving on, {read|reed} this line. Find the value, the function from this program, and the function from a library. The marks tell you, with no keywords.", lines: [], panel: panel([x("u:d_ouble e_ach c:K_ x"), o("a value, your function, a library function?")], [[0], [0, 1], [0, 1]]) },
  { id: "next", seconds: 12, heading: "Next time: bindings, values and immutability", narration: "Next time, bindings and values. What a name points to, and what can change.", lines: [], slide: { type: "points", steps: [0, 1], items: [{ text: "Episode 8", sub: "bindings, values and immutability" }, { text: "A name and its value", sub: "what can change" }] } },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, open the syntax poster. Pick three panels, and type each sample in your browser. The links are in the description.", lines: ["open the syntax poster", "type three of its samples in the live page", "links in the description"] },
  S("cta"), S("close"),
];
const { scenes: _, youtube, poster, ...h } = l;
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/minstrel-road.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "al-07-reading", title: "Reading and writing X_eTaL", summary: "Array languages, episode 7: the X_eTaL syntax poster, panel by panel. Function or value, where a name came from, imports, definitions, applying or passing a function, axes, power, lambdas, system names, the guard, what you type for each, and trains; every sample drawn and run.", order: 106, brand: "Array Languages: episode 7", scenes };
writeFileSync("lessons/al-07-reading/lesson.json", JSON.stringify(lesson, null, 2) + "\n");
