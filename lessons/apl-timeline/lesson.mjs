// lessons/apl-timeline/lesson.json from this file: node lessons/apl-timeline/lesson.mjs (from the repository root).
// A tour of the author's APL timeline, https://sw-apl.softwarewrighter.com/ (sw-vibe-coding/sw-apl): the timeline
// at 1970, then each live demo, about 30 seconds each (the author, 2026-12-23): A'70, U'74, B'75, C'80, D'83, E'95,
// each 3D model in its Full, Half and Closeup views with the typing in Closeup only (the author, 2026-12-23), then
// the author's own array languages on their own pages: sw-cor24-apl, sw-MLPL, X_eTaL. Each demo is its own
// recording (scripts/capture.mjs, a story: a run a page, with its own start and ready). The facts are the site's
// (data/timeline.json, docs/apl-timeline.md, docs/mode-*.md); every line typed was run in that mode of sw-apl or
// with the pinned X_eTaL (lessons/apl-timeline/outline.md).
import { readFileSync, writeFileSync } from "node:fs";
const D = "lessons/apl-timeline";
const l = JSON.parse(readFileSync("lessons/al-19-errors/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);
const SITE = "https://sw-apl.softwarewrighter.com/";
const APL = "{APL|A. P. L}", IBM = "{IBM|eye bee em}";
// The three views, then the typing, in Closeup only
const views = (wait = 3.5) => [{ click: ".zoom button:has-text('Full')" }, { wait }, { click: ".zoom button:has-text('Half')" }, { wait }, { click: ".zoom button:has-text('Closeup')" }, { wait: 1.5 }];
const typed = (...lines) => lines.flatMap((t, i) => (i ? [{ wait: 2.5 }, { type: t }] : [{ type: t }]));
const keyed = (...lines) => lines.flatMap((t, i) => [...(i ? [{ wait: 2.5 }] : []), { keys: t }, { press: "Enter" }]);
const demo = (mode) => ({ url: `${SITE}demo.html?mode=${mode}`, ready: "#line:not(.waiting)" });

const scenes = [
  { id: "title", seconds: 6, heading: "A Timeline of APL, Live", lines: ["From the IBM 2741 in 1970", "to my own array languages now"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/apl-timeline/title.png"] },
  { id: "timeline", seconds: 20, heading: "The timeline", narration: `This is my timeline of ${APL}, on the web. It opens on nineteen seventy. Earlier history is to the left, and later years are to the right, with my own array languages at the end. Each callout marked my {live|lyve} demonstration opens a working ${APL}, on a model of its machine.`, lines: [],
    capture: { url: SITE, actions: [{ wait: 5 }, { click: "button.go[data-go='1']" }, { wait: 4 }, { click: "button.go[data-go='1']" }, { wait: 4 }, { click: "button.go[data-go='-1']" }, { wait: 2 }, { click: "button.go[data-go='-1']" }] } },
  { id: "a70", seconds: 30, heading: "A'70: APL\\360", narration: `First, {A|eh} seventy. ${APL} three sixty, with domino, the ${IBM} Program Product, typed on an ${IBM} twenty seven forty one. I learned ${APL} on a twenty seven forty one, in nineteen seventy two. Here is the model, in full, in half, and in closeup. Iota five counts from one to five. Plus reduce of iota ten adds one to ten, fifty five. And two three rho iota six makes a table of two rows.`, lines: [],
    capture: { ...demo("A"), start: "button:has-text('Start with sound')", actions: [...views(), ...typed("⍳5", "+/⍳10", "2 3⍴⍳6")] } },
  { id: "u74", seconds: 30, heading: "U'74: University of Maryland APL", narration: `Next, {U|you} seventy four. University of Maryland ${APL}, on a {UNIVAC|you nee vack} eleven ten. Its programs came in on punched cards, from an ${IBM} oh twenty nine keypunch. I punched decks like these at {SUNY|sue nee} Albany, in nineteen seventy six and seventy seven. The oh twenty nine has no characters for ${APL}, so a glyph is a dollar sign and two letters. Dollar, {I|eye}, {O|oh}, is iota.`, lines: [],
    capture: { url: `${SITE}demo.html?mode=U`, actions: [...views(), ...Array.from({ length: 7 }, () => ({ click: "#next" })), { click: "#feed" }, { wait: 0.5 }, { keys: "+/$IO 10" }, { wait: 2 }, { click: "#submit" }] } },
  { id: "b75", seconds: 28, heading: "B'75: the IBM 5100", narration: `{B|bee} seventy five is the ${IBM} fifty one hundred, with ${APL} from {APLSV|A. P. L. S. V}, on a desk. It was announced in September, nineteen seventy five. Plus scan of iota five gives the running totals. Times reduce of iota five is five factorial, a hundred and twenty. And circle one is pi.`, lines: [],
    capture: { ...demo("B"), actions: [...views(), ...typed("+\\⍳5", "×/⍳5", "○1")] } },
  { id: "c80", seconds: 28, heading: "C'80: APL80 on the TRS-80", narration: `{C|see} eighty is ${APL} eighty, on the {TRS-80|tee, are, ess, eighty} Model One. It was typed in its own characters, on a green screen of sixty four columns by sixteen lines. A glyph is a shifted letter, so {i|eye} is iota, and {p|pee} is rho. I used ${APL} eighty in nineteen eighty. Here are the same lines, in its letters.`, lines: [],
    capture: { ...demo("C"), actions: [...views(), ...typed("i5", "+/i10", "3 3pi9")] } },
  { id: "d83", seconds: 24, heading: "D'83: IBM PC APL", narration: `{D|dee} eighty three is ${IBM} {PC|pee, see} ${APL}, from the ${IBM} Madrid Scientific Center. It required the eighty eighty seven math {coprocessor|co processor}. Times reduce of iota five is again a hundred and twenty. And two two rho iota four is a table of two rows.`, lines: [],
    capture: { ...demo("D"), actions: [...views(), ...typed("×/⍳5", "2 2⍴⍳4")] } },
  { id: "e95", seconds: 30, heading: "E'95: APL2", narration: `{E|E.} ninety five is ${APL} two, version two, under {VM|vee, em} and {CMS|see, em, ess}. It was typed on a thirty two seventy nine color graphics terminal, with graphs drawn on the same screen. I used it in the mid nineteen nineties. Its arrays can nest. Here is a vector of vectors, and three words made into a matrix.`, lines: [],
    capture: { url: `${SITE}demo.html?mode=E`, scale: 1.5, actions: [...views(), ...keyed("(1 2 3) (4 5) 6 (7 8 9 10)", "⊃'ONE' 'TWO' 'THREE'")] } },
  { id: "cor24", seconds: 24, heading: "sw-cor24-apl", narration: `Last, my own array languages, each on its own page. {COR24|core twenty four} ${APL} is my ${APL} for the {COR24|core twenty four} development board, written in {C|see}. It is an integer only subset of ${APL}, written with names in place of glyphs.`, lines: [],
    capture: { url: "https://sw-embed.github.io/web-sw-cor24-apl/", actions: [{ wait: 2 }, { click: "button:has-text('keywords')" }, { wait: 1 }, { click: "body", at: [0.2, 0.3] }, ...keyed("iota 5", "+/ iota 10")] } },
  { id: "mlpl", seconds: 22, heading: "sw-MLPL", narration: `{MLPL|em, el, pee, el} is my first custom array language, in Rust, for machine learning and general purpose work. Here are a range, and a reshape into two rows and three columns.`, lines: [],
    capture: { url: "https://mlpl.softwarewrighter.com/", setup: [{ click: "button:has-text('Dismiss')" }], actions: [{ wait: 1 }, { click: "#repl-input" }, ...keyed("range(5)", "reshape(range(6), [2, 3])")] } },
  { id: "xetal", seconds: 26, heading: "X_eTaL", narration: `And {X_eTaL|ex, tee, el}, my newest custom array language, in Rust. It runs math on {CPUs|see, pee, yous}, {GPUs|gee, pee, yous}, and {FPGAs|field programmable gate arrays}. Here are the same three lines as {A|eh} seventy, in its words. Range five, plus reduce of range ten, and two three reshape of range six.`, lines: [],
    capture: { url: "https://softwarewrighter.github.io/X_eTaL/", actions: [{ wait: 1 }, { click: "button:has-text('Clear')" }, { wait: 1 }, { click: "textarea" }, { keys: "r_ange 5\n'+ r_/ r_ange 10\n2 3 r_eshape r_ange 6\n" }, { wait: 1.5 }, { click: "button:has-text('Run')" }] } },
  { id: "end", seconds: 14, heading: "Live, every one", narration: `From an ${IBM} twenty seven forty one in nineteen seventy, to a {FPGA|field programmable gate array} now, the same few lines run in each. The timeline and every demonstration are on the site, linked below, ready to try.`, lines: [], slide: { type: "points", steps: [0, 1], items: [{ text: "sw-apl.softwarewrighter.com", sub: "the timeline, and every live demo" }, { text: "A'70 U'74 B'75 C'80 D'83 E'95", sub: "then sw-cor24-apl, sw-MLPL, X_eTaL" }] } },
  S("cta"), S("close"),
];
try { const v = JSON.parse(readFileSync(`${D}/voice.json`, "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, demo: _d, ...h } = l;
h.music = { ...h.music, file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/comfort-and-joy.wav" };
const lesson = { ...h, slug: "apl-timeline", kind: "story", title: "A Timeline of APL, Live", summary: "A tour of the APL timeline at sw-apl.softwarewrighter.com: each live demo from APL\\360 on the IBM 2741 to APL2 on the 3279, its 3D model in three views, then the author's own array languages.", order: 123, youtube: "R723VnKqBRQ", published: "2026-12-24", palette: "green", brand: "Throwback Thursday", scenes };
writeFileSync(`${D}/lesson.json`, JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
