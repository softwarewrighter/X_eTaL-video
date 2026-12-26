// lessons/sl-06-text/lesson.json from this file: node lessons/sl-06-text/lesson.mjs (from the repository root).
// Stack Languages, episode 6 (docs/stack-languages-video-series-plan.md, lessons/sl-06-text/outline.md): text and
// numbers. EMIT, CR, SPACE; SPACES, BL and TYPE defined for COR24 Forth; the string words (." S" TYPE CHAR [CHAR]
// COUNT) on Forthlet; BASE, HEX, DECIMAL; the pictured number words and .R defined for COR24 Forth, which has none of
// them (the author, 2026-12-24: define them); an aligned table. Every Forth line is run when this file writes the
// lesson: COR24 Forth (scripts/forth.sh, the forth-from-forth kernel, not changed now: the author, 2026-12-19) in one
// session, Forthlet a line a run. Forth words are in capitals in the narration, so the captions show them as typed,
// with the voice given the spoken form. The title picture is a moving one (the author, 2026-12-24):
// sl-text-numbers-yawn-dragon.mp4 from the author images, copied to work/sl-06-text/title.mp4, played once over the
// title. Music: kalimba-path, not used before, not a holiday piece (the author, 2026-12-24). The stack pictures are
// drawn here as SVG into work/sl-06-text/pics/.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const l = JSON.parse(readFileSync("lessons/al-19-errors/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);
const D = "lessons/sl-06-text", PICS = resolve("work/sl-06-text/pics");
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
  return lines.map((t, i) => ({ t, out: outs[i].replace(/\n/g, "  ").trim(), raw: outs[i] }));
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
const pic = (name, { words = [], at = -1, stack = [], out = "", note = "", outLabel = "printed" }) => {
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
${out ? `<text x="${W - 260}" y="${baseY - 40}" font-family="${sans}" font-size="34" text-anchor="middle" fill="${dim}">${outLabel}</text><text x="${W - 260}" y="${baseY - 110}" font-family="${mono}" font-size="96" text-anchor="middle" fill="${accent}">${esc(out)}</text>` : ""}
${note ? `<text x="260" y="${baseY - 110}" font-family="${mono}" font-size="64" text-anchor="middle" fill="${accent}">${esc(note)}</text>` : ""}
</svg>`;
  const p = `${PICS}/${name}.svg`; writeFileSync(p, svg); return p;
};


// COR24 Forth, one session: every line of the episode run on COR24 Forth, in order (a definition stays for the next).
const COR_LINES = [
  "65 EMIT CR 66 EMIT",
  ": BL 32 ;", "BL .",
  ": SPACES ( n -- ) 0 ?DO SPACE LOOP ;", "65 EMIT 3 SPACES 66 EMIT",
  ": TYPE ( a n -- ) 0 ?DO DUP C@ EMIT 1+ LOOP DROP ;",
  "BASE @ .", "DECIMAL 255 HEX . DECIMAL", "5 2 BASE ! . DECIMAL",
  "VARIABLE BUF  30 ALLOT  VARIABLE HLD  BUF .",
  ": <# ( n -- n ) BUF 30 + HLD ! ;",
  ": HOLD ( c -- ) HLD @ 1- DUP HLD ! C! ;",
  ": # ( n -- n/base ) BASE @ /MOD SWAP DUP 9 > IF 7 + THEN 48 + HOLD ;",
  ": #S ( n -- 0 ) BEGIN # DUP 0= UNTIL ;",
  ": #> ( n -- a len ) DROP HLD @ BUF 30 + OVER - ;",
  ": SIGN ( n -- ) 0< IF 45 HOLD THEN ;",
  "1205 <# # # 58 HOLD #S #> TYPE", "-42 DUP ABS <# #S SWAP SIGN #> TYPE", "7 <# # # #> TYPE", "255 HEX <# #S #> TYPE DECIMAL",
  ": .R ( n w -- ) SWAP <# #S #> ROT OVER - SPACES TYPE ;", "42 5 .R",
  ": ROW ( n -- ) DUP 4 .R DUP DUP * 6 .R DUP DUP * * 8 .R CR ;", ": TABLE ( n -- ) 1+ 1 DO I ROW LOOP ;", "5 TABLE",
  ": BIN ( n -- ) BASE @ SWAP 2 BASE ! . BASE ! ;", "10 BIN",
];
const cor = session(...COR_LINES);
const got = (t) => { const x = cor.find((z) => z.t === t); if (!x) throw new Error(`no run of ${t}`); return x; };
// A line as typed, then what it printed: on the same line, or, when it printed lines of its own, under it.
const c = (...ts) => ts.flatMap((t) => {
  const { out, raw } = got(t);
  if (!/\n./.test(raw.trim())) return [{ code: out === "ok" ? `${t}      ok` : `${t}      ${out}` }];
  return [{ code: t }, ...raw.replace(/\s*ok\s*$/, "").split("\n").map((x) => ({ code: x.trimEnd() || " " }))];
});
const expect = (t, want) => { if (!got(t).out.startsWith(want)) throw new Error(`${t}: ${got(t).out}, not ${want}`); };
expect("1205 <# # # 58 HOLD #S #> TYPE", "12:05"); expect("-42 DUP ABS <# #S SWAP SIGN #> TYPE", "-42"); expect("7 <# # # #> TYPE", "07");
expect("255 HEX <# #S #> TYPE DECIMAL", "FF"); expect("10 BIN", "1010"); expect("5 2 BASE ! . DECIMAL", "101"); expect("BL .", "32");
const buf = +got("VARIABLE BUF  30 ALLOT  VARIABLE HLD  BUF .").out.split(/\s+/)[0];
const FL = { code: "\\ on Forthlet" };

// The time, a word at a time: the stack, and the text held so far.
const TW = ["1205", "<#", "#", "#", "58", "HOLD", "#S", "#>", "TYPE"];
const timePics = [
  [0, ["1205"], ""], [1, ["1205"], ""], [2, ["120"], "5"], [3, ["12"], "05"], [4, ["12", "58"], "05"],
  [5, ["12"], ":05"], [6, ["0"], "12:05"], [7, [String(buf + 30 - 5), "5"], "12:05"], [8, [], "12:05"],
].map(([at, stack, held], i) => pic(`time-${i}`, { words: TW, at, stack, out: held, outLabel: i === 8 ? "printed" : "held" }));

const COR = "{COR24|core twenty four}";
const K = (w, say) => `{${w}|${say ?? w.toLowerCase()}}`;
const EMIT = K("EMIT"), CR = K("CR", "see, are"), SPACE = K("SPACE"), SPACES = K("SPACES"), BL = K("BL", "bee, el"), TYPE = K("TYPE"),
  DQ = K(".\"", "dot quote"), SQ = K("S\"", "ess quote"), CHAR = K("CHAR", "char"), BCHAR = K("[CHAR]", "bracket char"), COUNT = K("COUNT"),
  BASE = K("BASE"), HEX = K("HEX"), DECIMAL = K("DECIMAL"), LT = K("<#", "less number sign"), NUM = K("#", "number sign"),
  NUMS = K("#S", "number sign ess"), GT = K("#>", "number sign greater"), HOLD = K("HOLD"), SIGN = K("SIGN"), DOTR = K(".R", "dot, are"),
  UDOT = K("U.", "you dot"), CFETCH = K("C@", "see fetch"), ROW = K("ROW"), TABLE = K("TABLE"), BIN = K("BIN"), EXECUTE = K("EXECUTE");
const scenes = [
  { id: "title", seconds: 8, heading: "Text and Numbers", lines: ["EMIT, TYPE, BASE,", "and numbers in columns"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/sl-06-text/title.mp4"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: `Last time, memory, and the data a program keeps there. Today, text and numbers, and how Forth prints them.`, lines: [], slide: pts([0, 1], ["Last time: memory and data", "VARIABLE @ !  HERE , ALLOT  CELLS"], ["Today: text and numbers", "EMIT TYPE .\"  BASE HEX  <# # #>  .R"]) },
  { id: "plan", seconds: 14, heading: "The plan", narration: `First, characters, spaces, and strings. Second, number bases. Third, pictured numbers, built a digit at a time, and numbers printed in columns. Most lines run on ${COR} Forth, and the string words run on Forthlet.`, lines: [], slide: pts([0, 1, 2, 3], ["Characters and strings", "EMIT CR SPACE SPACES TYPE .\" S\""], ["Number bases", "BASE HEX DECIMAL"], ["Pictured numbers, columns", "<# # #S HOLD SIGN #> .R"], ["Two Forths", "COR24 Forth, and Forthlet for strings"]) },
  { id: "emit", seconds: 14, heading: "EMIT, CR, SPACE", narration: `${EMIT} takes a number, and prints the character it stands for. Sixty five is the letter {A|eh}, and sixty six is {B|bee}. ${CR} starts a new line, and ${SPACE} prints one space.`, lines: [], panel: panel(c("65 EMIT CR 66 EMIT"), [[0], [0, 1, 2], [0]]) },
  { id: "spaces", seconds: 16, heading: "SPACES and BL", narration: `${COR} Forth has no ${BL}, and no ${SPACES}, so here they are. ${BL} is the number of a space, thirty two. ${SPACES} prints that many spaces, with the loop from episode four. So three spaces sit between the two letters.`, lines: [], panel: panel(c(": BL 32 ;", "BL .", ": SPACES ( n -- ) 0 ?DO SPACE LOOP ;", "65 EMIT 3 SPACES 66 EMIT"), [[0, 2], [0, 1], [2], [3]]) },
  { id: "strings", seconds: 18, heading: "Strings", narration: `Text needs strings, and ${COR} Forth has none, so these run on Forthlet. ${DQ} prints the text up to the next quote mark. ${SQ} leaves a string on the stack, as two items, its {address|address} and its length. ${TYPE} takes the two, and prints the text.`, lines: [], panel: panel([FL, ...forthlet(": GREET ( -- ) .\" Hello, Forth\" CR ; GREET", "S\" stack\" . .", "S\" stack\" TYPE")], [[0], [1], [2], [3]]) },
  { id: "type", seconds: 14, heading: "TYPE, defined", narration: `A string is just two numbers, like everything else on the stack. So ${TYPE} is a short loop. For each byte, it fetches it with ${CFETCH}, and prints it with ${EMIT}. This one is for ${COR} Forth.`, lines: [], panel: panel(c(": TYPE ( a n -- ) 0 ?DO DUP C@ EMIT 1+ LOOP DROP ;"), [[0], [0], [0], [0]]) },
  { id: "chars", seconds: 18, heading: "CHAR and COUNT", narration: `${CHAR} takes the next word, and leaves the number of its first character, so ${CHAR}, given an {A|eh}, leaves sixty five. Inside a definition, it is written ${BCHAR}. ${COUNT} works on a counted string, whose first byte is its length. It leaves an {address|address} and a length, ready for ${TYPE}.`, lines: [], panel: panel([FL, ...forthlet("CHAR A .", ": A? ( c -- f ) [CHAR] A = ; 65 A? .", "CREATE HI 2 C, 104 C, 105 C,  HI COUNT TYPE")], [[1], [2], [3], [3]]) },
  { id: "base", seconds: 18, heading: "BASE, HEX, DECIMAL", narration: `${BASE} is a variable, the number base for reading and printing. It starts at ten. ${HEX} sets it to sixteen, so two hundred fifty five prints as {FF|eff, eff}. ${DECIMAL} sets it back to ten. Any base can be stored, and in base two, five prints as one, zero, one.`, lines: [], panel: panel(c("BASE @ .", "DECIMAL 255 HEX . DECIMAL", "5 2 BASE ! . DECIMAL"), [[0], [0], [1], [1], [2]]) },
  { id: "pictured", seconds: 26, heading: "Pictured numbers, defined", narration: `Standard Forth builds the text of a number in a buffer, from the right, a digit at a time. ${COR} Forth has none of these words, so here they are, in seven lines. ${LT} starts at the end of the buffer. ${HOLD} adds one character, to the left of the rest. ${NUM} adds one digit, ${NUMS} adds the rest, and ${GT} leaves the text as an {address|address} and a length. ${SIGN} adds a minus sign, for a negative number.`, lines: [], panel: panel(c("VARIABLE BUF  30 ALLOT  VARIABLE HLD  BUF .", ": <# ( n -- n ) BUF 30 + HLD ! ;", ": HOLD ( c -- ) HLD @ 1- DUP HLD ! C! ;", ": # ( n -- n/base ) BASE @ /MOD SWAP DUP 9 > IF 7 + THEN 48 + HOLD ;", ": #S ( n -- 0 ) BEGIN # DUP 0= UNTIL ;", ": #> ( n -- a len ) DROP HLD @ BUF 30 + OVER - ;", ": SIGN ( n -- ) 0< IF 45 HOLD THEN ;"), [[0], [0, 1, 2, 3, 4, 5, 6], [1], [2], [3, 4, 5], [6]]) },
  { id: "digit", seconds: 20, heading: "One digit", narration: `Here is the heart of it. ${NUM} divides by the base. The remainder becomes a digit. Forty eight is the character zero, and seven more skips to the letter {A|eh}, for digits over nine. The quotient stays on the stack, for the next digit. Standard Forth does this with double numbers, and these words take one cell.`, lines: [], panel: panel(c(": # ( n -- n/base ) BASE @ /MOD SWAP DUP 9 > IF 7 + THEN 48 + HOLD ;", ": #S ( n -- 0 ) BEGIN # DUP 0= UNTIL ;"), [[0], [0], [0], [0], [0, 1], [0, 1]]) },
  { id: "use", seconds: 18, heading: "Pictured numbers, used", narration: `Now they print numbers in any shape. Twelve oh five becomes a time, with fifty eight, a colon, held between the digits. Minus forty two keeps its sign. Two number signs give seven a leading zero. And in hex, two hundred fifty five is {FF|eff, eff}.`, lines: [], panel: panel(c("1205 <# # # 58 HOLD #S #> TYPE", "-42 DUP ABS <# #S SWAP SIGN #> TYPE", "7 <# # # #> TYPE", "255 HEX <# #S #> TYPE DECIMAL"), [[0, 1, 2, 3], [0], [1], [2], [3]]) },
  { id: "use-run", seconds: 22, heading: "Its stack", narration: `Here is the time, a word at a time. ${LT} starts an empty buffer. ${NUM} holds the five, and leaves one hundred twenty. ${NUM} holds the zero, and leaves twelve. Fifty eight goes on the stack. ${HOLD} holds the separator. ${NUMS} holds the one and the two, and leaves zero. ${GT} drops the zero, and leaves the {address|address} and the length, five. And ${TYPE} prints it.`, lines: [], images: timePics },
  { id: "dotr", seconds: 16, heading: "Dot R, defined", narration: `${DOTR} prints a number right aligned, in a field of a given width. Built from the pictured number words, it is one line. It makes the text, takes its length from the width, and prints that many spaces first. Forty two in a field of five gets three spaces.`, lines: [], panel: panel(c(": .R ( n w -- ) SWAP <# #S #> ROT OVER - SPACES TYPE ;", "42 5 .R"), [[1], [0], [0], [1]]) },
  { id: "table", seconds: 16, heading: "A number table", narration: `Here is an idiom, a number table, aligned. ${ROW} prints a number, its square, and its cube, each in its own field. ${TABLE} runs ${ROW} for each number from one up. Five ${TABLE} prints five rows, in columns.`, lines: [], panel: panel(c(": ROW ( n -- ) DUP 4 .R DUP DUP * 6 .R DUP DUP * * 8 .R CR ;", ": TABLE ( n -- ) 1+ 1 DO I ROW LOOP ;", "5 TABLE"), [[], [0], [1], [2, 3, 4, 5, 6, 7]]) },
  { id: "which", seconds: 16, heading: "Which Forth", narration: `${COR} Forth is small. It has ${EMIT}, ${CR}, ${SPACE}, and ${BASE}, and everything else here was built from them, in a few lines. Forthlet has the string words, and Reva has ${SPACES} and ${DOTR} too, in lower case. Standard Forth also has ${UDOT}, which prints a number as unsigned. None of the three has it.`, lines: [], slide: pts([0, 0, 1, 2, 2], ["COR24 Forth", "EMIT CR SPACE BASE, the rest built here"], ["Forthlet and Reva", "the string words; spaces and .r"], ["U.", "standard, unsigned; in none of the three"]) },
  { id: "short", seconds: 16, heading: "In short", narration: `So, ${EMIT} prints a character, and ${TYPE} prints a string, an {address|address} and a length. ${BASE} sets the number base. Pictured numbers build text a digit at a time, from the right. And ${DOTR} lines numbers up in columns.`, lines: [], slide: pts([0, 1, 2, 3], ["EMIT, TYPE", "a character; a string, address and length"], ["BASE HEX DECIMAL", "the number base"], ["<# # #S HOLD SIGN #>", "text from the right"], [".R", "columns"]) },
  { id: "next", seconds: 8, heading: "Next time", narration: `Next time, inside a Forth. The return stack, ${EXECUTE}, and tick.`, lines: [], slide: pts([0, 0], ["Next time: inside a Forth", ">R R> R@  EXECUTE  '"]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: `Before the next episode, define ${BIN}. It prints a number in binary, and leaves ${BASE} as it was. Ten ${BIN} should print one, zero, one, zero.`, lines: [": BIN ( n -- ) ... ;", "10 BIN   \\ 1010", "try it at sw-embed.github.io/web-sw-cor24-forth"] },
  S("cta"), S("close"),
];
try { const v = JSON.parse(readFileSync(`${D}/voice.json`, "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { ...h.music, file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/kalimba-path.wav" };
const lesson = { ...h, slug: "sl-06-text", title: "Text and Numbers", summary: "Stack languages: text and numbers in Forth. EMIT, CR, SPACE and SPACES, strings with .\" S\" and TYPE, CHAR and COUNT, BASE, HEX and DECIMAL, pictured numbers and .R defined, and a number table in columns.", order: 205, youtube: "XYX9f8wLiaM", published: "2026-12-26", palette: "green", brand: "Stack Languages: episode 6", scenes };
writeFileSync(`${D}/lesson.json`, JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
