// lessons/al-14d-fbp/lesson.json from this file: node lessons/al-14d-fbp/lesson.mjs (from the repository root).
// Flow-based programming and microservices (docs/array-languages-video-series-plan.md, 14d): X_eTaL-FBP, then
// X_eTaL-microservices, built on it, about half each (the author, 2026-12-14; the studio in if it works). Every page
// is recorded live (scripts/capture.mjs); a library demo is run, and the pages' own controls are used. Claims are the
// pages' own words, their demos' output, or their repositories' READMEs (the comments on each scene).
import { readFileSync, writeFileSync } from "node:fs";
const pts = (steps, ...items) => ({ type: "points", ...(steps ? { steps } : {}), items: items.map(([text, sub]) => ({ text, ...(sub ? { sub } : {}) })) });
const XTL = "{X_eTaL|@xtl}";
const l = JSON.parse(readFileSync("lessons/al-02-loops/lesson.json", "utf8"));
const S = (id) => l.scenes.find((s) => s.id === id);

// the pages
const site = "https://softwarewrighter.github.io/", scale = 1.5, w = (s) => ({ wait: s });
const cap = (path, actions, setup) => ({ url: site + path, scale, ...(setup ? { setup } : {}), actions });
const F = "X_eTaL-FBP/#", M = "X_eTaL-microservices/#";
const run = [{ click: "button.run" }, w(1.5)], out = { scroll: "pre.out" }, pics = { scroll: "div.pictures" }, top = { scroll: ".chip.current" };
const edit = [{ click: "button:text-is('Edit')" }, w(0.8)];
// Networks demos/notation.xtl with one port misspelled ("try one", its header says)
const NOTATION = readFileSync("../X_eTaL-FBP/libs/Networks/demos/notation.xtl", "utf8");
const MISSPELT = NOTATION.replace("validate.OK -> saga.ORDER", "validate.OKAY -> saga.ORDER");
if (MISSPELT === NOTATION) throw new Error("notation.xtl changed: its validate.OK line is gone");

