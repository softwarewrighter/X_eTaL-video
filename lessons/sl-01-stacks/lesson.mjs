// lessons/sl-01-stacks/lesson.json from this file: node lessons/sl-01-stacks/lesson.mjs (from the repository root).
// Stack Languages, episode 1 (docs/stack-languages-video-series-plan.md): what a stack language is, postfix (reverse
// Polish), 3 4 + . on the stack a word at a time, .S DUP DROP SWAP OVER, other stack languages in passing, Forth in
// brief (Moore, Mohasco, the IBM 1130, 1968; NRAO from 1971), and COR24 Forth in the browser. Every Forth line is run
// on COR24 Forth (scripts/forth.sh, the forth-from-forth kernel) when this file writes the lesson, and shown as it
// prints (its .S prints "<3 >1 2 3": shown as is, the author, 2026-12-19). The stack pictures are drawn here as SVG
// into work/sl-01-stacks/pics/ (generated, never tracked).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const l = JSON.parse(readFileSync("lessons/al-19-errors/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);
const D = "lessons/sl-01-stacks", PICS = resolve("work/sl-01-stacks/pics");
mkdirSync(PICS, { recursive: true });

// Forth, run: each line as typed at the prompt, then what COR24 Forth printed, on one line as a terminal shows it
const forth = (...lines) => lines.map((t) => {
  const r = spawnSync("scripts/forth.sh", [], { input: t + "\n", encoding: "utf8" });
  if (r.status !== 0) throw new Error(`forth: ${t}: exit ${r.status}\n${r.stderr}`);
  const out = r.stdout.replace(/\n$/, "");
  if (!/ok$/.test(out)) throw new Error(`forth: ${t}: no ok: ${out}`);
  return { code: `${t}  ${out}` };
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

const W347 = ["3", "4", "+", "."];
const pile = [
  pic("pile-0", { stack: [] }), pic("pile-1", { stack: ["1"] }), pic("pile-2", { stack: ["1", "2"] }),
  pic("pile-3", { stack: ["1", "2", "3"] }), pic("pile-4", { stack: ["1", "2"], note: "3" }),
];
const run347 = [
  pic("r347-0", { words: W347, at: 0, stack: ["3"] }), pic("r347-1", { words: W347, at: 1, stack: ["3", "4"] }),
  pic("r347-2", { words: W347, at: 2, stack: ["7"] }), pic("r347-3", { words: W347, at: 3, stack: [], out: "7" }),
];
const shuffle = [
  pic("dup", { words: ["5", "DUP"], at: 1, stack: ["5", "5"] }), pic("drop", { words: ["1", "2", "DROP"], at: 2, stack: ["1"] }),
  pic("swap", { words: ["1", "2", "SWAP"], at: 2, stack: ["2", "1"] }), pic("over", { words: ["1", "2", "OVER"], at: 2, stack: ["1", "2", "1"] }),
];

const COR = "{COR24|core twenty four}", DOTS = "{.S|dot, ess}";
const scenes = [
  { id: "title", seconds: 8, heading: "What Is a Stack Language?", lines: ["Forth, the stack,", "and reverse Polish notation"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/sl-01-stacks/title-dishes.png"] },
  { id: "plan", seconds: 14, heading: "The plan", narration: `This is a new series, on stack languages. First, what a stack is, and the order a stack language writes in. Then the first words of Forth. A little history. And last, ${COR} Forth, running in the browser.`, lines: [], slide: pts([0, 0, 1, 2, 3], ["The stack", "and postfix: 3 4 +"], ["The first words", "+ - * / . .S DUP DROP SWAP OVER"], ["Forth", "from 1968"], ["COR24 Forth", "in the browser"]) },
  { id: "pile", seconds: 16, heading: "A stack", narration: "A stack is a pile of values. One goes on. Two goes on top of it. Then three. The last one on is the first one off.", lines: [], images: pile },
  { id: "postfix", seconds: 16, heading: "Infix and postfix", narration: "Most languages write three plus four, with the plus between its operands. That is infix. A stack language writes three, four, plus. The operator comes after its operands. That is postfix, also called reverse {Polish|Pole ish} notation.", lines: [], slide: pts([0, 0, 1, 1, 1], ["Infix", "3 + 4"], ["Postfix, reverse Polish", "3 4 +"]) },
  { id: "polish", seconds: 10, heading: "Why Polish", narration: "{Polish|Pole ish} notation, from a {Polish|Pole ish} logician in the nineteen twenties, puts the operator first. Reverse {Polish|Pole ish} puts it last.", lines: [], slide: pts([0, 1], ["Polish notation", "+ 3 4: the operator first (the 1920s)"], ["Reverse Polish", "3 4 +: the operator last"]) },
  { id: "r347", seconds: 20, heading: "Three four plus dot", narration: "Here is three four plus dot, one word at a time. Three goes on the stack. Four goes on top of it. Plus takes the top two, adds them, and puts back seven. And dot takes the seven off, and prints it.", lines: [], images: [run347[0], run347[0], run347[1], run347[2], run347[3]] },
  { id: "forth", seconds: 12, heading: "In Forth", narration: "In Forth, that one line is the whole program. It prints seven, and then {ok|okay}, ready for the next line.", lines: [], panel: panel(forth("3 4 + .")) },
  { id: "parens", seconds: 18, heading: "No parentheses", narration: "There are no parentheses to write. Two plus three, times four, is two three plus, four times. Two plus three times four is two three four times, plus. The order of the words is the order of the work.", lines: [], panel: panel(forth("2 3 + 4 * .", "2 3 4 * + .")) },
  { id: "order", seconds: 14, heading: "Order matters", narration: "For minus and divide, order matters. The value on top is the second operand. Ten three minus is seven. Seven two divide is three, and seven two mod is the remainder, one.", lines: [], panel: panel(forth("10 3 - .", "7 2 / .", "7 2 MOD .")) },
  { id: "dots", seconds: 12, heading: "Seeing the stack", narration: `${DOTS} shows the stack, without changing it. First the depth, three, then the items, with the top on the right.`, lines: [], panel: panel(forth("1 2 3 .S")) },
  { id: "shuffle", seconds: 24, heading: "DUP, DROP, SWAP, OVER", narration: "Four words move values on the stack. Dup copies the top. Drop throws the top away. Swap trades the top two. And over copies the second one, over the top.", lines: [], images: [shuffle[0], shuffle[0], shuffle[1], shuffle[2], shuffle[3]] },
  { id: "shuffle-run", seconds: 14, heading: "In Forth", narration: "Here they are in Forth, each followed by dot, ess. And five dup times multiplies five by itself, twenty five.", lines: [], panel: panel([...forth("5 DUP .S", "1 2 DROP .S", "1 2 SWAP .S", "1 2 OVER .S", "5 DUP * .")]) },
  { id: "effects", seconds: 16, heading: "Words and the stack", narration: "Every Forth word takes its inputs from the stack, and leaves its outputs there. Its stack effect says which, before and after the dashes. Values pass from word to word on the stack, with nothing between the words but spaces.", lines: [], slide: pts([0, 1, 1, 2], ["Every word works on the stack", "inputs from it, outputs to it"], ["Stack effects", "+ ( a b -- sum )   DUP ( a -- a a )   SWAP ( a b -- b a )"], ["Nothing between words", "but spaces"]) },
  { id: "others", seconds: 20, heading: "Other stack languages", narration: "Forth is not the only stack language. Hewlett Packard calculators take reverse {Polish|Pole ish}. PostScript, the page language of printers, is one. So is {dc|dee, see}, the Unix desk calculator, and Joy, and Factor. {Uiua|wee, wah} is a stack language with arrays, from the {APL|eh, pee, elle} family. And the machines under Java and WebAssembly run on a stack.", lines: [], slide: pts([0, 1, 2, 3, 4, 5], ["Forth", "the subject of this series"], ["HP calculators", "reverse Polish entry"], ["PostScript", "the page language of printers"], ["dc, Joy, Factor", "a desk calculator, and two concatenative languages"], ["Uiua", "a stack language with arrays, from the APL family"], ["Java bytecode, WebAssembly", "stack machines"]) },
  { id: "h1968", seconds: 16, heading: "Forth, 1968", narration: "Forth was made by Chuck Moore. He wrote the first one at Mohasco Industries, on an {IBM|@ibm} eleven thirty, in nineteen sixty eight. He meant it as fourth generation software. But that computer kept file names to five letters, so fourth lost its {u|you}.", lines: [], slide: pts([0, 1, 2, 3], ["Chuck Moore", "Forth's inventor"], ["1968", "Mohasco Industries, an IBM 1130"], ["Fourth generation software", ""], ["Five letters", "FOURTH became FORTH"]) },
  { id: "h1971", seconds: 18, heading: "Forth from 1971", narration: "In nineteen seventy one he moved to the National Radio Astronomy Observatory. There Forth ran the radio telescope at Kitt Peak, in Arizona. A company followed, Forth Incorporated, and then standards, in seventy nine, eighty three, and ninety four.", lines: [], slide: pts([0, 1, 2, 3], ["1971", "the National Radio Astronomy Observatory"], ["Kitt Peak, Arizona", "Forth ran the radio telescope"], ["FORTH, Inc.", "Moore, Elizabeth Rather, Edward Conklin"], ["Standards", "Forth-79, Forth-83, ANS Forth 1994"]) },
  { id: "cor24", seconds: 18, heading: "COR24 Forth", narration: `This series starts with ${COR} Forth. ${COR} is a twenty four bit {RISC|risk} processor, designed by MakerLisp, made to run on an {FPGA|eff, pee, gee, eh}. ${COR} Forth is my Forth for it. Then come Reva, and Forthlet.`, lines: [], slide: pts([0, 1, 1, 2, 3], ["COR24", "a 24-bit RISC CPU by MakerLisp, for an FPGA"], ["COR24 Forth", "the first Forth of this series"], ["Then Reva", "and reva-fork"], ["Then Forthlet", ""]) },
  { id: "browser", seconds: 20, heading: "In the browser", narration: `And it runs in the browser. The page runs the ${COR} emulator, built for WebAssembly, with Forth on it. Type three four plus dot, and it prints seven. Then one two three, dot, ess, shows the stack.`, lines: [], capture: { url: "https://sw-embed.github.io/web-sw-cor24-forth/", scale: 1.5, setup: [{ wait: 4 }], actions: [{ wait: 3 }, { click: ".input-bar input" }, { keys: "3 4 + ." }, { press: "Enter" }, { wait: 2 }, { click: ".input-bar input" }, { keys: "1 2 3 .S" }, { press: "Enter" }, { wait: 3 }] } },
  { id: "sum", seconds: 18, heading: "In short", narration: "So, a stack language passes values on a stack. It writes the operator after its operands, so it needs no parentheses. Dot prints, and dot, ess shows the stack. And dup, drop, swap and over move what is on it.", lines: [], slide: pts([0, 1, 2, 3], ["A stack", "values passed from word to word"], ["Postfix", "no parentheses: the order of the words is the order of the work"], [". and .S", "print, and show the stack"], ["DUP DROP SWAP OVER", "move what is on it"]) },
  { id: "next", seconds: 8, heading: "Next time", narration: "Next time, words. Listing the words Forth knows, and defining new ones.", lines: [], slide: pts([0], ["Next time: words", "WORDS, : and ;, SEE"]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, write two plus three, times four minus one, in postfix, and run it in the browser. The link is in the description.", lines: ["(2 + 3) * (4 - 1)", "in postfix", "run it at sw-embed.github.io/web-sw-cor24-forth"] },
  S("cta"), S("close"),
];
// focus, sentence by sentence; [] lights all
const F = { parens: [[], [0], [1], []], order: [[], [], [0], [1, 2]], "shuffle-run": [[0, 1, 2, 3], [4]] };
for (const sc of scenes) if (F[sc.id]) { const n = sc.panel.lines.length; if (F[sc.id].flat().some((j) => j >= n)) throw new Error(`focus past the panel: ${sc.id}`); sc.panel.focus = F[sc.id]; }
try { const v = JSON.parse(readFileSync(`${D}/voice.json`, "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { ...h.music, file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/silent-snow.wav" };
const lesson = { ...h, slug: "sl-01-stacks", title: "What Is a Stack Language?", summary: "Stack languages: what a stack is, postfix (reverse Polish) notation, 3 4 + . a word at a time, the first Forth words (+ - * / MOD . .S DUP DROP SWAP OVER), other stack languages, Forth from 1968, and COR24 Forth in the browser.", order: 200, youtube: "PvKMSWGNJXw", published: "2026-12-20", palette: "green", brand: "Stack Languages: episode 1", scenes };
writeFileSync(`${D}/lesson.json`, JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
