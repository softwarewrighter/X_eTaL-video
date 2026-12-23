// The thumbnail for al-13-read: a solid dark panel with a large, heavy title (YouTube's player can show a
// 480-pixel copy stretched to the screen, so the words must read at that size), and the mean function as
// X_eTaL draws it (bin/xetal render --html), as the tree of its parts with the value each had.
//   node lessons/al-13-read/thumbnail.mjs   (from the repository root; writes work/al-13-read/thumbnail.jpg)
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
const root = process.cwd(), slug = "al-13-read", out = root + "/work/" + slug;
mkdirSync(out, { recursive: true });
// the parts and values xetal explore prints for u:m_ean 2 4 9 1
const node = (x, y, text, val, color) => '<div style="position:absolute;left:' + (x - 130) + 'px;top:' + y + 'px;width:260px;text-align:center;font-family:JuliaMono,Menlo,monospace"><div style="display:inline-block;background:#161d29;border:4px solid ' + color + ';border-radius:16px;padding:8px 22px;font-size:46px;font-weight:700;color:' + color + '">' + text + '</div><div style="font-size:34px;font-weight:700;color:#ffd54a;margin-top:4px">' + val + '</div></div>';
const line = (a, b, c, d) => '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="#3b4a63" stroke-width="5"/>';
const html = '<!doctype html><html><body style="margin:0;width:1280px;height:720px;overflow:hidden;background:#0d1117">' +
'<svg width="1280" height="720" style="position:absolute">' + line(980, 110, 980, 240) + line(980, 320, 860, 440) + line(980, 320, 1120, 440) + '</svg>' +
node(980, 60, '<u>m</u>ean', '', '#3fb950') + node(980, 235, '&divide;', '', '#58a6ff') + '<div style="position:absolute;left:1052px;top:250px;font:700 34px JuliaMono,Menlo,monospace;color:#ffd54a">4.0</div>' + node(860, 430, "'+ <u>r</u>/", '16', '#58a6ff') + node(1120, 430, '<u>t</u>ally', '4', '#58a6ff') +
'<div style="position:absolute;left:730px;top:590px;width:500px;text-align:center;font:700 52px JuliaMono,Menlo,monospace;color:#d55fde">2 4 9 1</div>' +
'<div style="position:absolute;left:84px;top:0;height:720px;display:flex;flex-direction:column;justify-content:center;font-family:-apple-system,Helvetica Neue,Arial,sans-serif;font-weight:800">' +
'<div style="color:rgb(88,166,255);font-size:44px">Array Languages #13</div><div style="color:#fff;font-size:128px;line-height:1;margin-top:18px;letter-spacing:-2px">See<br>inside</div><div style="color:rgb(201,209,217);font-size:52px;line-height:1.12;margin-top:26px">Every tool for<br>reading a program</div></div></body></html>';
const { chromium } = createRequire(root + "/remotion/package.json")("playwright");
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 });
await p.setContent(html);
await p.screenshot({ path: out + "/thumbnail-2x.png", type: "png" });
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", out + "/thumbnail-2x.png", "-q:v", "2", out + "/thumbnail.jpg"]);
await b.close();
console.log("thumbnail: work/" + slug + "/thumbnail.jpg");
