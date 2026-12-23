// lessons/al-12-eager-lazy/lesson.json from this file: node lessons/al-12-eager-lazy/lesson.mjs (from the repository root).
// Episode 12, Eager by default, lazy on request, and macros that say it (the author, 2026-12-07; source: the blog
// draft Rabbit-hole #10, rabbit-hole-eager-lazy-anaphora.md). X_eTaL evaluates the function, then its arguments right
// to left (lang-choices E4); a ~ parameter is call-by-need (E1): your own if, an argument never used is never worked
// out, one used twice is worked out once; laziness is not in the type (E2); the Y combinator with a lazy self (E3);
// a guard evaluates only its result (G1), and the system macro i_f< writes one (MC14). Other languages, as the draft
// sets them out (most eager; the array languages choose a function and call only it; a Lisp macro gets code; Haskell
// lazy by default). Anaphora: Common Lisp aif (On Lisp), X_eTaL x:w_ith< with ## binds: it (MC30), shadows-anaphor,
// and a macro asking for a fresh name ([]G_ENSYM: x:t_wice<). Episode 11 previewed it. Ends with a preview of
// episode 13, Read and understand it. Every X_eTaL line is drawn ({ xtl }); every result, type, expansion and error is
// what the pinned bin/xetal prints (X_eTaL dec771ee), never typed.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
const dir = mkdtempSync(tmpdir() + "/al12-");
const bin = process.cwd() + "/bin/xetal";
const sh = (file, src, args) => { writeFileSync(dir + "/" + file, src + "\n"); const p = spawnSync(bin, args ?? ["run", file], { cwd: dir, encoding: "utf8" }); return { out: p.stdout.replace(/\n+$/, ""), err: p.stderr.replace(/\n+$/, ""), status: p.status }; };
// what a program prints, plainly (every printed line and the last value), as the pinned xetal runs it
const run = (src) => { const p = sh("p.xtl", src); if (p.status !== 0) throw new Error(`${src}: ${p.err}`); return p.out; };
const fails = (src, code) => { const p = sh("e.xtl", src); if (p.status === 0 || !p.err.startsWith(`error[${code}]`)) throw new Error(`${src}: expected ${code}, got ${p.err || p.out}`); return p.err.split("\n")[0]; };
const x = (s, label) => ({ xtl: s, ...(label ? { label } : {}) }), o = (s, label) => ({ code: s, ...(label ? { label } : {}) });
const box = (text, label) => ({ box: text, label: label ?? "" });
const panel = (lines, focus) => ({ type: "code", lines, focus });
const W = 50;
const wrap = (text, w = W) => text.split("\n").flatMap((line) => { const ind = line.match(/^\s*/)[0] + "    "; const rows = []; let rest = line; while ([...rest].length > w) { const cut = rest.lastIndexOf(" ", w); if (cut <= ind.length) break; rows.push(rest.slice(0, cut)); rest = ind + rest.slice(cut + 1); } rows.push(rest); return rows; }).join("\n");
const X_ = "{X_eTaL|@xtl}", APL = "{APL|@apl}";
const l = JSON.parse(readFileSync("lessons/al-02-loops/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);
const check = (got, want, what) => { if (got !== want) throw new Error(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); return got; };

// eager: the function first, then its arguments right to left
const order = "_ := (p_rint! 1) + p_rint! 2", orderOut = check(run(order), "2\n1", "order");
// your own if: the same function with and without tildes
const eager = "u:e_ager := { c a b -> c ? a ; b }", lazy = "u:l_azy := { c ~a ~b -> c ? a ; b }";
const eagerCall = '(1 u:e_ager p_rint! "then")_ p_rint! "else"', lazyCall = '(1 u:l_azy p_rint! "then")_ p_rint! "else"';
const eagerOut = check(run(`${eager}\n${eagerCall}`), "then\nelse\nthen", "eager"), lazyOut = check(run(`${lazy}\n${lazyCall}`), "then\nthen", "lazy");
// never used, never worked out; used twice, worked out once
const keep = "u:k_eep := { a ~_u -> a }", keepCall = '7 u:k_eep p_rint! "never"', keepOut = check(run(`${keep}\n${keepCall}`), "7", "keep");
const twice = "u:t_wice := { ~x -> x + x }", twiceCall = "u:t_wice p_rint! 21", twiceOut = check(run(`${twice}\n${twiceCall}`), "21\n42", "twice");
// laziness is not in the type
const types = sh("ty.xtl", `${eager}\n${lazy}`, ["type", "ty.xtl"]).out.split("\n");
if (types.length !== 2 || types[0].replace(/^\S+/, "") !== types[1].replace(/^\S+/, "")) throw new Error("types: " + types.join(" / "));
// the Y combinator, in its textbook shape, with a lazy self; without the tilde it never stops
const Y = "u:Y_ := { f_ -> f_ u:Y_ 'f_ }", F = "u:F_ := { ~s_elf n -> n <= 1 ? 1 ; n * s_elf n - 1 }", Fe = "u:F_ := { s_elf n -> n <= 1 ? 1 ; n * s_elf n - 1 }", Ycall = "(u:Y_ 'u:F_)_ 5";
const yOut = check(run(`${Y}\n${F}\n${Ycall}`), "120", "Y"), yErr = fails(`${Y}\n${Fe}\n${Ycall}`, "stack-overflow");
// a guard evaluates only its result; the system macro i_f< writes one
const ifm = '"1 > 0" i_f< "p_rint! \\"then\\"; p_rint! \\"else\\""', ifOut = check(run(ifm), "then\nthen", "if");
const ifExp = sh("i.xtl", ifm, ["expand", "i.xtl"]).out.trim();
if (!ifExp.includes("?")) throw new Error("if expand: " + ifExp);

// anaphora: x:w_ith< binds it for your text, and says so; x:t_wice< asks for a fresh name of its own
const useM = '"x:" u_se< "Macros"', withIt = 'c"3 + 4" x:w_ith< c"it * it"', withOut = check(run(`${useM}\n${withIt}`), "49", "with");
const t5 = "t := 5", twiceM = '@ x:t_wice< c"t + 1"', twiceMOut = check(run(`${useM}\n${t5}\n${twiceM}`), "12", "twice<");
const expanded = sh("m.xtl", `${useM}\n${withIt}\n${t5}\n${twiceM}`, ["expand", "m.xtl"]).out.split("\n");
const withExp = expanded.find((s) => s.includes("it := ")), twiceExp = expanded.find((s) => s.includes("g1:t"));
if (!withExp || !twiceExp) throw new Error("expand: " + expanded.join(" / "));
const macros = readFileSync("work/xetal/lib/Macros.xtlm", "utf8").split("\n"), at = macros.findIndex((s) => s.startsWith("m:w_ith< :="));
const doc = macros.slice(0, at).reverse(); const top = doc.findIndex((s) => !s.startsWith("##"));
const withDoc = doc.slice(0, top).reverse().filter((s) => !s.startsWith("## >>") && !/^## \d/.test(s));
if (!withDoc.includes("## binds: it")) throw new Error("binds: " + withDoc.join(" / "));
const shadow = fails(`${useM}\nc"3 + 4" x:w_ith< c"it := 1; it"`, "shadows-anaphor").replace(/ \(## binds: it\)/, "");

// the preview of episode 13: shown and named, not explained
const fmtSrc = "2 3 r_eshape r_ange 6 c_at 7", fmtOut = sh("f.xtl", "", ["fmt", "-e", fmtSrc]).out;
const boxSrc = "2 3 r_eshape r_ange 6", boxOut = sh("bx.xtl", boxSrc, ["--box", "run", "bx.xtl"]).out;

// Common Lisp aif (On Lisp), run by SBCL: its printed output, never typed
const aifDef = ["(defmacro aif (test then &optional else)", "  `(let ((it ,test))", "     (if it ,then ,else)))"], aifSet = "(setf (gethash 'answer table) 42)", aifUse = ["(aif (gethash 'answer table)", "     (format t \"found ~a\" it)", "     (format t \"missing\"))"];
writeFileSync(dir + "/aif.lisp", [...aifDef, "(defvar table (make-hash-table))", aifSet, ...aifUse, "(terpri)"].join("\n") + "\n");
const sbcl = spawnSync("sbcl", ["--script", "aif.lisp"], { cwd: dir, encoding: "utf8" }), aifOut = check(sbcl.stdout.trim(), "found 42", "sbcl aif");
const sbclVersion = spawnSync("sbcl", ["--version"], { encoding: "utf8" }).stdout.trim();

const scenes = [
  { id: "title", seconds: 8, heading: "Eager and lazy", lines: ["And macros that say it"] },
  { id: "recap", seconds: 14, heading: "Last time", narration: "Last time, we checked a program before it runs. Types, and lint checks. Today, when the arguments of a function are worked out.", lines: [], slide: { type: "points", steps: [1, 2, 3], items: [{ text: "Last time", sub: "check it before it runs" }, { text: "Types and lints" }, { text: "Today", sub: "when are arguments worked out?" }] } },
  { id: "break-1", seconds: 5, heading: "Eager and lazy", lines: [], slide: { type: "points", items: [{ text: "Eager", sub: "by default" }, { text: "Lazy", sub: "on request, with a tilde" }, { text: "Other languages", sub: "how each one chooses" }, { text: "Macros that say it", sub: "anaphora" }] } },
  // lang-choices E4: the function first, then its arguments, right to left
  { id: "order", seconds: 18, heading: "Eager, right to left", narration: `${X_} is eager. Before a call, its arguments are worked out. Right to left, as in ${APL}. So two prints first, then one.`, lines: [], panel: panel([x(order), box(orderOut)], [[0], [0], [0], [0, 1]]) },
  { id: "eager-if", seconds: 20, heading: "An if, as a function", narration: "Here is an if, written as a function. It takes a condition, and two branches. Both branches are worked out, before it chooses. So then and else both print.", lines: [], panel: panel([x(eager), x(eagerCall), box(eagerOut)], [[0], [0], [1], [1, 2]]) },
  // lang-choices E1: a ~ parameter is evaluated on first use in the body, then remembered (call-by-need)
  { id: "lazy-if", seconds: 20, heading: "Lazy, with a tilde", narration: "A tilde before a parameter makes it lazy. Its argument waits, until the body uses it. This time, only the chosen branch prints.", lines: [], panel: panel([x(lazy), x(lazyCall), box(lazyOut)], [[0], [0], [1, 2]]) },
  { id: "never-once", seconds: 22, heading: "Never, or once", narration: "An argument that is never used, is never worked out. So never is not printed. One that is used twice, is worked out once, and remembered. So twenty one prints once.", lines: [], panel: panel([x(keep), x(keepCall), box(keepOut), x(twice), x(twiceCall), box(twiceOut)], [[0, 1, 2], [0, 1, 2], [3, 4, 5], [3, 4, 5]]) },
  // lang-choices E2: laziness belongs to the function value at run time, not to its type
  { id: "same-type", seconds: 18, heading: "Not in the type", narration: "The two functions have the same type. The tilde is not part of it. The tilde belongs to the function, when it runs. That is why the function is worked out first.", lines: [], panel: panel([o("xetal type"), ...types.map((t) => o(t))], [[0, 1, 2], [1, 2], [], []]) },
  // lang-choices E3: Y in its textbook shape, with a lazy self parameter (Rabbit-hole #6)
  { id: "y", seconds: 22, heading: "The Y combinator", narration: "The tilde also makes a textbook combinator work. It is called {Y|@y}. With a lazy self, factorial of five is one hundred twenty. Without the tilde, it never stops.", lines: [], panel: panel([x(Y), x(F), x(Ycall), box(yOut), x(Fe), o(yErr)], [[0, 1, 2], [0, 1, 2, 3], [4, 5]]) },
  // lang-choices G1 and MC14: a guard evaluates only the result it returns; i_f< expands to a guard
  { id: "guard", seconds: 20, heading: "A guard, and a macro", narration: "A guard already works this way. Only the result it returns is worked out. A system macro writes such a guard for you, before the program runs.", lines: [], panel: panel([x(ifm), box(ifOut), o("xetal expand", "expanded"), x(ifExp)], [[0, 1], [0, 1], [2, 3]]) },
  // the blog draft's tables: every language there but Haskell evaluates a function's arguments before the call
  { id: "break-2", seconds: 5, heading: "Other languages", lines: [], slide: { type: "points", items: [{ text: "Eager", sub: "almost every language" }, { text: "The array languages", sub: "choose a function, then call it" }, { text: "The Lisps", sub: "a macro gets the code" }, { text: "Haskell", sub: "lazy by default" }] } },
  { id: "eager-langs", seconds: 22, heading: "Most languages are eager", narration: `Most languages are eager. ${APL}, {J|Jay}, {K|Kay}, {BQN|@bqn}, Rust, and {JavaScript|@javascript} all work out every argument first. Each still has a few forms that do not. A conditional, at least.`, lines: [], slide: { type: "points", steps: [0, 1, 1, 2], items: [{ text: "Eager", sub: "APL, J, K, BQN, Rust, JavaScript, X_eTaL" }, { text: "Built-in forms that wait", sub: "a conditional, and, or" }] } },
  { id: "families", seconds: 26, heading: "Two ways around it", narration: "The array languages choose a function, and then call only that one. The Lisps use macros. A Lisp macro gets the code of its arguments, not their values. Haskell starts from the other end. It is lazy by default, with ways back to eager.", lines: [], slide: { type: "points", steps: [1, 2, 2, 3, 3], items: [{ text: "The array languages", sub: "choose a function, call only it" }, { text: "The Lisps", sub: "a macro gets the code, not the value" }, { text: "Haskell", sub: "lazy by default, ways back to eager" }] } },
  { id: "break-3", seconds: 5, heading: "Macros that say it", lines: [], slide: { type: "points", items: [{ text: "An anaphor", sub: "a word that refers back" }, { text: "With", sub: "binds it for your text" }, { text: "Declared", sub: "binds: it" }, { text: "Your own names", sub: "kept apart" }] } },
  // Paul Graham, On Lisp: aif, run here by SBCL (its output as printed)
  { id: "aif", seconds: 22, heading: "An anaphor", narration: "An anaphor is a word that refers back, as it does in English. In Common Lisp, a classic macro is an if. It binds the word it, to the value of its test. The branches can then use it.", lines: [], panel: panel([o(aifDef[0], "Common Lisp"), o(aifDef[1]), o(aifDef[2]), o(aifSet, "use"), o(aifUse[0]), o(aifUse[1]), o(aifUse[2]), box(aifOut, sbclVersion)], [[], [0, 1, 2], [0, 1, 2], [3, 4, 5, 6, 7]]) },
  { id: "with", seconds: 20, heading: "With, in X_eTaL", narration: `${X_} has one too, in its macros library. This macro binds it, to the value on its left. Expand shows the code it wrote.`, lines: [], panel: panel([x(useM), x(withIt), box(withOut), o("xetal expand", "expanded"), x(withExp)], [[0, 1, 2], [0, 1, 2], [3, 4]]) },
  // lang-choices MC30: a name a macro binds for your text is declared with ## binds:, and your text cannot bind it again
  { id: "binds", seconds: 22, heading: "Declared", narration: "The macro says so, in its documentation. Binds, it. So your text cannot use it as a name of its own. It is refused, instead of quietly meaning something else.", lines: [], panel: panel([box(wrap(withDoc.join("\n").replace(/\n## (?!binds|takes)/g, " "))), x('c"3 + 4" x:w_ith< c"it := 1; it"'), box(wrap(shadow))], [[0], [0], [1, 2], [1, 2]]) },
  { id: "gensym", seconds: 22, heading: "A name of its own", narration: "A macro that wants a private name asks for a fresh one. Twice uses a {t|@t} of its own. Expand shows it renamed, so your {t|@t} is untouched.", lines: [], panel: panel([x(useM), x(t5), x(twiceM), box(twiceMOut), o("xetal expand", "expanded"), x(twiceExp)], [[0, 1, 2, 3], [4, 5], [1, 4, 5]]) },
  { id: "summary", seconds: 22, heading: "In short", narration: "To sum up. Arguments are worked out first, right to left. A tilde makes a parameter lazy. It is worked out on first use, and only once. And a macro may bind it for your code, as long as it says so.", lines: [], slide: { type: "points", steps: [0, 1, 2, 2, 3], items: [{ text: "Eager", sub: "right to left, before the call" }, { text: "Lazy", sub: "a tilde: on first use, once" }, { text: "Anaphora", sub: "a macro binds it, and says so" }] } },
  { id: "next", seconds: 12, heading: "Next time: read and understand it", narration: "Next time, the tools for reading a program.", lines: [], slide: { type: "points", steps: [1], items: [{ text: "Episode 13", sub: "read and understand it" }, { text: "fmt, box, expand, explore, debug" }] } },
  // the preview of episode 13: shown and named, not explained; each printed by the pinned xetal
  { id: "next-fmt", seconds: 8, atLeast: 6, heading: "The grouping", narration: "Format writes every bracket out.", lines: [], panel: panel([x(fmtSrc), o("xetal fmt"), x(fmtOut)], [[0, 1, 2]]) },
  { id: "next-box", seconds: 8, atLeast: 6, heading: "The shape", narration: "Box draws an array with its shape.", lines: [], panel: panel([x(boxSrc), o("xetal --box run"), box(boxOut)], [[0, 1, 2]]) },
  { id: "next-debug", seconds: 8, atLeast: 6, heading: "Step back", narration: "And a debugger that can step back.", lines: [], slide: { type: "points", items: [{ text: "xetal debug", sub: "step in, over, out, and back" }] } },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, write an if of your own, with tildes. Then take one tilde away, and see what prints. The links are in the description.", lines: ["write an if of your own, with tildes", "take one tilde away, and see what prints", "links in the description"] },
  S("cta"), S("close"),
];
const { scenes: _, youtube, poster, ...h } = l;
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/abercairney-drift.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "al-12-eager-lazy", title: "Eager by default, lazy on request", summary: "Array languages, episode 12: when X_eTaL works out the arguments of a function. Eager by default, right to left; a tilde makes a parameter lazy, worked out on first use and only once, enough for your own if and the textbook Y combinator; laziness is not in the type. How other languages choose: most are eager, the array languages choose a function to call, a Lisp macro gets code, Haskell is lazy. And macros that say it: an anaphor, declared, and a fresh name of a macro's own.", order: 111, poster: 1750, youtube: "iJ-KiYzKKgs", published: "2026-12-09", brand: "Array Languages: episode 12", scenes };
writeFileSync("lessons/al-12-eager-lazy/lesson.json", JSON.stringify(lesson, null, 2) + "\n");
