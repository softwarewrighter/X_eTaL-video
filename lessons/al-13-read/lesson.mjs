// lessons/al-13-read/lesson.json from this file: node lessons/al-13-read/lesson.mjs (from the repository root).
// Episode 13, Read and understand it (the author, 2026-12-04, widened 2026-12-08: every tool for reading a program, at
// the command line and in the browser). One small program, quiz.xtl, goes through every tool: pp, fmt, --box; the
// session (repl), just show, the browser's Notebook, Step and Boxed; type and lint; expand; explore and the browser's
// Explore; debug and the browser's Debug (Back, a watch, Expanded); edit and the browser's Terminal page. Ends with a
// preview of episode 14a, why X_eTaL (the author's words, docs/array-languages-video-series-plan.md). Every X_eTaL line
// is drawn ({ xtl }); every result, type, expansion, tree and error is what the pinned bin/xetal prints (dec771ee); the
// browser's pages are recorded (scripts/capture.mjs) at https://softwarewrighter.github.io/X_eTaL/.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
const dir = mkdtempSync(tmpdir() + "/al13-");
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
const XTL = "{X_eTaL|@xtl}";

// the program: two students (rows), three quizzes (columns); '+ r_/_1 reduces the first axis, a total for each quiz
const prog = ['"x:" u_se< "Macros"', "scores := 2 3 r_eshape 80 92 75 60 88 90", "u:m_ean := { ('+ r_/ _r) / t_ally _r }", "high := scores > 85", "'+ r_/_1 high", 'c"3 + 4" x:w_ith< c"it * it"', "u:m_ean 2 4 9 1"];
const src = prog.join("\n"), P = prog.map((s) => x(s));
const runOut = check(run(src), "0 2 1\n49\n4.0", "run");
const tool = (...args) => { writeFileSync(dir + "/quiz.xtl", src + "\n"); const p = spawnSync(bin, args, { cwd: dir, encoding: "utf8" }); if (p.status !== 0) throw new Error(args.join(" ") + ": " + p.stderr); return p.stdout.replace(/\n+$/, ""); };
const fmtOut = tool("fmt", "quiz.xtl").split("\n")[2];
check(fmtOut, "u:m_ean := { (('+ r_/ _r) / (t_ally _r)) }", "fmt");
const boxOut = tool("--box", "eval", "-e", "2 3 r_eshape 80 92 75 60 88 90");
const types = tool("type", "quiz.xtl").split("\n").slice(0, 3);
check(types[1], "u:m_ean : Int -> Float", "type");
const expandOut = tool("expand", "quiz.xtl").split("\n").find((s) => s.includes("it := "));
check(expandOut, "{ @ -> it := (3 + 4); it * it } @", "expand");
check(spawnSync(bin, ["lint", "quiz.xtl"], { cwd: dir, encoding: "utf8" }).stderr, "", "lint");
// a session: a definition, a use of it, a mistake, and the definition still there
const replP = spawnSync(bin, ["repl"], { input: "x := 3\nx * 1 2 3\ny + 1\nx * x\n", encoding: "utf8" });
check(replP.stdout.trim(), "3 6 9\n9", "repl");
const replErr = replP.stderr.split("\n")[0]; if (!replErr.startsWith("error[undefined-name]")) throw new Error("repl: " + replP.stderr);
// the explorer's tree of the mean: xetal explore --screen, the Tree pane's rows (its frame dropped)
writeFileSync(dir + "/mean.xtl", prog[2] + "\n" + prog[6] + "\n");
const screen = tool("explore", "mean.xtl", "--screen", "--size", "100x30", "--keys", "<Down><End><C-t>").split("\n");
const top = screen.findIndex((s) => s.includes("Tree (Ctrl-T")); if (top < 0) throw new Error("explore: no tree");
const col = [...screen[top]].findIndex((c, i, a) => c === "┌" && a[i + 2] === "T");
const tree = screen.slice(top + 1).map((s) => [...s].slice(col).join("")).filter((s) => s.startsWith("│")).map((s) => s.slice(1).replace(/│\s*$/, "").replace(/\s+$/, "")).filter((s) => s.length);
if (!tree.some((s) => s.includes("4.0"))) throw new Error("explore tree: " + tree.join("\n"));
// the debugger, checked: F10 steps, Shift-F5 goes back
const dbg = (keys) => tool("debug", "quiz.xtl", "--screen", "--size", "100x30", "--keys", keys).split("\n")[0];
if (!dbg("nnnn").includes("line 7") || !dbg("nnnn<S-F5>").includes("line 6")) throw new Error("debug");

