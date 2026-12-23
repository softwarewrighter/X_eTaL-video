// The thumbnail for al-12-eager-lazy: the author's picture of a busy beaver and a sloth on a log
// (block-eager-lazy.jpg, 2026-12-08; a photo, no green screen) on the right, and on a solid dark
// panel a large, heavy title: YouTube's player often shows a 480-pixel copy stretched to the screen,
// so the words must read at that size (the author, 2026-12-08: "the title is fuzzy").
//   node lessons/al-12-eager-lazy/thumbnail.mjs   (from the repository root; writes work/al-12-eager-lazy/thumbnail.jpg)
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
const root = process.cwd(), slug = "al-12-eager-lazy", out = `${root}/work/${slug}`;
mkdirSync(out, { recursive: true });
const art = "/Users/mike/Library/CloudStorage/Dropbox/FilesSharedWithWMA/images/block-eager-lazy.jpg";
const lesson = JSON.parse(readFileSync(`${root}/lessons/${slug}/lesson.json`, "utf8"));
const img = "data:image/jpeg;base64," + readFileSync(art).toString("base64");
const html = `<!doctype html><html><body style="margin:0;width:1280px;height:720px;overflow:hidden;background:#0d1117">
<img id="c" src="${img}" style="position:absolute;right:-40px;top:0;width:720px;height:720px">
<div style="position:absolute;left:84px;top:0;height:720px;display:flex;flex-direction:column;justify-content:center;font-family:-apple-system,'Helvetica Neue',Arial,sans-serif;font-weight:800">
  <div style="color:rgb(88,166,255);font-size:44px">Array Languages #12</div>
  <div style="color:#ffffff;font-size:128px;line-height:1.0;margin-top:18px;letter-spacing:-2px">Eager<br>and lazy</div>
  <div style="color:rgb(201,209,217);font-size:52px;line-height:1.12;margin-top:26px">Lazy on request,<br>macros that say it</div>
</div>
<script>
const im = document.getElementById("c");
(im.complete ? im.decode() : new Promise(r => im.onload = r)).then(() => { document.title = "ready"; });
</script></body></html>`;
const { chromium } = createRequire(root + "/remotion/package.json")("playwright");
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 });
await p.setContent(html);
await p.waitForFunction(() => document.title === "ready");
// drawn at twice YouTube's 1280 by 720 (2560 by 1440, well under its 2 MB limit): the text stays sharp on a large screen
await p.screenshot({ path: `${out}/thumbnail-2x.png`, type: "png" });
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", `${out}/thumbnail-2x.png`, "-q:v", "2", `${out}/thumbnail.jpg`]);
await b.close();
console.log(`thumbnail: work/${slug}/thumbnail.jpg`);
