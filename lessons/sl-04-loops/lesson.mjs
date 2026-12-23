// lessons/sl-04-loops/lesson.json from this file: node lessons/sl-04-loops/lesson.mjs (from the repository root).
// Stack Languages, episode 4 (docs/stack-languages-video-series-plan.md): loops and recursion. BEGIN UNTIL, BEGIN
// WHILE REPEAT (GCD, its stack a pass at a time), DO LOOP and I, steps (+LOOP, which none of the three Forths has,
// done with BEGIN WHILE REPEAT), ?DO, nested loops and J, LEAVE (on Reva: COR24 Forth and Forthlet lack it) and
// UNLOOP EXIT, RECURSE, the sum of 1 to n three ways, balance, and AGAIN. Every Forth line is run when this file
// writes the lesson: on COR24 Forth (scripts/forth.sh, the forth-from-forth kernel, not changed now: the author,
// 2026-12-19) or on Reva (reva-fork). Forth words are in capitals in the narration, so the captions show them as
// typed, with the voice given the spoken form ({IF|if}); then is said only as the word THEN (the author,
// 2026-12-22). No page recording: the page shows no typed lines (the author, 2026-12-22). The title picture is the
// author's (work/sl-04-loops/title.jpg); the stack pictures are drawn here as SVG into work/sl-04-loops/pics/.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const l = JSON.parse(readFileSync("lessons/al-19-errors/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);
const D = "lessons/sl-04-loops", PICS = resolve("work/sl-04-loops/pics");
mkdirSync(PICS, { recursive: true });
const FORTHLET = resolve("../../sw-vibe-coding/forthlet/forth/target/release/forthlet");

