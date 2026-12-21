// lessons/sl-02-words/lesson.json from this file: node lessons/sl-02-words/lesson.mjs (from the repository root).
// Stack Languages, episode 2 (docs/stack-languages-video-series-plan.md): words. The dictionary (WORDS), defining a
// word with : and ;, comments and stack effects, SEE, ROT NIP TUCK PICK ?DUP, the pair words, the small arithmetic
// words, factoring, a word as a formula (its stack drawn a word at a time), redefining, interpreting and compiling,
// and the live page. Every Forth line is run when this file writes the lesson: on COR24 Forth (scripts/forth.sh,
// the forth-from-forth kernel), shown as it prints, or, for 2SWAP and 2OVER (whose COR24 Forth results come out in
// another order at the pinned commit) and 2* and 2/ (which it lacks), on Forthlet. COR24 Forth is not changed now
// (the author, 2026-12-19). The title picture is the author's (work/sl-02-words/title-tiles.png, 2026-12-21); the stack pictures are drawn here as SVG into work/sl-02-words/pics/ (generated, never tracked).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const l = JSON.parse(readFileSync("lessons/al-19-errors/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);
const D = "lessons/sl-02-words", PICS = resolve("work/sl-02-words/pics");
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


const three = [
  pic("rot", { words: ["1", "2", "3", "ROT"], at: 3, stack: ["2", "3", "1"] }),
  pic("nip", { words: ["1", "2", "NIP"], at: 2, stack: ["2"] }),
  pic("tuck", { words: ["1", "2", "TUCK"], at: 2, stack: ["2", "1", "2"] }),
];
const HW = ["3", "4", "SQUARE", "SWAP", "SQUARE", "+"];
const hyp = [["3"], ["3", "4"], ["3", "16"], ["16", "3"], ["16", "9"], ["25"]].map((stack, i) => pic(`hyp-${i}`, { words: HW, at: i, stack }));

// The Forth of the scenes, run now
const pickRun = forth("10 20 30 2 PICK .S", "5 ?DUP .S", "0 ?DUP .S");
const pairs = [...forth("1 2 2DUP .S", "1 2 3 4 2DROP .S"), { code: "\\ on Forthlet" }, ...forthlet("1 2 3 4 2SWAP .S", "1 2 3 4 2OVER .S")];
const arith = [...forth("5 1+ .  5 1- .", "5 NEGATE .  -7 ABS .", "3 8 MAX .  3 8 MIN .", "17 5 /MOD .S"), { code: "\\ on Forthlet" }, ...forthlet("5 2* .  9 2/ .")];
const defs = session(": SQUARE DUP * ;", "5 SQUARE .", ": SQUARE ( n -- n*n ) DUP * ;", "6 SQUARE .", "SEE SQUARE", "SEE IF",
  ": CUBE DUP SQUARE * ;", "3 CUBE .", ": SUMSQ ( a b -- a*a+b*b ) SQUARE SWAP SQUARE + ;", "3 4 SUMSQ .",
  ": SQUARE DUP + ;", "3 SQUARE .", "3 CUBE .", "2 3 + .", ": FIVE 2 3 + ;", "FIVE .", "SEE FIVE", "FOO");
const d = (...ts) => ts.map((t) => { const x = defs.find((z) => z.t === t); if (!x) throw new Error(`no run of ${t}`); return { code: x.out === "ok" ? `${t}      ok` : `${t}      ${x.out}` }; });
// The fix: the wrong SQUARE, then the right one again, in one session
const fixRun = session(": SQUARE DUP + ;", ": SQUARE DUP * ;", "3 SQUARE .").map(({ t, out }) => ({ code: `${t}      ${out}` }));
const words = (() => { const r = spawnSync("scripts/forth.sh", [], { input: ": SQUARE DUP * ;\nWORDS\n", encoding: "utf8" }); return r.stdout.split("\n")[1].trim().split(/\s+/); })();
const wordsLines = [{ code: ": SQUARE DUP * ;      ok" }, { code: "WORDS" }, ...[0, 6, 12].map((i) => ({ code: "  " + words.slice(i, i + 6).join(" ") })), { code: "  ..." }];
const NW = words.length;

