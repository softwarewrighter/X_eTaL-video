#!/usr/bin/env node
// Record one of the assembly cell's programs (X_eTaL-extensions, cell/live) running from start
// to end at a speed from its menu: a visible pointer picks the speed and presses Play; while it
// plays, the camera glides between vantage points where the work is rarely hidden (the author,
// 2026-11-29), and the step list follows the current step. The whole UI shows. No lesson: a recording to narrate
// later. Chrome's screencast (each frame with its time), resampled to 30 frames a second.
//   scripts/cell-run.mjs PROGRAM SPEED     # e.g. multivibrator 32
// Writes out/cell-PROGRAM/cell-PROGRAM-SPEEDx.mp4 (frames in work/cell-PROGRAM/).
import { createRequire } from "node:module";
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [program, speedArg] = process.argv.slice(2);
if (!program || !speedArg) { console.error("usage: cell-run.mjs PROGRAM SPEED"); process.exit(2); }
const speed = Number(speedArg), fps = 30;
const url = `https://softwarewrighter.github.io/X_eTaL-extensions/cell/live/?program=${encodeURIComponent(program)}`;
const work = join(root, "work", `cell-${program}`), raw = join(work, "raw"), frames = join(work, "frames");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const { chromium } = createRequire(join(root, "remotion", "package.json"))("playwright");
const browser = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
// a pointer to see (a headless page draws none)
await context.addInitScript(() => {
  addEventListener("DOMContentLoaded", () => {
    const c = document.createElement("div");
    c.style.cssText = "position:fixed;left:0;top:0;width:26px;height:26px;z-index:99999;pointer-events:none;transform:translate(-3px,-2px)";
    c.innerHTML = '<svg width="26" height="26" viewBox="0 0 26 26"><path d="M3 2 L3 21 L8 16 L12 24 L15 23 L11 15 L18 15 Z" fill="#fff" stroke="#000" stroke-width="1.5"/></svg>';
    document.body.appendChild(c);
    const move = (e) => { c.style.left = e.clientX + "px"; c.style.top = e.clientY + "px"; };
    addEventListener("pointermove", move, true); addEventListener("pointerdown", move, true); addEventListener("mousemove", move, true);
  });
});
const page = await context.newPage();
console.log(`cell-run: loading ${url}`);
await page.goto(url, { waitUntil: "commit", timeout: 0 });
await page.waitForFunction(() => /: (ready|error)$/.test(document.title), null, { timeout: 0 });
if (/error$/.test(await page.title())) { console.error("cell-run: the page reports an error"); process.exit(1); }
await page.evaluate(() => cell.stop());
const info = await page.evaluate(() => ({ duration: cell.state.duration, steps: document.querySelectorAll("#cellsteps li").length, chosen: document.getElementById("program")?.value }));
if (info.chosen !== program) { console.error(`cell-run: the page shows ${info.chosen}, not ${program}`); process.exit(1); }
console.log(`cell-run: ${program}: ${info.steps} steps, ${info.duration.toFixed(1)} simulated s; at ${speed}x about ${(info.duration / speed).toFixed(1)} s`);

let pointer = [960, 600];
const glide = async (x, y, secs = 0.6) => {
  const [x0, y0] = pointer, n = Math.max(2, Math.round(secs * 30));
  for (let k = 1; k <= n; k++) { const e = k / n, s = e * e * (3 - 2 * e); await page.mouse.move(x0 + (x - x0) * s, y0 + (y - y0) * s); await sleep((secs * 1000) / n); }
  pointer = [x, y];
};
const button = async (text) => { const b = page.locator(`button:has-text("${text}")`).first(); const r = await b.boundingBox(); return r ? [r.x + r.width / 2, r.y + r.height / 2] : null; };
const press = async (text) => { const p = await button(text); if (!p) return; await glide(p[0], p[1], 0.4); await page.mouse.down(); await sleep(60); await page.mouse.up(); await sleep(100); };
const drag = async (dx, dy, secs = 1.2) => {
  const [x, y] = [1100 + (Math.random() - 0.5) * 80, 560 + (Math.random() - 0.5) * 60];
  await glide(x, y, 0.3); await page.mouse.down();
  const n = Math.round(secs * 30);
  for (let k = 1; k <= n; k++) { const e = k / n, s = e * e * (3 - 2 * e); await page.mouse.move(x + dx * s, y + dy * s); await sleep((secs * 1000) / n); }
  await page.mouse.up(); pointer = [x + dx, y + dy];
};
const scroll = async (dy, steps = 6) => { for (let k = 0; k < steps; k++) { await page.mouse.wheel(0, dy / steps); await sleep(50); } };

