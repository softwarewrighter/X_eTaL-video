// lessons/al-08-bindings/lesson.json from this file: node lessons/al-08-bindings/lesson.mjs (from the repository root).
// Episode 08, Bindings, values and immutability (research2 Video 09): a name and its value, bound once
// (lang-choices M1, error[rebind]), new values from old (a_mend), scopes, the discard (M3), variables
// (M2, M5), hidden state, globals (M6, PN4), tuples and patterns (TU), and state passed through a pure
// function as a tuple (the author's advice). Every X_eTaL line is drawn ({ xtl }); every result is what the
// pinned bin/xetal --box prints, never typed.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
const dir = mkdtempSync(tmpdir() + "/al08-");
// a small library for the library-globals scene (PN4)
writeFileSync(dir + "/Counter.xtl", "## l:count!: how many so far.\nl:count! := 0\n## l:a_dd n: count n more.\nl:a_dd := { n -> l:count! := l:count! + n; l:count! }\n");
const run = (expr) => {
  writeFileSync(dir + "/b.xtl", expr + "\n");
  try { return { ok: true, text: execFileSync("bin/xetal", ["--box", "run", dir + "/b.xtl"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).replace(/\n+$/, "") }; }
  catch (e) { return { ok: false, text: String(e.stderr).split("\n")[0] }; }
};
const out = (expr) => { const r = run(expr); if (!r.ok) throw new Error(`${expr}: ${r.text}`); return r.text; };
// an error the program must give, its first line as the pinned xetal prints it (the long help after a colon dropped)
const err = (expr, label) => { const r = run(expr); if (r.ok) throw new Error(`${expr}: expected an error, got ${r.text}`); return { code: r.text.replace(/^(error\[[a-z-]+\]: .*?)(: |; ).*$/, "$1"), ...(label ? { label } : {}) }; };
const l = JSON.parse(readFileSync("lessons/al-02-loops/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);
const x = (s, label) => ({ xtl: s, ...(label ? { label } : {}) }), o = (s, label) => ({ code: s, ...(label ? { label } : {}) });
const r = (expr) => ({ box: out(expr), label: "" });
const last = (expr) => ({ box: out(expr).split("\n").pop(), label: "" });   // only the last line printed (a scalar)                // a result, as the pinned xetal prints it
const rr = (...exprs) => {
  const cols = exprs.map((e) => out(e).split("\n")), tall = Math.max(...cols.map((c) => c.length));
  const pad = (c) => { const w = Math.max(...c.map((t) => [...t].length)), top = Math.floor((tall - c.length) / 2); return Array.from({ length: tall }, (_, i) => { const t = c[i - top] ?? ""; return t + " ".repeat(w - [...t].length); }); };
  const p = cols.map(pad);
  return { box: Array.from({ length: tall }, (_, i) => p.map((c) => c[i]).join("    ").replace(/\s+$/, "")).join("\n"), label: "" };
};
const panel = (lines, focus) => ({ type: "code", lines, focus });
const X_ = "{X_eTaL|@xtl}", APL = "{APL|@apl}";
const cost = "rate! := 2\nu:c_ost := { _r * rate! }";
const scenes = [
  { id: "title", seconds: 8, heading: "Bindings, values and immutability", lines: ["What a name points to, and what can change"] },
  { id: "recap", seconds: 14, heading: "Last time", narration: `Last time, we went through the syntax poster of ${X_}. It ended with four bindings, shown but not explained. Today, we explain them.`, lines: [], slide: { type: "points", steps: [0, 1, 2], items: [{ text: "Last time", sub: "the syntax poster" }, { text: "Four bindings", sub: "shown, not explained" }, { text: "Today", sub: "what each one means" }] } },
  // research2 Video 09: the value and the name that refers to it
  { id: "name-value", seconds: 20, heading: "A name and a value", narration: "A binding joins a name to a value. The arrow is typed as a colon and an equals sign. The value is five. The name is just a way to refer to it. Use the name, and you get the value.", lines: [], panel: panel([x("x := 5"), o("x := 5", "typed"), x("x * x"), r("x := 5\nx * x")], [[0], [0, 1], [0], [0], [2, 3]]) },
  { id: "break-1", seconds: 5, heading: "Values", lines: [], slide: { type: "points", items: [{ text: "Bound once" }, { text: "New values from old" }, { text: "Scopes" }] } },
  // lang-choices M1: bound once in its scope, refused when the program is checked
  { id: "bound-once", seconds: 20, heading: "Bound once", narration: "A plain name is bound once. Bind it again, and the program is refused. That happens when the program is checked, before any of it runs. So within its scope, a name means one thing.", lines: [], panel: panel([x("x := 5"), x("x := 6"), err("x := 5\nx := 6")], [[0], [0, 1, 2], [0, 1, 2], [0]]) },
  { id: "why-once", seconds: 18, heading: "Why bind once", narration: "This rule lets you trust a name. Wherever you see it, it has the value it was given. You never search the code above for a later change.", lines: [], slide: { type: "points", steps: [0, 1, 2], items: [{ text: "Trust a name", sub: "one value in its scope" }, { text: "Read it anywhere", sub: "the same value" }, { text: "No search", sub: "for a later change" }] } },
  // a_mend gives a new array; the old one is kept (episode 07 previewed it)
  { id: "amend", seconds: 22, heading: "A new value from an old one", narration: "To change something, you make a new value from the old one. Amend puts one hundred at position two. It gives a new array, bound to a new name. The old array is still one, two, three.", lines: [], panel: panel([x("v := 1 2 3"), x("w := v a_mend (2, 100)"), x("w"), r("v := 1 2 3\nw := v a_mend (2, 100)\nw"), x("v"), r("v := 1 2 3\nv")], [[0], [0, 1], [1, 2, 3], [4, 5]]) },
  { id: "amend-many", seconds: 14, heading: "Several positions at once", narration: "Amend can take several positions at once. Here, the first and the third become zero.", lines: [], panel: panel([x("v a_mend (1 3, 0)"), r("v := 1 2 3\nv a_mend (1 3, 0)")], [[0], [0, 1]]) },
  // learn-xetal: a lambda may bind its own x, leaving the outer x alone (M1: a new scope)
  { id: "scope", seconds: 22, heading: "A name in a new scope", narration: "A function body is a new scope. Inside it, a name may be bound again, as its own. This function binds its own {x|ex}, and returns twenty. Outside, {x|ex} is still five.", lines: [], panel: panel([x("x := 5"), x("u:t_wice := { y -> x := y * 2; x }"), x("u:t_wice 10"), r("x := 5\nu:t_wice := { y -> x := y * 2; x }\nu:t_wice 10"), x("x"), r("x := 5\nx")], [[0, 1], [1], [1, 2, 3], [4, 5]]) },
  { id: "scope-once", seconds: 14, heading: "Bound once inside too", narration: "Inside the function, the same rule holds. Bind {a|ay} twice there, and the program is refused.", lines: [], panel: panel([x("u:f_ := { x -> a := 1; a := 2; a }"), err("u:f_ := { x -> a := 1; a := 2; a }\nu:f_ 1")], [[0], [0, 1]]) },
  // lang-choices M3: the discard binds nothing and may repeat
  { id: "discard", seconds: 18, heading: "Binding nothing", narration: "Sometimes you want an effect, not a value. An underscore on the left binds nothing. It may repeat as often as you like. Here, it prints two lines.", lines: [], panel: panel([x('_ := p_rint! "hi"'), x('_ := p_rint! "again"'), r('_ := p_rint! "hi"\n_ := p_rint! "again"')], [[0, 1], [0, 1], [0, 1], [2]]) },
  { id: "break-2", seconds: 5, heading: "Variables", lines: [], slide: { type: "points", items: [{ text: "Names that end in !" }, { text: "The type stays" }, { text: "Hidden state" }, { text: "Globals" }] } },
  // lang-choices M2: mutation is an explicit escape hatch, the ! shows at every read and write
  { id: "variables", seconds: 20, heading: "Variables end in !", narration: "When you do need a name to change, end it with an exclamation mark. Now it is a variable, and it may be bound again. The mark shows wherever the name appears. So a change is never hidden.", lines: [], panel: panel([x("count! := 0"), x("count! := count! + 1"), x("count!"), r("count! := 0\ncount! := count! + 1\ncount!")], [[0], [0, 1, 2, 3], [1], [0, 1, 2]]) },
  // lang-choices M5: a ! variable keeps the type of its first binding
  { id: "type-stays", seconds: 20, heading: "The type stays", narration: "A variable keeps the type of its first value. It began as a whole number, so a fraction is refused. To hold fractions, start it as one, with a decimal point.", lines: [], panel: panel([x("a! := 42"), x("a! := 3.2"), err("a! := 42\na! := 3.2"), x("b! := 42.0"), x("b! := 3.2")], [[0], [0, 1, 2], [3, 4]]) },
  // a function reads a global variable when it runs (checked at the pin)
  { id: "hidden-state", seconds: 24, heading: "The same call, two answers", narration: "Here is why variables are discouraged. This function multiplies by a rate, and the rate is a variable. Call it with ten, and you get twenty. Change the rate, and the same call gives thirty. The answer depends on more than the argument.", lines: [], panel: panel([x("rate! := 2"), x("u:c_ost := { _r * rate! }"), x("u:c_ost 10"), r(`${cost}\nu:c_ost 10`), x("rate! := 3"), x("u:c_ost 10"), r(`${cost}\nrate! := 3\nu:c_ost 10`)], [[], [0, 1], [2, 3], [4, 5, 6], [2, 3, 5, 6]]) },
  // lang-choices M6 (the author, 2026-11-28; X_eTaL steps 235 to 237, pinned at 095b39d8): a name a function binds
  // is its own, a ! one too; a function changes a global only through a prefixed name, h:n! (hidden, this file)
  { id: "locals", seconds: 22, heading: "A function has its own names", narration: "Inside a function, every name it binds is its own. A variable too. So this function bumps a local copy. Call it, and the global stays zero.", lines: [], panel: panel([x("n! := 0"), x("u:b_ump := { k -> n! := n! + k; n! }"), x("u:b_ump 5"), r("n! := 0\nu:b_ump := { k -> n! := n! + k; n! }\nu:b_ump 5"), x("n!"), last("n! := 0\nu:b_ump := { k -> n! := n! + k; n! }\nu:b_ump 5\nn!")], [[1], [1], [1, 2, 3], [0, 4, 5]]) },
  { id: "globals", seconds: 22, heading: "Globals: marked, and rare", narration: "To change a global, a function must use a marked name. The hidden marker says the name belongs to this file. Now the call changes it, to five. Even so, a lint warns about every global that changes.", lines: [], panel: panel([x("h:n! := 0"), x("u:b_ump := { k -> h:n! := h:n! + k; h:n! }"), x("u:b_ump 5"), x("h:n!"), last("h:n! := 0\nu:b_ump := { k -> h:n! := h:n! + k; h:n! }\nu:b_ump 5\nh:n!"), o("warning[global-mutable]:", "lint"), o("`h:n!` is a global that changes")], [[0, 1], [0, 1], [2, 3, 4], [5, 6]]) },
  // lang-choices PN4: a library global changes only through the library
  { id: "library-global", seconds: 24, heading: "A library variable", narration: "A library may hold a variable too. Your program can {read|reed} it, through the library name. Only the library can change it, through its own functions. Assign it yourself, and the program is refused.", lines: [], panel: panel([x('"k:" u_se< "Counter"'), x("k:a_dd 3"), x("k:a_dd 4"), r(`"k:" u_se< "Counter"\nk:a_dd 3\nk:a_dd 4`), x("k:count! := 99"), ...((e) => [o(e.code.replace(/ belongs.*/, "")), o(e.code.replace(/^.*?(belongs)/, "$1"))])(err(`"k:" u_se< "Counter"\nk:count! := 99`))], [[0], [0, 1, 2, 3], [0, 1, 2, 3], [4, 5, 6]]) },
  { id: "break-3", seconds: 5, heading: "Tuples", lines: [], slide: { type: "points", items: [{ text: "Values side by side" }, { text: "Taken apart" }, { text: "Built anew" }] } },
  // learn-xetal Tuples, TU rules
  { id: "tuple", seconds: 20, heading: "A tuple", narration: "A tuple holds values of different kinds, side by side. Parentheses and commas build it. Each part keeps its own type and shape. Here, a list, a number, and some text.", lines: [], panel: panel([x('(1 2 3, 4.5, "abc")'), r('(1 2 3, 4.5, "abc")')], [[0], [0], [0, 1], [0, 1]]) },
  { id: "patterns", seconds: 22, heading: "Taken apart by a pattern", narration: "A pattern takes a tuple apart, by position. Each part gets a name of its own. An underscore skips a part. The tuple itself is never changed.", lines: [], panel: panel([x('pt := (7, "seven")'), x("(num, word) := pt"), x("word"), r('pt := (7, "seven")\n(num, word) := pt\nword'), x("(lo, _, hi) := (1, 2, 3)"), x("lo + hi"), r("(lo, _, hi) := (1, 2, 3)\nlo + hi")], [[0, 1], [1, 2, 3], [4, 5, 6], [0]]) },
  { id: "tuple-new", seconds: 18, heading: "A new tuple", narration: "To change one part, build a new tuple. Take the old one apart, and put it back together with the new part. Here, seven becomes eight. The word comes along.", lines: [], panel: panel([x('pt := (7, "seven")'), x("(n, w) := pt"), x("(n + 1, w)"), r('pt := (7, "seven")\n(n, w) := pt\n(n + 1, w)')], [[0, 1, 2], [0, 1, 2], [2, 3], [2, 3]]) },
  { id: "break-4", seconds: 5, heading: "Passing state", lines: [], slide: { type: "points", items: [{ text: "State as a tuple" }, { text: "Through a pure function" }] } },
  // the author: pass state, usually as a tuple, through pure functions
  { id: "state", seconds: 26, heading: "Pass the state through", narration: "So instead of variables, pass the state along. Keep it in a tuple, here a balance and a count of years. One step adds five percent, and counts a year. Applied three times, it gives the balance after three years. No name was changed.", lines: [], panel: panel([x("u:y_ear := { (bal, n) -> (bal * 1.05, n + 1) }"), x("u:y_ear^3 (100.0, 0)"), r("u:y_ear := { (bal, n) -> (bal * 1.05, n + 1) }\nu:y_ear^3 (100.0, 0)")], [[0], [0], [0], [1, 2], [0, 1, 2]]) },
  { id: "state-why", seconds: 20, heading: "Why it pays", narration: "The step is a pure function. Its answer depends only on its argument. You can test it with any state, in any order. And nothing else in the program can change what it does.", lines: [], slide: { type: "points", steps: [0, 1, 2, 3], items: [{ text: "A pure function", sub: "its argument is all it sees" }, { text: "Easy to test", sub: "any state, any order" }, { text: "Easy to trust", sub: "nothing else can change it" }] } },
  { id: "break-5", seconds: 5, heading: "Compared", lines: [], slide: { type: "points", items: [{ text: "Rust" }, { text: "APL" }] } },
  // Rust: let is immutable, let mut is a variable, and let may shadow in the same scope
  { id: "rust", seconds: 24, heading: "Compared with Rust", narration: `Rust is similar. Its names are fixed unless marked mutable, and a variable keeps its type. But Rust lets you bind the same name again, in the same scope. The new one hides the old. ${X_} refuses that, and asks for a new name.`, lines: [], panel: panel([o("let x = 5;", "Rust"), o("let mut n = 0;  n += 1;", "Rust"), o("let x = x + 1;  // allowed: shadows", "Rust"), x("x := 5"), x("x := x + 1"), err("x := 5\nx := x + 1")], [[0, 1], [0, 1], [2], [2], [3, 4, 5]]) },
  // APL: any name may be assigned again, with a value of any type
  { id: "apl", seconds: 18, heading: `Compared with APL`, narration: `In ${APL}, any name may be assigned again, with any kind of value. ${X_} keeps arrays as values, as ${APL} does. It just makes change visible, with the exclamation mark.`, lines: [], panel: panel([o("x←5", "APL"), o("x←'one'", "APL"), x("x := 5", "X_eTaL"), x("count! := 0", "X_eTaL")], [[0, 1], [2, 3], [3]]) },
  { id: "summary", seconds: 20, heading: "In short", narration: "To sum up. A plain name is bound once. A new value comes from an old one. A variable ends in an exclamation mark, and keeps its type. And state is best passed through pure functions, as a tuple.", lines: [], slide: { type: "points", steps: [0, 1, 2, 3, 4], items: [{ text: "Bound once", sub: "a plain name" }, { text: "New from old", sub: "amend, a new tuple" }, { text: "Variables end in !", sub: "the type stays" }, { text: "Pass the state", sub: "a tuple, a pure function" }] } },
  { id: "next", seconds: 12, heading: "Next time: functions as values", narration: "Next time, functions as values. Passed, returned, and joined together.", lines: [], slide: { type: "points", steps: [0, 1], items: [{ text: "Episode 9", sub: "functions as values" }, { text: "Passed, returned, joined" }] } },
  // the preview of episode 09 (functions as values): a quote passes a function, shown and named, not explained; each run in the pinned xetal
  { id: "next-pass", seconds: 14, atLeast: 11, heading: "Passing a function", narration: "A quote in front of a function passes it, instead of applying it. Plus, passed to reduce. Tally, passed to a function of our own.", lines: [], panel: panel([x("'+ r_/ 1 2 3 4"), r("'+ r_/ 1 2 3 4"), x("u:b_oth := { (f_, a, b) -> (f_ a, f_ b) }"), x("u:b_oth ('t_ally, \"hello\", \"hi\")"), r("u:b_oth := { (f_, a, b) -> (f_ a, f_ b) }\nu:b_oth ('t_ally, \"hello\", \"hi\")")], [[0], [0, 1], [2, 3, 4]]) },
  { id: "next-own", seconds: 7, atLeast: 5, heading: "Passing your own function", narration: "And a function of your own, passed to each.", lines: [], panel: panel([x("u:m_yFn := { _r * _r }"), x("'u:m_yFn e_ach 1 2 3"), r("u:m_yFn := { _r * _r }\n'u:m_yFn e_ach 1 2 3")], [[0, 1, 2]]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, write a step function of your own. Keep its state in a tuple, and apply it with a power. The links are in the description.", lines: ["write a step function", "keep its state in a tuple", "apply it with a power", "links in the description"] },
  S("cta"), S("close"),
];
const { scenes: _, youtube, poster, ...h } = l;
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/sonata-sprint.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "al-08-bindings", title: "Bindings, values and immutability", summary: "Array languages, episode 8: a name and its value in X_eTaL. Bound once, new values from old with amend, scopes, the discard, variables that end in !, hidden state and globals, tuples and patterns, and state passed through a pure function as a tuple; compared with Rust and APL.", order: 107, brand: "Array Languages: episode 8", scenes };
writeFileSync("lessons/al-08-bindings/lesson.json", JSON.stringify(lesson, null, 2) + "\n");
