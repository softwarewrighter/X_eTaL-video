# Array languages: a video series plan

The author (2026-11-19): read `docs/research2.txt` and plan the first
video it suggests, made with the pattern of the Throwback Thursday
video (`lessons/tbt-2741`): a 5 second title with music, Remotion
explainer slides with music between sections in place of narration,
and the standard closing (the reused call to action, then a close
with 7 seconds of outro music faded in). The author provides the
longer music clips.

`docs/research2.txt` is an archival proposal (a 76 episode course,
scripts for the first episodes, a production design), not normative:
its claims about X_eTaL are checked against the pinned X_eTaL before
any of them is said or shown, and its narration is rewritten where it
speaks for the author (see "Rules for every episode").

## How this relates to the existing plan

`docs/curriculum.md` already plans five series (the language
tutorials, macros, comparisons, what people build, beyond the CPU).
This series comes before them: research2's point is that people
should learn to think in arrays before they learn X_eTaL's syntax, so
its first seven episodes are mostly language-neutral. Where they meet:

| This series | `docs/curriculum.md` |
| ----------- | -------------------- |
| 01 Why another programming language? | `why-xetal` (Series 3) |
| 03 Shape, rank, axes | `t-arrays` (Series 1, #3) |
| 06 APL, J, K, BQN and X_eTaL | `vs-apl` (Series 3) |
| 07 Reading and writing X_eTaL | `intro-xetal`, `t-reading`, `t-names` (made or being made) |
| 09, 10 Functions, pipelines | `t-functions`, `t-operators`, `t-trains` |

This series replaces the older plan (the author, 2026-11-19): its
order governs; the videos already made (`intro-xetal`, `t-names`,
the shorts) stay as they are.

## The episodes (from research2, the first module first)

| # | Title | Target | Status |
| - | ----- | ------ | ------ |
| 01 | Why another programming language? | 9.5 min | published 2026-11-22: https://youtu.be/NfdzVWjje2Y |
| 02 | From scalar loops to array operations | 5 min | published 2026-11-23: https://youtu.be/YiJYDiD7xqc |
| 03 | Shape, rank, axes and dimensions | 6.5 min | published 2026-11-25: https://youtu.be/JbKMtZZT6AY |
| 04 | Broadcasting and array semantics (moved up, the author, 2026-11-23) | 6.5 min | published 2026-11-25: https://youtu.be/-te7ZGCdIkE |
| 05 | Array idioms: thinking without loops (moved up, the author, 2026-11-25) | 6.2 min | published 2026-11-27: https://youtu.be/YsfU6YFgkYo |
| 06 | APL, J, K, BQN and X_eTaL (moved up, the author, 2026-11-26) | 6.6 min | published 2026-11-27: https://youtu.be/q1LR7SaIg2g |
| 07 | Reading and writing X_eTaL | 7.4 min | published 2026-11-29: https://youtu.be/Ffj80qgA6WI |
| 08 | Bindings, values and immutability | 6.5 min | published 2026-12-03: https://youtu.be/niLIxzX04SM |
| 09 | Functions as values (previewed in 08) | 5.4 min | published 2026-12-04: https://youtu.be/YuRpdA3Vl_I |
| 10 | Pipelines and function composition: c_ompose, trains (fork, atop, hook), the explorer's tree view of a train, `xetal expand` of a pipeline macro | 7.7 min | published 2026-12-07: https://youtu.be/K4utz6nCSI0 |
| 11 | Check it: types and lints (`xetal type`, `xetal lint`, `--explain`, `--fix`, `# lint: allow`) (new, the author, 2026-12-04) | 4.1 min | uploaded 2026-12-07, public 2026-12-08: https://youtu.be/VHs4elhPJB4 (the site is published once it is public) |
| 12 | Eager by default, lazy on request, and macros that say it: arguments evaluated before a call, the `~` lazy parameter (call-by-need: your own if, the Y combinator), guards and text macros, how other languages choose (APL, BQN, J, K, Uiua, Rust, the Lisps, Haskell, JavaScript), anaphora (`w_ith<` binding `it`, `## binds:`, `shadows-anaphor`) (new, the author, 2026-12-07, from the blog draft Rabbit-hole #10) | 4.5 min | published: https://youtu.be/iJ-KiYzKKgs |
| 13 | Read and understand it: every tool for reading a program, at the command line (`xetal` and the X_eTaL repository's `just` recipes) and in the live demo (sections below; widened by the author, 2026-12-08, from `render`, `--box`, `fmt`, `expand`, `explore`, `debug` with Step Back) | 4.4 min | published: https://youtu.be/NRn5s3FZ0VA |
| 14a | (previewed in 13 as machine learning) Why X_eTaL: to study machine learning. X_eTaL-ML (models that train in the browser), fine-tuning, manifolds, circuits, recursive self-improvement, RET, weight space programming (begun 2026-12-11), and ML on a GPU (X_eTaL-gpu) and as hardware (X_eTaL-fpga, hardwarewrighter) (new, the author, 2026-12-08) | 10 min | published 2026-12-11: https://youtu.be/eS9DqAVtQYE |
| 14b | (next; previewed in 14a) What else can you do with X_eTaL: demos, games, extensions (graphics first seen here: three, cell, scene, blender; Forma from try-forma, now try-3D-modelling-engines), algorithms and data structures (new, the author, 2026-12-08) | 6:46 | uploaded 2026-12-12, unlisted, public soon: https://youtu.be/cWPbl2BHC1c |
| 14c | Math: the math libraries of X_eTaL-libraries (Matrix, Polynomials and Equations notation, Geometry, Trig, Graphs) (new, the author, 2026-12-08); then a linear algebra path for machine learning after sw-ml-study demo-linear-algebra LA02, LA03, LA07, LA08, LA09, LA19, LA20, with X_eTaL equivalents: X_eTaL-tensors (contraction, strides, LoRA, transformer tensors), sphere-hello (X_eTaL-manifolds), Eigencube and X_eTaL lines run for 2D transforms (both, the author 2026-12-12), the Attention microscope (X_eTaL-ML) | 5:24 (the author, 2026-12-12: 11 or under, one episode) | uploaded 2026-12-13: https://youtu.be/8QTpAPzRZxw (the site is published once episodes 15 and 16 are public) |
| 14d | Flow-based programming and microservices (X_eTaL-FBP, X_eTaL-microservices) (new, the author, 2026-12-08) | 5:50 | uploaded 2026-12-14: https://youtu.be/-TVyYnnAfXQ (lessons/al-14d-fbp) |
| 14e | Graphics: X_eTaL-graphics (wgpu: Metal, Vulkan, Direct3D 12, WebGPU in the browser), ray tracing (RayTrace, Glass, the GPU ray tracer), 3D modeling with Sculta (try-3D-modelling-engines, formerly Forma and try-forma; 14b showed only a picture of its models, its live page is covered here, the author 2026-12-12), the Blender models (new, the author, 2026-12-08), the voxel world and Rubik cube of X_eTaL-extensions, and X_eTaL-shaders mentioned as just started (the author, 2026-12-15) | 6:09 | uploaded 2026-12-15: https://youtu.be/7Btm-ihegBo (lessons/al-14e-graphics) |
| 15 | Your first complete X_eTaL program, step by step: two dice (lessons/al-15-first-program; nine steps typed into the libraries page editor and run after each: the faces, an animated roll, every sum by an outer product, a type error (map) fixed with each, ten thousand simulated rolls, a Plot chart of both counts, Check assertions with one failing and fixed; then the file from the command line: `xetal doc --test`, `xetal type`, `xetal lint`; no user macros, no Rust extensions, the author 2026-12-14) | 4:40 | uploaded 2026-12-16: https://youtu.be/jBNMhoGnNcQ (lessons/al-15-first-program) |
| 16 | A second program, a small command-line tool with the Args library (X_eTaL-libraries): head(1), built step by step in the shell (lessons/al-16-args-tool): `[]ARGS`, `[]N_GET`, the first lines by the newlines, `u_se<` and XETAL_PATH, a count, `-n`, help as a one-line string, `[]P_ANIC` and the exit code, standard input (pipes and redirection), help as a raw string over several lines with quotes inside and a one-line version (the author, 2026-12-17), `#!` and `chmod +x`, doc test and types | 4:46 | uploaded 2026-12-17: https://youtu.be/wdnYm4t_FjM (lessons/al-16-args-tool) |
| 17 | Tuples and structured data, with `.xtln` (X_eTaL notation, data only) | 5:23 | uploaded 2026-12-18: https://youtu.be/KyMOgbmSgB4 (lessons/al-17-tuples) |
| 18 | Working with arrays of arrays: boxes, `d_isclose`, `'[t_ally d_isclose] e_ach` | 4:53 | uploaded 2026-12-19: https://youtu.be/U_9_-nRSwvU (lessons/al-18-boxes) |
| 19 | Errors, assertions, and Never: try, catch and finally (lessons/al-19-errors); the last episode of 2026, its Next time says the series pauses and resumes in 2027 with strings and glyphs (the author, 2026-12-19) | 4:44 | uploaded 2026-12-19: https://youtu.be/3X-2Z4vrxYw |
| 20 | Strings and glyphs: `g_lyphs` (grapheme clusters), counting what a reader sees, and more (the author, 2026-12-19); resumes in 2027, after the Stack Languages series | | planned for 2027 |
| 21 | Tacit vs pointed programming, from demos/tacit.xtl of the X_eTaL repository (X_eTaL 466834dc, the live demo; the pin moves to it or later at that step start): each idea written twice, as a lambda naming its argument and tacitly, with the same result: forks (the mean, the spread, a dyadic fork), an atop, `c_ompose` and `t_hen` (a pipeline bound to a name), derived functions (`'+ r_/`), the rank form with a quoted train, `p_ower`, `s_wap` and the Warbler; trains and `c_ompose` were introduced in episode 10, so here they are named in passing and the new part is the side-by-side comparison (the author, 2026-12-21) | | planned for January 2027, after episode 20 |

research2 Video 04, Mapping, filtering and reducing, is dropped: episode
02 already covers map, filter (a mask and replicate), reduce, counting
with a mask and the three composed (the author, 2026-11-26).

Episodes 11 and 13 to 15 come from the blog post Programming Language Tools #1,
X_eTaL Tools (2026-12-04): the tools a first complete program needs come
before it (the author, 2026-12-04). The rest of that post's tools go to a
separate video series, Programming Language Tools, one tool at a time as
each lands: Find (the `xetal doc` cross-reference and search by type, the
idioms catalog, the Idiom Finder), Edit (Emacs `xetal-mode`, Org Babel
literate programs, `xetal dap` in VS Code and Neovim), Print (LaTeX,
`xetal diagram`, the Equations library), and the planned tools once they
exist (`xetal test` and xetalunit, coverage, `xetal bench`, a profiler,
`xetal new` with an `.xtln` manifest, `xetal lsp`, installers, a package
manager).

The repin for episodes 10, 13, 15 and 16 (explore, `[]ARGS`, `.xtln`)
landed at dec771ee (2026-12-05, saga step 017).

Episode 12 is new (the author, 2026-12-07): episode 10 previewed 11, so
11 stays next, and 12, from the blog draft Rabbit-hole #10 (Eager by
Default, Lazy on Request, and Macros That Say "it"), follows it; the
next-time section of episode 11 previews it. Its examples were run on
this repository's pinned xetal (dec771ee).

research2's later modules (types and functional programming; idioms,
macros and language design; libraries and extensions; demos and
games; GPU and FPGA; machine learning; fine-tuning and research) are
planned when the first eleven are, as research2 itself recommends
(a pilot first, then the rest only once its pacing, look, voice and
accuracy are accepted). FPGA goes to the hardwarewrighter channel.

Each episode runs 5 to 15 minutes (the author, 2026-11-19; 8 is good
for episode 01).

## Episode 13 sections (the author, 2026-12-08)

The author asked for a section for each of the `just` commands and the
browser apps (repl, lint, the expression explorer, expand, and others).
What the pinned X_eTaL has (checked against `xetal --help`, its
justfile and the live demo's toolbar):

- Seeing it: `xetal render` (decorated), `just pp FILE` (a file
  pretty-printed, errors in red), `xetal fmt` (the canonical grouping),
  `--box` and `--ascii` (every array result drawn with its shape).
- Trying it: `xetal repl` (`just repl`), `xetal eval` and `just eval
  --echo`, `just run --echo`.
- Statement by statement: `just show FILE` and `just slow-show` (a
  notebook run); the live demo's Notebook and Step.
- Checking it: `xetal type` and `xetal lint` (episode 11, briefly);
  the live demo's Lint and Fix buttons.
- Macros: `xetal expand` (the program after macro expansion).
- Every part of an expression: `xetal explore` in a terminal, and the
  live demo's Explore (hover a part for its value and type, Tree).
- Stepping: `xetal debug` in a terminal (F11 in, Shift-F5 back), and
  the live demo's Debug page (breakpoints, variables, watches, Step
  back); `xetal dap` for an editor's debugger, a mention.
- Editing: `xetal edit` (`just edit FILE`: ASCII left, decorated right,
  types below), and the live demo's Terminal page, the same editor.
- Documentation: `xetal doc` and its site, a mention (episode 15 uses
  it).

Left out unless the author wants them: `lex`, `parse`, `core` (the
compiler's stages), `diagram`, `migrate`, `data` (episode 17), the
live demo's Library view (episode 16).

Checked (2026-12-10): the live demo does show an expansion, as the
Expanded tab of its Debug page, for a file with macro calls.

Outline (2026-12-10), about 10 min. One seven-line program goes through
every tool, so the tools differ and the code does not: an import, a 3
by 4 table, a mean function, a comparison, a sum by row, a macro call
(`x:w_ith<`), a call of the mean. Run at the pin, it prints `2 2 1 0`,
`49` and `4.0`.

| Part | Min | Covers |
| ---- | --- | ------ |
| 1. Open | 0.7 | the program, and what you need to know to read it |
| 2. See it | 1.6 | `just pp`/`xetal render`, `xetal fmt`, `--box` |
| 3. Try it | 1.5 | `xetal repl`, `just eval --echo`, `just show`; the live demo's Notebook, Step and Boxed |
| 4. Check it | 0.8 | `xetal type`, `xetal lint`; the live demo's Lint and Fix |
| 5. Macros | 0.9 | `xetal expand`; the Debug page's Expanded tab |
| 6. Every part | 1.5 | `xetal explore` (focus, values, tree); the live demo's Explore |
| 7. Stepping | 1.7 | `xetal debug` (over, in, back, watch); the live demo's Debug page |
| 8. Editing | 0.6 | `xetal edit`; the live demo's Terminal page |
| 9. Which tool when, next (14a), exercise, close | 1.3 | a question-to-tool slide; `doc` and `dap` named |

## Episodes 14a-14e: what you can do with X_eTaL (the author, 2026-12-08)

The author inserted a run of episodes after episode 13, whose preview
covers 14a; each part previews the next, and 14e previews episode 15.
Five minutes each is the low end, under fifteen is fine (the author).
Every repository named was read for this outline (2026-12-08); each
part shows live pages where they exist, and says plainly what is a
plan.

- **14a, why X_eTaL: to study machine learning** (12-15 min). Why the
  language was made, in the author's words (2026-12-08): "I
  wanted an array language for machine learning study and
  visualization. X_eTaL is my second attempt at one." The first attempt was sw-MLPL (the
  language of moe-microscope); in the author's words: "The ML part
  was bundled and that doesn't scale. X_eTaL is inherently
  extensible." (The narration says it without the contraction.) Then the
  research, each with its live page:
  - X_eTaL-ML: 21 demos that train or run in the browser (micro-gpt,
    moe-router: tokens routed to their top 2 of 16 experts, type your
    own sentence; cnn-digits, diffusion, train-live).
    sw-ml-study/moe-microscope is the earlier work on tiny mixtures of
    experts, in sw-MLPL, the language before X_eTaL: named and linked.
  - X_eTaL-fine-tuning (13 lessons: lora-lab, lora-vs-fa, sinkhorn),
    X_eTaL-manifolds (manifold-tour, platos-key), X_eTaL-circuits (GPT-2
    Small induction heads, the circuit drawn on the model map).
  - X_eTaL-RSI (9 experiments: tools beat hints, a recursive optimizer,
    small models, self-improving memory).
  - X_eTaL-RET (Representational Effective Theory, arXiv 2605.09294):
    no longer a plan (checked 2026-12-11), its explorer is live, with
    measured results. sw-ml-study/train-xetal is a future tool, left
    out (the author, 2026-12-08).
  - Faster and smaller: X_eTaL-gpu (OpenCL and Metal; 512 by 512
    matmul 31x on an M1 Max, 25x on an RTX 5060 Ti; X_eTaL-ML programs
    run on both) and hardwarewrighter/X_eTaL-fpga (X_eTaL as Verilog:
    the HEX1000 calculator on a Tang Nano 9K, in the browser, its
    Blender mockup; a small mixture-of-experts vision transformer
    planned with X_eTaL-ML).

  The outline (2026-12-11, for the author's review; about 14 min):

  | Scene | Min | Picture |
  | ----- | --- | ------- |
  | 1. Last time, and today | 0.5 | title, two points |
  | 2. Why X_eTaL, in the author's words | 0.8 | sw-MLPL, then X_eTaL: bundled, then extensible |
  | 3. Machine learning is array algebra | 1.6 | a dense layer, softmax and attention, a line each, run |
  | 4. A network reads your digit | 1.0 | cnn-digits, recorded |
  | 5. A model trains in front of you | 1.4 | micro-gpt and muon-vs-adamw (two optimizers, live since 2026-12-09), recorded |
  | 6. A mixture of experts | 1.0 | moe-router, recorded; moe-microscope named |
  | 7. Fine-tuning: change a few numbers | 1.2 | lora-lab, recorded |
  | 8. Manifolds: the shape of the space | 1.0 | manifold-tour, then platos-key (memory carried between two networks), recorded |
  | 9. Circuits: what the model needs | 1.2 | the GPT-2 Small model map, recorded |
  | 10. Self-improvement: tools beat hints | 1.1 | tool synthesis, recorded; simulated, and said so; Recursa's experiments named |
  | 11. RET: a few numbers for a whole model | 1.0 | the explorer, recorded |
  | - Weight space programming | 0.3 | X_eTaL-WSP, begun 2026-12-11: said to be a plan |
  | 12. Faster and smaller: GPU and FPGA | 1.0 | one program, three machines |
  | 13. Next time, exercise, close | 1.2 | demonstrations, games and extensions |

  Its music is canon-garden (docs/music.json). Its description links
  X_eTaL, X_eTaL-ML, X_eTaL-fine-tuning, X_eTaL-manifolds,
  X_eTaL-circuits, X_eTaL-RSI, X_eTaL-RET, X_eTaL-WSP, X_eTaL-gpu,
  hardwarewrighter/X_eTaL-fpga, and sw-ml-study's sw-mlpl and
  moe-microscope, with the live pages shown.

- **14b, what else can you do with X_eTaL** (10-12 min). X_eTaL-demos
  (mandelbrot, reaction-diffusion, wave tank, Fourier epicycles,
  n-body, sandpile), X_eTaL-games (raycaster, asteroids, racer),
  X_eTaL-extensions (14 native Rust extensions; graphics first appears
  here: three, the neon city in the browser; cell, a robot assembly
  cell; scene and canvas; blender; also audio, image, sqlite, http),
  3D modeling with Forma (try-forma: Forma.xtl writes Forma-Pipe),
  X_eTaL-algorithms (three ways side by side) and
  X_eTaL-data-structures. The idiom finder is a later tool, left out
  (the author, 2026-12-08).
- **14c, math** (short, about 5 min). The math libraries of X_eTaL-libraries:
  Numbers, Combinatorics, Matrix, Polynomials and Equations (macros
  that read `3x^2 - 2x + 1`, typeset in the live demo), Geometry,
  Vector3, Trig, Graphs, Bits, Random. Ray tracing moves to 14e.
- **14d, flow-based programming and microservices** (8-10 min).
  X_eTaL-FBP (J. Paul Morrison's FBP in X_eTaL: processes, packets,
  bounded connections, a deterministic scheduler; the explorer's
  occupancy chart) and X_eTaL-microservices (a system described as data
  and policies: topology, balancing, rollout, health; the progressive
  deployment simulator).
- **14e, graphics** (10-12 min, the last part). X_eTaL-graphics (a Rust
  renderer on wgpu: an X_eTaL program describes a scene as arrays,
  drawn on Metal, Vulkan, Direct3D 12 or WebGPU; the live triangle and
  turning cube). Ray tracing: the RayTrace and Glass libraries and
  X_eTaL-gpu's ray tracer (CPU and GPU pictures). 3D modeling with Forma (github.com/wrong-nebula/forma;
  try-forma's Forma.xtl writes Forma-Pipe: the geodesic dome, truss
  bridge, staircase), folded in by the author from another system;
  it appears in 14b, 14e or both. The Blender models (console-3D, s1130-3D, s5100-3D,
  lucy-3D), briefly.

If 14a runs past 15 minutes, the GPU and FPGA become their own part,
after it, and the later parts move along by one (the author,
2026-12-08). X_eTaL-graphics is cloned and being built by the author
(2026-12-08).

## X_eTaL changes coming (the author, 2026-11-19)

X_eTaL is pinned at dec771ee (2026-12-05: explore, []ARGS, .xtln, file encodings, ! lambdas never generalized; 095b39d8 from 2026-12-01, M6 locals; bcdd3530 from 2026-11-29; 49c00785 from saga 11's
start, 2026-11-22; it was 1df48523 for episode 01). Steps 150, 197
and 198 have landed; the others are still coming:

| Step | Change | Matters to |
| ---- | ------ | ---------- |
| 150 | numbers on a grid (`[]N_GRID`); landed | arrays drawn with their values: episodes 03 to 06 |
| 171 | a macro naming its own library by the importer's alias | the macro episodes |
| 196 | data paths relative to the program file (breaking) | any example that reads a file |
| 197 | a comparison's result defaulting to Int (breaking); landed | filtering, masks, counting: episodes 02, 04, 06 |
| 198 | `c_heck<` and the stopping `a_ssert<` (breaking); landed | episode 19, errors and assertions |
| 199 | the Never type | episode 19 |
| (coming) | `g_lyphs`: a string's glyphs (grapheme clusters), so cafe with a precomposed or a combining accent counts the same (the author, 2026-11-29); today a Char is one Unicode code point, never a byte, and `t_ally` counts code points | a future strings episode, not episode 07 (whose narration stays as it is) |

An episode that shows one of these waits for it, or is pinned and
noted; the breaking ones are checked again when the pin moves.

## The shape of every episode

As `lessons/tbt-2741` (a story lesson, `kind: "story"`):

| Part | Length | Sound | Picture |
| ---- | ------ | ----- | ------- |
| Title | 5 s | the intro music (episode 01: `hammond-glide.wav`, the author): its first 5 s, a 0.5 s fade at the end | a Remotion title card: series, episode number, title |
| Sections | most of the video | the narration (VoxCPM, the author's voice) | Remotion panels (code, arrays, the typed and drawn source), recordings of the live pages, pictures |
| Section breaks | about 7 s each | music only: a 7 s piece from the middle of the track, faded in and out, each break at a different offset, at 30% | a silent Remotion explainer slide (points, a timeline, a flow) |
| Coming up | about 2 min | a silent slide, then narrated | what later episodes cover, each from its post or repository and its pictures (the author, 2026-11-19: teasers before the end) |
| Exercise | about 20 s | narrated | the question, on screen |
| Call to action | 12 s | its own narration | the reused `99b-epilog.mp4`, as it is |
| Close | 5 s | the outro music: the track's last 7 s, a 1 s fade in, starting 2 s before the close | the reused `99c` clip, muted, essentially blank (YouTube overlays the end cards) |

## Rules for every episode

Read `docs/production-lessons.md` first: what episode 01 taught about
the voice, the word library, the narration run and review.

1. **Nothing invented.** The narration says only what a source says:
   X_eTaL's README and docs at the pin, the Array Languages blog
   posts, the author's messages. The author's reasons and preferences
   are quoted from those sources or asked about, never written for
   them. A research2 sentence that speaks for the author ("X_eTaL
   builds on that tradition while exploring ...") is replaced by
   what the sources say.
2. **Every X_eTaL example runs** at the pinned commit, its output
   shown as the pinned `xetal` prints it, and is drawn as rendered
   (rule 4a). Other languages' code is shown as `code` lines, and is
   checked where a tool is at hand.
3. **The name is said** "ex, tee, el" (the author, 2026-11-20:
   `{X_eTaL|ex, tee, el}`), and shown as X_eTaL; the narration does
   not talk around it ("this language").
4. **Pronunciation is reviewed word by word** (rule 4c), with acronym
   marks (`{APL|A P L}`, `{BQN|B Q N}`).
5. **Dates and facts carry their source** in the lesson's README.
6. **A review page as we go** (`just review SLUG`): the scenes and
   their narration from the first draft, then stills, audio, whisper,
   and video per scene as each exists, at
   `http://127.0.0.1:8427/X_eTaL-video/review/SLUG/`.

## Episode 01: Why another programming language?

Slug `al-01-why`, landscape, about 8 minutes. research2's six scenes,
checked and adapted to the pattern above. The table is the first draft;
the scenes as made (27, with the author's why, the name, what it
borrows, a small core) are in `lessons/al-01-why/README.md`.

Learning objective: what an array language is, how it differs from
scalar, loop-at-a-time programming, and what X_eTaL is trying to do.

| # | Scene | Picture | Sources and checks |
| - | ----- | ------- | ------------------ |
| 0 | Title | title card, intro music | |
| 1 | A different way of thinking | a loop's steps, one at a time, then one array expression | research2 scene 1 |
| - | (break) What an array language is | silent slide: points | research2, the README's first lines |
| 2 | The scalar model | the Rust loop (`values`, `result.push(x * 2)`), its parts highlighted: storage, iteration, the one real operation | research2 scene 2 |
| 3 | Whole-array operations | four cells doubled together, then a hundred; the X_eTaL line `2 * values`, drawn, and its output `2 4 6 8` | checked: `2 * 1 2 3 4` gives `2 4 6 8` at the pin |
| - | (break) The family | silent slide: a timeline | dates from the blog: APL notation 1962, APL\360 1968, APL2 1984, J 1990, K (year to source), BQN 2020, X_eTaL 2026 (first commit 2026-09-27, `docs/history.md`) |
| 4 | Where array languages came from | the same sum in each: APL `+/`, J `+/`, K `+/`, BQN `+` with an acute accent, X_eTaL `'+ r_/` | checked: `'+ r_/ r_ange 10` gives `55`; the others to check |
| 5 | Why X_eTaL | typed ASCII becoming the drawn form; the live editor (recorded) | README: "what would APL look like if it were designed today for composition, readability, tooling, and machine learning?"; "The goal isn't to replace existing languages"; the philosophy post (#17) |
| - | (break) What it is made of | silent slide: a flow, typed ASCII to drawn to run | README |
| 6 | What you will learn | a montage: arrays, types, macros, the demos (Life, Mandelbrot, n-body), GPU, ML | the published lessons' recordings; only what exists is shown as existing |
| 7 | Exercise | which parts of the loop compute, which only iterate | research2 |
| 8 | Call to action | `99b-epilog.mp4` | reused |
| 9 | Close | `99c`, muted, outro music | reused |

Corrections to research2 for this episode:

- "X_eTaL is short for eXperimental Extensible Typed Array Language"
  is said as the words only; the name is shown.
- research2's color claims (blue built-ins, green user functions,
  cyan library, violet macros, amber effects) are not used: the
  video shows X_eTaL's own rendering, whatever its colors are.
- "Why Not COBOL? | Andrew C. Young", "GitHub +1" and similar are
  citation debris from the chat research2 came from, not content.

What the renderer needs first (one shared step, before the voice):

1. **A code panel in a story scene**: lines of `code` (Rust, APL, J,
   K, BQN) and `xtl` (drawn by the pinned `xetal`), one panel or two
   side by side, a line's parts highlighted in turn.
2. **Array cells**: a row of values transformed one at a time (the
   loop) or all at once (the array), then the same for many values;
   every reveal from X_eTaL's schedule (rule 4).
3. **Typed and drawn**: the ASCII and the drawn line, one becoming
   the other.

## Saga 10: al-01-why

1. series-plan -- this document, `docs/research2.txt` tracked as
   archival, the saga.
2. al-01-script -- `lessons/al-01-why/`: the lesson (scenes,
   narration, slides), `data.xtl` with every example run at the pin,
   the other languages' lines checked, the README with each fact's
   source; `just review al-01-why` shows the script before any voice.
   The author reviews the script.
3. story-panels -- the renderer: code panels, array cells, typed and
   drawn, in story scenes (`remotion/src`, the schema).
4. al-01-voice -- the narration (VoxCPM, whisper-checked), the
   recordings of the live editor, the music from the author's track,
   rendered; the review page complete, per scene.
5. al-01-publish -- after the author's review: `out/al-01-why-youtube/`
   (title, description with chapters, captions, the video).

## Answered (the author, 2026-11-19)

1. This series replaces the older plan (`docs/curriculum.md`).
2. On screen: "Array Languages: episode 1".
3. Music for episode 01: `/Users/mike/Downloads/hammond-glide.wav`
   (14.8 s): its first 5 s for the title, its middle for the breaks,
   its last 7 s for the close.
4. The why, in the author's words: "This may be the dawn of Personal
   Programming Languages, and this is not the first one I've started
   creating."
5. Length: 5 to 15 minutes an episode; 8 is good.
6. The pin: moved to the latest (1df48523); the coming changes are
   listed above.
7. Episode 01's script: "looks okay for now".

## Tacit programming and the X_eTaL tools (2026-11-24)

Advice from the X_eTaL session, passed on by the author:

- Not in episodes 03 to 06: trains combine functions, so they need
  arrays, reduce and idioms first.
- A taste in 07 (APL, J, K, BQN and X_eTaL), where tacit style was
  born: one problem written both ways (primes, say), not yet
  explained.
- The real introduction in 11 (pipelines and function composition):
  a pipeline against a composition (trains); atop, fork and hook;
  when a named intermediate value reads better than a dense train.
- A full trains episode (`t-trains`, `docs/curriculum.md`) after 12,
  once TR5 and TR6 land (X_eTaL steps 211 and 212: constants and
  selfie) and the expression explorer's tree view exists to animate
  each train; code_report's LeetCode problems as a closing comparison.

Tools to use as they land:

- `xetal --box` draws every array result in APL2 DISPLAY frames (an
  arrow per axis); from episode 03, panel results are `{"box": ...}`
  lines made by the pinned `xetal --box`, never typed.
- The expression explorer (X_eTaL Saga 45: partial results by span, a
  tree view with trains by shape) in the live demo first; episodes can
  record it once it is pinned.
