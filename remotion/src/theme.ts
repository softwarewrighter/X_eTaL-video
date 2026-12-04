// The one place colors and fonts are named. A lesson picks a palette by name (lesson.palette;
// the author, 2026-11-30: videos on different topics should not all look alike); the default
// is blue. A palette sets the background, the panels, the accent and its glow, and the tint of
// the slides' gradient; X_eTaL's syntax colors are the same in every palette.
type Palette = { bg: string; panel: string; accent: [number, number, number]; code: string; tint: string; rule: string; overlay: string };
export const palettes: Record<string, Palette> = {
  blue: { bg: "#0d1117", panel: "rgb(28, 35, 46)", accent: [88, 166, 255], code: "rgb(165, 214, 255)", tint: "#1b2a44", rule: "rgb(48, 54, 61)", overlay: "rgba(13, 17, 23, 0.86)" },
  copper: { bg: "#120d0a", panel: "rgb(40, 30, 24)", accent: [236, 146, 70], code: "rgb(255, 205, 160)", tint: "#43260f", rule: "rgb(66, 50, 40)", overlay: "rgba(18, 13, 10, 0.86)" },
  green: { bg: "#0b120e", panel: "rgb(24, 38, 30)", accent: [86, 211, 136], code: "rgb(170, 240, 196)", tint: "#14382a", rule: "rgb(44, 62, 52)", overlay: "rgba(11, 18, 14, 0.86)" },
  violet: { bg: "#100d16", panel: "rgb(34, 28, 46)", accent: [182, 140, 255], code: "rgb(216, 196, 255)", tint: "#2e1f4d", rule: "rgb(58, 50, 74)", overlay: "rgba(16, 13, 22, 0.86)" },
};
const rgba = (c: [number, number, number], a: number) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;
export const theme = {
  bg: "#0d1117",
  panel: "rgb(28, 35, 46)",
  ink: "rgb(230, 237, 243)",
  dim: "rgb(139, 148, 158)",
  accent: "rgb(88, 166, 255)",
  accentDim: "rgba(88, 166, 255, 0.35)",
  glow: "rgba(88, 166, 255, 0.18)",
  focus: "rgba(88, 166, 255, 0.10)",
  accentRgb: [88, 166, 255] as [number, number, number],
  tint: "#1b2a44",
  overlay: "rgba(13, 17, 23, 0.86)",
  rule: "rgb(48, 54, 61)",
  code: "rgb(165, 214, 255)",
  hot: "#ffffff",
  text: "Arial, Helvetica, sans-serif",
  mono: "JuliaMono, Menlo, Monaco, monospace",
  // X_eTaL's own colors for rendered source (its doc site's dark theme).
  syntax: {
    "c-builtin": "#5b9cff",
    "c-userfunc": "#3fbf5f",
    "c-libfunc": "#22b8c8",
    "c-lambdaarg": "#d25fd2",
    "c-number": "#e0b400",
    "c-exponent": "#e0b400",
    "c-string": "#e8d27a",
    "c-symbol": "#7fbfff",
    "c-macro": "#e0b400",
    "c-comment": "#8a90a0",
    "c-doc": "#8fc79a",
  },
  xtl: "#d8dbe2", // a name or bracket with no class of its own
};

// Rendered X_eTaL's CSS: its colors, and the underline of an applied group's
// parentheses, (f)_ drawn as (f) underlined (X_eTaL's pages, .c-applied).
export const syntaxRules = () => Object.entries(theme.syntax).map(([c, color]) => `.xtl .${c} { color: ${color}; }`).join("\n")
  + "\n.xtl .c-applied { text-decoration: underline; text-decoration-thickness: 0.14em; text-underline-offset: 0.18em; }";

// Set the theme from a lesson's palette (before its frames are drawn).
export const applyPalette = (name?: string) => {
  const p = palettes[name ?? "blue"] ?? palettes.blue;
  Object.assign(theme, { bg: p.bg, panel: p.panel, rule: p.rule, code: p.code, tint: p.tint, overlay: p.overlay, accentRgb: p.accent,
    accent: `rgb(${p.accent[0]}, ${p.accent[1]}, ${p.accent[2]})`, accentDim: rgba(p.accent, 0.35), glow: rgba(p.accent, 0.18), focus: rgba(p.accent, 0.10) });
};
