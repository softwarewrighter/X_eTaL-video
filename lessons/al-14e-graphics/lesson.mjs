// lessons/al-14e-graphics/lesson.json from this file: node lessons/al-14e-graphics/lesson.mjs (from the repository root).
// Graphics (docs/array-languages-video-series-plan.md, 14e): X_eTaL-graphics (a Rust renderer on wgpu, WebGPU in the
// browser), ray tracing (the RayTrace and Glass libraries, X_eTaL-gpu's renders), 3D models with Sculta (try-3D-modelling-engines), and
// the Blender models (console-3D live; s1130-3D and lucy-3D pictures). Every page is recorded live
// (scripts/capture.mjs, with a GPU for WebGPU). Claims are the pages' own words or their repositories' READMEs.
import { readFileSync, writeFileSync } from "node:fs";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const XTL = "{X_eTaL|@xtl}";
const l = JSON.parse(readFileSync("lessons/al-02-loops/lesson.json", "utf8"));
// the next episode, previewed: the two-dice program typed step by step into the libraries page editor and run (dice/sN.xtl); each step fills in what came before, types its last line, runs, and shows what it made
const step = (k) => { const [pre, typed] = ((t) => [t.slice(0, t.lastIndexOf("\n") + 1), t.slice(t.lastIndexOf("\n") + 1)])(readFileSync(`lessons/al-14e-graphics/dice/s${k}.xtl`, "utf8").trimEnd()); return { pre, typed }; };
const dice = (k, show) => { let before = ""; for (let i = 1; i < k; i++) { const { pre, typed } = step(i); before += pre + typed + "\n"; } const { pre, typed } = step(k); return cap(L + "Check/grading", [{ fill: ["textarea.editor", before + pre] }, { keys: typed }, w(0.5), { click: "button.run" }, w(1), ...(show ? [{ scroll: show }] : []), w(3)], k === 1 ? [btn("Edit")] : undefined); };
const S = (id) => l.scenes.find((s) => s.id === id);

// the pages
const site = "https://softwarewrighter.github.io/", scale = 1.5, w = (s) => ({ wait: s });
const cap = (path, actions, setup, cursor) => ({ url: site + path, scale, ...(cursor ? { cursor } : {}), ...(setup ? { setup } : {}), actions });
const G = "X_eTaL-graphics/", L = "X_eTaL-libraries/#";
const btn = (t) => ({ click: `button:text-is('${t}')` });
// a try-3D-modelling-engines model in its 3D view: shown, turned, zoomed in
const castle = (id) => [{ click: `#${id} button:text-is('3D')` }, { scroll: `#${id} model-viewer` }, w(1), { drag: [320, 0, 2.2], on: `#${id} model-viewer` }, { wheel: [`#${id} model-viewer`, -500, 1.2] }, w(0.5)];
// an X_eTaL-extensions demo: the video of it the extensions page shows (scene/NAME.webm), opened by itself so it fills the frame
const ext = (id, secs) => cap("X_eTaL-extensions/scene/" + id.replace(/^scene-/, "") + ".webm", [{ replay: "video" }, w(secs)]);

