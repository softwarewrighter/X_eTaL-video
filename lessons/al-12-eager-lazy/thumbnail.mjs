// The thumbnail for al-12-eager-lazy: the author's picture of a busy beaver and a sloth on a log
// (block-eager-lazy.jpg, 2026-12-08; a photo, no green screen), full height on the right, faded into
// the series' dark background, with the title on the left, as the video's title card has it.
//   node lessons/al-12-eager-lazy/thumbnail.mjs   (from the repository root; writes work/al-12-eager-lazy/thumbnail.jpg)
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
const root = process.cwd(), slug = "al-12-eager-lazy", out = `${root}/work/${slug}`;
mkdirSync(out, { recursive: true });
const art = "/Users/mike/Library/CloudStorage/Dropbox/FilesSharedWithWMA/images/block-eager-lazy.jpg";
const lesson = JSON.parse(readFileSync(`${root}/lessons/${slug}/lesson.json`, "utf8"));
const img = "data:image/jpeg;base64," + readFileSync(art).toString("base64");
const html = `<!doctype html><html><body style="margin:0;width:1280px;height:720px;overflow:hidden;background:radial-gradient(circle at 25% 20%, #1b2a44, #0d1117 70%)">
<canvas id="c" width="1024" height="1024" style="position:absolute;right:0;top:0;width:720px;height:720px"></canvas>
<div style="position:absolute;left:560px;top:0;width:220px;height:720px;background:linear-gradient(90deg,#111a2b,rgba(17,26,43,0))"></div>
<div style="position:absolute;left:70px;top:70px;font-family:-apple-system,'Helvetica Neue',Arial,sans-serif;font-weight:700">
  <div style="color:rgb(88,166,255);font-size:34px;letter-spacing:2px">${lesson.brand}</div>
  <div style="color:rgb(230,237,243);font-size:96px;line-height:1.05;margin-top:14px;max-width:480px">Eager and lazy</div>
  <div style="color:rgb(170,182,196);font-size:44px;line-height:1.15;margin-top:16px;max-width:480px">Lazy on request,<br>macros that say it</div>
  <div style="width:150px;height:7px;border-radius:4px;background:rgb(88,166,255);margin-top:28px"></div>
</div>
<script>
const im = new Image();
im.onload = () => {
  const c = document.getElementById("c"), g = c.getContext("2d");
  g.drawImage(im, 0, 0, 1024, 1024);
  document.title = "ready";
};
im.src = "${img}";
</script></body></html>`;
const { chromium } = createRequire(root + "/remotion/package.json")("playwright");
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.setContent(html);
await p.waitForFunction(() => document.title === "ready");
await p.screenshot({ path: `${out}/thumbnail.jpg`, type: "jpeg", quality: 92 });
await b.close();
console.log(`thumbnail: work/${slug}/thumbnail.jpg`);