// Forth, run: the lines are typed in one session (a definition stays for the next line); each shown as typed, then
// what COR24 Forth printed for it, on one line as a terminal shows it. Lines of a session are split by the "ok" each
// line ends with.
const session = (...lines) => {
  const r = spawnSync("scripts/forth.sh", [], { input: lines.join("\n") + "\n", encoding: "utf8" });
  if (r.status !== 0) throw new Error(`forth: ${lines}: exit ${r.status}\n${r.stderr}`);
  const outs = r.stdout.replace(/\n$/, "").split(/(?<=ok)\n/);
  if (outs.length !== lines.length) throw new Error(`forth: ${lines.length} lines, ${outs.length} outputs: ${JSON.stringify(r.stdout)}`);
  return lines.map((t, i) => ({ t, out: outs[i].replace(/\n/g, "  ").trim() }));
};
const forth = (...lines) => lines.flatMap((t) => session(t)).map(({ t, out }) => ({ code: out === "ok" ? `${t}      ok` : `${t}      ${out}` }));
// Forthlet: each line in its own run (-e); it prints no "ok" when run so
const forthlet = (...lines) => lines.map((t) => {
  const r = spawnSync(FORTHLET, ["-e", t], { input: "", encoding: "utf8" });
  if (r.status !== 0) throw new Error(`forthlet: ${t}: exit ${r.status}\n${r.stderr}`);
  return { code: `${t}      ${r.stdout.trim()}` };
});
const panel = (lines, focus = [[]]) => {
  if (lines.length > 8) throw new Error(`a panel of ${lines.length} rows`);
  return { type: "code", lines, focus };
};
// A stack picture: the line of words with the current one marked, the stack (bottom first) as a column of cells,
// and what has been printed.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pic = (name, { words = [], at = -1, stack = [], out = "", note = "" }) => {
  const W = 1920, H = 1080, mono = "Menlo, 'DejaVu Sans Mono', monospace", sans = "Helvetica, Arial, sans-serif";
  const ink = "rgb(230,237,243)", dim = "rgb(120,140,130)", accent = "rgb(86,211,136)", panel = "rgb(24,38,30)", rule = "rgb(44,62,52)";
  let x = 0; const cw = 58, gap = 40;
  const total = words.reduce((a, w) => a + w.length * cw + gap, -gap);
  x = (W - total) / 2;
  const wordSvg = words.map((w, i) => {
    const wd = w.length * cw, cx = x + wd / 2;
    const s = `${i === at ? `<rect x="${x - 18}" y="70" width="${wd + 36}" height="120" rx="14" fill="none" stroke="${accent}" stroke-width="5"/>` : ""}<text x="${cx}" y="160" font-family="${mono}" font-size="96" text-anchor="middle" fill="${i === at ? accent : i < at ? dim : ink}">${esc(w)}</text>`;
    x += wd + gap; return s;
  }).join("");
  const cellW = 300, cellH = 96, baseY = 760, sx = W / 2 - cellW / 2;
  const cells = stack.map((v, i) => {
    const y = baseY - (i + 1) * cellH, top = i === stack.length - 1;
    return `<rect x="${sx}" y="${y}" width="${cellW}" height="${cellH - 10}" rx="10" fill="${top ? "rgb(20,56,42)" : panel}" stroke="${top ? accent : rule}" stroke-width="4"/><text x="${W / 2}" y="${y + 62}" font-family="${mono}" font-size="60" text-anchor="middle" fill="${ink}">${esc(v)}</text>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="#0b120e"/>
${wordSvg}
<line x1="${sx - 30}" y1="${baseY}" x2="${sx + cellW + 30}" y2="${baseY}" stroke="${dim}" stroke-width="6"/>
<text x="${sx - 60}" y="${baseY + 2}" font-family="${sans}" font-size="34" text-anchor="end" fill="${dim}">the stack</text>
${stack.length ? `<text x="${sx + cellW + 40}" y="${baseY - stack.length * cellH + 56}" font-family="${sans}" font-size="34" fill="${dim}">top</text>` : `<text x="${W / 2}" y="${baseY - 40}" font-family="${sans}" font-size="38" text-anchor="middle" fill="${dim}">empty</text>`}
${cells}
${out ? `<text x="${W - 260}" y="${baseY - 40}" font-family="${sans}" font-size="34" text-anchor="middle" fill="${dim}">printed</text><text x="${W - 260}" y="${baseY - 110}" font-family="${mono}" font-size="96" text-anchor="middle" fill="${accent}">${esc(out)}</text>` : ""}
${note ? `<text x="260" y="${baseY - 110}" font-family="${mono}" font-size="64" text-anchor="middle" fill="${accent}">${esc(note)}</text>` : ""}
</svg>`;
  const p = `${PICS}/${name}.svg`; writeFileSync(p, svg); return p;
};


// Forthlet with a definition first: the definition, then one line, in one run
const forthletAfter = (def, ...lines) => lines.map((t) => {
  const r = spawnSync(FORTHLET, ["-e", def, "-e", t], { input: "", encoding: "utf8" });
  if (r.status !== 0) throw new Error(`forthlet: ${t}: exit ${r.status}\n${r.stderr}`);
  return { code: `${t}      ${r.stdout.trim()}`.trimEnd() };
});
// Reva (reva-fork): each line in its own run; it prints no "ok" when run so
const REVA = resolve("../reva-fork/target/release/reva");
const reva = (...lines) => lines.map((t) => {
  const r = spawnSync(REVA, ["-e", `${t} bye`], { input: "", encoding: "utf8" });
  if (r.status !== 0) throw new Error(`reva: ${t}: exit ${r.status}\n${r.stderr}`);
  return { code: `${t}      ${r.stdout.trim()}` };
});
const d = (run) => (...ts) => ts.map((t) => { const x = run.find((z) => z.t === t); if (!x) throw new Error(`no run of ${t}`); return { code: x.out === "ok" ? `${t}      ok` : `${t}      ${x.out}` }; });



const gcdPics = [["48", "18"], ["18", "12"], ["12", "6"], ["6", "0"], ["6"]].map((stack, i) => pic(`gcd-${i}`, { words: ["48", "18", "GCD"], at: 2, stack, note: i < 4 ? `pass ${i + 1}` : "DROP" }));

const factPics = [["3"], ["3", "2"], ["3", "2", "1"], ["3", "2", "1"], ["3", "2"], ["6"]].map((stack, i) => pic(`fact-${i}`, { words: ["3", "FACT", "."], at: 1, stack, note: ["FACT 3", "calls FACT 2", "calls FACT 1", "stops", "2 * 1", "3 * 2"][i] }));
const runPair = (...lines) => session(...lines).map(({ t, out }) => ({ code: out === "ok" ? `${t}      ok` : `${t}      ${out}` }));
const sum3 = runPair(": SUM3 ( -- n ) 0 3 0 DO I + LOOP ;", "SUM3 .S"), bad3 = runPair(": BAD3 ( -- n ) 0 3 0 DO DUP I + LOOP ;", "BAD3 .S");

const cdPics = [[["3"], ""], [["2"], "3"], [["1"], "3 2"], [["0"], "3 2 1"], [[], "3 2 1"]].map(([stack, out], i) => pic(`cd-${i}`, { words: ["3", "COUNTDOWN"], at: 1, stack, out, note: ["start", "pass 1", "pass 2", "pass 3", "DROP"][i] }));
// The trampoline: mutual recursion (even and odd) as steps that return a tag for the next step (the author,
// 2026-12-22); only words met so far, no EXECUTE yet
const TRAMP = [": EVEN-STEP ( n -- n' tag ) DUP 0= IF DROP -1 0 ELSE 1- 2 THEN ;", ": ODD-STEP ( n -- n' tag ) DUP 0= IF DROP 0 0 ELSE 1- 1 THEN ;",
  ": BOUNCE ( n tag -- f ) BEGIN DUP WHILE 1 = IF EVEN-STEP ELSE ODD-STEP THEN REPEAT DROP ;", ": EVEN? ( n -- f ) 1 BOUNCE ;"];
const trampRun = session(...TRAMP, "10 EVEN? .  7 EVEN? .", "3 EVEN? .").map(({ t, out }) => ({ code: out === "ok" ? `${t}      ok` : `${t}      ${out}` }));
const bouncePics = [[["3", "1"], "EVEN-STEP"], [["2", "2"], "ODD-STEP"], [["1", "1"], "EVEN-STEP"], [["0", "2"], "ODD-STEP"], [["0", "0"], "done"], [["0"], "DROP"]].map(([stack, note], i) => pic(`bounce-${i}`, { words: ["3", "EVEN?"], at: 1, stack, note }));
// One COR24 Forth session for the definitions
const defs = session(
  ": COUNTDOWN ( n -- ) BEGIN DUP . 1- DUP 0= UNTIL DROP ;", "5 COUNTDOWN",
  ": GCD ( a b -- gcd ) BEGIN DUP WHILE TUCK MOD REPEAT DROP ;", "48 18 GCD .",
  ": SQUARES ( n -- ) 1+ 1 DO I DUP * . LOOP ;", "5 SQUARES",
  ": EVENS ( -- ) 0 BEGIN DUP 10 < WHILE DUP . 2 + REPEAT DROP ;", "EVENS",
  ": NONE ( -- ) 0 0 ?DO I . LOOP ;", "NONE",
  ": FIND5 ( -- ) 10 0 DO I 5 = IF I . UNLOOP EXIT THEN LOOP ;", "FIND5",
  ": FACT ( n -- n! ) DUP 1 > IF DUP 1- RECURSE * THEN ;", "5 FACT .",
  ": SUMN ( n -- sum ) 0 SWAP 1+ 1 DO I + LOOP ;", ": SUMR ( n -- sum ) DUP IF DUP 1- RECURSE + THEN ;", ": SUMF ( n -- sum ) DUP 1+ * 2 / ;", "100 SUMN .  100 SUMR .  100 SUMF .",
  ": FOREVER BEGIN AGAIN ;", "SEE FOREVER");
const dd = d(defs);
// The table prints over several lines: shown as the terminal shows it
const tableRun = (() => {
  const r = spawnSync("scripts/forth.sh", [], { input: ": TABLE ( -- ) 4 1 DO 4 1 DO I J * . LOOP CR LOOP ;\nTABLE\n", encoding: "utf8" });
  const out = r.stdout.replace(/\n$/, "").split("\n");
  if (out[0].trim() !== "ok") throw new Error(`table: ${r.stdout}`);
  return [{ code: ": TABLE ( -- ) 4 1 DO 4 1 DO I J * . LOOP CR LOOP ;      ok" }, { code: "TABLE" }, ...out.slice(1).map((x) => ({ code: "  " + x.trim() }))];
})();

const COR = "{COR24|core twenty four}";
const K = (w, say) => `{${w}|${say ?? w.toLowerCase()}}`;
const BEGIN = K("BEGIN"), UNTIL = K("UNTIL"), WHILE = K("WHILE"), REPEAT = K("REPEAT"), AGAIN = K("AGAIN"), DO = K("DO"), LOOP = K("LOOP"),
  I = K("I", "eye"), J = K("J", "jay"), LEAVE = K("LEAVE"), UNLOOP = K("UNLOOP", "un loop"), EXIT = K("EXIT"), RECURSE = K("RECURSE", "re curse"),
  QDO = K("?DO", "question do"), PLOOP = K("+LOOP", "plus loop"), IF = K("IF"), THEN = K("THEN"), DUP = K("DUP", "dupe"), DROP = K("DROP"),
  TUCK = K("TUCK"), MOD = K("MOD"), SEE = K("SEE");
const scenes = [
  { id: "title", seconds: 8, heading: "Loops and Recursion", lines: ["BEGIN UNTIL, DO LOOP,", "and words that call themselves"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/sl-04-loops/title.jpg"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: `Last time, flags, and decisions with ${IF}, ${K("ELSE")}, and ${THEN}. Today, loops, and words that call themselves.`, lines: [], slide: pts([0, 1], ["Last time: flags and decisions", "= < > 0=  AND OR  IF ELSE THEN"], ["Today: loops and recursion", "BEGIN UNTIL  DO LOOP  RECURSE"]) },
  { id: "plan", seconds: 14, heading: "The plan", narration: `First, loops that test a flag, ${BEGIN} with ${UNTIL}, or with ${WHILE} and ${REPEAT}. Second, counted loops, ${DO} and ${LOOP}. Third, leaving a loop early, and recursion. Like ${IF}, these words work only inside a definition.`, lines: [], slide: pts([0, 1, 2, 3], ["Loops on a flag", "BEGIN UNTIL  BEGIN WHILE REPEAT"], ["Counted loops", "DO LOOP I J ?DO"], ["Leaving, and recursion", "LEAVE UNLOOP EXIT RECURSE"], ["Inside a definition", "like IF"]) },
  { id: "until", seconds: 16, heading: "BEGIN UNTIL", narration: `${BEGIN} marks the top of a loop. The body runs, and ${UNTIL} takes a flag. False goes around again, and true ends the loop. Countdown prints a number, takes one off, and stops at zero.`, lines: [], panel: panel(dd(": COUNTDOWN ( n -- ) BEGIN DUP . 1- DUP 0= UNTIL DROP ;", "5 COUNTDOWN"), [[0], [0], [0], [0, 1]]) },
  { id: "until-run", seconds: 18, heading: "Its stack", narration: `Here is three countdown, a pass at a time. Three is printed, and one less leaves two. Two is not zero, so the flag is false, and the loop goes around. Two is printed, and one, the same way. One less leaves zero, the flag is true, and the loop ends. ${DROP} clears the zero.`, lines: [], images: [cdPics[0], cdPics[1], cdPics[1], cdPics[2], cdPics[3], cdPics[4]] },
  { id: "while", seconds: 18, heading: "BEGIN WHILE REPEAT", narration: `${WHILE} puts the test in the middle. True runs the rest of the body, and ${REPEAT} goes back to ${BEGIN}. False leaves the loop. Here is the greatest common divisor, by Euclid. Forty eight and eighteen give six.`, lines: [], panel: panel(dd(": GCD ( a b -- gcd ) BEGIN DUP WHILE TUCK MOD REPEAT DROP ;", "48 18 GCD ."), [[0], [0], [0], [0], [1]]) },
  { id: "gcd-run", seconds: 18, heading: "Its stack", narration: `Here is its stack, a pass at a time. Forty eight and eighteen. ${TUCK} and ${MOD} leave eighteen and twelve. Next, twelve and six. Next, six and zero. The zero ends the loop, and ${DROP} leaves six.`, lines: [], images: [gcdPics[0], gcdPics[0], gcdPics[1], gcdPics[2], gcdPics[3], gcdPics[4]] },
  { id: "do", seconds: 18, heading: "DO LOOP and I", narration: `${DO} takes a limit, and a start, from the stack. ${I} is the index, and ${LOOP} adds one to it. The loop stops before the limit. Squares prints the squares of one to five.`, lines: [], panel: panel(dd(": SQUARES ( n -- ) 1+ 1 DO I DUP * . LOOP ;", "5 SQUARES"), [[0], [0], [0], [0, 1]]) },
  { id: "steps", seconds: 16, heading: "Steps", narration: `Standard Forth has ${PLOOP}, which adds a step to the index. None of the three Forths of this series has it. A ${WHILE} loop does the same. Evens counts by two.`, lines: [], panel: panel([{ code: "\\ standard: 10 0 DO I . 2 +LOOP" }, ...dd(": EVENS ( -- ) 0 BEGIN DUP 10 < WHILE DUP . 2 + REPEAT DROP ;", "EVENS")], [[0], [0], [1], [1, 2]]) },
  { id: "qdo", seconds: 12, heading: "?DO", narration: `${DO} always runs its body at least once. ${QDO} skips the loop when the limit and the start are equal. None prints nothing.`, lines: [], panel: panel(dd(": NONE ( -- ) 0 0 ?DO I . LOOP ;", "NONE"), [[0], [0], [1]]) },
  { id: "nested", seconds: 16, heading: "Nested loops and J", narration: `Loops can nest. In the inner loop, ${I} is its own index, and ${J} is the index of the outer one. Table prints a small multiplication table.`, lines: [], panel: panel(tableRun, [[0], [0], [1, 2, 3, 4]]) },
  { id: "leave", seconds: 20, heading: "Leaving early", narration: `${LEAVE} ends a loop at once. ${COR} Forth does not have it, so here it runs on Reva, in lower case. To leave the whole word, ${UNLOOP} drops the loop index and limit, and ${EXIT} returns. They are kept on a second stack, the return stack, which comes in a later episode.`, lines: [], panel: panel([{ code: "\\ on Reva" }, ...reva(": l 10 0 do i dup . 4 = if leave then loop ;  l"), ...dd(": FIND5 ( -- ) 10 0 DO I 5 = IF I . UNLOOP EXIT THEN LOOP ;", "FIND5")], [[1], [0, 1], [2, 3], [2, 3]]) },
  { id: "recurse", seconds: 16, heading: "RECURSE", narration: `A word can call itself, with ${RECURSE}. The factorial of a number is the number, times the factorial of one less. Every recursion needs a base case, where it stops calling itself. Here, a number of one or less is left as it is, and the calls end. Five factorial is a hundred and twenty.`, lines: [], panel: panel(dd(": FACT ( n -- n! ) DUP 1 > IF DUP 1- RECURSE * THEN ;", "5 FACT ."), [[0], [0], [0], [0], [1]]) },
  { id: "fact-run", seconds: 20, heading: "Its stack", narration: `Here is three ${K("FACT", "fact")}, on the stack. It keeps three, and calls itself with two. That call keeps two, and calls itself with one. One is not over one, so the last call stops. Coming back, two times one is two. And three times two is six.`, lines: [], images: factPics },
  { id: "mutual", seconds: 20, heading: "Mutual recursion", narration: `Two words can call each other. A number is even when one less is odd, and odd when one less is even. But a Forth word must be defined before it is used, so the first word cannot call the second. Forth can also call a word indirectly, through a variable, or with ${K("DEFER")} and ${K("IS")}, in later episodes. Here, a trampoline solves it. Each step does one piece of work, and returns a tag, naming the step to run next.`, lines: [], panel: panel(trampRun.slice(0, 4), [[], [], [0, 1], [], [], [0, 1]]) },
  { id: "bounce", seconds: 18, heading: "The trampoline", narration: `Bounce is the trampoline. While the tag is not zero, it runs the step the tag names. Tag one is the even step, tag two the odd step, and zero means done. Ten is even, and seven is not. A full trampoline returns the next word itself, which needs ${K("EXECUTE")}, in a later episode.`, lines: [], panel: panel(trampRun.slice(2, 5), [[0], [0], [0], [2], [0]]) },
  { id: "bounce-run", seconds: 18, heading: "Its stack", narration: `Here is three even, a bounce at a time. The even step leaves two, and the tag for odd. The odd step leaves one, and the tag for even. At zero, the odd step leaves false, and tag zero ends the loop. With ${RECURSE}, each call waits on the return stack. Here, no call waits.`, lines: [], images: [bouncePics[0], bouncePics[1], bouncePics[2], bouncePics[3], bouncePics[4], bouncePics[5]] },
  { id: "sum", seconds: 20, heading: "One to n, three ways", narration: `Here is the sum of one to a hundred, done three ways. A counted loop adds each index. Recursion adds the number to the sum below it. And the formula of Gauss multiplies the number by one more, and halves it. All three give five thousand and fifty.`, lines: [], panel: panel(dd(": SUMN ( n -- sum ) 0 SWAP 1+ 1 DO I + LOOP ;", ": SUMR ( n -- sum ) DUP IF DUP 1- RECURSE + THEN ;", ": SUMF ( n -- sum ) DUP 1+ * 2 / ;", "100 SUMN .  100 SUMR .  100 SUMF ."), [[], [0], [1], [2], [3]]) },
  { id: "balance", seconds: 18, heading: "A loop must balance", narration: `Each pass of a loop must leave the stack as the next pass expects. Sum three adds each index to one total, and leaves one item. Bad three has a stray ${DUP}, and leaves one more item each pass. As with the two ways of ${IF}, Forth does not check it.`, lines: [], panel: panel([...sum3, ...bad3], [[], [0, 1], [2, 3], [2, 3]]) },
  { id: "again", seconds: 14, heading: "AGAIN", narration: `The Forth word ${BEGIN}, with ${AGAIN}, loops forever. ${SEE} shows a branch back to the start. The interpreter, which takes each line you type, is such a loop.`, lines: [], panel: panel(dd(": FOREVER BEGIN AGAIN ;", "SEE FOREVER"), [[0], [1], []]) },
  { id: "short", seconds: 18, heading: "In short", narration: `So, ${BEGIN} loops test a flag, with ${UNTIL} at the end, or ${WHILE} in the middle. ${DO} and ${LOOP} count, with ${I} and ${J} as the indexes. ${LEAVE} and ${UNLOOP} get out early. And ${RECURSE} lets a word call itself.`, lines: [], slide: pts([0, 1, 2, 3], ["BEGIN UNTIL, BEGIN WHILE REPEAT", "loops on a flag"], ["DO LOOP, ?DO, I, J", "counted loops"], ["LEAVE, UNLOOP EXIT", "out early"], ["RECURSE", "a word that calls itself"]) },
  { id: "next", seconds: 8, heading: "Next time", narration: `Next time, memory and data. ${K("VARIABLE")}, ${K("CONSTANT")}, fetch, and store.`, lines: [], slide: pts([0], ["Next time: memory and data", "VARIABLE CONSTANT @ ! HERE , ALLOT CREATE"]) },
  { id: "exercise", seconds: 16, heading: "Before the next episode", narration: `Before the next episode, define Collatz. While the number is over one, halve it when it is even, or make it three times it, plus one, when it is odd, and count the steps. Six Collatz, dot, should print eight.`, lines: [": COLLATZ ( n -- steps ) ... ;", "6 COLLATZ .   \\ 8", "try it at sw-embed.github.io/web-sw-cor24-forth"] },
  S("cta"), S("close"),
];
try { const v = JSON.parse(readFileSync(`${D}/voice.json`, "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { ...h.music, file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/winter-greensleeves.wav" };
const lesson = { ...h, slug: "sl-04-loops", title: "Loops and Recursion", summary: "Stack languages: loops and recursion in Forth. BEGIN UNTIL, BEGIN WHILE REPEAT (GCD), DO LOOP and I, steps without +LOOP, ?DO, nested loops and J, LEAVE, UNLOOP EXIT, RECURSE (factorial), the sum of 1 to n three ways, balance, and AGAIN.", order: 203, youtube: "WGztEMcdhZ4", published: "2026-12-23", palette: "green", brand: "Stack Languages: episode 4", scenes };
writeFileSync(`${D}/lesson.json`, JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
