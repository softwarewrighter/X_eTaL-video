// lessons/al-15-first-program/lesson.json from this file: node lessons/al-15-first-program/lesson.mjs (from the repository root).
// Your first complete X_eTaL program (docs/array-languages-video-series-plan.md, row 15): a step-by-step tutorial, two
// dice, typed a few lines at a time into the editor of the X_eTaL-libraries page and run after every step (steps/NN.xtl:
// what is already there, then a line #---, then what is typed; a file without #--- is filled in whole, a fix). Then the
// finished program as a file (dice.xtl) from the command line: doc tests, types, lints; every output shown is the pinned
// X_eTaL's. No user-defined macros and no Rust extensions (the author, 2026-12-14). Outline for the blog: outline.md.
import { readFileSync, writeFileSync } from "node:fs";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const XTL = "{X_eTaL|@xtl}";
const l = JSON.parse(readFileSync("lessons/al-02-loops/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);

// the page: the libraries site, whose editor runs a program as typed, every library importable
const site = "https://softwarewrighter.github.io/", scale = 1.5, w = (s) => ({ wait: s });
const cap = (path, actions, setup, cursor) => ({ url: site + path, scale, ...(cursor ? { cursor } : {}), ...(setup ? { setup } : {}), actions });
const PAGE = "X_eTaL-libraries/#Check/grading";
const btn = (t) => ({ click: `button:text-is('${t}')` });

// the steps: a step's text is [already there, typed]; the program before a step is every earlier step, a fix (05, 09)
// standing in for the step it fixes (04, 08), and a fix is filled in after what came before the step it fixes
const file = (id) => readFileSync(`lessons/al-15-first-program/steps/${id}.xtl`, "utf8");
const split = (t) => (t.includes("#---\n") ? t.split("#---\n") : [t, ""]);
const order = ["01", "02", "03", "04", "05", "06", "07", "08", "09"], fixes = { "04": "05", "08": "09" };
const prior = (id) => { const i = order.indexOf(id); return order.slice(0, i).filter((j) => !(fixes[j] && order.indexOf(fixes[j]) <= i)).map((j) => split(file(j)).join("")).join(""); };
const step = (id, show, after = 3) => { const [pre, typed] = split(file(id)); return cap(PAGE, [{ fill: ["textarea.editor", prior(id) + pre] }, ...(typed ? [{ keys: typed }] : []), w(0.5), { click: "button.run" }, w(1), ...(show ? [{ scroll: show }] : []), w(after)]); };

// the command line: what the pinned xetal prints for dice.xtl (and lint on the step 9 program)
const sh = (s) => ({ code: s }), x = (s) => ({ xtl: s });
const panel = (lines, focus) => ({ type: "code", lines, focus });

const scenes = [
  { id: "title", seconds: 8, heading: "Your First X_eTaL Program", lines: ["Two dice,", "step by step"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/al-15-first-program/title-glass-dice.webp"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: `Last time, graphics in ${XTL}. Today, your first complete program, built step by step.`, lines: [], slide: pts([1, 2], ["Last time", "graphics: the GPU, ray tracing, 3D models"], ["Today", "your first complete program, step by step"]) },
  { id: "plan", seconds: 16, heading: "Two dice", narration: "The program is about two dice. A roll, animated. Every sum, worked out exactly. Ten thousand rolls, simulated. And at the end, the program checks itself.", lines: [], slide: pts([0, 1, 2, 3], ["A roll", "animated"], ["Every sum", "exact"], ["Ten thousand rolls", "simulated, and charted"], ["Checks", "the program tests itself"]) },
  { id: "editor", seconds: 14, atLeast: 9, heading: "The editor", narration: `We write it in the browser, on the ${XTL} libraries page. Press edit. Type on the left, in plain text. On the right, the same program is drawn decorated. Run runs it.`, lines: [], capture: cap(PAGE, [w(2), btn("Edit"), w(2), { fill: ["textarea.editor", ""] }, w(3)]) },
  { id: "s01", seconds: 16, atLeast: 6, heading: "Step 1: the faces", narration: "First, the faces. A face is a three by three grid, with a one for each pip. Six faces make one array, six by three by three. Drawn as a grid, a stack of grids is shown as frames, one after another.", lines: [], capture: step("01", "svg[role=img] >> nth=0") },
  { id: "s02", seconds: 18, atLeast: 15, heading: "Step 2: a roll", narration: "Now a roll. Roll gives twelve random faces for each die. Select those faces, join the two dice side by side, and draw them. The dice tumble, and land. The animation is just an array.", lines: [], capture: step("02", "svg[role=img] >> nth=-1") },
  { id: "s03", seconds: 14, atLeast: 9, heading: "Step 3: every sum", narration: "Every sum of two dice. Table, with plus, pairs every number from one to six with every other. One line, and all thirty six sums.", lines: [], capture: step("03", "pre.out") },
  { id: "s04", seconds: 18, atLeast: 13, heading: "Step 4: a type error", narration: "Next, count the ways to make each total, from two to twelve. Written with map, it does not run. The type checker says ways holds boxes, where numbers were expected, and shows where that type came from.", lines: [], capture: step("04", "text=Box Int") },
  { id: "s05", seconds: 14, atLeast: 6, heading: "Step 5: fixed", narration: "Each, instead of map, keeps plain numbers. Now the bars. One way to make two, six ways to make seven. Seven is the most likely sum.", lines: [], capture: step("05", "pre.out") },
  { id: "s06", seconds: 13, atLeast: 12, heading: "Step 6: simulate", narration: "Now ten thousand rolls of two dice, added, and counted the same way.", lines: [], capture: step("06", "pre.out >> nth=-1") },
  { id: "s07", seconds: 15, atLeast: 17, heading: "Step 7: a chart", narration: "The exact counts and the simulated ones, on one chart, with the sums along the bottom. The two lines nearly agree.", lines: [], capture: step("07", "svg:has-text('Two dice')") },
  { id: "s08", seconds: 18, atLeast: 15, heading: "Step 8: checks", narration: "Now the program checks itself, with the check library. Thirty six outcomes. Six ways to make seven. The counts are symmetric. And seven is the most common. One check is wrong on purpose. The report says what was expected, and what came out.", lines: [], capture: step("08", "pre:has-text('1 FAILED')") },
  { id: "s09", seconds: 10, atLeast: 6, heading: "Step 9: all passed", narration: "Fix the check, and run again. Four checks, all passed.", lines: [], capture: step("09", "pre:has-text('all passed')") },
  { id: "file", seconds: 18, heading: "As a file", narration: `The finished program, saved as a file. Counting the ways is now a function, with a comment that says what it does, and an example of it, with the answer.`, lines: [], panel: panel([x("## u:w_ays sums: how many of the sums make each total, 2 to 12."), x("## >> u:w_ays 2 7 7 12"), x("## 1 0 0 0 0 2 0 0 0 0 1"), x("u:w_ays := { sums -> '{ s -> '+ r_/ s = sums } e_ach 1 + r_ange 11 }")], [[0], [1, 2], [3]]) },
  { id: "doctest", seconds: 12, heading: "Doc tests", narration: "That example is a test. Doc, test, runs every example in the file, and compares the answers. One passed.", lines: [], panel: panel([sh("$ xetal doc --test dice.xtl"), sh("doc tests in dice.xtl: 1 example"), sh("u:w_ays >> u:w_ays 2 7 7 12 ... ok"), sh("doc test result: ok. 1 passed; 0 failed")], [[0], [1, 2, 3]]) },
  { id: "types", seconds: 14, heading: "Types", narration: "Type lists the type of every definition. Ways takes whole numbers, and gives whole numbers. Exact is a list of decimals. None of these types was written. All were worked out.", lines: [], panel: panel([sh("$ xetal type dice.xtl"), sh("faces : Int"), sh("u:w_ays : Int -> Int"), sh("ways : Int"), sh("exact : Float"), sh("u:p_oints : Float -> Box Float")], [[0], [1, 2, 3, 4, 5]]) },
  { id: "lint", seconds: 16, heading: "Lints", narration: "Lint looks for code that could be simpler. In the draft, a lambda only passes its argument on to format. Lint says to quote format instead. The finished file has no findings.", lines: [], panel: panel([sh("$ xetal lint draft.xtl"), sh("warning[redundant-lambda]: this lambda only passes its arguments to `f_ormat`: write `'f_ormat`"), x("'{ s -> f_ormat s } m_ap totals"), x("'f_ormat m_ap totals")], [[0, 1], [2], [3]]) },
  { id: "sum", seconds: 16, heading: "In short", narration: `So, a first ${XTL} program. Built a few lines at a time, and run after every step. Types caught a mistake before it ran. Checks, doc tests, and lints, keep it right.`, lines: [], slide: pts([0, 1, 2], ["A few lines at a time", "run after every step"], ["Types", "a mistake caught before it ran"], ["Checks, doc tests, lints", "the program tests itself"]) },
  { id: "next", seconds: 10, heading: "Next time", narration: "Next time, a second program. A small command line tool, with the arguments library.", lines: [], slide: pts([1], ["Next time", "a second program: a command-line tool, with the Args library"]) },
  // the next tutorial, previewed: its first step (next/begin.xtl) and the finished tool (X_eTaL-libraries libs/Args/demos/head.xtl), as the pinned xetal runs them
  { id: "next-begin", seconds: 12, heading: "It starts with one line", narration: "It starts with one line. The words given on the command line, as a list of boxed texts.", lines: [], panel: panel([x("[]ARGS"), sh("$ xetal run begin.xtl -3 notes.txt"), sh("\u250c\u2192\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510"), sh("\u2502 \u250c\u2192\u2500\u2510 \u250c\u2192\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510 \u2502"), sh("\u2502 \u2502-3\u2502 \u2502notes.txt\u2502 \u2502"), sh("\u2502 \u2514\u2500\u2500\u2518 \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518 \u2502"), sh("\u2514\u220a\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518")], [[0], [1, 2, 3, 4, 5, 6]]) },
  { id: "next-end", seconds: 14, heading: "And ends as a tool", narration: "And it ends as a real tool. The first lines of a file. It takes a count, prints its help, and stops with a clear message when no file is given.", lines: [], panel: panel([sh("$ xetal run head.xtl -3 notes.txt"), sh("one"), sh("two"), sh("three"), sh("$ xetal run head.xtl --help"), sh("usage: head.xtl [-N | -n N] FILE  (the first N lines of FILE, 10 by default)"), sh("$ xetal run head.xtl -3"), sh("error[panic]: usage: head.xtl [-N | -n N] FILE  (the first N lines of FILE, 10 by default)")], [[0, 1, 2, 3], [4, 5], [6, 7]]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, open the libraries page, and change the program to three dice, and find which sums are now the most common. The links are in the description.", lines: ["open the X_eTaL libraries page, press Edit", "change the program to three dice", "which sums are the most common now?"] },
  S("cta"), S("close"),
];
// a step lasts at least as long as its typing (keys at 0.11 s a character, scripts/capture.mjs), the run, and its output shown
for (const s of scenes) { const k = s.capture?.actions.find((a) => a.keys); if (k) s.atLeast = Math.max(s.atLeast || 0, Math.ceil(k.keys.length * 0.115 + 6)); }
try { const v = JSON.parse(readFileSync("lessons/al-15-first-program/voice.json", "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/first-light.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "al-15-first-program", title: "Your First X_eTaL Program", summary: "Array languages: your first complete X_eTaL program, two dice, built step by step in the browser and run after every step: the faces as one array, a roll animated, every sum by an outer product, ten thousand rolls simulated and charted, a type error caught, checks that fail and then pass; then the file, its doc tests, its types and its lints.", order: 118, poster: 200, youtube: "jBNMhoGnNcQ", published: "2026-12-16", brand: "Array Languages: episode 19", thumbnail: 200, scenes };
writeFileSync("lessons/al-15-first-program/lesson.json", JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