// the browser recordings
const url = "https://softwarewrighter.github.io/X_eTaL/", scale = 1.5, btn = (t) => `button:has-text('${t}')`, w = (s) => ({ wait: s });
const load = (text, ...more) => [{ wait: 2 }, { fill: ["textarea", text] }, { wait: 1.5 }, ...more];
const meanSrc = prog[2] + "\n" + prog[6], lam = "{ n_eg _r } e_ach 1 2 3";
const at = (cls, glyph) => `.ex-rendered span.${cls}:text-is("${glyph}")`;

const scenes = [
  { id: "title", seconds: 8, heading: "Read and understand it", lines: ["Every tool for reading a program"] },
  { id: "recap", seconds: 12, heading: "Last time", narration: "Last time, eager and lazy, and macros that say it. Today, the tools that help you understand a program.", lines: [], slide: { type: "points", steps: [1, 2], items: [{ text: "Last time", sub: "eager, lazy, and it" }, { text: "Today", sub: "tools for understanding a program" }] } },
  { id: "program", seconds: 22, heading: "One small program", narration: "Here is a small program. First, scores. Two students, and three quizzes. Next, a function for the mean. Then, which scores are high, and how many on each quiz. Last, a macro, and a call of the mean.", lines: [], panel: panel(P, [[], [1], [1], [2], [3, 4], [5, 6]]) },
  { id: "run", seconds: 14, heading: "What it prints", narration: "Run it, and it prints three results. But not which line printed each one, or why. So we will take it through every tool.", lines: [], panel: panel([o("xetal run quiz.xtl"), box(runOut)], [[0, 1], [1], []]) },
  { id: "break-1", seconds: 5, heading: "The tools", lines: [], slide: { type: "points", items: [{ text: "See it", sub: "pp, fmt, box" }, { text: "Try it", sub: "repl, show, notebook" }, { text: "Check it", sub: "type, lint" }, { text: "Look inside", sub: "expand, explore, debug" }] } },
  { id: "pp", seconds: 12, heading: "See it: pretty print", narration: "Pretty print draws a file, decorated and in color. Functions, numbers, and strings each have a color. An error is shown in red.", lines: [], panel: panel([o("just pp quiz.xtl"), ...P], [[], [], []]) },
  { id: "fmt", seconds: 14, heading: "See it: the grouping", narration: "Format writes every bracket out. So you can see what each function takes. The sum, divided by the tally.", lines: [], panel: panel([x(prog[2]), o("xetal fmt quiz.xtl"), x(fmtOut)], [[0, 1, 2], [2], [2]]) },
  { id: "box", seconds: 14, heading: "See it: the shape", narration: "Box draws an array in a frame. Two rows, and three columns. An arrow marks each axis. So you see the shape, not only the numbers.", lines: [], panel: panel([x("scores"), o("xetal --box"), box(boxOut)], [[0, 1, 2], [2], [2], [2]]) },
  { id: "repl", seconds: 18, heading: "Try it: a session", narration: "In a session, you type a line, and see its result. Names stay, so each line can build on the last. A mistake loses only that line.", lines: [], panel: panel([o("xetal repl"), x("x := 3"), x("x * 1 2 3"), box("3 6 9"), x("y + 1"), o(replErr), x("x * x"), box("9")], [[0, 1, 2, 3], [1, 2, 3], [4, 5, 6, 7]]) },
  { id: "show", seconds: 14, heading: "Try it: show", narration: "Show runs a whole file, as a notebook. Each line is drawn, with what it printed under it. Now you know which line printed what.", lines: [], panel: panel([o("just show quiz.xtl"), x(prog[3]), x(prog[4]), box("0 2 1"), x(prog[5]), box("49"), x(prog[6]), box("4.0")], [[], [2, 3], [2, 3, 4, 5, 6, 7]]) },
  { id: "notebook", seconds: 22, atLeast: 13, heading: "In the browser: Notebook and Step", narration: "The browser editor has a notebook too. One button runs the whole program. Step runs one line at a time. And boxed draws every array in its frame.", lines: [], capture: { url, scale, setup: load(src), actions: [w(2), { click: btn("Notebook") }, w(2.6), { click: btn("Step") }, w(0.6), { click: btn("Step") }, w(0.6), { click: btn("Step") }, w(0.6), { click: btn("Step") }, w(1.2), { click: btn("Boxed") }, w(0.6), { click: btn("Notebook") }] } },
  { id: "check", seconds: 16, heading: "Check it: type and lint", narration: "Type says what each name is. The mean takes whole numbers, and gives a decimal. Lint looks for mistakes, and finds none here. We saw both in an earlier video.", lines: [], panel: panel([o("xetal type quiz.xtl"), ...types.map((t) => o(t)), o("xetal lint quiz.xtl"), o("(no findings)")], [[0, 1, 2, 3], [2], [4, 5], []]) },
  { id: "lint-web", seconds: 14, atLeast: 11, heading: "In the browser: Lint and Fix", narration: "The browser has a lint button. When it can fix what it found, the button says fix. Press it again, and the code is changed.", lines: [], capture: { url, scale, setup: load(lam), actions: [w(1.5), { click: btn("Lint") }, w(4), { click: btn("Fix") }] } },
  { id: "break-2", seconds: 5, heading: "Look inside", lines: [], slide: { type: "points", items: [{ text: "Expand", sub: "what a macro wrote" }, { text: "Explore", sub: "the value of every part" }, { text: "Debug", sub: "a step at a time, and back" }] } },
  { id: "expand", seconds: 16, heading: "Expand: what a macro wrote", narration: "A macro writes code for you. Expand shows what it wrote. Here, a name called it, for three plus four. Then, it times it.", lines: [], panel: panel([x(prog[5]), o("xetal expand quiz.xtl", "expanded"), x(expandOut)], [[0], [1, 2], [2], [2]]) },
  { id: "explore", seconds: 18, heading: "Explore: every part", narration: "Explore runs a program, and keeps the value of every part. Put the cursor on a part, and it shows the type and the value. Or draw the parts as a tree.", lines: [], panel: panel([x(prog[2]), x(prog[6]), o("xetal explore mean.xtl", "then Ctrl-T"), box(tree.join("\n"), "the tree")], [[], [0, 1, 2], [3]]) },
  { id: "explore-web", seconds: 24, atLeast: 14, heading: "In the browser: Explore", narration: "The browser has an explore button. Point at the tally, and it is four. Point at the last line, and the mean is four. Tree draws the parts, each with the value it had.", lines: [], capture: { url, scale, setup: load(meanSrc, { click: btn("Explore") }, { wait: 1.5 }), actions: [w(2.2), { hover: at("c-builtin", "t̲ally") }, w(2.8), { hover: ".ex-rendered span.c-userfunc >> nth=1" }, w(3.2), { click: btn("Tree") }] } },
  { id: "debug", seconds: 18, heading: "Debug: step, and step back", narration: "The debugger runs a program one step at a time. Step over runs a line. Step in goes inside a call. And back goes to the line before.", lines: [], slide: { type: "points", steps: [1, 2, 3, 4], items: [{ text: "xetal debug quiz.xtl" }, { text: "Over", sub: "F10: run this line" }, { text: "In", sub: "F11: inside a call" }, { text: "Back", sub: "Shift-F5: the line before" }] } },
  { id: "debug-web", seconds: 30, atLeast: 18, heading: "In the browser: Debug", narration: "In the browser, it is the debug button. Step over, and each variable appears as it is made. Type a watch, and it follows along. Go back, and high is not made yet. And the expanded tab shows what the macro wrote.", lines: [], capture: { url, scale, setup: load(src, { click: btn("Debug") }, { wait: 1.5 }), actions: [w(2), { click: btn("Over") }, w(1.6), { click: btn("Over") }, w(1.8), { fill: [".dbg-side input", "scores > 85"] }, w(0.6), { press: "Enter" }, w(2), { click: btn("Back") }, w(3), { click: btn("Expanded") }] } },
  { id: "edit", seconds: 20, atLeast: 13, heading: "As you write it: edit", narration: "And you can understand a line as you write it. The editor has your text on the left, drawn on the right, and types below. It works in a terminal, and here in the browser.", lines: [], capture: { url, scale, actions: [{ click: btn("Leave") }, w(0.5), { click: btn("Terminal") }, w(2), ...Array.from({ length: 6 }, () => ({ press: "ArrowDown" })), { press: "End" }, { press: "Enter" }, { keys: "2 * scores" }, w(2), { press: "Control+r" }] } },
  { id: "which", seconds: 26, heading: "Which tool, when", narration: "So, which tool, when. Format, for the grouping. Box, for the shape. Show, for each result. Expand, for a macro. Explore, for one part. And debug, for each step.", lines: [], slide: { type: "points", steps: [0, 1, 2, 3, 4, 5, 6], items: [{ text: "fmt", sub: "the grouping" }, { text: "box", sub: "the shape" }, { text: "show", sub: "each result" }, { text: "expand", sub: "a macro" }, { text: "explore", sub: "one part" }, { text: "debug", sub: "each step" }] } },
  { id: "more", seconds: 12, heading: "And more", narration: "There is more. A documentation tool, which we will use later. And your own editor can drive the debugger.", lines: [], slide: { type: "points", steps: [0, 1, 2], items: [{ text: "xetal doc", sub: "documentation" }, { text: "xetal dap", sub: "the debugger, from your editor" }] } },
  // the author, 2026-12-08: "I wanted an array language for machine learning study and visualization."
  { id: "next", seconds: 16, heading: "Next time: machine learning", narration: `Next time, machine learning, with ${XTL}. In future episodes, demos and games, math, flow based programming, microservices, and graphics.`, lines: [], slide: { type: "points", steps: [1, 2], items: [{ text: "Next time", sub: "machine learning, with X_eTaL" }, { text: "Future episodes", sub: "demos and games, math, flow-based programming, microservices, graphics" }] } },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, open the browser editor, and pick a demo. Explore one line, until you know the value of every part. The links are in the description.", lines: ["open the browser editor, and pick a demo", "explore one line, until you know every value", "links in the description"] },
  S("cta"), S("close"),
];
// the last narrated seconds (voice.json) are kept, so regenerating the lesson does not undo them
try { const v = JSON.parse(readFileSync("lessons/al-13-read/voice.json", "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, ...h } = l;
// the music: a placeholder bed until the author names one
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/abercairney-drift.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "al-13-read", title: "Read and understand it", summary: "Array languages, episode 13: every tool for reading an X_eTaL program, at the command line and in the browser, on one small program. Pretty print, format and box to see it; a session, show, the notebook and Step to try it; type and lint to check it; expand for what a macro wrote; explore for the value of every part; the debugger, which steps back; and the editor, which draws a line as you type it.", order: 112, poster: 4680, youtube: "NRn5s3FZ0VA", published: "2026-12-11", brand: "Array Languages: episode 13", scenes };
writeFileSync("lessons/al-13-read/lesson.json", JSON.stringify(lesson, null, 2) + "\n");
