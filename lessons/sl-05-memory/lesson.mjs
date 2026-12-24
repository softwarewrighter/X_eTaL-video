// lessons/sl-05-memory/lesson.json from this file: node lessons/sl-05-memory/lesson.mjs (from the repository root).
// Stack Languages, episode 5 (docs/stack-languages-video-series-plan.md): memory and data. VARIABLE, store and fetch,
// +! (COR24 Forth lacks it: defined), CONSTANT, HERE (in COR24 Forth the variable holding the next free address, so
// HERE @), comma, C, and ALLOT, CREATE (on Forthlet: in COR24 Forth it makes only a bare header), CELLS and CELL+
// (defined for COR24 Forth, a cell is three bytes there), C@ and C!, FILL and MOVE (on Reva), an array word, and few
// variables. Every Forth line is run when this file writes the lesson: on COR24 Forth (scripts/forth.sh, the
// forth-from-forth kernel, not changed now: the author, 2026-12-19), Forthlet or Reva. Forth words are in capitals in
// the narration, so the captions show them as typed, with the voice given the spoken form ({IF|if}). No page
// recording (the author, 2026-12-22). The title picture is from the author's images (work/sl-05-memory/title.jpg);
// the stack and memory pictures are drawn here as SVG into work/sl-05-memory/pics/.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const l = JSON.parse(readFileSync("lessons/al-19-errors/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);
const D = "lessons/sl-05-memory", PICS = resolve("work/sl-05-memory/pics");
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

