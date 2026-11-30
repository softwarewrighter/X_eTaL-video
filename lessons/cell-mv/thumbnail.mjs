// The thumbnail for cell-mv: the finished circuit, powered on (its LEDs lit), drawn by the live page
// with its controls hidden, from 200 degrees round and a little above, cropped to 1280 by 720.
//   node lessons/cell-mv/thumbnail.mjs   (from the repository root; writes work/cell-mv/thumbnail.jpg)
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const root = process.cwd(), out = root + "/work/cell-mv";
mkdirSync(out, { recursive: true });
const { chromium } = createRequire(root + "/remotion/package.json")("playwright");
const b = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto("https://softwarewrighter.github.io/X_eTaL-extensions/cell/live/?program=multivibrator&hud=0&power", { waitUntil: "commit", timeout: 0 });
await p.waitForFunction(() => /: (ready|error)$/.test(document.title), null, { timeout: 0 });
await p.waitForTimeout(4000);
const R = Math.PI / 180;
await p.evaluate((v) => new Promise((ok) => { const w = cell.view; w.yaw = v.yaw; w.pitch = v.pitch; w.dist = v.dist; w.target.set(0, 0, -15); document.querySelector("#view canvas").dispatchEvent(new WheelEvent("wheel", { deltaY: 0, cancelable: true })); requestAnimationFrame(() => requestAnimationFrame(ok)); }), { yaw: 200 * R, pitch: 32 * R, dist: 190 });
await p.waitForTimeout(700);
await p.screenshot({ path: out + "/thumbnail-full.png" });
await b.close();
execFileSync("magick", [out + "/thumbnail-full.png", "-crop", "1280x720+300+140", "+repage", "-quality", "92", out + "/thumbnail.jpg"]);
console.log("thumbnail: work/cell-mv/thumbnail.jpg");
