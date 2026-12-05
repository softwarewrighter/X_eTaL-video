// The thumbnail for al-10-pipelines: the author's picture of a train (block-train-fork.jpg, 2026-12-05),
// cropped to 1280 by 720, with the title over its dark upper left, as the video's title card has it.
//   node lessons/al-10-pipelines/thumbnail.mjs   (from the repository root; writes work/al-10-pipelines/thumbnail.jpg)
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
const root = process.cwd(), slug = "al-10-pipelines", out = `${root}/work/${slug}`;
mkdirSync(out, { recursive: true });
const art = "/Users/mike/Library/CloudStorage/Dropbox/FilesSharedWithWMA/images/block-train-fork.jpg";
const lesson = JSON.parse(readFileSync(`${root}/lessons/${slug}/lesson.json`, "utf8"));
const img = "data:image/jpeg;base64," + readFileSync(art).toString("base64");
const html = `<!doctype html><html><body style="margin:0;width:1280px;height:720px;overflow:hidden;background:#0d1117">
<div style="position:absolute;inset:0;background:url(${img}) center 62%/cover no-repeat"></div>
<div style="position:absolute;inset:0;background:linear-gradient(to bottom, rgba(0,0,0,0.72), rgba(0,0,0,0.3) 45%, rgba(0,0,0,0) 70%)"></div>
<div style="position:absolute;left:70px;top:56px;font-family:-apple-system,'Helvetica Neue',Arial,sans-serif;font-weight:700">
  <div style="color:rgb(88,166,255);font-size:34px;letter-spacing:2px">${lesson.brand}</div>
  <div style="color:rgb(230,237,243);font-size:84px;line-height:1.05;margin-top:14px;max-width:820px">${lesson.title.replace("function ", "")}</div>
  <div style="width:150px;height:7px;border-radius:4px;background:rgb(88,166,255);margin-top:24px"></div>
</div></body></html>`;
const { chromium } = createRequire(root + "/remotion/package.json")("playwright");
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.setContent(html);
await p.screenshot({ path: `${out}/thumbnail.jpg`, type: "jpeg", quality: 92 });
await b.close();
console.log(`thumbnail: work/${slug}/thumbnail.jpg`);
