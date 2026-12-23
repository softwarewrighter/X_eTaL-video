// lessons/sl-03-flags/lesson.json from this file: node lessons/sl-03-flags/lesson.mjs (from the repository root).
// Stack Languages, episode 3 (docs/stack-languages-video-series-plan.md): flags and decisions. A flag (-1 and 0),
// the comparisons, unsigned comparison (U< on Reva: COR24 Forth and Forthlet lack it), TRUE and FALSE (defined here,
// as COR24 Forth and Forthlet lack them; Reva has them), AND OR XOR INVERT as bits and as logic, IF THEN (with ." on
// Forthlet, as COR24 Forth has no ."), the stack through IF a word at a time, IF ELSE THEN, ABS and MAX written with
// IF, flags as numbers, a sign word, and SEE of the compiling words. Every Forth line is run when this file writes
// the lesson: on COR24 Forth (scripts/forth.sh, the forth-from-forth kernel, not changed now: the author,
// 2026-12-19), on Forthlet, or on Reva (reva-fork). Forth words are written in capitals in the narration, so the
// captions show them as typed, with the voice given the spoken form ({IF|if}; the author, 2026-12-21).
// The pictures are drawn here as SVG into work/sl-03-flags/pics/ (generated, never tracked).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const l = JSON.parse(readFileSync("lessons/al-19-errors/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);
const D = "lessons/sl-03-flags", PICS = resolve("work/sl-03-flags/pics");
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


const flagPics = [
  pic("lt-0", { words: ["3", "4", "<"], at: 0, stack: ["3"] }), pic("lt-1", { words: ["3", "4", "<"], at: 1, stack: ["3", "4"] }),
  pic("lt-2", { words: ["3", "4", "<"], at: 2, stack: ["-1"], note: "true" }), pic("gt-2", { words: ["4", "3", "<"], at: 2, stack: ["0"], note: "false" }),
];
const AW = ["-7", "DUP", "0<", "IF", "NEGATE", "THEN"];
const absPics = [["-7"], ["-7", "-7"], ["-7", "-1"], ["-7"], ["7"], ["7"]].map((stack, i) => pic(`abs-${i}`, { words: AW, at: i, stack }));
const BW = ["7", "DUP", "0<", "IF", "NEGATE", "THEN"];
const absPos = pic("abs-pos", { words: BW, at: 3, stack: ["7"], note: "skip" });

// One COR24 Forth session for the definitions, so each stays for the lines after it
const defs = session(": TRUE -1 ;", ": FALSE 0 ;", "TRUE . FALSE .", "TRUE INVERT .",
  ": ABS ( n -- u ) DUP 0< IF NEGATE THEN ;", "-7 ABS .", "7 ABS .",
  ": BIG? ( n -- ) 100 > IF 89 ELSE 78 THEN EMIT ;", "500 BIG?", "5 BIG?",
  ": MAX ( a b -- max ) 2DUP < IF SWAP THEN DROP ;", "3 8 MAX .", "8 3 MAX .",
  ": SIGNUM ( n -- -1|0|1 ) DUP 0< IF DROP -1 ELSE 0= IF 0 ELSE 1 THEN THEN ;", "-9 SIGNUM .  0 SIGNUM .  9 SIGNUM .",
  "SEE THEN", "SEE ELSE");
const dd = d(defs);
const NEG = ': ?NEG ( n -- ) 0< IF ." negative" THEN ;';

const COR = "{COR24|core twenty four}", DOTS = "{.S|dot, ess}";
const K = (w, say) => `{${w}|${say ?? w.toLowerCase()}}`;
const IF = K("IF"), ELSE = K("ELSE"), THEN = K("THEN"), AND = K("AND"), OR = K("OR"), XOR = K("XOR", "ex or"), INVERT = K("INVERT"),
  TRUE = K("TRUE"), FALSE = K("FALSE"), DUP = K("DUP", "dupe"), SWAP = K("SWAP"), DROP = K("DROP"), NEGATE = K("NEGATE"),
  EMIT = K("EMIT"), SEE = K("SEE", "see"), ABS = K("ABS", "abs"), MAX = K("MAX", "max"), MIN = K("MIN", "min"), ZEQ = K("0=", "zero equals"), ZLT = K("0<", "zero less");