// A memory picture: bytes in a row from an address, each stretch a box (its value inside, its first address below),
// the next free address marked, and a note.
const mem = (name, { base, parts, free = -1, mark = -1, note = "", title = "" }) => {
  const W = 1920, H = 1080, mono = "Menlo, 'DejaVu Sans Mono', monospace", sans = "Helvetica, Arial, sans-serif";
  const ink = "rgb(230,237,243)", dim = "rgb(120,140,130)", accent = "rgb(86,211,136)", fill = "rgb(24,38,30)", rule = "rgb(44,62,52)";
  const bytes = parts.reduce((a, p) => a + p.len, 0) + (free >= 0 ? 2 : 0), bw = Math.min(110, 1600 / bytes), x0 = (W - bytes * bw) / 2, y = 420, h = 160;
  let at = 0;
  const boxes = parts.map((p, i) => {
    const x = x0 + at * bw, w = p.len * bw, on = i === mark;
    const ticks = Array.from({ length: p.len - 1 }, (_, k) => `<line x1="${x + (k + 1) * bw}" y1="${y + h - 30}" x2="${x + (k + 1) * bw}" y2="${y + h}" stroke="${rule}" stroke-width="3"/>`).join("");
    const s = `<rect x="${x + 4}" y="${y}" width="${w - 8}" height="${h}" rx="12" fill="${on ? "rgb(20,56,42)" : p.empty ? "none" : fill}" stroke="${on ? accent : p.empty ? dim : rule}" stroke-width="4" ${p.empty ? 'stroke-dasharray="14 10"' : ""}/>${ticks}
<text x="${x + w / 2}" y="${y + 100}" font-family="${mono}" font-size="${p.small ? 44 : 64}" text-anchor="middle" fill="${p.empty ? dim : ink}">${esc(p.val)}</text>
<text x="${x + 6}" y="${y + h + 56}" font-family="${mono}" font-size="38" fill="${dim}">${base + at}</text>
${p.label ? `<text x="${x + w / 2}" y="${y - 30}" font-family="${sans}" font-size="40" text-anchor="middle" fill="${on ? accent : dim}">${esc(p.label)}</text>` : ""}`;
    at += p.len; return s;
  }).join("");
  const fx = x0 + at * bw;
  const freeSvg = free >= 0 ? `<line x1="${fx}" y1="${y - 70}" x2="${fx}" y2="${y + h + 70}" stroke="${accent}" stroke-width="6"/><text x="${fx + 16}" y="${y + h + 110}" font-family="${mono}" font-size="42" fill="${accent}">${base + at}</text><text x="${fx + 16}" y="${y - 40}" font-family="${sans}" font-size="40" fill="${accent}">next free</text>` : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="#0b120e"/>
${title ? `<text x="${W / 2}" y="190" font-family="${mono}" font-size="72" text-anchor="middle" fill="${ink}">${esc(title)}</text>` : ""}
${boxes}${freeSvg}
${note ? `<text x="${W / 2}" y="900" font-family="${sans}" font-size="52" text-anchor="middle" fill="${accent}">${esc(note)}</text>` : ""}
</svg>`;
  const p = `${PICS}/${name}.svg`; writeFileSync(p, svg); return p;
};
const run = (...lines) => session(...lines).map(({ t, out }) => ({ code: out === "ok" ? `${t}      ok` : `${t}      ${out}` }));

const vars = run("VARIABLE X  X .", "5 X !  X @ .");
const addr = vars[0].code.trim().split(/\s+/).at(-2);
const varPics = [[["5"], 0, ""], [["5", addr], 1, ""], [[], 2, ""], [[addr], 3, ""], [["5"], 4, ""], [[], 5, "5"]].map(([stack, at, out], i) => pic(`var-${i}`, { words: ["5", "X", "!", "X", "@", "."], at, stack, out }));
const plus = run(": +! ( n a -- ) DUP @ ROT + SWAP ! ;", "VARIABLE HITS  0 HITS !", "1 HITS +!  1 HITS +!  HITS @ .");
const cons = run("365 CONSTANT DAYS  DAYS .", "DAYS 7 / .");
const here = run("HERE @ .", "7 , HERE @ .", "65 C, HERE @ .", "10 ALLOT HERE @ .");
const hs = here.map((x) => +x.code.trim().split(/\s+/).at(-2));
if (hs[1] - hs[0] !== 3 || hs[2] - hs[1] !== 1 || hs[3] - hs[2] !== 10) throw new Error(`here: ${hs}`);
const P7 = { len: 3, val: "7", label: "comma" }, P65 = { len: 1, val: "65", label: "C,", small: true }, PA = { len: 10, val: "ten bytes", label: "ALLOT", empty: true, small: true };
const herePics = [[[], -1], [[P7], 0], [[P7, P65], 1], [[P7, P65, PA], 2]].map(([parts, mark], i) => mem(`here-${i}`, { base: hs[0], parts, free: 0, mark, title: ["HERE @", "7 ,", "65 C,", "10 ALLOT"][i] }));
const create = [{ code: "\\ on Forthlet" }, ...forthlet("CREATE X 3 , 4 ,  X @ .  X CELL+ @ ."), { code: "\\ on COR24 Forth" }, ...run("SEE VARIABLE")];
const cells = [{ code: "\\ on Forthlet" }, ...forthlet("2 CELLS ."), { code: "\\ on COR24 Forth" }, ...run(": CELLS ( n -- n*3 ) 3 * ;", ": CELL+ ( a -- a+3 ) 3 + ;", "2 CELLS .  100 CELL+ .")];
const bytes = run("VARIABLE W  65 W C!  66 W 1+ C!", "W C@ .  W 1+ C@ .", "W C@ EMIT  W 1+ C@ EMIT");
const fm = [{ code: "\\ on Reva" }, ...reva("create buf 8 allot  buf 8 42 fill  buf 8 type", "create a 1 , 2 , 3 ,  create b 3 cells allot  a b 3 cells move  b 2 cells + @ .")];
const arr = session(": CELLS ( n -- n*3 ) 3 * ;", "VARIABLE DATA  2 CELLS ALLOT", ": TH ( i a -- a' ) SWAP CELLS + ;", "10 0 DATA TH !  20 1 DATA TH !  30 2 DATA TH !", "1 DATA TH @ .", "DATA .", ": SUM ( a n -- sum ) 0 SWAP 0 DO OVER I CELLS + @ + LOOP NIP ;", "DATA 3 SUM .");
if (!/^60 /.test(arr[7].out)) throw new Error(`sum: ${arr[7].out}`);
const arrLines = arr.slice(0, 5).map(({ t, out }) => ({ code: out === "ok" ? `${t}      ok` : `${t}      ${out}` }));
const dataAt = +arr[5].out.split(/\s+/)[0];
const C = (v, label) => ({ len: 3, val: v, label });
const arrPics = [-1, 1, 1].map((mark, i) => mem(`arr-${i}`, { base: dataAt, parts: [C("10", "cell 0"), C("20", "cell 1"), C("30", "cell 2")], mark, title: ["DATA", "1 DATA TH", "1 3 * DATA +"][i] }));

const COR = "{COR24|core twenty four}";
const K = (w, say) => `{${w}|${say ?? w.toLowerCase()}}`;
const VARIABLE = K("VARIABLE"), CONSTANT = K("CONSTANT"), HERE = K("HERE"), ALLOT = K("ALLOT", "a lot"), CREATE = K("CREATE"), CELLS = K("CELLS"),
  CELLP = K("CELL+", "cell plus"), FILL = K("FILL"), MOVE = K("MOVE"), EMIT = K("EMIT"), X = K("X", "ex"), TH = K("TH", "tee, aitch"),
  DATA = K("DATA", "data"), DAYS = K("DAYS", "days"), HITS = K("HITS", "hits"), W = K("W", "double you"), SEE = K("SEE");
const scenes = [
  { id: "title", seconds: 8, heading: "Memory and Data", lines: ["VARIABLE, CONSTANT, HERE,", "cells, bytes, and arrays"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/sl-05-memory/title.jpg"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: `Last time, loops, and words that call themselves. Today, memory, and the data a program keeps there.`, lines: [], slide: pts([0, 1], ["Last time: loops and recursion", "BEGIN UNTIL  DO LOOP  RECURSE"], ["Today: memory and data", "VARIABLE @ !  HERE , ALLOT  CELLS"]) },
  { id: "plan", seconds: 14, heading: "The plan", narration: `First, variables and constants, and the two words that get and set memory. Second, the dictionary, which is memory too, and how it grows. Third, cells, bytes, and an array. Most lines run on ${COR} Forth, and a few on Forthlet and Reva.`, lines: [], slide: pts([0, 1, 2, 3], ["Variables and constants", "VARIABLE @ ! +! CONSTANT"], ["The dictionary grows", "HERE , C, ALLOT CREATE"], ["Cells, bytes, an array", "CELLS CELL+ C@ C! FILL MOVE"], ["Three Forths", "COR24 Forth, Forthlet, Reva"]) },
  { id: "var", seconds: 18, heading: "VARIABLE, store and fetch", narration: `${VARIABLE} ${X} makes a word named ${X}. ${X} leaves an {address|address} on the stack, a number naming a place in memory. Store, written as an exclamation mark, takes a number and an {address|address}, and puts the number there. Fetch, written as an at sign, takes an {address|address}, and leaves the number found there. So five ${X} store, ${X} fetch, dot, prints five.`, lines: [], panel: panel(vars, [[0], [0], [1], [1], [1]]) },
  { id: "var-run", seconds: 18, heading: "Its stack", narration: `Here is that line, a word at a time. Five goes on the stack. ${X} puts its {address|address} on top. Store takes both, and the stack is empty. ${X} puts the {address|address} back, and fetch replaces it with five. Last, dot prints the five.`, lines: [], images: varPics },
  { id: "plus", seconds: 16, heading: "Plus store, a counter", narration: `Standard Forth has plus store, which adds a number to what a variable holds. ${COR} Forth does not have it, so here it is, made from fetch and store. It fetches the old value, adds, and stores the sum. ${HITS} counts to two.`, lines: [], panel: panel(plus, [[0], [0], [0], [1, 2]]) },
  { id: "constant", seconds: 12, heading: "CONSTANT", narration: `${CONSTANT} names a number that does not change. ${DAYS} leaves the number itself, not an {address|address}, so there is no fetch. A year of days, divided by seven, is fifty two weeks.`, lines: [], panel: panel(cons, [[0], [0], [1]]) },
  { id: "here", seconds: 20, heading: "HERE, comma, ALLOT", narration: `The dictionary is memory too, and it grows as words are added. In standard Forth, ${HERE} leaves the next free {address|address}. In ${COR} Forth, ${HERE} is the variable that holds it, so ${HERE} fetch leaves it. Comma stores a number there, and moves on by one cell, three bytes here. ${K("C,", "see comma")} stores one byte, and ${ALLOT} moves on by any number of bytes.`, lines: [], panel: panel(here, [[], [0], [0], [1], [2, 3]]) },
  { id: "here-run", seconds: 16, heading: "As memory", narration: `Here it is as memory. Seven fills three bytes, at the old free {address|address}. Sixty five fills one more. ${ALLOT} keeps ten bytes for later, and the free {address|address} ends past them.`, lines: [], images: herePics },
  { id: "create", seconds: 20, heading: "CREATE", narration: `Standard ${CREATE} makes a word that leaves the {address|address} of what follows it, a named place in memory. Comma fills it. On Forthlet, ${X} holds three and four. In ${COR} Forth, ${CREATE} makes only the bare header of a word, and ${VARIABLE} is built from it. So in ${COR} Forth, an array is a variable, with more memory allotted.`, lines: [], panel: panel(create, [[1], [1], [0, 1], [2, 3], [3]]) },
  { id: "cells", seconds: 18, heading: "CELLS and CELL+", narration: `A cell is one stack item. On ${COR}, a twenty four bit {CPU|see, pee, you}, it is three bytes. On Forthlet and Reva, it is four. ${CELLS} turns a number of cells into bytes, and ${CELLP} moves an {address|address} on by one cell. ${COR} Forth has neither, so here they are.`, lines: [], panel: panel(cells, [[], [], [0, 1], [2, 3], [2, 3, 4]]) },
  { id: "bytes", seconds: 16, heading: "C@ and C!, bytes", narration: `${K("C@", "see fetch")} and ${K("C!", "see store")} are fetch and store, a byte at a time. Here, sixty five and sixty six go into the first two bytes of ${W}. Fetched, they print as numbers. The word ${EMIT} prints them as the letters {A|capital eh} and {B|capital bee}.`, lines: [], panel: panel(bytes, [[], [0], [1], [2]]) },
  { id: "fillmove", seconds: 16, heading: "FILL and MOVE", narration: `${FILL} sets a stretch of bytes to one value, and ${MOVE} copies a stretch. ${COR} Forth has neither, so these run on Reva, in lower case. Eight bytes of forty two print as eight stars. And after the move, the copy holds one, two, and three, so its third cell is three.`, lines: [], panel: panel(fm, [[1, 2], [0, 1, 2], [1], [2]]) },
  { id: "array", seconds: 20, heading: "An array word", narration: `Here is an idiom, an array word. ${VARIABLE} gives the first cell, and ${ALLOT} two more. ${TH} takes an index and an {address|address}, and leaves the {address|address} of that cell. Ten, twenty, and thirty go in, and cell one holds twenty. Counting starts at zero.`, lines: [], panel: panel(arrLines, [[1], [1], [2], [3, 4], [4]]) },
  { id: "array-run", seconds: 14, heading: "As memory", narration: `Here is the array in memory. Each cell is three bytes, so cell one starts three bytes in. The index times the cell size, plus the {address|address}, finds any cell.`, lines: [], images: arrPics },
  { id: "few", seconds: 16, heading: "Few variables", narration: `Forth programs keep few variables. A word takes its inputs from the stack, and leaves its results there, so it can be tested on its own. A variable is for state that lasts between words, like a counter, or a setting. And a value that never changes is a constant.`, lines: [], slide: pts([0, 0, 1, 2], ["The stack first", "inputs and results on the stack"], ["A variable for state", "a counter, a setting"], ["A constant for a fixed value", "365 CONSTANT DAYS"]) },
  { id: "short", seconds: 16, heading: "In short", narration: `So, ${VARIABLE} names an {address|address}, and fetch and store get and set it. ${CONSTANT} names a number. ${HERE}, comma, and ${ALLOT} grow the dictionary. And an array is an {address|address}, plus an index times the cell size.`, lines: [], slide: pts([0, 1, 2, 3], ["VARIABLE @ ! +!", "an address, read and written"], ["CONSTANT", "a number, named"], ["HERE , C, ALLOT", "the dictionary grows"], ["CELLS, an index", "an array"]) },
  { id: "next", seconds: 8, heading: "Next time", narration: `Next time, text and numbers. ${EMIT}, ${K("TYPE")}, number bases, and numbers printed in columns.`, lines: [], slide: pts([0], ["Next time: text and numbers", "EMIT CR TYPE .\" BASE HEX DECIMAL .R"]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: `Before the next episode, define sum. It takes the {address|address} of an array and a count, and adds up that many cells. With the array from this episode, ${DATA} three sum, dot, should print sixty.`, lines: [": SUM ( a n -- sum ) ... ;", "DATA 3 SUM .   \\ 60", "try it at sw-embed.github.io/web-sw-cor24-forth"] },
  S("cta"), S("close"),
];
try { const v = JSON.parse(readFileSync(`${D}/voice.json`, "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { ...h.music, file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/holly-concerto.wav" };
const lesson = { ...h, slug: "sl-05-memory", title: "Memory and Data", summary: "Stack languages: memory and data in Forth. VARIABLE, fetch and store, +!, CONSTANT, HERE, comma and ALLOT, CREATE, CELLS and CELL+, C@ and C!, FILL and MOVE, an array word, and few variables.", order: 204, youtube: "gguaE702F9M", published: "2026-12-26", palette: "green", brand: "Stack Languages: episode 5", scenes };
writeFileSync(`${D}/lesson.json`, JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
