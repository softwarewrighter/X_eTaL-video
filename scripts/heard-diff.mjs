// What whisper heard of a scene, against its narration, word by word:
// the heard words that match none of the narration are marked, for the
// review page to color (scripts/review.mjs). The whole scene is compared
// at once, as whisper splits sentences only roughly. A heard word matches
// the narration as sent to the voice ({written|spoken} marks: the spoken
// side) or as written (the left side, as whisper often writes DUP for
// "dupe"), its numbers either way (48 is forty eight, 1972 nineteen
// seventy two), and a few sound-alikes whisper writes for the words of
// these videos (fourth for Forth, C for SEE).
//   import { heardDiff } from "./heard-diff.mjs";
//   heardDiff(narration, heard) -> [{ w, ok }], and .missed (words never heard)

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
  "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const spelled = (n) => n < 20 ? ONES[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "")
  : n < 1000 ? ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + spelled(n % 100) : "")
  : n < 1e6 ? spelled(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + spelled(n % 1000) : "") : String(n);
// as a year or a pair is said: 1972 nineteen seventy two, 5050 fifty fifty, 1802 eighteen oh two
const paired = (d) => {
  const n = +d;
  if (d.length !== 4 || n % 100 === 0) return spelled(n);
  return spelled(Math.floor(n / 100)) + (n % 100 < 10 ? " oh " : " ") + spelled(n % 100);
};

// sound-alikes: each to one form
const ALIKE = {
  fourth: "forth", forths: "forth", fourths: "forth", c: "see", sea: "see", doux: "do", due: "do", dew: "do",
  riva: "reva", rivet: "reva", reeva: "reva", to: "two", too: "two", won: "one", for: "four", eye: "i", jay: "j",
  ess: "s", es: "s", en: "n", why: "y", eh: "a", ay: "a", bee: "b", dee: "d", ee: "e", ex: "x", ecks: "x", gee: "g",
  kay: "k", el: "l", elle: "l", em: "m", pee: "p", queue: "q", cue: "q", tee: "t", tea: "t", you: "u", u: "u",
  have: "halve", some: "sum", dupe: "dup", duke: "dup", wrote: "rot", rote: "rot", okay: "ok", dot: "dot",
  colats: "collatz", "4th": "forth", "4thlet": "forthlet", fourthlet: "forthlet", fourthlets: "forthlet", collats: "collatz", collatz: "collatz", core: "core", corps: "core",
};
const CONTRACTIONS = { "here's": "here is", "it's": "it is", "that's": "that is", "there's": "there is", "what's": "what is",
  "let's": "let us", "isn't": "is not", "doesn't": "does not", "don't": "do not", "can't": "cannot", "won't": "will not" };

const canon = (w) => { const x = w.toLowerCase().replace(/[^a-z0-9]/g, ""); return ALIKE[x] ?? x; };
// a heard word as words: a sound-alike whole (4th), else split where letters meet digits (core24) and at symbols (3+4)
const pieces = (w) => { const x = canon(w); if (ALIKE[w.toLowerCase().replace(/[^a-z0-9]/g, "")]) return x;
  return w.replace(/([a-z])(\d)|(\d)([a-z])/gi, "$1$3 $2$4").replace(/\+/g, " plus ").replace(/\*/g, " times ").replace(/=/g, " equals ").replace(/\.(?=[a-z])/gi, " dot "); };
// a text as compared words: lower case, hyphens split, contractions out, numbers in words
const tokens = (text, pairs) => text.toLowerCase().replace(/[\u2019]/g, "'").replace(/[-/]/g, " ")
  .replace(/[a-z]+'[a-z]+/g, (m) => CONTRACTIONS[m] ?? m.replace("'", ""))
  .replace(/\b\d+\b/g, (m) => pairs ? paired(m) : spelled(+m))
  .split(/\s+/).map(canon).filter(Boolean);

const spoken = (t) => t.replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, w, s) => s.trim() ? s : w);
const written = (t) => t.replace(/\{([^{}|]*)\|[^{}|]*\}/g, "$1");

// the longest common run of words, as matched pairs (i in a, j in b)
const lcs = (a, b) => {
  const m = a.length, n = b.length, L = Array.from({ length: m + 1 }, () => new Int32Array(n + 1));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const pairs = []; let i = 0, j = 0;
  while (i < m && j < n) { if (a[i] === b[j]) { pairs.push([i, j]); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  return pairs;
};

export function heardDiff(narration, heard) {
  const shown = heard.trim().split(/\s+/).filter(Boolean);
  // what the voice was sent, and what each mark is written as (whisper may write either)
  const sent = tokens(spoken(narration), false);
  const sentPairs = tokens(spoken(narration), true);
  const asWritten = new Set(tokens(written(narration), false).concat(tokens(written(narration), true)));
  let best = null;
  for (const pairs of [false, true]) {
    // each heard word as one or more compared words, each knowing its heard word
    const flat = [], owner = [];
    shown.forEach((w, k) => {
      let ts = tokens(pieces(w), pairs);
      // an acronym whisper wrote in capitals (ANS) for the letters spelled ("eh, en, ess")
      if (/^[A-Z]{2,5}[.,]?$/.test(w) && !asWritten.has(canon(w))) ts = [...w.replace(/[^A-Z]/g, "")].map(canon);
      for (const t of ts) { flat.push(t); owner.push(k); }
    });
    const target = pairs ? sentPairs : sent;
    const match = lcs(flat, target);
    const hit = new Set(match.map(([i]) => i)), got = new Set(match.map(([, j]) => j));
    // between two matches, the words heard and those meant, run together, may be the same
    // (lowercase for lower case, unloop for un loop, BigQuestion for big question)
    const ends = [[-1, -1], ...match, [flat.length, target.length]];
    for (let k = 1; k < ends.length; k++) {
      const [a0, b0] = ends[k - 1], [a1, b1] = ends[k];
      const ha = [], tb = [];
      for (let i = a0 + 1; i < a1; i++) ha.push(i);
      for (let j = b0 + 1; j < b1; j++) tb.push(j);
      if (!ha.length || !tb.length) continue;
      const joinedH = ha.map((i) => flat[i]).join(""), joinedT = tb.map((j) => target[j]).join("");
      if (joinedH === joinedT || ha.every((i) => asWritten.has(flat[i]))) { ha.forEach((i) => hit.add(i)); tb.forEach((j) => got.add(j)); }
    }
    const okWord = shown.map(() => true);
    flat.forEach((t, i) => { if (!hit.has(i) && !asWritten.has(t)) okWord[owner[i]] = false; });
    // a dropped "a" or "the" is whisper, not the voice
    const missed = target.filter((t, j) => !got.has(j) && !["a", "the"].includes(t));
    const bad = okWord.filter((x) => !x).length;
    if (!best || bad < best.bad) best = { bad, okWord, missed };
  }
  const out = shown.map((w, k) => ({ w, ok: best.okWord[k] }));
  // a word never heard is missed only if no heard word stands for it as written
  out.missed = best.missed;
  return out;
}

// as HTML: the off words in a span of class warn, and the missed words after
export function heardHtml(narration, heard, esc) {
  const d = heardDiff(narration, heard);
  const words = d.map((x) => x.ok ? esc(x.w) : `<span class="warn">${esc(x.w)}</span>`).join(" ");
  return words + (d.missed.length ? ` <span class="warn dim">(not heard: ${esc(d.missed.join(" "))})</span>` : "");
}
