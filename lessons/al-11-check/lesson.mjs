// lessons/al-11-check/lesson.json from this file: node lessons/al-11-check/lesson.mjs (from the repository root).
// Episode 11, Check it: types and lints (docs/array-languages-video-series-plan.md row 11; the blog draft
// Array Languages #31). xetal type infers every type (a type names the element type, not the shape: lang-choices
// T7); a type error stops the program before it runs (nothing printed), with its place, expected, found and a help
// line; shapes are checked when it runs, and the shape lint finds a sure mismatch first; xetal lint: 35 lints in six
// groups, a finding each for shape-mismatch, unused-binding, missing-bang and redundant-lambda; --explain, --fix,
// the levels (-D makes a finding an error), # lint: allow. Episode 10 previewed it. Ends with a preview of episode 12
// (the author, 2026-12-07): eager by default, a ~ parameter for your own if, a macro that binds it (x:w_ith<).
// Every X_eTaL line is drawn ({ xtl }); every type, result, error and finding is what the pinned bin/xetal prints
// (X_eTaL dec771ee), never typed.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
const dir = mkdtempSync(tmpdir() + "/al11-");
const bin = process.cwd() + "/bin/xetal";
const xetal = (args) => execFileSync(bin, args, { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
// a run of FILE (its source written first): stdout, stderr and the exit status, as the pinned xetal gives them
const sh = (file, src, args) => { writeFileSync(dir + "/" + file, src + "\n"); const p = spawnSync(bin, args ?? ["--box", "run", file], { cwd: dir, encoding: "utf8" }); return { out: p.stdout.replace(/\n+$/, ""), err: p.stderr.replace(/\n+$/, ""), status: p.status }; };
const out = (src) => { const p = sh("b.xtl", src); if (p.status !== 0) throw new Error(`${src}: ${p.err}`); return p.out; };
const x = (s, label) => ({ xtl: s, ...(label ? { label } : {}) }), o = (s, label) => ({ code: s, ...(label ? { label } : {}) });
const r = (src) => ({ box: out(src), label: "" });                 // a result, as the pinned xetal prints it
// several results side by side
const rr = (...srcs) => ({ box: srcs.map((e) => out(e)).join("    "), label: "" });
const box = (text, label) => ({ box: text, label: label ?? "" });  // printed text, drawn as it is
const panel = (lines, focus) => ({ type: "code", lines, focus });
// printed text wrapped to fit a panel (code is never shrunk): a line longer than W breaks at its last space
// before W, the rest indented under it; only words move, nothing is reworded
const W = 50;
const wrap = (text, w = W) => text.split("\n").flatMap((line) => { const ind = line.match(/^\s*/)[0] + "    "; const rows = []; let rest = line; while ([...rest].length > w) { const cut = rest.lastIndexOf(" ", w); if (cut <= ind.length) break; rows.push(rest.slice(0, cut)); rest = ind + rest.slice(cut + 1); } rows.push(rest); return rows; }).join("\n");
const X_ = "{X_eTaL|@xtl}";
const l = JSON.parse(readFileSync("lessons/al-02-loops/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);

// xetal type: the types of a small program, each line as printed
const mean = "u:m_ean := ['+ r_/ / t_ally]", dbl = "u:d_ouble := { _r * 2 }", last = "u:l_ast := [f_irst r_ev]";
const pow = "u:p_ow := { b e -> b ^ e }", cnt = "u:c_ount := { '+ r_/ _l = _r }", v = "v := 3 1 4 1 5", seven = "n := 7";
const typed = sh("t.xtl", [mean, dbl, last, pow, cnt, v, seven].join("\n"), ["type", "t.xtl"]);
if (typed.status !== 0) throw new Error("type: " + typed.err);
const typeOf = (name) => { const t = typed.out.split("\n").find((s) => s.startsWith(name + " : ")); if (!t) throw new Error("type: no " + name); return t; };

// a type error before the program runs: nothing printed, the error in full
const half = "u:h_alf := { _r / 2 }", start = 'p_rint! "start"', bad = 'u:h_alf "ten"';
const halfRun = sh("half.xtl", [half, start, bad].join("\n"));
if (halfRun.status === 0 || halfRun.out !== "" || !halfRun.err.startsWith("error[type-mismatch]")) throw new Error("half: " + JSON.stringify(halfRun));
// a function passed without its quote (docs/literate/type-errors.org), and with it
const noQuote = sh("quote.xtl", `${dbl}\nu:d_ouble e_ach 1 2 3`);
if (noQuote.status === 0) throw new Error("quote: ran");

// shapes are not in a type: the type check passes, the run fails; the shape lint finds it first
const twoThree = "1 2 + 1 2 3";
const shapeType = sh("s.xtl", twoThree, ["type", "s.xtl"]), shapeRun = sh("s.xtl", twoThree);
if (shapeType.status !== 0 || shapeRun.status === 0) throw new Error("shape: " + shapeType.err + shapeRun.out);
const shapeErr = shapeRun.err.split("\n")[0];

// lints: a finding as printed, its first line split where it says where it is
const lint = (file, src, args) => { const p = sh(file, src, ["lint", ...(args ?? []), file]); return { ...p, first: p.err.split("\n")[0], lines: p.err.split("\n") }; };
const finding = (f) => { const m = f.first.match(/^(\w+\[[a-z-]+\]): (.*) at (\S+)$/); if (!m) throw new Error("finding: " + f.first); return [o(m[1]), box(wrap(m[2]))]; };
const lShape = lint("shape.xtl", twoThree), lUnused = lint("pick.xtl", "u:f_irstOf := { x y -> x }"), lBang = lint("say.xtl", "u:s_ay := { x -> p_rint! x }");
const lam = "'{ x -> n_eg x } e_ach 1 2 3", lLam = lint("lam.xtl", lam);
for (const [f, code] of [[lShape, "shape-mismatch"], [lUnused, "unused-binding"], [lBang, "missing-bang"], [lLam, "redundant-lambda"]]) if (!f.first.startsWith(`warning[${code}]`)) throw new Error("lint: " + f.first);
const groupNote = lLam.lines[1].trim();
const list = xetal(["lint", "--list"]).split("\n").slice(1).filter((s) => s.trim()).map((s) => s.split(/\s+/));
const count = (k, v) => list.filter((c) => c[k] === v).length;
const groups = ["correctness", "suspicious", "style", "complexity", "pedantic", "deprecated"];
if (list.length !== 35 || groups.reduce((a, g) => a + count(1, g), 0) !== 35) throw new Error("lint --list: " + list.length);
const explained = xetal(["lint", "--explain", "redundant-lambda"]).split("\n").filter((s) => s.trim());
const what = explained.find((s) => s.startsWith("What it does:")), why = explained.find((s) => s.startsWith("Why:"));
// --fix refuses a file git cannot restore: fix a committed copy in a scratch repository
const fixDir = mkdtempSync(tmpdir() + "/al11fix-"), git = (...a) => execFileSync("git", ["-c", "user.name=lesson", "-c", "user.email=lesson@example.invalid", ...a], { cwd: fixDir, stdio: "ignore" });
writeFileSync(fixDir + "/lam.xtl", lam + "\n"); git("init", "-q"); git("add", "lam.xtl"); git("commit", "-qm", "lam");
const fixRun = spawnSync(bin, ["lint", "--fix", "lam.xtl"], { cwd: fixDir, encoding: "utf8" }), fixedSay = (fixRun.stdout + fixRun.stderr).trim().split("\n")[0], fixed = readFileSync(fixDir + "/lam.xtl", "utf8").trim();
if (!fixedSay.startsWith("fixed 1") || fixed !== "'n_eg e_ach 1 2 3") throw new Error("fix: " + fixedSay + " / " + fixed);
// a level: -D style makes the finding an error, and the command fails
const lDeny = lint("say.xtl", "u:s_ay := { x -> p_rint! x }", ["-D", "style"]);
if (lDeny.status === 0 || !lDeny.first.startsWith("error[missing-bang]")) throw new Error("deny: " + lDeny.first);
const deniedLast = lDeny.lines.find((s) => s.startsWith("error[lint-denied]"));
// # lint: allow, for a global that changes on purpose
const lGlobal = lint("g.xtl", "n! := 0"), lAllowed = lint("g.xtl", "# lint: allow global-mutable\nn! := 0");
if (!lGlobal.first.startsWith("warning[global-mutable]") || lAllowed.err !== "") throw new Error("allow: " + lGlobal.first + " / " + lAllowed.err);

// the preview of episode 12: eager and lazy arguments, and a macro that binds it; each run here
const eager = "u:e_ager := { c a b -> c ? a ; b }", lazy = "u:l_azy := { c ~a ~b -> c ? a ; b }";
const eagerCall = '(1 u:e_ager p_rint! "then")_ p_rint! "else"', lazyCall = '(1 u:l_azy p_rint! "then")_ p_rint! "else"';
const useM = '"x:" u_se< "Macros"', withIt = 'c"3 + 4" x:w_ith< c"it * it"';
// printed plainly (--box would box each printed line)
const plain = (src) => { const p = sh("p.xtl", src, ["run", "p.xtl"]); if (p.status !== 0) throw new Error(src + ": " + p.err); return p.out; };
const eagerOut = plain(`${eager}\n${eagerCall}`), lazyOut = plain(`${lazy}\n${lazyCall}`), withOut = plain(`${useM}\n${withIt}`);
if (eagerOut !== "then\nelse\nthen" || lazyOut !== "then\nthen" || withOut !== "49") throw new Error("preview: " + [eagerOut, lazyOut, withOut].join(" / "));

const scenes = [
  { id: "title", seconds: 8, heading: "Check it", lines: ["Types and lints, before it runs"] },
  { id: "recap", seconds: 14, heading: "Last time", narration: "Last time, we joined functions together. Pipelines, compose, and trains. Today, we check a program, before it runs.", lines: [], slide: { type: "points", steps: [1, 2, 3], items: [{ text: "Last time", sub: "pipelines, compose, trains" }, { text: "Joined functions together" }, { text: "Today", sub: "check it, before it runs" }] } },
  { id: "break-types", seconds: 5, heading: "Types", lines: [], slide: { type: "points", items: [{ text: "Types, inferred", sub: "xetal type" }, { text: "A type error", sub: "before it runs" }, { text: "Shapes", sub: "when it runs" }] } },
  // xetal type: no annotation anywhere; every type worked out from how the function is used
  { id: "types", seconds: 22, heading: "Types, inferred", narration: `${X_} has static types, but you never write one. Type works out the type of every function, from how it is used. The mean takes integers, and gives a float, because dividing does.`, lines: [], panel: panel([x(mean), x(dbl), x(last), o("xetal type t.xtl"), o(typeOf("u:m_ean")), o(typeOf("u:d_ouble")), o(typeOf("u:l_ast"))], [[0, 1, 2], [3, 4, 5, 6], [0, 4]]) },
  // a type variable lets one function be used at several types; its constraint (Num a) is what the checker enforces
  { id: "type-vars", seconds: 24, heading: "A type variable", narration: "The letter a is a type variable. It stands for any type, so one function works on many. The rule before the double arrow says a must be a number. So double takes an integer, or a float. Last has no such rule. It takes numbers, or text.", lines: [], panel: panel([o(typeOf("u:d_ouble")), x("u:d_ouble 3"), x("u:d_ouble 1.5"), rr(`${dbl}\nu:d_ouble 3`, `${dbl}\nu:d_ouble 1.5`), o(typeOf("u:l_ast")), x("u:l_ast 3 1 4"), x("u:l_ast \"hello\""), rr(`${last}\nu:l_ast 3 1 4`, `${last}\nu:l_ast "hello"`)], [[0], [0], [0], [0, 1, 2, 3], [4], [4, 5, 6, 7]]) },
  // lang-choices T7: array types are rank-erased, a type names the element type
  { id: "type-shape", seconds: 16, heading: "A type names the item", narration: "A type names the kind of item, not the shape. A list of numbers, and one number, are both integers.", lines: [], panel: panel([x(v), o(typeOf("v")), x(seven), o(typeOf("n"))], [[0, 1, 2, 3], [0, 1, 2, 3]]) },
  { id: "type-error", seconds: 14, heading: "A type error, before it runs", narration: "But give half some text, and the program is refused. Start is never printed.", lines: [], panel: panel([x(half), x(start), x(bad), o("xetal run half.xtl"), o(halfRun.err.split("\n")[0])], [[0, 1, 2], [1, 3, 4]]) },
  { id: "read-error", seconds: 16, heading: "Reading the error", narration: "The error says where, what was expected, and what was found. And a hint says what to write instead.", lines: [], panel: panel([o("xetal run half.xtl"), box(wrap(halfRun.err))], [[1], [1]]) },
  { id: "type-quote", seconds: 18, heading: "A missing quote", narration: "Forget the quote on a function, and each gets a number, where it wants a function. The note shows the type of each. The hint asks the right question.", lines: [], panel: panel([x(dbl), x("u:d_ouble e_ach 1 2 3"), o("xetal run quote.xtl"), box(wrap(noQuote.err))], [[0, 1, 2, 3], [3], [3]]) },
  { id: "shape-run", seconds: 18, heading: "Shapes, when it runs", narration: "Shapes are not in the type. So two numbers plus three numbers passes the type check. It fails when it runs.", lines: [], panel: panel([x(twoThree), o("xetal type"), o(shapeType.out), o("xetal run"), o(shapeErr)], [[0], [0, 1, 2], [0, 3, 4]]) },
  { id: "break-lints", seconds: 5, heading: "Lints", lines: [], slide: { type: "points", items: [{ text: "Code that works", sub: "but could be better" }, { text: "Explain", sub: "why" }, { text: "Fix", sub: "rewrite it for you" }, { text: "Allow", sub: "where it is meant" }] } },
  { id: "lint-groups", seconds: 22, heading: "Thirty-five checks, six groups", narration: "A type error stops a program. A lint does not. It finds code that works, but could be better. There are thirty five checks, in six groups. Correctness, suspicious, style, complexity, pedantic, and deprecated.", lines: [], slide: { type: "points", steps: [0, 0, 0, 6], items: groups.map((g) => ({ text: g[0].toUpperCase() + g.slice(1), sub: `${count(1, g)} lint${count(1, g) === 1 ? "" : "s"}` })) } },
  { id: "lint-shape", seconds: 16, heading: "A shape, found first", narration: "One lint follows shapes. It finds the same mistake, before the program runs.", lines: [], panel: panel([x(twoThree), o("xetal lint shape.xtl"), ...finding(lShape)], [[0], [0, 1, 2, 3]]) },
  { id: "lint-unused", seconds: 14, heading: "Never used", narration: "This parameter is never used. Lint says so, and how to mark one on purpose.", lines: [], panel: panel([x("u:f_irstOf := { x y -> x }"), o("xetal lint pick.xtl"), ...finding(lUnused)], [[0], [0, 1, 2, 3]]) },
  { id: "lint-bang", seconds: 16, heading: "An effect, unmarked", narration: "A function that prints has an effect. Its name should end in a bang, and lint gives the name to use.", lines: [], panel: panel([x("u:s_ay := { x -> p_rint! x }"), o("xetal lint say.xtl"), ...finding(lBang)], [[0], [0, 1, 2, 3]]) },
  { id: "lint-lambda", seconds: 16, heading: "A lambda it does not need", narration: "This lambda only passes its argument to negate. The quoted name says the same thing.", lines: [], panel: panel([x(lam), o("xetal lint lam.xtl"), ...finding(lLam), o(groupNote)], [[0], [0, 1, 2, 3], [2, 4]]) },
  { id: "explain", seconds: 16, heading: "Every lint explains itself", narration: "Every lint explains itself. What it does, and why.", lines: [], panel: panel([o("xetal lint --explain redundant-lambda"), o(explained[0]), box(wrap(what)), box(wrap(why))], [[0, 1], [2], [3]]) },
  { id: "fix", seconds: 14, heading: "A fix", narration: "Many can fix the code for you. The lambda becomes the quoted name.", lines: [], panel: panel([x(lam), o("xetal lint --fix lam.xtl"), o(fixedSay), x(fixed)], [[0, 1, 2], [0, 3]]) },
  { id: "levels", seconds: 18, heading: "Warn, allow, deny", narration: "Each lint has a level. Most give a warning. Pedantic ones are allowed, until you ask for them. Deny makes a finding an error, and the command fails.", lines: [], panel: panel([o("xetal lint -D style say.xtl"), box(wrap(lDeny.first.replace(/ at \S+$/, ""))), o(deniedLast)], [[], [], [], [0, 1, 2]]) },
  { id: "allow", seconds: 16, heading: "On purpose", narration: "Sometimes, the code is written that way on purpose. A note in the code allows one lint, on the line below it.", lines: [], panel: panel([x("n! := 0"), o(lGlobal.first.replace(/: .*$/, "")), x("# lint: allow global-mutable"), x("n! := 0"), o("xetal lint g.xtl", "nothing reported")], [[0, 1], [2, 3, 4]]) },
  { id: "summary", seconds: 22, heading: "In short", narration: "To sum up. Type works out every type, so you never write one. A type error stops the program before it runs. Shapes are checked when it runs. And lint finds code that could be better, explains it, and often fixes it.", lines: [], slide: { type: "points", steps: [0, 1, 2, 3, 4], items: [{ text: "Types, inferred", sub: "xetal type" }, { text: "A type error", sub: "before it runs" }, { text: "Shapes", sub: "when it runs" }, { text: "Lints", sub: "explain, fix, allow" }] } },
  { id: "next", seconds: 12, heading: "Next time: eager and lazy", narration: "Next time, when arguments are worked out. Eager, and lazy.", lines: [], slide: { type: "points", steps: [1, 2], items: [{ text: "Episode 12", sub: "eager by default, lazy on request" }, { text: "And macros that say it" }] } },
  // the preview of episode 12: shown and named, not explained; each run by the pinned xetal
  { id: "next-eager", seconds: 8, atLeast: 6, heading: "Eager", narration: "An argument is worked out before the call. Both branches print.", lines: [], panel: panel([x(eager), x(eagerCall), box(eagerOut)], [[0, 1, 2]]) },
  { id: "next-lazy", seconds: 8, atLeast: 6, heading: "Lazy, on request", narration: "A tilde makes an argument lazy. This time, only the chosen branch prints.", lines: [], panel: panel([x(lazy), x(lazyCall), box(lazyOut)], [[0, 1, 2]]) },
  { id: "next-it", seconds: 8, atLeast: 6, heading: "A macro that says it", narration: "And a macro that gives a name to your code.", lines: [], panel: panel([x(useM), x(withIt), box(withOut)], [[0, 1, 2]]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, run lint on a program of your own. Then ask one lint to explain itself. The links are in the description.", lines: ["lint a program of your own", "ask one lint to explain itself", "links in the description"] },
  S("cta"), S("close"),
];
const { scenes: _, youtube, poster, ...h } = l;
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/game-music/puzzle-A.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "al-11-check", title: "Check it: types and lints", summary: "Array languages, episode 11: checking an X_eTaL program before it runs. xetal type infers every type, and a type names the item, not the shape; a type error stops the program before anything runs, with its place, what was expected and found, and a hint; shapes are checked when it runs, and a lint finds a sure mismatch first. xetal lint: thirty-five lints in six groups, each explained, many fixed for you, a level for each, and a comment that allows one where it is meant.", order: 110, poster: 2250, youtube: "VHs4elhPJB4", published: "2026-12-08", brand: "Array Languages: episode 11", scenes };
writeFileSync("lessons/al-11-check/lesson.json", JSON.stringify(lesson, null, 2) + "\n");