const scenes = [
  { id: "title", seconds: 8, heading: "Flow-Based Programming and Microservices", lines: ["Networks of processes,", "and whole distributed systems, as data"], images: ["/Users/mike/Library/CloudStorage/Dropbox/FilesSharedWithWMA/images/block-fbp-pipes.jpg"] },
  { id: "recap", seconds: 10, heading: "Last time", narration: `Last time, math in ${XTL}. Polynomials, equations, and matrices. Today, flow based programming, and microservices.`, lines: [], slide: pts([1, 2], ["Last time", "math: polynomials, equations, matrices"], ["Today", "flow-based programming and microservices"]) },
  { id: "tour", seconds: 16, heading: "Today", narration: "First, flow based programming. Processes that pass packets, through bounded connections. Then, microservices. A whole distributed application, as data you can check, and run. Every page runs in your browser, and the links are in the description.", lines: [], slide: pts([0, 1], ["Flow-based programming", "processes, packets, bounded connections"], ["Microservices", "a distributed application as data: checked, simulated, run"]) },

  // X_eTaL-FBP live demo, its start page: "J. Paul Morrison's classical FBP, written in X_eTaL itself: an application is a
  // network of processes that pass information packets (IPs) through bounded connections between named ports."
  { id: "fbp", seconds: 18, atLeast: 14, heading: "Flow-based programming", narration: `Flow based programming is the classic form, by Paul Morrison, here written in ${XTL}. An application is a network of processes. They pass information packets, through bounded connections, between named ports.`, lines: [], capture: cap("X_eTaL-FBP/", [w(3), { scroll: "h3:has-text('The libraries')" }, w(3)]) },
  // Components demos/pipeline.xtl: processes declared (no neighbors named), then connected; a throttle holds the source
  // back. The start page: "The network is defined apart from the components it connects, and a full connection holds its producer
  // back (backpressure)." README: "a component never names its neighbors"
  { id: "apart", seconds: 14, atLeast: 10, heading: "The network, apart from its parts", narration: "The network is defined apart from its components, so a component never names its neighbors. And a full connection holds its producer back. That is called backpressure.", lines: [], capture: cap(F + "Components/pipeline", [w(1), top, w(3), ...run, pics]) },
  // Connections demos/backpressure.xtl: producer 12/s, consumer 8/s, capacity 16: full by second 4, then 4 a second not
  // admitted; capacity 32 only delays it (full by second 8)
  { id: "back", seconds: 20, atLeast: 16, heading: "Backpressure", narration: "Here is backpressure, in numbers. A producer offers twelve packets a second, and a consumer takes eight. The connection holds sixteen, so it is full by second four. From then on, four packets a second wait with the producer. A larger connection only delays this.", lines: [], capture: cap(F + "Connections/backpressure", [w(1), top, ...run, pics, w(4), out]) },
  // Networks demos/notation.xtl: "A misspelled process or port, a missing capacity or an output used twice stops the
  // compiler at the line; try one." The order-processing network is the research's (p. 52).
  { id: "notation", seconds: 24, atLeast: 20, heading: "A network, written as text", narration: "A network can be written as text. Each line connects an output port to an input port, with a capacity. This one processes orders. A macro turns it into a table, when the program is compiled. So here, one misspelled port stops the compiler, at that line.", lines: [], capture: cap(F + "Networks/notation", [w(1), top, w(2), ...run, out, w(3), ...edit, { fill: ["textarea.editor", MISSPELT] }, w(1), ...run, out, w(3)]) },
  // Scheduler README: "runs a network: components as pure step functions, tick by tick, every IP accounted for, every
  // event traced"; the start page: "every run is repeatable, so a run is a test". demos/blocked.xtl: a producer that
  // ignores backpressure is blocked, "memory stays bounded and nothing is lost"
  { id: "sched", seconds: 22, atLeast: 18, heading: "The scheduler", narration: "The scheduler runs a network, tick by tick. It is deterministic, so every run is repeatable, and a run is a test. Here, a producer that ignores backpressure. What does not fit stays with it, and it is blocked. Memory stays bounded, and nothing is lost.", lines: [], capture: cap(F + "Scheduler/blocked", [w(1), top, ...run, out, w(4), pics]) },
  // Explorer demos/explorer.xtl: generate, transform, filter 4 a tick, collect one every other tick; capacities 3 3 3
  { id: "explorer", seconds: 18, atLeast: 14, heading: "The classical explorer", narration: "The classical explorer. Generate, transform, filter, and collect. Each process has its own rate, and each connection its own capacity. Collect takes one packet every other tick, so the connections fill, all the way back.", lines: [], capture: cap("X_eTaL-FBP/", [w(1.5), { click: "button.run:has-text('Try it')" }, w(2), ...run, pics, w(4)]) },
  // explorer.xtl, its summaries (README: "A capacity of 12 in front of collect lets everything upstream finish by tick 6,
  // but the run still takes 16 ticks; collect at 2 a tick finishes by tick 6")
  { id: "bottle", seconds: 18, atLeast: 14, heading: "Where the bottleneck is", narration: "Give collect a connection of twelve, and everything before it finishes by tick six. But the run still takes sixteen ticks. Make collect faster instead, and the whole run is done by tick six.", lines: [], capture: cap("X_eTaL-FBP/", [w(1), { scroll: "pre.out >> nth=-1" }, w(5)]) },
  // Networks demos/composites.xtl: a "clean" stage (square, keep the odd) used twice, flattened; nested; the same result
  { id: "composite", seconds: 16, atLeast: 12, heading: "Composite components", narration: "A network can be used as one component. Here, a cleaning stage is used twice, and the network is flattened, before it runs. Nested inside another network, it gives the same numbers.", lines: [], capture: cap(F + "Networks/composites", [w(1), top, ...run, out, w(3)]) },
  // Records demos/payroll.xtl: variable-length employee records; "the schema is written once, as text, and the macro
  // writes pack and unpack"; sales staff kept, given monthly pay and overtime
  { id: "records", seconds: 18, atLeast: 14, heading: "Packets of data", narration: `Packets can carry any ${XTL} data. Here, the details of employees. Their layout is written once, as text, and a macro writes the code to pack, and unpack them. The sales staff are kept, and given their monthly pay.`, lines: [], capture: cap(F + "Records/payroll", [w(1), top, ...run, out, w(3), { press: "End" }]) },

  { id: "break-ms", seconds: 6, heading: "Microservices", narration: "Now, microservices, built on flow based programming.", lines: [], slide: pts(null, ["Microservices", "built on X_eTaL-FBP"]) },
  // X_eTaL-microservices README: "can an array-oriented functional language describe a whole distributed system as
  // executable, analyzable data"; "Policies in X_eTaL, mechanisms in Rust. Where a transaction goes, when a version is
  // rolled back, when a breaker opens: pure X_eTaL functions over arrays."
  { id: "question", seconds: 20, atLeast: 14, heading: "A distributed system, as data", narration: `The question is whether an array language can describe a whole distributed system, as data. Data you can run, and analyze. Here, the policies are ${XTL} functions over arrays. Where a transaction goes, and when a new version is rolled back.`, lines: [], capture: cap("X_eTaL-microservices/", [w(4), { scroll: "h3" }, w(3)]) },
  // Topology demos/orders.xtl: the research's order system (pp. 6, 8): outages, deployment waves, the critical path
  { id: "topology", seconds: 18, atLeast: 14, heading: "Topology", narration: "A topology, as data. An order system, as a matrix of who calls whom. What each outage takes down. The order to deploy in, in waves. And the slowest path of one order.", lines: [], capture: cap(M + "Topology/orders", [w(1), top, ...run, out, w(3)]) },
  // Balance demos/compare.xtl: five instances, 40 requests; least cost on stale measurements sends all 40 to one (the
  // herd), the others spread them
  { id: "balance", seconds: 18, atLeast: 14, heading: "Load balancing", narration: "Load balancing. Five instances, and forty requests. Least cost, on stale measurements, sends all of them to one instance. The other methods spread them out, each in its own way.", lines: [], capture: cap(M + "Balance/compare", [w(1), top, ...run, out, w(3)]) },
  // the simulator (#simulator): canary at 20 %, error rate slider, "Automatically roll back above 2.0% errors"; "every
  // number computed by its X_eTaL program (site/simulator.xtl), shown on the page"
  { id: "canary", seconds: 22, atLeast: 18, heading: "A canary release", narration: `The deployment simulator. A canary sends a fifth of the traffic to the new version. Raise its error rate past the limit, and it is rolled back. Every number here comes from an ${XTL} program, shown below it.`, lines: [], capture: cap(M + "simulator", [w(2), { fill: ["input[type=range] >> nth=2", "1.2"] }, w(2), { fill: ["input[type=range] >> nth=2", "2.5"] }, w(2), { fill: ["input[type=range] >> nth=2", "4"] }, w(2), { scroll: "h3:has-text('The program')" }, w(3)]) },
  // the proof of concept (#poc): A -> B -> C, a new B in window 3, canary 5 25 50 100 %; "Stalls on 5 % of calls":
  // "Withdrawn in window 4 by Rollout: error rate above 2 %."
  { id: "poc", seconds: 22, atLeast: 18, heading: "A bad version, withdrawn", narration: "A proof of concept. Three services in a row. A new version of the middle one is deployed, and a canary starts. This version stalls on five percent of its calls. Its error rate passes two percent, and it is withdrawn, in window four.", lines: [], capture: cap(M + "poc", [w(3), { click: "button.chip:has-text('Stalls')" }, w(5), { scroll: "h3:has-text('The candidate')" }, w(4)]) },
  // the studio (#studio): "hosts on a grid, the services' versions placed on them as instances, the calls between
  // services and the clients; select a part to change it ... and X_eTaL checks the description at once; run it and the
  // System library sends the workload through, with the numbers on each instance"
  { id: "studio", seconds: 24, atLeast: 20, heading: "The studio", narration: `The studio. A distributed application on one view. Hosts on a grid, the versions of each service placed on them, and the calls between them. Change anything, and ${XTL} checks it at once. Run it, and the workload goes through, with the numbers on each instance.`, lines: [], capture: cap(M + "studio", [w(5), { click: "button.run" }, w(3), { scroll: "button.run" }, w(4)]) },
  // the studio: "The description it writes and runs is shown as X_eTaL."
  { id: "studio-xtl", seconds: 10, atLeast: 8, heading: "The description, in X_eTaL", narration: `And the description it checks, and runs, is ${XTL}.`, lines: [], capture: cap(M + "studio", [w(1), { click: "button:has-text('Show the description')" }, w(1), { scroll: "pre.xtl" }, w(4)]) },

  { id: "sum", seconds: 16, heading: "In short", narration: `So, in ${XTL}, a network, or a whole distributed application, is data. It is checked as it is written, and simulated tick by tick, so every run is repeatable. And all of it runs in your browser.`, lines: [], slide: pts([0, 1, 2], ["As data", "a network, a distributed application"], ["Checked and simulated", "every run repeatable"], ["In your browser", "run it, edit it"]) },
  { id: "next", seconds: 8, heading: "Next time", narration: "Next time, graphics.", lines: [], slide: pts([1], ["Next time", "graphics: the GPU, ray tracing, 3D models"]) },
  // X_eTaL-graphics live page; the plan, 14e: X_eTaL-graphics (wgpu, WebGPU in the browser), ray tracing
  { id: "next-gpu", seconds: 12, atLeast: 10, heading: "Coming up: graphics", narration: `Graphics on the {GPU|gee, pee, you}, and ray tracing, written in ${XTL}, and running in your browser.`, lines: [], capture: cap("X_eTaL-graphics/", [w(8)]) },
  // try-3D-modelling-engines (then try-forma) live page; the plan, 14e: 3D modeling with Forma, its live page
  { id: "next-forma", seconds: 10, atLeast: 8, heading: "Coming up: 3D models", narration: "And {3D|three dee} models, built with Forma.", lines: [], capture: cap("try-3D-modelling-engines/", [w(8)]) },
  { id: "exercise", seconds: 14, heading: "Before the next episode", narration: "Before the next episode, open the explorer. Change a rate, or a capacity, and guess when collect finishes. Then, run it. The links are in the description.", lines: ["open the Classical FBP Explorer", "change a rate or a capacity", "guess when collect finishes, then run it"] },
  S("cta"), S("close"),
];
try { const v = JSON.parse(readFileSync("lessons/al-14d-fbp/voice.json", "utf8")); for (const s of scenes) { const t = v.scenes.find((z) => z.id === s.id && z.narration === s.narration); if (t) s.seconds = t.seconds; } } catch { /* not narrated yet */ }
const { scenes: _, youtube, poster, published, ...h } = l;
h.music = { file: "/Users/mike/github/softwarewrighter/music-pipe-rs/work/video-beds/spring-court.wav", intro: { seconds: 5, fadeOut: 0.5 }, outro: { seconds: 5, fadeIn: 0.5 }, slides: { volume: 0.3, fade: 0.4, starts: [5, 10, 15] } };
const lesson = { ...h, slug: "al-14d-fbp", title: "Flow-Based Programming and Microservices in X_eTaL", summary: "Array languages: flow-based programming and microservices in X_eTaL. J. Paul Morrison's classical FBP: processes passing packets through bounded connections, backpressure, a network written as text and checked by the compiler, the deterministic scheduler, the Classical FBP Explorer, composites and records; then microservices built on it: a topology as data, load balancing, a canary release rolled back, a bad version withdrawn, and the studio, a distributed application checked and run in the browser.", order: 116, poster: 200, youtube: "-TVyYnnAfXQ", published: "2026-12-14", brand: "Array Languages: episode 17", thumbnail: 200, scenes };
writeFileSync("lessons/al-14d-fbp/lesson.json", JSON.stringify(lesson, null, 2) + "\n");
console.log(scenes.reduce((a, s) => a + s.seconds, 0) / 60, scenes.reduce((a, s) => a + (s.narration || "").split(/\s+/).length, 0));