// the screencast: every frame Chrome paints, written as it comes
rmSync(work, { recursive: true, force: true }); mkdirSync(raw, { recursive: true }); mkdirSync(frames, { recursive: true }); mkdirSync(join(root, "out", `cell-${program}`), { recursive: true });
const shots = [];
const cdp = await context.newCDPSession(page);
cdp.on("Page.screencastFrame", async (e) => { const file = join(raw, `${shots.length}.jpg`); writeFileSync(file, Buffer.from(e.data, "base64")); shots.push({ t: e.metadata.timestamp, file }); try { await cdp.send("Page.screencastFrameAck", { sessionId: e.sessionId }); } catch {} });
await cdp.send("Page.startScreencast", { format: "jpeg", quality: 88, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
await sleep(300);
const t0 = Date.now() / 1000, now = () => Date.now() / 1000 - t0;

// the start: the whole cell, the speed picked from the menu, Play
await page.mouse.move(...pointer);
await sleep(1200);
await scroll(-500); await sleep(500);
await drag(-200, 30, 1.6); await sleep(400);
const menu = page.locator("select").filter({ has: page.locator("option", { hasText: `${speed}x` }) }).first();
const mb = await menu.boundingBox();
if (mb) { await glide(mb.x + mb.width / 2, mb.y + mb.height / 2, 0.7); await sleep(250); }
await menu.selectOption({ label: `${speed}x` }); await page.evaluate((s) => { cell.speed = s; }, speed);
await sleep(400);
await press("Play");
const started = now();
console.log(`cell-run: Play pressed at ${started.toFixed(2)} s of the recording`);

// while it plays: the camera glides between vantage points where the work at the vise is
// rarely hidden by the arm or a tool (found by rendering 16 views at 10 moments of the work:
// yaw 135 and 270 low, 180 high), each held about 7 s with a slow drift.
const D = Math.PI / 180;
const vantage = [{ yaw: 135, pitch: 25, dist: 330 }, { yaw: 180, pitch: 55, dist: 300 }, { yaw: 270, pitch: 25, dist: 340 }];
const setView = (v) => page.evaluate((v) => { const w = cell.view; w.yaw = v.yaw; w.pitch = v.pitch; w.dist = v.dist; w.target.set(0, 0, -15); document.querySelector("#view canvas").dispatchEvent(new WheelEvent("wheel", { deltaY: 0, cancelable: true })); }, v);
let done = false;
const director = async () => {
  await glide(1500, 1000, 0.6);                              // the pointer out of the way
  let k = 0, cur = { ...vantage[0] };
  while (!done) {
    const to = vantage[k % vantage.length], from = { ...cur };
    let dy = to.yaw - from.yaw; dy = ((dy + 540) % 360) - 180;  // the short way round
    const glideT = 1.6, hold = 5.6, t0g = now();
    while (!done && now() - t0g < glideT + hold) {
      const u = Math.min(1, (now() - t0g) / glideT), e = u * u * (3 - 2 * u), drift = 6 * Math.sin((now() - t0g) / 3);
      cur = { yaw: from.yaw + dy * e, pitch: from.pitch + (to.pitch - from.pitch) * e, dist: from.dist + (to.dist - from.dist) * e };
      await setView({ yaw: (cur.yaw + (u >= 1 ? drift : 0)) * D, pitch: cur.pitch * D, dist: cur.dist });
      await sleep(33);
    }
    k++;
  }
};
const follow = async () => {
  while (!done) {
    await page.evaluate(() => { const list = document.getElementById("cellsteps"), li = list && list.children[cell.state.step - 1]; if (li) { const r = li.offsetTop - list.clientHeight / 2; list.scrollTop += (r - list.scrollTop) * 0.5; } });
    await sleep(100);
  }
};
const watch = async () => {
  const limit = info.duration / speed * 1.5 + 20;           // a stalled page ends the run anyway
  while (now() - started < limit) {
    const t = await page.evaluate(() => cell.state.t);
    if (t >= info.duration - 1e-6) break;
    await sleep(200);
  }
  await sleep(2500);                                         // the finished circuit, held
  done = true;
};
await Promise.all([watch(), director(), follow()]);
const total = now(), simEnd = await page.evaluate(() => cell.state.t);
// the timeline, for narration: when Play was pressed, and each step's text and simulated span
const steps = await page.evaluate(() => [...document.querySelectorAll("#cellsteps li")].map((li, i) => { const m = /([\d.]+) to ([\d.]+)/.exec(li.title || ""); return { n: i + 1, text: li.textContent.trim(), from: m ? +m[1] : null, to: m ? +m[2] : null }; }));
writeFileSync(join(root, "out", `cell-${program}`, "run.json"), JSON.stringify({ program, speed, duration: info.duration, playAt: +started.toFixed(3), recording: +total.toFixed(3), steps }, null, 1) + "\n");
await cdp.send("Page.stopScreencast");
await browser.close();
if (simEnd < info.duration - 1e-6) console.error(`cell-run: stopped at ${simEnd.toFixed(1)} of ${info.duration.toFixed(1)} simulated s`);

// resampled to 30 frames a second: for each tick, the newest frame painted by then
shots.sort((a, b) => a.t - b.t);
const n = Math.round(total * fps); let k = 0;
for (let f = 0; f < n; f++) {
  const tick = t0 + f / fps;
  while (k + 1 < shots.length && shots[k + 1].t <= tick) k++;
  copyFileSync(shots[k].file, join(frames, `${String(f).padStart(5, "0")}.jpg`));
}
const out = join(root, "out", `cell-${program}`, `cell-${program}-${speed}x.mp4`);
mkdirSync(dirname(out), { recursive: true });
execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(fps), "-i", join(frames, "%05d.jpg"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", out], { stdio: "inherit" });
console.log(`cell-run: ${out} (${(n / fps).toFixed(1)} s, ${n} frames from ${shots.length} painted; simulated ${simEnd.toFixed(1)} of ${info.duration.toFixed(1)} s)`);
