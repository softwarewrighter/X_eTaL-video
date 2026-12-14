// lessons/al-10-pipelines/lesson.json from this file: node lessons/al-10-pipelines/lesson.mjs (from the repository root).
// Episode 10, Pipelines and function composition (research2 Video 11): a line already runs right to left as a pipeline;
// naming its steps; a pipeline in a lambda; c_ompose; trains (atop, chained atops, fork, a fork between two values,
// i_d for a hook, l_eft and r_ight); a train holds functions only (a value is error[bad-train]: wrap it in a lambda);
// the explorer's tree of a fork (xetal explore --screen) and xetal expand of the Combinators composition macro c:B_<.
// Episode 09 previewed it (c_ompose, an atop, the mean fork). Ends with a preview of episode 11, Check it (types and
// lints), shown and named, not explained. Every X_eTaL line is drawn ({ xtl }); every result is what the pinned
// bin/xetal --box prints (X_eTaL dec771ee), never typed.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
const dir = mkdtempSync(tmpdir() + "/al10-");
const xetal = (args) => execFileSync(process.cwd() + "/bin/xetal", args, { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const run = (expr) => {
  writeFileSync(dir + "/b.xtl", expr + "\n");
  try { return { ok: true, text: xetal(["--box", "run", "b.xtl"]).replace(/\n+$/, "") }; }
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
const X_ = "{X_eTaL|@xtl}";
const art = "/Users/mike/Library/CloudStorage/Dropbox/FilesSharedWithWMA/images", titleClip = `${art}/train-fork.mp4`;
const v = "v := 3 1 4 1 5", mean = "u:m_ean := ['+ r_/ / t_ally]", last = "u:l_ast := [f_irst r_ev]";
const sumSq = "u:s_umSq := { '+ r_/ _r * _r }";

// the explorer's tree of the mean fork: xetal explore --screen, the Tree pane's rows (its frame dropped)
writeFileSync(dir + "/mean.xtl", `${mean}\nu:m_ean 2 4 9 1\n`);
const screen = xetal(["explore", "mean.xtl", "--screen", "--size", "100x34", "--keys", "<Down><End><C-t>"]).split("\n");
const treeTop = screen.findIndex((s) => s.includes("Tree (Ctrl-T"));
if (treeTop < 0) throw new Error("explore: no tree pane");
const row = [...screen[treeTop]], col = row.findIndex((c, i) => c === "┌" && row[i + 2] === "T");   // in characters: the panes hold combining marks
const tree = screen.slice(treeTop + 1).map((s) => [...s].slice(col).join("")).filter((s) => s.startsWith("│")).map((s) => s.slice(1).replace(/│\s*$/, "").replace(/\s+$/, "")).filter((s) => s.length);
if (!tree.some((s) => s.includes("(fork)"))) throw new Error("explore: no fork in the tree: " + tree.join("\n"));

// xetal expand of the Combinators composition macro (its own ## example)
const useC = `"c:" u_se< "Combinators"`, bird = `u:s_umTo := "'+ r_/" c:B_< "r_ange"`;
writeFileSync(dir + "/bird.xtl", `${useC}\n${bird}\nu:s_umTo 4\n`);
const expanded = xetal(["expand", "bird.xtl"]).split("\n").find((s) => s.startsWith("u:s_umTo :="));
if (!expanded) throw new Error("expand: no u:s_umTo line");

// the preview of episode 11: xetal type and xetal lint, as they print
const typed = xetal(["type", "mean.xtl"]).split("\n").find((s) => s.startsWith("u:m_ean"));
writeFileSync(dir + "/lam.xtl", "'{ x -> n_eg x } e_ach 1 2 3\n");
const finding = spawnSync(process.cwd() + "/bin/xetal", ["lint", "lam.xtl"], { cwd: dir, encoding: "utf8" }).stderr.split("\n")[0].replace(/ at lam\.xtl.*$/, "");
if (!finding.startsWith("warning[redundant-lambda]")) throw new Error("lint: " + finding);
const explained = xetal(["lint", "--explain", "redundant-lambda"]).split("\n")[0];
// --fix refuses a file git cannot restore: fix a committed copy in a scratch repository
const fixDir = mkdtempSync(tmpdir() + "/al10fix-"), git = (...a) => execFileSync("git", ["-c", "user.name=lesson", "-c", "user.email=lesson@example.invalid", ...a], { cwd: fixDir, stdio: "ignore" });
writeFileSync(fixDir + "/lam.xtl", "'{ x -> n_eg x } e_ach 1 2 3\n"); git("init", "-q"); git("add", "lam.xtl"); git("commit", "-qm", "lam");
const fixRun = spawnSync(process.cwd() + "/bin/xetal", ["lint", "--fix", "lam.xtl"], { cwd: fixDir, encoding: "utf8" }), fixedSay = (fixRun.stdout + fixRun.stderr).trim(), fixed = readFileSync(fixDir + "/lam.xtl", "utf8").trim();
const lintOf = (src) => { writeFileSync(dir + "/g.xtl", src); return spawnSync(process.cwd() + "/bin/xetal", ["lint", "g.xtl"], { cwd: dir, encoding: "utf8" }).stderr.split("\n")[0]; };
const globalWarn = lintOf("n! := 0\n").replace(/: .*$/, ""), allowed = lintOf("# lint: allow global-mutable\nn! := 0\n");
if (!globalWarn.startsWith("warning[global-mutable]") || allowed !== "") throw new Error("allow: " + globalWarn + " / " + allowed);
const half = "u:h_alf := { _r / 2 }";
const psi = `"hello" 't_ally '= c:P_si "world"`;

// types, as xetal type prints them (the line for NAME in a program)
const typeOf = (src, name) => { writeFileSync(dir + "/ty.xtl", src + "\n"); const t = xetal(["type", "ty.xtl"]).split("\n").find((l) => l.startsWith(name + " : ")); if (!t) throw new Error("type: " + name); return t.slice(name.length + 3); };
const pow = "u:p_ow := { b e -> b ^ e }", ans = "u:a_nswer := { @ -> 42 }";
const tPow = typeOf(pow, "u:p_ow"), tTwo = typeOf(`${pow}\nu:t_woTo := u:p_ow 2`, "u:t_woTo"), tTen = typeOf("u:t_enMinus := ('-)_ 10", "u:t_enMinus");
const tAns = typeOf(ans, "u:a_nswer"), tNeg = typeOf("u:n_egate := n_eg", "u:n_egate");
const tAbsThen = typeOf("u:a_bsThen := 'a_bs c_ompose", "u:a_bsThen"), tNegAbs = typeOf("u:n_egAbs := 'n_eg 'a_bs c_ompose", "u:n_egAbs");
const APL = "{APL|@apl}";
const tri = "u:t_ri := { (a, b, c) -> a + b * c }";
const fmtOf = (e) => xetal(["fmt", "-e", e]).trim();
const tMinus = typeOf("u:m_inus := '-", "u:m_inus"), tComp = typeOf("u:c_omp := c_ompose", "u:c_omp");
// a type's argument types, one socket each: the arrows at the top level, after any constraint
const sockets = (t) => { const b = t.replace(/^.*=> /, ""); const parts = []; let d = 0, cur = ""; for (let i = 0; i < b.length; i++) { const c = b[i]; if (c === "(") d++; if (c === ")") d--; if (d === 0 && b.startsWith(" -> ", i)) { parts.push(cur); cur = ""; i += 3; continue; } cur += c; } parts.push(cur); return parts.slice(0, -1).map((p) => p.replace(/^\((.*)\)$/, "$1")); };
// left: how many of the first sockets are written on the function's left (c_ompose: its two functions)
const step = (text, fn, t, arg, out, left = 0) => ({ text, box: { fn, slots: sockets(t), ...(left ? { left } : {}) }, ...(arg !== undefined ? { arg } : { type: t }), ...(out ? { out } : {}) });
const scenes = [
  // the title over the author's moving picture of a train (2026-12-05), its own sound muted under the music
  { id: "title", seconds: 5, heading: "Pipelines and composition", lines: ["Joining functions together"], clip: titleClip, mute: true },
  { id: "recap", seconds: 14, heading: "Last time", narration: "Last time, functions were values. We passed them, stored them, and returned them. Today, we join them together.", lines: [], slide: { type: "points", steps: [1, 2, 3], items: [{ text: "Last time", sub: "functions as values" }, { text: "Passed, stored, returned" }, { text: "Today", sub: "joining functions" }] } },
  // APL valence (niladic, monadic, dyadic; ambivalent minus) against X_eTaL (docs/all-about-functions.md, X_eTaL 38b5f24d,
  // 2026-12-05: a function takes one or two arguments, a right one and sometimes a left one; one argument is true of the
  // types, a two-argument function being curried); every result and type below is what the pinned xetal prints
  { id: "break-args", seconds: 5, heading: "How a function takes its arguments", lines: [], slide: { type: "points", items: [{ text: "In APL", sub: "niladic, monadic, dyadic" }, { text: "In X_eTaL", sub: "a right argument, and sometimes a left" }, { text: "How a line is read", sub: "from the right" }, { text: "Underneath", sub: "curried, one argument at a time" }] } },
  { id: "valence", seconds: 26, heading: "In APL: valence", narration: `In ${APL}, a function is niladic, monadic, or dyadic. A niladic function takes no argument. Monadic takes one, on its right. Dyadic takes two, one on each side. A function that can be used both ways is ambivalent. Minus is ambivalent. With one argument it negates, and with two, it subtracts.`, lines: [], slide: { type: "points", steps: [0, 1, 2, 3, 4, 4, 4], items: [{ text: "Niladic", sub: "no argument" }, { text: "Monadic", sub: "one, on its right", code: "-5" }, { text: "Dyadic", sub: "two, one on each side", code: "10-3" }, { text: "Ambivalent", sub: "minus: negate with one, subtract with two" }] } },
  { id: "one-arg", seconds: 26, heading: "X_eTaL: one or two arguments", narration: `In ${X_}, a function takes one or two arguments. A right one, and sometimes a left one. Each function has a fixed number. Negate takes one. Minus, a symbol, always takes two, so minus alone is refused.`, lines: [], panel: panel([x("n_eg 5"), r("n_eg 5"), x("10 - 3"), r("10 - 3"), x("- 5"), err("- 5")], [[], [], [0, 1], [2, 3], [2, 3, 4, 5]]) },
  { id: "none-or-many", seconds: 22, heading: "None, or three or more", narration: "A function that needs nothing takes the unit value, an at sign. Three or more values go together, in one tuple.", lines: [], panel: panel([x(ans), x("u:a_nswer @"), r(`${ans}\nu:a_nswer @`), x(tri), x("u:t_ri (1, 2, 3)"), r(`${tri}\nu:t_ri (1, 2, 3)`)], [[0, 1, 2], [3, 4, 5]]) },
  // docs/all-about-functions.md section 3: find a function word; all to its right is its right argument, the one value to its left its left
  { id: "reading", seconds: 26, heading: "How a line is read", narration: "To work out a line, find a function word. Everything to its right is its right argument. The one value directly to its left is its left argument. There is no precedence. Format shows the grouping, with all the brackets written.", lines: [], panel: panel([x("10 - 3 - 2"), o("xetal fmt"), x(fmtOf("10 - 3 - 2")), r("10 - 3 - 2"), x("'+ r_/ 2 * r_ange 4"), x(fmtOf("'+ r_/ 2 * r_ange 4")), r("'+ r_/ 2 * r_ange 4")], [[0], [0], [0], [0, 1, 2, 3], [0, 1, 2, 3, 4, 5, 6]]) },
  { id: "curry-flow", seconds: 26, heading: "Underneath: one argument at a time", narration: "Underneath, a call with two arguments is two steps. Power has a slot for each. It takes its left argument first. What comes out is a smaller function, waiting for the right one. Given ten, it gives one thousand and twenty four.", lines: [], slide: { type: "curry", steps: [0, 1, 2, 2, 3], items: [step("power", "u:p_ow", tPow), step("takes 2", "u:p_ow", tPow, "2", { fn: "u:p_ow 2", slots: sockets(tTwo), type: tTwo }), step("takes 10", "u:p_ow 2", tTwo, "10", { value: out(`${pow}\n2 u:p_ow 10`) })] } },
  { id: "partial-flow", seconds: 26, heading: "Partial application", narration: "Giving a function only its first argument is partial application. A symbol cannot be written with one side, so quote it, and apply it. With nothing on its left, the ten fills the first slot. So this is ten minus, not minus ten. Given three, it gives seven.", lines: [], slide: { type: "curry", steps: [0, 1, 2, 2, 3], items: [step("minus", "'-", tMinus), step("takes 10", "'-", tMinus, "10", { fn: "('-)_ 10", slots: sockets(tTen), type: tTen }), step("takes 3", "('-)_ 10", tTen, "3", { value: out("(('-)_ 10)_ 3") })] } },
  // research2 Video 11: a line of array code is a pipeline, read right to left
  { id: "pipeline", seconds: 22, heading: "A line is a pipeline", narration: "A line of array code is already a pipeline. It runs from right to left. Here, the list times itself squares every item. Then plus reduce sums them. The sum of squares is fifty two.", lines: [], panel: panel([x(v), x("'+ r_/ v * v"), r(`${v}\n'+ r_/ v * v`)], [[0], [0, 1], [0, 1], [0, 1, 2]]) },
  { id: "named-steps", seconds: 16, heading: "Naming the steps", narration: "The same pipeline, with a name for each step. Each step gets its own line. Both give the same answer.", lines: [], panel: panel([x(v), x("sq := v * v"), x("'+ r_/ sq"), r(`${v}\nsq := v * v\n'+ r_/ sq`)], [[0], [0, 1], [0, 1, 2, 3]]) },
  { id: "as-function", seconds: 16, heading: "A pipeline as a function", narration: "Put the pipeline in a lambda, and name it. Now it is a function, ready for any list.", lines: [], panel: panel([x(sumSq), x("u:s_umSq 3 1 4 1 5"), r(`${sumSq}\nu:s_umSq 3 1 4 1 5`)], [[0], [0, 1, 2]]) },
  { id: "break-1", seconds: 5, heading: "Composition", lines: [], slide: { type: "points", items: [{ text: "Compose" }, { text: "Atop trains" }, { text: "Trains inside trains" }] } },
  // reference.md c_ompose: 'f 'g c_ompose x is f applied to g applied to x
  { id: "compose", seconds: 22, heading: "Compose", narration: "Compose takes two functions, and makes one. The nearer one applies first. Absolute value first, then negate. Swap them, and negate comes first. Reverse first, then first. That gives the last item.", lines: [], panel: panel([x("'n_eg 'a_bs c_ompose -5"), r("'n_eg 'a_bs c_ompose -5"), x("'a_bs 'n_eg c_ompose -5"), r("'a_bs 'n_eg c_ompose -5"), x("'f_irst 'r_ev c_ompose 1 2 3"), r("'f_irst 'r_ev c_ompose 1 2 3")], [[0, 1], [0, 1], [0, 1], [2, 3], [4, 5], [4, 5]]) },
  // c_ompose takes three arguments, one at a time: its partial applications typed by xetal type
  { id: "compose-flow", seconds: 26, heading: "Compose, one argument at a time", narration: "Compose has three slots. Two functions, written on its left, and a value, on its right. The nearer function goes in first. Given absolute value, it waits for a second function. Given negate, it is a function of one value. Given minus five, it gives the answer.", lines: [], slide: { type: "curry", steps: [1, 1, 1, 2, 3, 4], items: [step("compose", "c_ompose", tComp, undefined, undefined, 2), step("takes abs", "c_ompose", tComp, "'a_bs", { fn: "'a_bs c_ompose", slots: sockets(tAbsThen), left: 1, type: tAbsThen }, 2), step("takes neg", "'a_bs c_ompose", tAbsThen, "'n_eg", { fn: "'n_eg 'a_bs c_ompose", slots: sockets(tNegAbs), type: tNegAbs }, 1), step("takes -5", "'n_eg 'a_bs c_ompose", tNegAbs, "-5", { value: out("'n_eg 'a_bs c_ompose -5") })] } },
  // reference.md: the atop train [f g] x is the same as 'f 'g c_ompose x
  { id: "atop", seconds: 22, heading: "An atop train", narration: "In square brackets, functions make a train. Two of them make an atop. The right one applies first, then the left one, on top. It is compose, written shorter.", lines: [], panel: panel([x("[n_eg a_bs] -5 7"), r("[n_eg a_bs] -5 7"), x("[f_irst r_ev] 1 2 3"), r("[f_irst r_ev] 1 2 3")], [[0, 1], [0, 1], [2, 3], [0, 1, 2, 3]]) },
  { id: "named-train", seconds: 18, heading: "A train is a function", narration: "A train is a function. Bind it to a name, and call it. Or quote it, and pass it to each.", lines: [], panel: panel([x(last), x("u:l_ast 1 2 3"), r(`${last}\nu:l_ast 1 2 3`), x("'[n_eg a_bs] e_ach -1 2 -3"), r("'[n_eg a_bs] e_ach -1 2 -3")], [[0, 1, 2], [3, 4]]) },
  { id: "nested", seconds: 18, heading: "Trains inside trains", narration: "For three steps, put a train inside a train. Reverse, then absolute value, then negate.", lines: [], panel: panel([x("[[n_eg a_bs] r_ev] 1 -2 3"), r("[[n_eg a_bs] r_ev] 1 -2 3")], [[0], [0, 1]]) },
  // combinators-macros-and-trains.md: the dyadic atop x [f_ g_] y is f (x g y), the Blackbird
  { id: "dyadic-atop", seconds: 20, heading: "An atop between two values", narration: "Between two values, an atop works too. The right function takes both of them. The left one applies to its result. Here, negate the difference. Or, the tally of the joined list.", lines: [], panel: panel([x("3 [n_eg -] 5"), r("3 [n_eg -] 5"), x("1 2 3 [t_ally c_at] 4 5"), r("1 2 3 [t_ally c_at] 4 5")], [[0], [0], [0], [0, 1], [2, 3]]) },
  { id: "break-2", seconds: 5, heading: "Forks", lines: [], slide: { type: "points", items: [{ text: "Three functions" }, { text: "Between two values" }, { text: "Hooks", sub: "identity, left and right" }] } },
  // learn-xetal: u:m_ean := ['+ r_/ / t_ally], (sum x) / (tally x); APL (+/ div tally)
  { id: "fork", seconds: 26, heading: "A fork", narration: "Three functions make a fork. The outer two each apply to the argument. The middle one joins their results. Here, the sum, divided by the tally. That is the mean.", lines: [], panel: panel([x(mean), x("u:m_ean 1 2 3 4"), r(`${mean}\nu:m_ean 1 2 3 4`)], [[0], [0], [0], [0, 1, 2]]) },
  { id: "spread", seconds: 16, heading: "Another fork", narration: "The largest, minus the smallest. A fork gives the spread.", lines: [], panel: panel([x("['m_ax r_/ - 'm_in r_/] 3 1 4 1 5"), r("['m_ax r_/ - 'm_in r_/] 3 1 4 1 5")], [[0], [0, 1]]) },
  { id: "dyadic", seconds: 18, heading: "A fork between two values", narration: "Between two values, each outer function takes both of them. Here, the sum, times the difference.", lines: [], panel: panel([x("1 2 [+ * -] 3 4"), r("1 2 [+ * -] 3 4")], [[0], [0, 1]]) },
  // reference.md i_d: [i_d F G] x is x F (G x), a hook; l_eft and r_ight pick an argument for each side
  { id: "hook", seconds: 24, heading: "Identity makes a hook", narration: "Identity gives back its argument unchanged. On the left of a fork, it keeps the original. Here, a word matched against its reverse. Level is the same both ways. And a list, joined to its reverse.", lines: [], panel: panel([x("[i_d m_atch r_ev] \"level\""), r("[i_d m_atch r_ev] \"level\""), x("[i_d c_at r_ev] 1 2 3"), r("[i_d c_at r_ev] 1 2 3")], [[0], [0, 1], [2, 3]]) },
  { id: "tacks", seconds: 14, heading: "Left and right", narration: "Between two values, left and right each pick one side. Swap them, and it is four minus three. A lambda can do the same.", lines: [], panel: panel([x("3 [l_eft - r_ight] 4"), r("3 [l_eft - r_ight] 4"), x("3 [r_ight - l_eft] 4"), r("3 [r_ight - l_eft] 4"), x("3 { _l - _r } 4"), r("3 { _l - _r } 4"), x("3 { _r - _l } 4"), r("3 { _r - _l } 4")], [[0, 1], [0, 1, 2, 3], [4, 5, 6, 7]]) },
  // a value in a train is error[bad-train] at dec771ee (a constant in a fork is proposed, X_eTaL step 201); a lambda works
  { id: "functions-only", seconds: 20, heading: "Functions only", narration: "A train holds functions only. A number in it is refused. Wrap the comparison in a lambda, and it works.", lines: [], panel: panel([x("[2 = r_ange] 3"), err("[2 = r_ange] 3"), x("[{ 2 = _r } r_ange] 3"), r("[{ 2 = _r } r_ange] 3")], [[0, 1], [0, 1], [2, 3]]) },
  { id: "break-birds", seconds: 5, heading: "The same shapes, as birds", lines: [], slide: { type: "points", items: [{ text: "The combinators library" }, { text: "Swap and selfie" }, { text: "Value first" }, { text: "A shape with no train" }] } },
  // lib/Combinators.xtl: Smullyan's birds, each with its ## example; docs/combinators-macros-and-trains.md maps them to trains
  { id: "birds", seconds: 22, heading: "The combinators library", narration: "A library of combinators names these shapes after birds. Load it, with a short prefix. The cardinal swaps the two arguments. Swap, a built in, does the same.", lines: [], panel: panel([x(useC), x("10 '- c:C_ 3"), x("10 '- s_wap 3"), rr(`${useC}\n10 '- c:C_ 3`, "10 '- s_wap 3")], [[0], [0], [0, 1, 3], [1, 2, 3]]) },
  { id: "warbler", seconds: 16, heading: "The warbler", narration: "The warbler gives one value to both sides. A fork with identity on each side does it too.", lines: [], panel: panel([x("'* c:W_ 4"), x("[i_d * i_d] 4"), rr(`${useC}\n'* c:W_ 4`, "[i_d * i_d] 4")], [[0, 2], [1, 2]]) },
  { id: "thrush", seconds: 14, heading: "The thrush", narration: "The thrush puts the value first, and the function after it.", lines: [], panel: panel([x("3 c:T_ 'n_eg"), r(`${useC}\n3 c:T_ 'n_eg`)], [[0, 1]]) },
  { id: "psi", seconds: 24, heading: "A shape with no train", narration: "Some shapes have no train. This bird applies one function to both sides, then joins the results. Here, two words, compared by their tally. Trains cover the common shapes. The library covers the rest, and its birds can be passed as values.", lines: [], panel: panel([x(psi), r(`${useC}\n${psi}`)], [[0], [0], [0, 1], [0, 1], [0, 1]]) },
  { id: "break-3", seconds: 5, heading: "Seeing inside", lines: [], slide: { type: "points", items: [{ text: "The explorer" }, { text: "Expand" }] } },
  // docs/exploring.md: the tree draws a train by its shape, a fork's middle function above the two outer ones
  { id: "explore", seconds: 24, heading: "The explorer", narration: `The explorer runs a line, and keeps the value of every part. Its tree draws a fork by its shape. Divide is on top, with sum and tally under it. Episode twelve looks closer.`, lines: [], panel: panel([x(mean), x("u:m_ean 2 4 9 1"), o("xetal explore mean.xtl", "then Ctrl-T"), { box: tree.join("\n"), label: "the tree" }], [[0, 1, 2], [3], [3], [3]]) },
  // lib/Combinators.xtlm m:B_< (its own ## example): the Bluebird, written in place as a lambda
  { id: "expand", seconds: 24, heading: "A macro that composes", narration: `A macro can compose too. The combinators library has one. It writes the lambda for you, before the program runs. Expand shows the code it wrote.`, lines: [], panel: panel([x(useC), x(bird), x("u:s_umTo 4"), r(`${useC}\n${bird}\nu:s_umTo 4`), o("xetal expand", "expanded"), x(expanded)], [[0, 1, 2, 3], [0, 1, 2, 3], [4, 5], [4, 5]]) },
  { id: "summary", seconds: 20, heading: "In short", narration: "To sum up. A line is a pipeline, running right to left. Compose joins two functions. A train does it with brackets. Two make an atop, and three make a fork.", lines: [], slide: { type: "points", steps: [0, 1, 2, 3, 4], items: [{ text: "A line is a pipeline", sub: "right to left" }, { text: "Compose", sub: "two functions into one" }, { text: "Atop", sub: "two functions in brackets" }, { text: "Fork", sub: "three, the middle joins" }] } },
  { id: "next", seconds: 12, heading: "Next time: check it", narration: "Next time, checking a program. Types, and lints.", lines: [], slide: { type: "points", steps: [1, 2], items: [{ text: "Episode 11", sub: "check it" }, { text: "Types and lints" }] } },
  { id: "next-error", seconds: 8, atLeast: 6, heading: "A type error", narration: "A type error, found before the program runs.", lines: [], panel: panel([x(half), x("u:h_alf \"ten\""), err(`${half}\nu:h_alf "ten"`)], [[0, 1, 2]]) },
  // the preview of episode 11: shown and named, not explained; each printed by the pinned xetal
  { id: "next-type", seconds: 8, atLeast: 6, heading: "Its type", narration: "The type of the mean, inferred.", lines: [], panel: panel([o("xetal type mean.xtl"), o(typed)], [[0, 1]]) },
  { id: "next-lint", seconds: 8, atLeast: 6, heading: "A lint", narration: "And a lint, with a simpler way to write it.", lines: [], panel: panel([x("'{ x -> n_eg x } e_ach 1 2 3"), o("xetal lint lam.xtl"), o(finding.replace(/: .*$/, "")), ...finding.replace(/^[^:]*: /, "").split(": ").map((t) => o(t))], [[0, 1, 2, 3, 4]]) },
  { id: "next-explain", seconds: 8, atLeast: 6, heading: "Why", narration: "Every lint explains itself.", lines: [], panel: panel([o("xetal lint --explain redundant-lambda"), o(explained)], [[0, 1]]) },
  { id: "next-fix", seconds: 8, atLeast: 6, heading: "A fix", narration: "Many can fix the code for you.", lines: [], panel: panel([o("xetal lint --fix lam.xtl"), o(fixedSay), x(fixed)], [[0, 1, 2]]) },
  { id: "next-allow", seconds: 8, atLeast: 6, heading: "On purpose", narration: "And a note in the code allows one, where it is meant.", lines: [], panel: panel([x("n! := 0"), o(globalWarn), x("# lint: allow global-mutable"), x("n! := 0")], [[0, 1, 2, 3]]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, write a fork of your own. Then write it again, as a lambda. The links are in the description.", lines: ["write a fork of your own", "then write it as a lambda", "links in the description"] },
  S("cta"), S("close"),
];
const { scenes: _, youtube, poster, ...h } = l;
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/game-music/explore-A.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "al-10-pipelines", title: "Pipelines and function composition", summary: "Array languages, episode 10: pipelines and function composition in X_eTaL. A line runs right to left as a pipeline; compose joins two functions; trains do it in brackets: atops, chained atops, forks, forks between two values, hooks with identity, left and right. The explorer draws a fork as a tree, and expand shows the lambda a composition macro writes.", order: 109, poster: 7350, youtube: "K4utz6nCSI0", published: "2026-12-07", brand: "Array Languages: episode 10", scenes };
writeFileSync("lessons/al-10-pipelines/lesson.json", JSON.stringify(lesson, null, 2) + "\n");
