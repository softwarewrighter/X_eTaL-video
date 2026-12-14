// lessons/al-09-functions/lesson.json from this file: node lessons/al-09-functions/lesson.mjs (from the repository root).
// Episode 09, Functions as values (research2 Video 10): a function is called, and is also a value; a name can
// hold one; a quote passes one; the same reduce takes different functions (research2's visual); scan, each,
// power, table and inner; a function of our own that takes one (the passed function has one type inside it);
// a function that returns one; currying and partial application; the unit value @. Ends with a preview of
// episode 10, pipelines and composition, shown and named, not explained (learn-xetal: c_ompose, trains).
// Every X_eTaL line is drawn ({ xtl }); every result is what the pinned bin/xetal --box prints, never typed.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
const dir = mkdtempSync(tmpdir() + "/al09-");
const run = (expr) => {
  writeFileSync(dir + "/b.xtl", expr + "\n");
  try { return { ok: true, text: execFileSync("bin/xetal", ["--box", "run", dir + "/b.xtl"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).replace(/\n+$/, "") }; }
  catch (e) { return { ok: false, text: String(e.stderr).split("\n")[0] }; }
};
const out = (expr) => { const r = run(expr); if (!r.ok) throw new Error(`${expr}: ${r.text}`); return r.text; };
// an error the program must give, its first line as the pinned xetal prints it (the long help after a colon or semicolon dropped)
const err = (expr, label) => { const r = run(expr); if (r.ok) throw new Error(`${expr}: expected an error, got ${r.text}`); return { code: r.text.replace(/^(error\[[a-z-]+\]: .*?)(: |; | \().*$/, "$1"), ...(label ? { label } : {}) }; };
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
const sq = "u:s_quare := { _r * _r }", dbl = "u:d_ouble := { 2 * _r }", v = "v := 3 1 4 1 5";
const twice = "u:t_wice := { f_ x -> f_ f_ x }", both = "u:b_oth := { (f_, a, b) -> (f_ a, f_ b) }";
const adder = "u:a_dder := { n -> { _r + n } }", pow = "u:p_ow := { b e -> b ^ e }";
const scenes = [
  { id: "title", seconds: 8, heading: "Functions as values", lines: ["Passed, stored, made and returned"] },
  { id: "recap", seconds: 14, heading: "Last time", narration: `Last time, we looked at names and values. It ended with a quote, passing a function. Today, functions themselves are values.`, lines: [], slide: { type: "points", steps: [0, 1, 2], items: [{ text: "Last time", sub: "names and values" }, { text: "A quote", sub: "passing a function" }, { text: "Today", sub: "functions as values" }] } },
  // research2 Video 10: a function is something we call, and also a value
  { id: "call-or-pass", seconds: 22, heading: "Call it, or pass it", narration: "In many languages, a function is something you call. You give it arguments, and get a result. Here, a function is also a value. Write it next to a value, and it applies. Put a quote in front, and you pass the function itself.", lines: [], panel: panel([x("n_eg 5", "apply"), r("n_eg 5"), x("'n_eg e_ach 1 2 3", "pass"), r("'n_eg e_ach 1 2 3")], [[], [], [0, 1], [0, 1], [2, 3]]) },
  { id: "stored", seconds: 18, heading: "A name can hold a function", narration: "Like any value, a function can be bound to a name. Here, flip names the built in reverse. Our own square is a function too, bound the same way.", lines: [], panel: panel([x("u:f_lip := r_ev"), x("u:f_lip 1 2 3"), x(sq), x("u:s_quare 1 2 3"), rr("u:f_lip := r_ev\nu:f_lip 1 2 3", `${sq}\nu:s_quare 1 2 3`)], [[0], [0, 1, 4], [2, 3, 4]]) },
  // a plain variable holds a function but is not callable: f 1 2 3 is error[adjacent-values]; )_ makes a parenthesized value a
  // function (learn-xetal); a variable is passed with no quote ('f is error[bad-quote]); checked in the pinned xetal, 2026-12-04
  { id: "variable-fn", seconds: 24, heading: "A variable holding a function", narration: "A plain name can hold a function too. Here, the quote passes reverse, and a plain name holds it. But a plain name is a value, not a function. So writing it next to a list is refused. It sees two values, side by side.", lines: [], panel: panel([x("f := 'r_ev"), x("f"), r("f := 'r_ev\nf"), x("f 1 2 3"), err("f := 'r_ev\nf 1 2 3")], [[0], [0, 1, 2], [0, 1, 2], [3, 4], [3, 4]]) },
  { id: "apply", seconds: 18, heading: "Applying a value", narration: "To apply it, wrap it in parentheses, and add an underscore. Drawn, the parentheses are underlined, like the first letter of a function name.", lines: [], panel: panel([o("(f)_ 1 2 3", "typed"), x("(f)_ 1 2 3", "drawn"), r("f := 'r_ev\n(f)_ 1 2 3")], [[0], [1, 2]]) },
  { id: "apply-same", seconds: 16, heading: "The long way round", narration: "Around reverse itself, it works the same way. But that is just a longer way to write reverse.", lines: [], panel: panel([x("(r_ev)_ 1 2 3"), x("r_ev 1 2 3"), rr("(r_ev)_ 1 2 3", "r_ev 1 2 3")], [[0], [0, 1, 2]]) },
  { id: "pass-variable", seconds: 18, heading: "Passing a variable", narration: "And since a plain name is already a value, pass it with no quote. A quote in front of it is refused.", lines: [], panel: panel([x("g := n_eg"), x("g e_ach 1 2 3"), r("g := n_eg\ng e_ach 1 2 3"), x("'g e_ach 1 2 3"), err("g := n_eg\n'g e_ach 1 2 3")], [[0, 1, 2], [3, 4]]) },
  { id: "break-1", seconds: 5, heading: "Functions that take functions", lines: [], slide: { type: "points", items: [{ text: "Reduce" }, { text: "Scan" }, { text: "Each and power" }, { text: "Table and inner" }] } },
  // research2 Video 10: the same reduction structure accepts different operations
  { id: "reduce", seconds: 26, heading: "One reduce, many functions", narration: "Reduce does not need to know which operation you want. You pass it in. Plus gives the sum. Times gives the product. Max gives the largest, and min the smallest. The same reduce, four functions.", lines: [], panel: panel([x(v), x("'+ r_/ v"), x("'* r_/ v"), x("'m_ax r_/ v"), x("'m_in r_/ v"), rr(`${v}\n'+ r_/ v`, `${v}\n'* r_/ v`, `${v}\n'm_ax r_/ v`, `${v}\n'm_in r_/ v`)], [[0], [0], [1, 5], [2, 5], [3, 4, 5], [1, 2, 3, 4, 5]]) },
  { id: "scan", seconds: 18, heading: "Scan keeps the steps", narration: "Scan is a reduce that keeps every step. With plus, it gives the running sums. With max, the largest so far.", lines: [], panel: panel([x("'+ s_\\ 3 1 4 1 5"), r("'+ s_\\ 3 1 4 1 5"), x("'m_ax s_\\ 3 1 4 1 5"), r("'m_ax s_\\ 3 1 4 1 5")], [[0, 1, 2, 3], [0, 1], [2, 3]]) },
  { id: "each", seconds: 20, heading: "Each, with any function", narration: "Each applies a function to every item. Pass it a function of your own, like square. Or pass it a lambda, an unnamed function, written in braces, with its quote.", lines: [], panel: panel([x(sq), x("'u:s_quare e_ach 1 2 3"), x("'{ _r + 10 } e_ach 1 2 3"), rr(`${sq}\n'u:s_quare e_ach 1 2 3`, "'{ _r + 10 } e_ach 1 2 3")], [[0, 1, 3], [0, 1, 3], [2, 3]]) },
  { id: "power", seconds: 18, heading: "Power repeats a function", narration: "Power applies a function again and again, a given number of times. Square, three times over, turns two into two hundred and fifty six.", lines: [], panel: panel([x(sq), x("3 'u:s_quare p_ower 2"), r(`${sq}\n3 'u:s_quare p_ower 2`)], [[0, 1], [0, 1, 2]]) },
  { id: "table", seconds: 20, heading: "Table and inner", narration: "Table applies a function to every pair. With plus, it builds an addition table. Inner takes two functions. Plus and times together give the dot product.", lines: [], panel: panel([x("1 2 3 '+ t_able 10 20"), r("1 2 3 '+ t_able 10 20"), x("1 2 3 '+ '* i_nner 4 5 6"), r("1 2 3 '+ '* i_nner 4 5 6")], [[0, 1], [0, 1], [2, 3], [2, 3]]) },
  { id: "break-2", seconds: 5, heading: "Your own", lines: [], slide: { type: "points", items: [{ text: "A function that takes one" }, { text: "One type inside" }, { text: "A function that returns one" }] } },
  { id: "twice", seconds: 22, heading: "A function that takes a function", narration: "Your own functions can take functions too. Twice takes a function, and applies it two times. Pass it double, and five becomes twenty. Inside, the passed function is just a name, used like any other.", lines: [], panel: panel([x(twice), x(dbl), x("'u:d_ouble u:t_wice 5"), r(`${twice}\n${dbl}\n'u:d_ouble u:t_wice 5`)], [[0], [0], [1, 2, 3], [0]]) },
  // a passed function has one type inside the function that takes it (checked: mixed Char and Int is a type-mismatch)
  { id: "one-type", seconds: 26, heading: "One type inside", narration: "This one applies a function to two values, and returns a pair. Pass it tally, and two strings, and you get two counts. Pass it reverse, and you get both reversed. But inside, the function has one type. So a string and a list of numbers is refused.", lines: [], panel: panel([x(both), x("u:b_oth ('t_ally, \"hello\", \"hi\")"), r(`${both}\nu:b_oth ('t_ally, "hello", "hi")`), x("u:b_oth ('t_ally, \"hello\", 1 2 3)"), err(`${both}\nu:b_oth ('t_ally, "hello", 1 2 3)`)], [[0], [0, 1, 2], [0, 1, 2], [3, 4], [3, 4]]) },
  { id: "returns", seconds: 22, heading: "A function that returns a function", narration: "A function can also return a function. Adder takes a number, and gives back a lambda that adds it. Here, add five is made by adder. Then it is used like any function.", lines: [], panel: panel([x(adder), x("u:a_dd5 := u:a_dder 5"), x("u:a_dd5 1 2 3"), r(`${adder}\nu:a_dd5 := u:a_dder 5\nu:a_dd5 1 2 3`)], [[0], [0], [1], [1, 2, 3]]) },
  { id: "break-3", seconds: 5, heading: "One argument", lines: [], slide: { type: "points", items: [{ text: "Currying" }, { text: "Partial application" }, { text: "No argument at all" }] } },
  // learn-xetal, Every function takes one argument: x f y is (f x) y
  { id: "curry", seconds: 26, heading: "Every function takes one argument", narration: "In fact, every function here takes one argument. Two arguments is a shortcut. The function takes the left one, and returns a function that takes the right one. That is called currying. So giving only the left one is useful. Two to the power is power, with two given.", lines: [], panel: panel([x(pow), x("2 u:p_ow 10"), r(`${pow}\n2 u:p_ow 10`), x("u:t_woTo := u:p_ow 2"), x("u:t_woTo 10"), r(`${pow}\nu:t_woTo := u:p_ow 2\nu:t_woTo 10`)], [[0, 1, 2], [1], [1], [1], [3, 4, 5], [3, 4, 5]]) },
  { id: "partial", seconds: 22, heading: "Partial application", narration: "A symbol like minus needs both sides. Quote it, and give one side, and it becomes a function. Ten minus, applied to three, is seven. Times two, passed to each, doubles every item.", lines: [], panel: panel([x("u:t_enMinus := ('-)_ 10"), x("u:t_enMinus 3"), r("u:t_enMinus := ('-)_ 10\nu:t_enMinus 3"), x("(('*)_ 2) e_ach 1 2 3"), r("(('*)_ 2) e_ach 1 2 3")], [[0], [0], [0, 1, 2], [3, 4]]) },
  { id: "unit", seconds: 20, heading: "No argument at all", narration: "A function with no argument still takes one, the unit value. It is written as an at sign. The name alone is the function, a value. Applied to the at sign, it runs.", lines: [], panel: panel([x("u:a_nswer := { @ -> 42 }"), x("u:a_nswer @"), r("u:a_nswer := { @ -> 42 }\nu:a_nswer @"), x("p_i @"), r("p_i @")], [[0], [0], [0], [1, 2, 3, 4]]) },
  { id: "summary", seconds: 20, heading: "In short", narration: "To sum up. A function is a value. A quote passes it, and a name can hold it. Functions can take functions, and return them. And every function takes one argument.", lines: [], slide: { type: "points", steps: [0, 1, 2, 3, 4], items: [{ text: "A function is a value" }, { text: "A quote passes it", sub: "a name can hold it" }, { text: "Take and return functions", sub: "reduce, each, power, your own" }, { text: "One argument", sub: "currying, partial application" }] } },
  { id: "next", seconds: 12, heading: "Next time: pipelines and composition", narration: "Next time, joining functions together. Pipelines, composition, and trains.", lines: [], slide: { type: "points", steps: [0, 1], items: [{ text: "Episode 10", sub: "pipelines and function composition" }, { text: "Joining functions", sub: "compose, trains" }] } },
  // the preview of episode 10 (research2 Video 11): composition and trains, shown and named, not explained; each run in the pinned xetal
  { id: "next-compose", seconds: 8, atLeast: 6, heading: "Composed", narration: "Two functions, composed into one.", lines: [], panel: panel([x("'n_eg 'a_bs c_ompose -4"), r("'n_eg 'a_bs c_ompose -4")], [[0, 1]]) },
  { id: "next-train", seconds: 8, atLeast: 6, heading: "A train", narration: "The same two, as a train.", lines: [], panel: panel([x("[n_eg a_bs] -4"), r("[n_eg a_bs] -4")], [[0, 1]]) },
  { id: "next-fork", seconds: 8, atLeast: 6, heading: "A fork", narration: "And three, as a fork, giving the mean.", lines: [], panel: panel([x("['+ r_/ / t_ally] 1 2 3 4"), r("['+ r_/ / t_ally] 1 2 3 4")], [[0, 1]]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, write a function that takes a function. Pass it a built in, and one of your own. The links are in the description.", lines: ["write a function that takes a function", "pass it a built-in", "and one of your own", "links in the description"] },
  S("cta"), S("close"),
];
const { scenes: _, youtube, poster, ...h } = l;
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/ode-arcade.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "al-09-functions", title: "Functions as values", summary: "Array languages, episode 9: functions as values in X_eTaL. Call a function or pass it with a quote, bind it to a name, give one reduce many functions, scan, each, power, table and inner, write functions that take and return functions, and see why every function takes one argument: currying and partial application.", order: 108, poster: 1500, youtube: "YuRpdA3Vl_I", published: "2026-12-04", brand: "Array Languages: episode 9", scenes };
writeFileSync("lessons/al-09-functions/lesson.json", JSON.stringify(lesson, null, 2) + "\n");