const COR = "{COR24|core twenty four}", DOTS = "{.S|dot, ess}";
const scenes = [
  { id: "title", seconds: 8, heading: "Words", lines: ["Listing the words Forth knows,", "and defining new ones"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/sl-02-words/title-tiles.png"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: "Last time, the stack, postfix, and the first words of Forth. Today, words. Listing the words Forth knows, and defining new ones.", lines: [], slide: pts([0, 1, 1], ["Last time", "the stack, postfix: + - * / . .S DUP DROP SWAP OVER"], ["Today: words", "listing them, and defining new ones"]) },
  { id: "plan", seconds: 14, heading: "The plan", narration: "First, the dictionary, and a word of our own. Then more words that move the stack, and small arithmetic. Then how to build words from words, and what happens when a word is defined.", lines: [], slide: pts([0, 0, 1, 2], [": ;  WORDS  SEE", "the dictionary, and a new word"], ["ROT NIP TUCK PICK 2DUP ...", "1+ 1- NEGATE ABS MAX MIN /MOD"], ["Factoring", "words from words, interpreting and compiling"]) },
  { id: "dictionary", seconds: 16, heading: "The dictionary", narration: `Forth keeps its words in a dictionary. The word, words, lists them, the newest first. Everything in Forth is a word, even colon, and if. A word it does not know, it answers with a question mark.`, lines: [], panel: panel([{ code: "WORDS" }, ...[0, 6, 12, 18].map((i) => ({ code: "  " + words.slice(i + 1, i + 7).join(" ") })), { code: `  ...  (${NW - 1} words)` }, ...d("FOO")], [[0], [0, 1, 2, 3, 4, 5], [], [6]]) },
  { id: "define", seconds: 18, heading: "A new word", narration: "A colon starts a new word. Then its name, square, and the words it runs, dup and times. A semicolon ends it. Now square is used like any other word. Five square, dot, prints twenty five. And words now lists square first.", lines: [], panel: panel([...d(": SQUARE DUP * ;", "5 SQUARE ."), ...wordsLines.slice(1, 3)], [[0], [0], [0], [1], [1], [2, 3]]) },
  { id: "comments", seconds: 14, heading: "Comments and stack effects", narration: "A word in parentheses is a comment. By custom it gives the stack effect, what the word takes, and what it leaves. Square takes one number, and leaves its square. A backslash comments to the end of the line.", lines: [], panel: panel([...d(": SQUARE ( n -- n*n ) DUP * ;", "6 SQUARE ."), { code: "\\ this line is a comment" }], [[0], [0], [0, 1], [2]]) },
  { id: "see", seconds: 14, heading: "SEE", narration: "See shows what a word was compiled from. See square shows {dup|dupe}, times. Tried on if, it shows that if is a Forth word too, written in Forth.", lines: [], panel: panel(d("SEE SQUARE", "SEE IF"), [[], [0], [1]]) },
  { id: "three", seconds: 20, heading: "ROT, NIP, TUCK", narration: "Three more words move items on the stack. {Rot|wrote} brings the third item up to the top. Nip drops the second item. And tuck copies the top under the second.", lines: [], images: [three[0], three[0], three[1], three[2]] },
  { id: "three-run", seconds: 10, heading: "In Forth", narration: `Here they are in Forth, each followed by ${DOTS}, with the top on the right.`, lines: [], panel: panel(forth("1 2 3 ROT .S", "1 2 NIP .S", "1 2 TUCK .S")) },
  { id: "pick", seconds: 16, heading: "PICK and ?DUP", narration: "Pick copies an item from further down. Zero pick is the top, so two pick copies the third, ten. Question dup copies the top only when it is not zero.", lines: [], panel: panel(pickRun, [[0], [0], [1, 2]]) },
  { id: "pairs", seconds: 18, heading: "Pairs", narration: `The two words treat two items as one. Two dup copies a pair, and two drop drops one. Two swap and two over are run here on Forthlet, the third Forth of this series. ${COR} Forth gives them in another order today.`, lines: [], panel: panel(pairs, [[], [0, 1], [2, 3, 4], [3, 4]]) },
  { id: "arith", seconds: 18, heading: "Small arithmetic", narration: "Short words do common steps. One plus, and one minus. Negate, and the absolute value. Max and min. Slash mod leaves the remainder, and the quotient on top. And two star doubles, and two slash halves, here on Forthlet.", lines: [], panel: panel(arith, [[], [0], [1], [2], [3], [4, 5]]) },
  { id: "factor", seconds: 16, heading: "Factoring", narration: "Words are built from words. Cube is dup, then square, then times. Three cube prints twenty seven. That is the Forth way. Many small words, each keeping two or three items on the stack.", lines: [], panel: panel(d(": CUBE DUP SQUARE * ;", "3 CUBE ."), [[], [0], [1], [], []]) },
  { id: "sumsq", seconds: 12, heading: "A word as a formula", narration: "A word can be a formula. This one adds the squares of two numbers. Three four, sum square, prints twenty five.", lines: [], panel: panel(d(": SUMSQ ( a b -- a*a+b*b ) SQUARE SWAP SQUARE + ;", "3 4 SUMSQ ."), [[0], [0], [1]]) },
  { id: "sumsq-run", seconds: 18, heading: "Its stack", narration: "Here is its stack, a word at a time. Three, and four. Square makes sixteen. Swap brings the three up. Square makes nine. And plus leaves twenty five.", lines: [], images: [hyp[0], hyp[1], hyp[2], hyp[3], hyp[4], hyp[5]] },
  { id: "redefine", seconds: 16, heading: "Redefining", narration: "Define square again, wrongly, as {dup|dupe} plus. Now three square is six. But cube still prints twenty seven. Cube was compiled with the old square, and keeps it.", lines: [], panel: panel(d(": SQUARE DUP + ;", "3 SQUARE .", "3 CUBE ."), [[0], [1], [2], [2]]) },
  { id: "fix", seconds: 20, heading: "Fixing a word", narration: `To fix a word, define it again, correctly. Now three square is nine. The newest definition wins, and the wrong one stays in the dictionary, hidden. Standard Forth can also remove words, with forget, or with a marker, but ${COR} Forth does not have them. Reva has hide, which brings the old one back. The best habit is to keep words in a file, fix the file, and load it again.`, lines: [], panel: panel([{ code: "\\ fix it: define it again" }, ...fixRun.slice(1), { code: "\\ standard Forth: FORGET SQUARE, or MARKER" }, { code: "\\ Reva: hide SQUARE" }, { code: "\\ best: words in a file; fix it, load it again" }], [[0, 1], [2], [1], [3], [4], [5]]) },
  { id: "compile", seconds: 18, heading: "Interpreting and compiling", narration: "Typed at the prompt, words run at once. Two three plus, dot, prints five. Between a colon and a semicolon, the same words are compiled, to run later. See five shows them, with each number as a literal.", lines: [], panel: panel(d("2 3 + .", ": FIVE 2 3 + ;", "FIVE .", "SEE FIVE"), [[0], [0], [1, 2], [3]]) },
  { id: "browser", seconds: 16, heading: "In the browser", narration: `On the ${COR} Forth page, define square, and use it. Five square, dot, prints twenty five.`, lines: [], capture: { url: "https://sw-embed.github.io/web-sw-cor24-forth/", scale: 1.5, setup: [{ wait: 4 }], actions: [{ wait: 2 }, { click: ".input-bar input" }, { keys: ": SQUARE DUP * ;" }, { press: "Enter" }, { wait: 2 }, { click: ".input-bar input" }, { keys: "5 SQUARE ." }, { press: "Enter" }, { wait: 3 }] } },
  { id: "sum", seconds: 18, heading: "In short", narration: "So, Forth keeps its words in a dictionary, and words lists them. Colon and semicolon define a new one, and see shows it. A comment gives the stack effect. And short words, built from short words, are the Forth way.", lines: [], slide: pts([0, 1, 2, 3], ["WORDS", "the dictionary, newest first"], [": ;  SEE", "define a word, and see it"], ["( a b -- c )", "the stack effect, a comment"], ["Factoring", "short words from short words"]) },
  { id: "next", seconds: 8, heading: "Next time", narration: "Next time, flags and decisions. Comparisons, true and false, and if, else, then.", lines: [], slide: pts([0], ["Next time: flags and decisions", "= < > 0=  TRUE FALSE  IF ELSE THEN"]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, define average, which takes two numbers and leaves their average. Four ten average, dot, should print seven.", lines: [": AVERAGE ( a b -- n ) ... ;", "4 10 AVERAGE .   \\ 7", "run it at sw-embed.github.io/web-sw-cor24-forth"] },
  S("cta"), S("close"),
];
try { const v = JSON.parse(readFileSync(`${D}/voice.json`, "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { ...h.music, file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/joy-brass.wav" };
const lesson = { ...h, slug: "sl-02-words", title: "Words", summary: "Stack languages: Forth words. The dictionary (WORDS), defining a word with : and ;, comments and stack effects, SEE, ROT NIP TUCK PICK ?DUP, the pair words, 1+ 1- NEGATE ABS MAX MIN /MOD, factoring, a word as a formula, redefining, and interpreting against compiling.", order: 201, youtube: "m8__YY0QyX4", published: "2026-12-21", palette: "green", brand: "Stack Languages: episode 2", scenes };
writeFileSync(`${D}/lesson.json`, JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