const scenes = [
  { id: "title", seconds: 8, heading: "Graphics in X_eTaL", lines: ["The GPU, ray tracing,", "and 3D models"], images: ["/Users/mike/github/softwarewrighter/X_eTaL-video/work/al-14e-graphics/title-rt.jpg"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: `Last time, flow based programming, and microservices, in ${XTL}. Today, graphics.`, lines: [], slide: pts([1, 2], ["Last time", "flow-based programming and microservices"], ["Today", "graphics"]) },
  { id: "tour", seconds: 16, heading: "Today", narration: "First, drawing on the graphics card. Then, ray tracing. Then, {3D|three dee} models, built from arrays. Every page runs in your browser, and the links are in the description.", lines: [], slide: pts([0, 1, 2], ["Drawing on the GPU", "Metal, Vulkan, Direct3D 12, WebGPU"], ["Ray tracing", "the RayTrace and Glass libraries, X_eTaL-gpu"], ["3D models", "Sculta, and Blender"]) },

  // X_eTaL-graphics README: "a small Rust renderer on wgpu with WGSL shaders, so an X_eTaL program can describe a scene
  // as arrays and have it drawn on Metal, Vulkan, Direct3D 12 or WebGPU"; the live page: "the native demos' renderer
  // (Rust, wgpu, WGSL) in your browser through WebGPU"
  { id: "gfx", seconds: 20, atLeast: 16, heading: "Drawing on the GPU", narration: `This is a small renderer, written in Rust. An ${XTL} program describes a scene as arrays, and it is drawn on Metal, Vulkan, {Direct3D|direct three dee} twelve, or {WebGPU|web, gee, pee, you}. Here, it runs in your browser.`, lines: [], capture: cap(G, [w(5), btn("Cube"), w(6)]) },
  // README: just demo walk, "walk through a small textured level"; just demo maze, "walls stop you"
  { id: "walk", seconds: 16, atLeast: 12, heading: "Walk through a level", narration: "Walk through a small level, with textures. Or, through a maze, where the walls stop you.", lines: [], capture: cap(G + "#walk", [w(1), { hold: ["w", 2, 60, 0] }, { drag: [-260, 0, 3] }, w(0.5), btn("Maze"), w(1), { hold: ["w", 1.2, 0, 0] }, { drag: [230, 0, 2.5] }, { hold: ["w", 0.8, 0, 0] }]) },
  // README: just demo instancing, "100 to 100,000 moving cubes in one draw: keys 1 to 4"
  { id: "inst", seconds: 14, atLeast: 10, heading: "A hundred thousand cubes", narration: "A field of moving cubes, all drawn at once. A hundred, then a thousand, then ten thousand, then a hundred thousand.", lines: [], capture: cap(G + "#instancing", [w(1.5), { press: "2" }, w(2), { press: "3" }, w(2), { press: "4" }, w(3)]) },
  // the live page, Rooms: "1 to 4: 16 to 1,024 moving lights; h: shadows; f: finishing (bloom, ambient occlusion, tonemapping)"
  { id: "rooms", seconds: 16, atLeast: 12, heading: "Lights and shadows", narration: "Rooms, lit by up to a thousand moving lights. Then shadows. Then the finishing touches, a glow, and soft shading.", lines: [], capture: cap(G + "#rooms", [w(1), { press: "4" }, { hold: ["w", 2.5, 120, 0] }, { press: "h" }, { hold: ["s", 2.5, -140, 0] }, { press: "f" }, { hold: ["w", 3, 100, 0] }, w(1)]) },

  { id: "break-rt", seconds: 5, heading: "Ray tracing", narration: "Now, ray tracing.", lines: [], slide: pts(null, ["Ray tracing", "a ray for every pixel, all at once"]) },
  // RayTrace README: "triangle tracing with pinhole rays, ambient/diffuse point lighting, hard shadows, and one bounded
  // mirror reflection"; its page: a reference render, and a small live test
  { id: "rt", seconds: 18, atLeast: 14, heading: "The RayTrace library", narration: `Ray tracing, in ${XTL}. A ray for every pixel, lit by a point light, with hard shadows, and one mirror reflection. Here is the reference picture, and a small test, run in the page.`, lines: [], capture: cap(L + "RayTrace/sphere", [w(2), { scroll: "div.pictures" }, w(3), { click: "button.run" }, w(4)]) },
  // Glass README: "exact Fresnel/Snell interfaces"; the glass scene: "a thin lens, visible area-light panel, refraction
  // and soft shadows"
  { id: "glass", seconds: 16, atLeast: 12, heading: "Glass", narration: "Glass. Light bends as it passes through, by the laws of optics. A glass sphere, a bright panel above it, and soft shadows.", lines: [], capture: cap(L + "Glass/example", [w(2), { scroll: "div.pictures" }, w(6)]) },
  // X_eTaL-gpu README: "the same program can run as sequential software (the X_eTaL evaluator), as thousands of
  // parallel threads (a GPU, here)"; old and new cards through OpenCL; the page: "proves every answer against the X_eTaL
  // evaluator"; the Pipe fly-through: GPU ray tracing, a continuous 12-second loop
  { id: "gpu", seconds: 22, atLeast: 18, heading: "On the GPU", narration: `The same array programs can run on graphics cards, old ones and new, as thousands of threads at once. Every answer is checked against ${XTL} itself. Here, a fly through, ray traced on the {GPU|gee, pee, you}.`, lines: [], capture: cap("X_eTaL-gpu/", [w(3), { scroll: "h2:has-text('Ray tracing')" }, w(2), { click: "text=Pipe fly-through" }, w(10)]) },

  { id: "break-3d", seconds: 5, heading: "3D models", narration: "Now, {3D|three dee} models.", lines: [], slide: pts(null, ["3D models", "computed as arrays"]) },
  // try-3D-modelling-engines README: "Sculta, a small pure-Rust headless 3D modeling engine"; "Most models are written as X_eTaL programs
  // that compute the geometry as arrays and print Sculta-Pipe"; the page: program, generated Sculta-Pipe, render, blueprint, 3D
  { id: "forma", seconds: 22, atLeast: 18, heading: "Sculta", narration: `{Sculta|skull tah} is a small modeling engine, written in Rust. Here, ${XTL} programs work out the shapes as arrays, and write the model for {Sculta|skull tah} to build. Each one has its program, a picture, a blueprint, and a view you can turn.`, lines: [], capture: cap("try-3D-modelling-engines/xetal.html", [w(2), { scroll: "h2:text-is('staircase')" }, w(3), { click: "button:text-is('3D') >> nth=1" }, w(7)]) },
  // try-3D-modelling-engines xetal.html: the Castles group
  { id: "castles", seconds: 14, atLeast: 13, heading: "Castles", narration: "Larger models too. Two castles, computed the same way. Each one can be turned, and zoomed, in {3D|three dee}.", lines: [], capture: cap("try-3D-modelling-engines/xetal.html", [{ click: "button:has-text('Castles')" }, ...castle("castle_coast"), ...castle("castle_plains")]) },
  // try-3D-modelling-engines README: the animation page, "the goblin follows your pointer and reaches where you click, answered by
  // X_eTaL running in the page as WebAssembly"
  { id: "anim", seconds: 16, atLeast: 12, heading: "Animation", narration: `They can move. This goblin follows your pointer, and reaches where you click. ${XTL} works out each pose, running in the page.`, lines: [], capture: cap("try-3D-modelling-engines/anim.html", [w(2), { scroll: "h2 >> nth=1" }, w(2), { hover: "canvas >> nth=1" }, w(2), { click: "canvas >> nth=1", at: [0.3, 0.4] }, w(3), { click: "canvas >> nth=1", at: [0.7, 0.5] }, w(3)], null, true) },
  // console-3D README: "The models are authored through X_eTaL's Blender extension"; its live page: the IBM 2741, 1053,
  // 5471, 3279, 029 and more
  { id: "blender", seconds: 20, atLeast: 16, heading: "Old machines, in Blender", narration: `Old machines, rebuilt in {3D|three dee}. These models are written through the Blender extension of ${XTL}. The {IBM|eye, bee, em} twenty seven forty one terminal, the {console|console} printer, and more.`, lines: [], capture: cap("console-3D/live/", [w(3), { drag: [200, 0, 3] }, w(1), btn("IBM 1053 console printer"), w(3), btn("IBM 029 keypunch"), w(3)]) },
  // s1130-3D and lucy-3D READMEs: an IBM 1130 in X_eTaL and Blender; a 25U server rack
  { id: "models", seconds: 14, heading: "More models", narration: "A whole computer room. And a rack of servers.", lines: [], images: ["/Users/mike/github/softwarewrighter/s1130-3D/images/ibm1130-3d-render.png", "/Users/mike/github/softwarewrighter/lucy-3D/images/lucy-later.png"] },

  // X_eTaL-extensions README: voxels-world, "a voxel island of 32 chunks: X_eTaL builds it and finds its faces, Rust draws
  // them"; its page: value noise, trees planted, faces found over the whole array
  { id: "voxels", seconds: 16, atLeast: 12, heading: "A world of voxels", narration: `A world of voxels, from the extensions of ${XTL}. An island of thirty two chunks. ${XTL} builds it from noise, plants the trees, and finds the faces to draw. Rust draws them.`, lines: [], capture: ext("scene-voxels-world", 9) },
  // the page, voxels-fly: the endless world, "the columns are made ahead, one a frame, and dropped behind"; F flies
  { id: "fly", seconds: 14, atLeast: 10, heading: "An endless world", narration: "Then, an endless world, made a column at a time, as you go. Walk on it, or fly over it.", lines: [], capture: ext("scene-voxels-fly", 12) },
  // the page, voxels-rubik: "the cube itself is arrays (Rubik.xtl): its 54 stickers ... and each of the twelve quarter
  // turns a permutation of them"
  { id: "rubik", seconds: 14, atLeast: 10, heading: "A Rubik cube of voxels", narration: "A Rubik cube, made of voxels. The cube itself is arrays. Its fifty four stickers, and each quarter turn, a permutation of them.", lines: [], capture: ext("scene-voxels-rubik", 9) },
  // the page, voxels-rubik-solve: Solve hands the turns to the Eigencube library, "which holds the cube as 26 rotation
  // matrices and solves it by search"; every turn animated on the voxel cube
  { id: "solve", seconds: 16, atLeast: 12, heading: "Scrambled, and solved", narration: "Scramble it, and solve it. The {Eigencube|eye ken cube} library holds the cube as rotation matrices, and finds the turns by search. Then, each turn is played on the cube.", lines: [], capture: ext("scene-voxels-rubik-solve", 14) },

  { id: "shaders", seconds: 16, heading: "Still to come: shaders", narration: `Still to come, shaders. A new repository, ${XTL} shaders, has just started. It is to compile ordinary ${XTL} array functions into shaders for the graphics card. The same function also runs in ${XTL} itself, so it can be tested without a graphics card.`, lines: [], slide: pts([0, 1, 2], ["X_eTaL-shaders", "a new repository, just started"], ["Array functions, compiled to shaders", "to WGSL, then Metal, Vulkan, Direct3D, OpenGL"], ["Tested without a GPU", "the same function runs in X_eTaL"]) },
  { id: "shader-light", seconds: 12, heading: "A shader, as array code", narration: "For example, the light on a surface. A color, times the sum of the normal times the light direction, never below zero. No vector types to declare.", lines: [], panel: { type: "code", lines: [{ xtl: "c * 0.0 m_ax '+ r_/ n * l" }], focus: [[0]] } },
  { id: "sum", seconds: 16, heading: "In short", narration: `So, in ${XTL}, a picture is arrays. Drawn on the graphics card, ray traced pixel by pixel, or built as a solid model. And most of it runs in your browser.`, lines: [], slide: pts([0, 1, 2], ["Drawn", "on the GPU, through WebGPU"], ["Ray traced", "every pixel at once"], ["Built", "solid models from arrays"]) },
  { id: "next", seconds: 10, heading: "Next time", narration: `Next time, your first complete ${XTL} program, built step by step. Two dice.`, lines: [], slide: pts([1], ["Next time", "your first complete program, step by step"]) },
  { id: "dice-1", seconds: 14, atLeast: 15, heading: "Step one: a roll", narration: "First, the six faces of a die, each a grid of ones and zeros. Then a roll, drawn as frames, so the dice tumble.", lines: [], capture: dice(1) },
  { id: "dice-2", seconds: 12, atLeast: 12, heading: "Step two: every sum", narration: "Then every sum of two dice, exact, from one outer product. Seven can be made six ways. Two, and twelve, only one way.", lines: [], capture: dice(2, "pre.out") },
  { id: "dice-3", seconds: 14, atLeast: 18, heading: "Step three: simulate", narration: "Then ten thousand rolls, simulated, and charted against the exact counts. They agree closely.", lines: [], capture: dice(3, "svg:has-text('Two dice')") },
  { id: "dice-4", seconds: 10, atLeast: 11, heading: "Step four: checks", narration: "Last, the program checks itself. Four checks, all passed.", lines: [], capture: dice(4, "pre:has-text('4 checks, all passed')") },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, open the graphics page. Try the rooms, and press the keys one to four. The links are in the description.", lines: ["open the X_eTaL graphics page", "choose Rooms", "press 1 to 4, h and f"] },
  S("cta"), S("close"),
];
try { const v = JSON.parse(readFileSync("lessons/al-14e-graphics/voice.json", "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/aurora.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "al-14e-graphics", title: "Graphics in X_eTaL", summary: "Array languages: graphics in X_eTaL. A Rust renderer drawing an X_eTaL scene on Metal, Vulkan, Direct3D 12 or WebGPU (a cube, a level and a maze, a hundred thousand cubes, rooms of lights and shadows), ray tracing with the RayTrace and Glass libraries and on GPUs with X_eTaL-gpu, 3D models computed as arrays for Sculta (a staircase, castles, an animated goblin), and old machines rebuilt in Blender.", order: 117, poster: 200, youtube: "7Btm-ihegBo", published: "2026-12-15", brand: "Array Languages: episode 18", thumbnail: 200, scenes };
writeFileSync("lessons/al-14e-graphics/lesson.json", JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
