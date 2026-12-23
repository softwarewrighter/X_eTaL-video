// The thumbnail for al-11-check: the author's picture of an ink roller and a code review checklist
// (block-roller-checklist.jpg, 2026-12-07), its green screen keyed out, on the right of the series' dark
// background, with the title on the left, as the video's title card has it.
//   node lessons/al-11-check/thumbnail.mjs   (from the repository root; writes work/al-11-check/thumbnail.jpg)
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
const root = process.cwd(), slug = "al-11-check", out = `${root}/work/${slug}`;
mkdirSync(out, { recursive: true });
const art = "/Users/mike/Library/CloudStorage/Dropbox/FilesSharedWithWMA/images/block-roller-checklist.jpg";
const lesson = JSON.parse(readFileSync(`${root}/lessons/${slug}/lesson.json`, "utf8"));
const img = "data:image/jpeg;base64," + readFileSync(art).toString("base64");
const html = `<!doctype html><html><body style="margin:0;width:1280px;height:720px;overflow:hidden;background:radial-gradient(circle at 25% 20%, #1b2a44, #0d1117 70%)">
<canvas id="c" width="1024" height="1024" style="position:absolute;right:-40px;top:-150px;width:820px;height:820px"></canvas>
<div style="position:absolute;left:70px;top:70px;font-family:-apple-system,'Helvetica Neue',Arial,sans-serif;font-weight:700">
  <div style="color:rgb(88,166,255);font-size:34px;letter-spacing:2px">${lesson.brand}</div>
  <div style="color:rgb(230,237,243);font-size:96px;line-height:1.05;margin-top:14px;max-width:560px">Check it</div>
  <div style="color:rgb(170,182,196);font-size:44px;line-height:1.15;margin-top:16px;max-width:520px">Types and lints,<br>before it runs</div>
  <div style="width:150px;height:7px;border-radius:4px;background:rgb(88,166,255);margin-top:28px"></div>
</div>
<script>
const im = new Image();
im.onload = () => {
  const c = document.getElementById("c"), g = c.getContext("2d");
  g.drawImage(im, 0, 0, 1024, 1024);
  const d = g.getImageData(0, 0, 1024, 1024), p = d.data;
  // green screen: a pixel whose green stands far above its red and blue is transparent, an edge partly, its green spill pulled down
  for (let i = 0; i < p.length; i += 4) {
    const r = p[i], gr = p[i + 1], b = p[i + 2], k = gr - Math.max(r, b);
    if (k > 60) p[i + 3] = 0;
    else if (k > 20) { p[i + 3] = Math.round(255 * (60 - k) / 40); p[i + 1] = Math.max(r, b); }
  }
  g.putImageData(d, 0, 0);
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