const scenes = [
  { id: "title", seconds: 8, heading: "Flags and Decisions", lines: ["True, false,", "and IF ELSE THEN"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/sl-03-flags/title-blocks.png"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: "Last time, words. Listing them, defining new ones, and building words from words. Today, flags and decisions.", lines: [], slide: pts([0, 0, 1], ["Last time: words", "WORDS  : ;  SEE  ROT NIP TUCK"], ["Today: flags and decisions", "= < >  AND OR  IF ELSE THEN"]) },
  { id: "plan", seconds: 14, heading: "The plan", narration: `First, what a comparison leaves on the stack, a flag. Second, ${AND}, ${OR}, and ${INVERT}, which combine flags. Third, ${IF}, ${ELSE}, and ${THEN}, which decide. And some words written with them.`, lines: [], slide: pts([0, 1, 2, 3], ["A flag", "= <> < > 0= 0<"], ["Combining flags", "AND OR XOR INVERT"], ["Deciding", "IF ELSE THEN"], ["Words with IF", "ABS, MAX, a sign word"]) },
  { id: "flag", seconds: 18, heading: "A flag", narration: "Three four less than asks, is three less than four. Three goes on, then four. Less than takes both, and leaves a flag. It is true, minus one. Four three less than is false, zero.", lines: [], images: [flagPics[0], flagPics[0], flagPics[1], flagPics[2], flagPics[2], flagPics[3]] },
  { id: "bits", seconds: 16, heading: "True is all ones", narration: `Minus one is a number with every bit set, and false has every bit clear. Forth seventy nine used one for true. Forth eighty three changed it to minus one. {ANS|eh, en, ess} Forth kept it, and named the two values ${TRUE} and ${FALSE}.`, lines: [], slide: pts([0, 0, 1, 2, 3], ["True: -1", "every bit set: 1111 1111 1111 1111 1111 1111"], ["False: 0", "every bit clear"], ["Forth-79 used 1", "Forth-83 changed it to -1"], ["ANS Forth (1994)", "kept -1, and named TRUE and FALSE"]) },
  { id: "compare", seconds: 18, heading: "Comparisons", narration: `Each comparison takes two numbers and leaves a flag. Equals, not equal, less than, and greater than. Two more test a single number. ${ZEQ} asks, is it zero. And ${ZLT} asks, is it negative.`, lines: [], panel: panel(forth("3 4 < .", "4 3 < .", "3 3 = .", "3 4 <> .", "3 4 > .", "0 0= .  5 0= .", "-5 0< .  5 0< ."), [[0, 1, 2, 3, 4], [2, 3, 0, 4], [5, 6], [5], [6]]) },
  { id: "unsigned", seconds: 16, heading: "Unsigned", narration: `Minus one is less than one. But taken as an unsigned number, minus one is the largest there is. {U<|you less than} compares that way. ${COR} Forth and Forthlet do not have it, so here it runs on Reva, in lower case.`, lines: [], panel: panel([...forth("-1 1 < ."), { code: "\\ on Reva" }, ...reva("-1 1 u< .", "1 -1 u< .")], [[0], [1, 2, 3], [2, 3], [1]]) },
  { id: "truefalse", seconds: 16, heading: "TRUE and FALSE", narration: `Standard Forth names the two flags ${TRUE} and ${FALSE}. ${COR} Forth does not have them, but two short definitions make them. Reva has them, in lower case.`, lines: [], panel: panel([...dd(": TRUE -1 ;", ": FALSE 0 ;", "TRUE . FALSE ."), { code: "\\ on Reva" }, ...reva("true . false .")], [[], [0, 1, 2], [3, 4]]) },
  { id: "logic", seconds: 18, heading: "AND, OR, XOR, INVERT", narration: `${AND}, ${OR}, ${XOR}, and ${INVERT} work on bits. Twelve is one one zero zero, and ten is one zero one zero. ${AND} keeps the bits set in both, eight. ${OR} keeps the bits set in either, fourteen. ${XOR} keeps the bits that differ, six.`, lines: [], panel: panel([{ code: "\\ 12 is 1100, 10 is 1010" }, ...forth("12 10 AND .", "12 10 OR .", "12 10 XOR .")], [[], [0], [1], [2], [3]]) },
  { id: "combine", seconds: 16, heading: "Combining flags", narration: `Since true is all ones, the same words combine flags. Three less than four, ${AND} five less than six, is true. And ${INVERT} turns true into false, and false into true.`, lines: [], panel: panel([...forth("3 4 < 5 6 < AND .", "-1 0 AND .", "0 -1 OR ."), ...dd("TRUE INVERT ."), ...forth("0 INVERT .")], [[], [0, 1, 2], [3, 4]]) },
  { id: "ifthen", seconds: 18, heading: "IF THEN", narration: `${IF} takes a flag. When it is true, the words up to ${THEN} run. When it is false, they are skipped. ${IF} works only inside a definition. {?NEG|Question neg} prints negative, for a negative number. This runs on Forthlet, which has dot quote, to print text.`, lines: [], panel: panel([{ code: "\\ on Forthlet" }, { code: NEG }, ...forthletAfter(NEG, "-5 ?NEG", "5 ?NEG")], [[1], [1], [1], [1], [2, 3], [0]]) },
  { id: "abs", seconds: 14, heading: "ABS with IF", narration: `Here is ${ABS}, the absolute value, written with ${IF}. Duplicate the number, and test it with ${ZLT}. If it is negative, negate it.`, lines: [], panel: panel(dd(": ABS ( n -- u ) DUP 0< IF NEGATE THEN ;", "-7 ABS .", "7 ABS ."), [[0], [0], [0, 1, 2]]) },
  { id: "abs-run", seconds: 20, heading: "Its stack", narration: `Minus seven goes on. ${DUP} copies it. ${ZLT} leaves true, minus one. ${IF} takes the flag. ${NEGATE} makes seven. And ${THEN} ends the choice. For seven, the flag is false, and ${IF} skips to ${THEN}.`, lines: [], images: [absPics[0], absPics[1], absPics[2], absPics[3], absPics[4], absPics[5], absPos] },
  { id: "ifelse", seconds: 18, heading: "IF ELSE THEN", narration: `With ${ELSE}, one of two ways runs. {BIG?|Big question} prints {Y|why} for a number over a hundred, and {N|en} otherwise. ${EMIT} prints a character by its code, eighty nine for {Y|why}. Each way leaves one code on the stack, and ${EMIT} takes it. So {BIG?|big question} as a whole leaves nothing, as its stack effect says.`, lines: [], panel: panel(dd(": BIG? ( n -- ) 100 > IF 89 ELSE 78 THEN EMIT ;", "500 BIG?", "5 BIG?"), [[0], [1, 2], [0], [0], [0]]) },
  { id: "max", seconds: 16, heading: "MAX with IF", narration: `${MAX} copies the pair, and compares them. If the first is less, swap them. Last, drop the top. The larger one remains.`, lines: [], panel: panel(dd(": MAX ( a b -- max ) 2DUP < IF SWAP THEN DROP ;", "3 8 MAX .", "8 3 MAX ."), [[0], [0], [0], [0, 1, 2]]) },
  { id: "numbers", seconds: 16, heading: "Flags as numbers", narration: `A flag is a number, so it works in arithmetic. ${AND} with a flag keeps a value, or makes it zero. And ${NEGATE} turns true into one, for counting.`, lines: [], panel: panel(forth("5 3 > 10 AND .", "5 7 > 10 AND .", "3 4 < NEGATE ."), [[], [0, 1], [2]]) },
  { id: "signum", seconds: 16, heading: "A sign word", narration: `{SIGNUM|sig num} leaves minus one, zero, or one, for the sign of a number. One ${IF} can sit inside another. Each ${IF} has its own ${THEN}.`, lines: [], panel: panel(dd(": SIGNUM ( n -- -1|0|1 ) DUP 0< IF DROP -1 ELSE 0= IF 0 ELSE 1 THEN THEN ;", "-9 SIGNUM .  0 SIGNUM .  9 SIGNUM ."), [[0, 1], [0], [0]]) },
  { id: "see", seconds: 16, heading: "SEE THEN", narration: `${IF}, ${ELSE}, and ${THEN} are Forth words too. They run while a definition is compiled, and build a branch, a jump. ${SEE} shows their Forth. How they work comes in a later episode.`, lines: [], panel: panel(dd("SEE THEN", "SEE ELSE"), [[], [0, 1], [0, 1], []]) },
  { id: "browser", seconds: 14, heading: "Try it", narration: `Try it on the ${COR} Forth page, linked in the description. Type the definition of ${ABS}, and it answers {ok|okay}. And minus seven ${ABS}, dot, prints seven.`, lines: [], panel: panel([{ code: "\\ at sw-embed.github.io/web-sw-cor24-forth" }, ...forth(": ABS DUP 0< IF NEGATE THEN ;"), ...session(": ABS DUP 0< IF NEGATE THEN ;", "-7 ABS .").slice(1).map(({ t, out }) => ({ code: `${t}      ${out}` }))], [[0], [1], [2]]) },
  { id: "sum", seconds: 18, heading: "In short", narration: `So, a comparison leaves a flag, minus one for true, zero for false. ${AND}, ${OR}, ${XOR}, and ${INVERT} work on bits, and so on flags. ${IF}, ${ELSE}, and ${THEN} choose, inside a definition. And both ways should leave the same number of items. Forth does not check it.`, lines: [], slide: pts([0, 1, 2, 3], ["A flag", "-1 true, 0 false"], ["AND OR XOR INVERT", "on bits, and so on flags"], ["IF ELSE THEN", "inside a definition"], ["Both ways", "should leave the same number of items: Forth does not check"]) },
  { id: "next", seconds: 8, heading: "Next time", narration: `Next time, loops and recursion. ${K("BEGIN")}, ${K("UNTIL")}, ${K("DO")}, ${K("LOOP")}, and words that call themselves.`, lines: [], slide: pts([0], ["Next time: loops and recursion", "BEGIN UNTIL WHILE REPEAT DO LOOP RECURSE"]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: `Before the next episode, define clamp. It takes a number, a low, and a high, and keeps the number between them. Fifteen zero ten clamp, dot, should print ten.`, lines: [": CLAMP ( n lo hi -- n' ) ... ;", "15 0 10 CLAMP .   \\ 10", "run it at sw-embed.github.io/web-sw-cor24-forth"] },
  S("cta"), S("close"),
];
try { const v = JSON.parse(readFileSync(`${D}/voice.json`, "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { ...h.music, file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/herald-choir.wav" };
const lesson = { ...h, slug: "sl-03-flags", title: "Flags and Decisions", summary: "Stack languages: flags and decisions in Forth. A flag (-1 true, 0 false), the comparisons, unsigned U<, TRUE and FALSE, AND OR XOR INVERT on bits and on flags, IF THEN and IF ELSE THEN, ABS and MAX written with IF, flags as numbers, a sign word, and SEE of THEN and ELSE.", order: 202, youtube: "OLVGui9NxAs", published: "2026-12-22", palette: "green", brand: "Stack Languages: episode 3", scenes };
writeFileSync(`${D}/lesson.json`, JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
