// lessons/al-14c-math/lesson.json from this file: node lessons/al-14c-math/lesson.mjs (from the repository root).
// Math (docs/array-languages-video-series-plan.md, 14c): the math libraries of X_eTaL-libraries, then the linear
// algebra underneath them. Every page is recorded live (scripts/capture.mjs); a library demo is run, and some are
// edited on the page (the page's own editor, in the recording's browser only). Claims are the pages' own words or
// their repositories' READMEs (the comments on each scene).
import { readFileSync, writeFileSync } from "node:fs";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const XTL = "{X_eTaL|@xtl}";
const l = JSON.parse(readFileSync("lessons/al-02-loops/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);

// the pages
const site = "https://softwarewrighter.github.io/", scale = 1.5, w = (s) => ({ wait: s });
const cap = (path, actions, setup) => ({ url: site + path, scale, ...(setup ? { setup } : {}), actions });
const L = "X_eTaL-libraries/#", T = "X_eTaL-tensors/play/";
const run = [{ click: "button.run" }, w(1.5)], out = { scroll: "pre.out" }, top = { scroll: ".chip.current" };
// the page's editor: Edit, the cursor to the end, a line typed at typing speed
const typeLine = (t) => [{ click: "textarea.editor" }, { press: "Meta+ArrowDown" }, { keys: "\n" + t }, w(0.8)];
const edit = [{ click: "button:text-is('Edit')" }, w(0.8)];
const HOUSE = '"ge:" u_se< "Geometry"\n"mx:" u_se< "Matrix"\nhouse := 2 5 r_eshape 0.0 2.0 2.0 1.0 0.0  0.0 0.0 2.0 3.0 2.0\nge:s_how! house';
const ed = { scroll: "textarea.editor" }, last = { scroll: "div.pictures svg >> nth=-1" };
// a demo's editor holding a program of our own, run, before the recording starts
const own = (prog) => [...edit, { fill: ["textarea.editor", prog] }, { click: "button.run" }, w(1.5), ed];

const scenes = [
  { id: "title", seconds: 8, heading: "Math in X_eTaL", lines: ["Polynomials, equations,", "matrices, and more"], images: ["/Users/mike/Library/CloudStorage/Dropbox/FilesSharedWithWMA/images/block-linear-algebra.jpg"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: `Last time, what else you can do with ${XTL}. Demonstrations, games, and extensions. Today, math.`, lines: [], slide: pts([1, 2], ["Last time", "demonstrations, games, extensions"], ["Today", "math"]) },
  { id: "tour", seconds: 14, heading: "Today", narration: "First, the math libraries. Polynomials, equations, matrices, geometry, trigonometry, and graphs. Then, the linear algebra underneath them. Every page runs in your browser, and the links are in the description.", lines: [], slide: pts([0, 1], ["The math libraries", "polynomials, equations, matrices, geometry, trig, graphs"], ["Linear algebra", "dot products, unit vectors, transforms, the transpose"]) },
  // X_eTaL-libraries README: "run their demos, edit them, read their references"
  { id: "libs", seconds: 12, atLeast: 8, heading: "The libraries", narration: `These libraries are written in ${XTL}. Each one has demonstrations, that you can run, and edit, right on the page.`, lines: [], capture: cap("X_eTaL-libraries/", [w(2), { scroll: "h2:has-text('Libraries in action')" }]) },
  // Polynomials demos/notation.xtl: "p_oly< reads the notation when the program is compiled and writes the coefficients in its place"
  { id: "poly", seconds: 20, atLeast: 16, heading: "A polynomial, as in math", narration: "A polynomial, written the way you write it in math. A macro turns it into numbers, when the program is compiled. Here, a new one is typed, and its roots are two and three.", lines: [], capture: cap(L + "Polynomials/notation", [w(1), top, w(1), ...run, ...edit, ...typeLine('pl:r_oots @ pl:p_oly< "x^2 - 5x + 6"'), ...run, out]) },
  // Equations demos/cnn.xtl: one CNN layer as the paper writes it; one call gives the result and its LaTeX
  { id: "cnn", seconds: 18, atLeast: 12, heading: "An equation, as a paper prints it", narration: "An equation, written as a paper prints it. Here, one layer of a convolutional network. One macro call gives the numbers, and the typeset math, and the numbers are checked against the library.", lines: [], capture: cap(L + "Equations/cnn", [w(1), top, w(1), ...run, out]) },
  // Equations demos/integrals.xtl: GELU (Hendrycks and Gimpel, 2016) as an integral, simpson on 32 steps
  { id: "integ", seconds: 14, atLeast: 10, heading: "Integrals too", narration: "Integrals work too. This activation function, from Hendrycks and Gimpel, is written as an integral, and worked out on thirty two steps.", lines: [], capture: cap(L + "Equations/integrals", [w(1), top, ...run, out]) },
  // X_eTaL-ML pipelines: a CNN layer four ways, all computing the same values
  { id: "pipes", seconds: 16, atLeast: 12, heading: "The same layer, four ways", narration: `The machine learning pages use the same macro. This layer is shown four ways. As math, as a pipeline, as the code it became, and in plain ${XTL}. All four give the same numbers.`, lines: [], capture: cap("X_eTaL-ML/pipelines/", [w(3), { scroll: "h2:has-text('The pipeline')" }, w(4), { scroll: "h2:has-text('They agree')" }]) },
  // Matrix demos/line-fit.xtl: the normal equations (X' X) b = X' y, solved
  { id: "linefit", seconds: 14, atLeast: 10, heading: "Matrices", narration: "Next, matrices. A straight line through noisy points, by least squares. One solve gives the intercept, and the slope.", lines: [], capture: cap(L + "Matrix/line-fit", [w(1), top, ...run, out]) },
  // Matrix: d_et, i_nverse, m_ul (the library's reference); typed on the page
  { id: "inverse", seconds: 22, atLeast: 22, heading: "Determinant and inverse", narration: "Here is a matrix. {a|lowercase letter a}. Its determinant is one. Its inverse. Also, {a|lowercase letter a}, times its inverse, which gives the identity.", lines: [], capture: cap(L + "Matrix/low-rank-update", [w(1), ...typeLine("mx:d_et a"), ...run, w(2), ...typeLine("mx:i_nverse a"), ...run, w(2), ...typeLine("a mx:m_ul mx:i_nverse a"), ...run, w(3)], own('"mx:" u_se< "Matrix"\na := 2 2 r_eshape 2.0 1.0 1.0 1.0\na')) },
  // Geometry demos/hull.xtl: trees, 2 by 40 (x over y), seeded; the hull, its corners, area, center, picture (the fence only); trees typed last
  { id: "hull", seconds: 24, atLeast: 24, heading: "Geometry", narration: "Geometry. Forty trees, scattered at random. A two by forty matrix, a row of {x|ecks} values, over a row of {y|why} values. The convex hull is the shortest fence around them. Here are its corners, the area inside, and the fence, drawn. Then, the trees themselves, as a table.", lines: [], capture: cap(L + "Geometry/hull", [w(1), top, w(2), ...run, last, w(3), ...edit, ...typeLine('"f:" u_se< "Format"\nf:t_able ("x" "y") c_at 40 2 r_eshape 1 f:f_ixed o_\\ trees'), ...run, { scroll: "pre.out >> nth=-1" }, w(4)]) },
  // Trig demos/catenary.xtl: a cable between two poles 100 m apart, k by bisection, the sag
  { id: "cat", seconds: 14, atLeast: 10, heading: "Trigonometry", narration: "Trigonometry. A cable hung between two poles, a hundred meters apart. Its shape is found by bisection, and then, how far it sags.", lines: [], capture: cap(L + "Trig/catenary", [w(1), top, ...run, out]) },
  // Graphs demos/subway.xtl: eight stations; minutes from the Airport, stops from the Center, a closure
  { id: "subway", seconds: 16, atLeast: 12, heading: "Graphs", narration: "Graphs. A small subway map, as a matrix of minutes. The shortest times from the Airport to every station, and what is cut off, when one station shuts.", lines: [], capture: cap(L + "Graphs/subway", [w(1), top, ...run, out]) },
  { id: "break-la", seconds: 5, heading: "Linear algebra", narration: "Now, the linear algebra underneath.", lines: [], slide: pts(null, ["Linear algebra", "dot products, unit vectors, transforms, the transpose"]) },
  // X_eTaL-tensors demo 07: "the dot product, the outer product and matrix multiplication are one idea"
  { id: "dot", seconds: 18, atLeast: 12, heading: "The dot product", narration: "The dot product. Multiply two lists, and add up. The outer product, and matrix multiplication, are the same idea, multiplying along matching directions, and adding them up.", lines: [], capture: cap(T + "#demo-07-tensor-contraction", [w(2), { click: "button:text-is('Run')" }, w(2), { scroll: "button:text-is('Run')" }]) },
  // sphere-hello: points scaled to length 1 are on the unit sphere; the chord and the great circle
  { id: "sphere", seconds: 18, atLeast: 14, heading: "Unit vectors", narration: "Normalizing. Scale each vector to length one, and they all sit on a sphere. Pick two points, and compare the straight line through the sphere, with the great circle along it.", lines: [], capture: cap("X_eTaL-manifolds/sphere-hello/", [w(1), { scroll: "h2:has-text('The six points')" }, w(2), { click: "button:text-is('1 and 4')" }, w(2.5), { click: "button:text-is('2 and 5')" }, w(2.5), { drag: [120, 0, 2] }]) },
  // Geometry: r_otate, and a shear by Matrix m_ul; typed on the page
  { id: "transform", seconds: 26, atLeast: 26, heading: "A matrix moves a shape", narration: "A matrix moves a shape. Here is a house. Turned, by a rotation. And sheared, by a matrix product.", lines: [], capture: cap(L + "Geometry/hull", [w(0.5), last, w(2.5), ed, ...typeLine("ge:s_how! 0.5 ge:r_otate house"), ...run, last, w(3), ed, ...typeLine("ge:s_how! (2 2 r_eshape 1.0 0.5 0.0 1.0) mx:m_ul house"), ...run, last, w(3)], own(HOUSE)) },
  // eigencube page: 26 cubelets, each turn one matrix product; a port of Steffen Smolka's eigencube (MIT)
  { id: "cube", seconds: 18, atLeast: 14, heading: "Rotations, in a puzzle", narration: `Rotations, in a puzzle. {Eigencube|eye ken cube}, by Steffen Smolka, ported to ${XTL}, treats a Rubik cube as rotation matrices. Each turn is a matrix product. Scramble it, and solve it.`, lines: [], capture: cap("X_eTaL-demos/eigencube/", [w(2), { click: "button:text-is('Scramble')" }, w(4), { click: "button.solve" }]) },
  // X_eTaL-tensors demo 03: strides, "a transpose that moves no data"
  { id: "transpose", seconds: 16, atLeast: 12, heading: "The transpose", narration: "The transpose. The numbers stay where they are in memory. Only the strides change, so nothing is copied.", lines: [], capture: cap(T + "#demo-03-reshape-and-strides", [w(2), { click: "button:text-is('Run')" }, w(2), { scroll: "button:text-is('Run')" }]) },
  { id: "sum", seconds: 14, heading: "In short", narration: `So, math in ${XTL} looks like math. Polynomials and equations, as you write them. Ranked matrices, shapes, and graphs, as arrays. And all of it runs in your browser.`, lines: [], slide: pts([0, 1, 2], ["As you write it", "polynomials, equations"], ["As arrays", "matrices, shapes, graphs"], ["In your browser", "run it, edit it"]) },
  { id: "next", seconds: 10, heading: "Next time", narration: "Next time, flow based programming, and microservices.", lines: [], slide: pts([1], ["Next time", "flow-based programming and microservices"]) },
  // X_eTaL-FBP live demo: "J. Paul Morrison's classical FBP"; the Explorer: Generate -> Transform -> Filter -> Collect, tick by tick
  { id: "next-fbp", seconds: 14, atLeast: 12, heading: "Coming up: flow-based programming", narration: `Flow based programming, the classic form by Paul Morrison, written in ${XTL}. Processes pass packets through bounded connections, tick by tick.`, lines: [], capture: cap("X_eTaL-FBP/", [w(1.5), { click: "button.run" }, w(2), ...run, out]) },
  // X_eTaL-microservices simulator: canary deployment, "Automatically roll back above" 2.0% errors
  { id: "next-ms", seconds: 14, atLeast: 12, heading: "Coming up: microservices", narration: "And microservices. Here, a canary release. Raise the error rate of the new version, and it is rolled back.", lines: [], capture: cap("X_eTaL-microservices/#simulator", [w(2), { fill: ["input[type=range] >> nth=2", "1.2"] }, w(2), { fill: ["input[type=range] >> nth=2", "2.5"] }, w(2), { fill: ["input[type=range] >> nth=2", "4"] }]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, open the Polynomials page. Type a polynomial of your own, and find its roots. The links are in the description.", lines: ["open the Polynomials page", "type your own polynomial", "find its roots"] },
  S("cta"), S("close"),
];
try { const v = JSON.parse(readFileSync("lessons/al-14c-math/voice.json", "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, ...h } = l;
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/odd-hours.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "al-14c-math", title: "Math in X_eTaL", summary: "Array languages: math in X_eTaL. Polynomials written as in math, equations as a paper prints them, matrices (least squares, determinant, inverse), geometry, trigonometry and graphs, run and edited on the libraries page; then the linear algebra underneath: dot products, unit vectors, a shape moved by matrices, a Rubik cube as rotation matrices, and the transpose.", order: 115, poster: 200, youtube: "8QTpAPzRZxw", published: "2026-12-13", brand: "Array Languages: episode 16", thumbnail: 200, scenes };
writeFileSync("lessons/al-14c-math/lesson.json", JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
