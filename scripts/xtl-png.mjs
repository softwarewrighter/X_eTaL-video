#!/usr/bin/env node
// scripts/xtl-png.mjs FILE.xtl OUT.png: an X_eTaL program as a picture, decorated and colored as the video and the live
// pages show it (for a Markdown file, which GitHub will not color): the pinned xetal's render --html, X_eTaL's colors from
// remotion/src/theme.ts (read from that file, not copied), JuliaMono, on a dark panel; drawn by Playwright at twice the size.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error("usage: scripts/xtl-png.mjs FILE.xtl OUT.png"); process.exit(2); }
const root = resolve(new URL("..", import.meta.url).pathname);
const html = execFileSync(`${root}/bin/xetal`, ["render", "--html", src], { encoding: "utf8" });

// X_eTaL's colors: the syntax entries of theme.ts, and the color of a name with no class of its own
const theme = readFileSync(`${root}/remotion/src/theme.ts`, "utf8");
const block = theme.slice(theme.indexOf("syntax: {"), theme.indexOf("},", theme.indexOf("syntax: {")));
const colors = [...block.matchAll(/"(c-[a-z]+)": "(#[0-9a-f]{6})"/g)].map(([, c, v]) => `.${c} { color: ${v}; }`).join("\n");
const plain = theme.match(/xtl: "(#[0-9a-f]{6})"/)[1];
if (!colors) { console.error("xtl-png: no colors found in remotion/src/theme.ts"); process.exit(1); }

const font = pathToFileURL(`${root}/remotion/public/fonts/JuliaMono-Regular.woff2`).href;
const page = `<!doctype html><meta charset=utf-8><style>
@font-face { font-family: JuliaMono; src: url(${font}) format("woff2"); }
body { margin: 0; background: #0d1117; }
pre { display: inline-block; margin: 0; padding: 28px 34px; font: 17px/1.55 JuliaMono, monospace; color: ${plain}; background: #161b22; }
${colors}
.c-applied { text-decoration: underline; text-decoration-thickness: 0.14em; text-underline-offset: 0.18em; }
</style><pre>${html.trimEnd()}</pre>`;
const tmp = `${root}/work/xtl-png.html`;
writeFileSync(tmp, page);

const { chromium } = createRequire(`${root}/remotion/package.json`)("playwright");
const browser = await chromium.launch();
const p = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 800, height: 600 } });
await p.goto(pathToFileURL(tmp).href);
await p.evaluate(() => document.fonts.ready);
await p.locator("pre").screenshot({ path: out });
await browser.close();
console.log(`xtl-png: ${out}`);
