# Changes

Every commit, newest first, grouped by day. Times are Pacific
(UTC-08:00), as committed.

Categories: `feat` new capability, `fix` a bug or wrong behavior,
`refactor` structure without behavior change, `test` tests only,
`build` build and tooling, `lib` a library or a change to one,
`lesson` a lesson or a change to one, `docs` documentation,
`plan` saga planning and reordering, `release` milestone release,
`chore` agentrail bookkeeping (step complete, saga archive),
`vendor` a move of the pinned X_eTaL.

## 2026-12-26

- `chore` saga step 037 (sl-06-text) complete.
- `docs` README screen capture after episode 6.
- `lesson` sl-06-text linked to YouTube (XYX9f8wLiaM), published 2026-12-26.

## 2026-12-24

- `lesson` sl-06-text: scene 8 says CHAR, given an A, and scene 13 holds the separator (the author); re-rendered (5:06); YouTube title and description.
- `lesson` sl-06-text narrated (5:04), with velvetvoice; the full video on the review page.
- `lesson` sl-06-text, Stack Languages episode 6, Text and Numbers: the lesson (21 scenes: EMIT CR SPACE, SPACES and BL defined, strings on Forthlet, TYPE defined, CHAR and COUNT, BASE HEX DECIMAL, the pictured number words defined, one digit, used, the time as a stack, .R defined, a number table, which Forth), every Forth line run; narration queued.
- `fix` a moving title picture plays once, stretched over the title (its rate is its length over the scene length), never looped: a restart jumps its zoom (the author).
- `lesson` sl-05-memory: published 2026-12-24 after all (the author: published this morning); the 2026-12-26 schedule is episode 6.
- `feat` a story title picture may be an .mp4, looped and muted in the title picture box (props.mjs probes its length; Story.tsx, the schema); sl-06-text started: its title with the author moving dragon picture, kalimba-path music, the review page.
- `docs` sl-06-text outline for the blog: EMIT CR SPACE, SPACES BL TYPE defined, strings on Forthlet, CHAR [CHAR] COUNT, BASE HEX DECIMAL, pictured numbers and .R defined on COR24 Forth (the author, 2026-12-24: define them, none of the three Forths has them), an aligned table; every line run.
- `lesson` sl-05-memory: published 2026-12-26, the day YouTube is scheduled to make it public (the author).
- `docs` Stack Languages plan: episode 6 title picture is block-text-numbers-dragon.jpg (the author).
- `chore` saga: step 036 sl-05-memory complete.
- `lesson` sl-05-memory linked to its YouTube video (gguaE702F9M); the site published, the README picture updated.
- `lesson` sl-05-memory: the title picture is block-defier-stacks.jpg (the author), re-rendered; YouTube title and description.
- `docs` README picture of the live site, published with apl-timeline.
- `lesson` apl-timeline: in the Throwback Thursday series (the author), branded Throwback Thursday on its title card and scenes, re-rendered; linked to its YouTube video (R723VnKqBRQ); the separate APL timeline series is gone.

## 2026-12-23

- `fix` build-catalog: an APL timeline series for apl-timeline, whose brand matched no series and failed the gate (since 983dbd9).
- `docs` Stack Languages plan: episode 6, Text and numbers, names its title picture (block-defier-stacks.jpg, the author).
- `lesson` apl-timeline, A Timeline of APL, Live: the lesson (14 scenes: the sw-apl timeline from 1970, each live demonstration A U B C D E recorded in Full, Half and Closeup with lines typed in Closeup, then sw-cor24-apl, sw-MLPL and X_eTaL), narrated (4:03); comfort-and-joy music; the fruit APL title picture; title and description. Spellings the author chose by ear (docs/voice-words.json): APL as A. P. L, IBM as eye bee em, the mode letter E as E., FPGAs spelled out. Tools: the velvet sentence splitter and the voice check keep a run of letters with periods as one word; a capture run may name a start button and a ready selector (schema); the recorder waits 90 s for a click.
- `lesson` sl-05-memory, Stack Languages episode 5, Memory and Data: the lesson (21 scenes: VARIABLE, fetch and store, its stack, +! defined, CONSTANT, HERE comma ALLOT and as memory, CREATE on Forthlet, CELLS defined, C@ C!, FILL and MOVE on Reva, an array word and as memory, few variables), narrated (4:55); holly-concerto music; a title picture from the author images.
- `docs` apl-timeline outline for the blog: a tour of sw-apl.softwarewrighter.com, the timeline at 1970 and each live demo (A U B C D E, each 3D model in Full, Half and Closeup, typed in Closeup), then sw-cor24-apl, sw-MLPL and X_eTaL; expressions run in each sw-apl mode and the pinned X_eTaL.
- `docs` sl-05-memory outline for the blog: VARIABLE, fetch and store, +! defined, CONSTANT, HERE (a variable in COR24 Forth), comma and ALLOT, CREATE on Forthlet, CELLS defined, C@ C!, FILL and MOVE on Reva, an array word; every line run.
- `docs` README picture with Stack Languages episode 4; saga, sl-04-loops done, sl-05-memory next.
- `lesson` sl-04-loops linked: YouTube WGztEMcdhZ4, published 2026-12-23.
- `lesson` sl-04-loops: scene 20 says "The Forth word BEGIN, with AGAIN, loops forever" (BEGIN was heard as being); re-rendered (5:45); its YouTube title and description, with chapters.
- `fix` review page: what whisper heard of a scene is compared with its narration word by word (scripts/heard-diff.mjs; numbers either way, either side of a mark, a few sound-alikes), and a word not in the script is orange, with the words never heard; the velvetvoice path had marked nothing.

## 2026-12-22

- `lesson` sl-04-loops padded to 5:41 (the author): stack pictures for COUNTDOWN and FACT, mutual recursion with a trampoline (tags; DEFER and a variable named in passing), the stack of 3 EVEN?, a loop must balance shown with .S (SUM3, BAD3), the base case of recursion; the outline matched.
- `lesson` sl-04-loops, Stack Languages episode 4, Loops and Recursion: the lesson (21 scenes: BEGIN UNTIL, BEGIN WHILE REPEAT with GCD a pass at a time, DO LOOP I, steps without +LOOP, ?DO, nested loops and J, LEAVE on Reva, UNLOOP EXIT, RECURSE, one to n three ways, balance, AGAIN), narrated (3:48); the author's recursive stacks title; winter-greensleeves music.
- `docs` sl-04-loops, Stack Languages episode 4, Loops and Recursion: the outline for the blog, every line run (LEAVE on Reva; none of the three Forths has +LOOP).
- `chore` saga: sl-03-flags done; sl-04-loops next.
- `docs` README picture of the site, with Stack Languages episode 3 linked.
- `lesson` sl-03-flags linked, https://youtu.be/OLVGui9NxAs (published 2026-12-22).
- `lesson` sl-03-flags: In short says both ways should leave the same number of items, and Forth does not check it (the author); chapters moved; the full video 4:57.
- `lesson` sl-03-flags: scene 14 says what each branch leaves (BIG? as a whole leaves nothing); MAX says remains; scene 19 is a panel of the typed lines and their answers, not the page recording (the page shows no typed lines); the upload title and description; the full video 4:56.
- `lesson` sl-03-flags narrated (4:46): scene 5 names ANS Forth (kept -1, named TRUE and FALSE); the plan says first, second, third, and MAX says last, so then is said only as THEN (the author); voice.json tracked.
- `lesson` sl-03-flags, Stack Languages episode 3, Flags and Decisions: the outline for the blog, the lesson (24 scenes: a flag, true as all ones, the comparisons, U< on Reva, TRUE and FALSE defined, AND OR XOR INVERT, IF THEN with ." on Forthlet, ABS with its stack, IF ELSE THEN, MAX, flags as numbers, SIGNUM, SEE THEN), Forth words in capitals in the captions; the author's Forth blocks title; herald-choir music; the review page.


## 2026-12-21

- `chore` saga: sl-02-words done; sl-03-flags next.
- `docs` README picture of the site, with Stack Languages episode 2 linked.
- `fix` sl-02-words linked to the right video, https://youtu.be/B0ollnRcz8Q (the id m8__YY0QyX4 was wrong).
- `lesson` sl-02-words linked, https://youtu.be/m8__YY0QyX4 (published 2026-12-21).
- `lesson` sl-02-words, the upload: title and description (chapters, the words of the episode, lines to try, the exercise, links to COR24 Forth and episode 1); the full video 4:32.
- `lesson` sl-02-words: scene 17, Fixing a word (define it again; FORGET and MARKER named, which COR24 Forth lacks; Reva hide in passing; keep words in a file); ROT said wrote; the outline matched (SUMSQ, item 13).
- `lesson` sl-02-words narrated (4:08): the title picture is the author's mahjong tiles (transparent); SEE and redefining re-voiced (if kept, dup said dupe); voice.json tracked.
- `lesson` sl-02-words, Stack Languages episode 2, Words: the outline for the blog, the lesson (22 scenes, 5:33 estimated: WORDS, : ;, comments and stack effects, SEE, ROT NIP TUCK PICK ?DUP, the pairs, small arithmetic, factoring, SUMSQ drawn a word at a time, redefining, interpreting and compiling, the live page), every Forth line run on COR24 Forth, with 2SWAP 2OVER 2* 2/ on Forthlet; joy-brass music; the review page.
- `plan` Array Languages episode 21 planned for January 2027, after episode 20: Tacit vs Pointed Programming, from demos/tacit.xtl of the X_eTaL repository (plan row 21, saga step al-21-tacit).

## 2026-12-20

- `chore` saga: sl-01-stacks done; sl-02-words next.
- `docs` README picture of the site, with Stack Languages episode 1 linked.
- `lesson` sl-01-stacks linked, https://youtu.be/PvKMSWGNJXw (published 2026-12-20).
- `lesson` sl-01-stacks, the upload: title and description (chapters, the words of the episode, links to COR24 Forth in the browser and its repositories, the Forth history sources); scene 7 says okay; the capture types with key presses at scale 1.5; voice.json tracked; the full video 4:30.

## 2026-12-19

- `lesson` sl-01-stacks, the lesson: 23 scenes (5:47 estimated), stack pictures drawn as SVG, every Forth line run on COR24 Forth, the live page recorded (typed with key presses), title picture keyed from green, green palette, silent-snow music; the review page.
- `docs` the Stack Languages series plan (docs/stack-languages-video-series-plan.md): 20 episodes of 5 to 6 minutes in three sections (COR24 Forth, Reva and reva-fork, Forthlet), each scene planned; the classic Forth words woven in by group, with the CORE and CORE EXT words each of the three Forths has; the series rules (the stack in every episode, no repeats; the author); Forth's history checked against Moore and HOPL II.
- `tool` scripts/forth.sh and just forth: run Forth on COR24 Forth (forth-from-forth) for the Stack Languages lessons.
- `site` a Stack Languages section on the live page.
- `lesson` sl-01-stacks, Stack Languages episode 1, What Is a Stack Language?: the outline, for the blog.
- `docs` the README picture of the site, with episode 23.
- `chore` saga: al-19-errors done; al-20-strings (strings and glyphs) added for 2027, not begun: the series pauses for Stack Languages (the author).
- `lesson` al-19-errors linked: uploaded as https://youtu.be/3X-2Z4vrxYw (2026-12-19), embedded on the site.
- `lesson` al-19-errors, Array Languages episode 23, Errors in X_eTaL (4:44), the last of 2026: the macros scene teaches t_ry<, c_atch< and f_inally< with nested code strings (checked by lint, drawn decorated; the author), the remark about this episode's choices dropped; ensure narrated as the ensure function; title, description and chapters for the upload.
- `lesson` al-19-errors: the lesson (26 scenes), narration and slides, the review page; the title picture block-bosch-chutes (the author); the music evergreen-box (Holiday).
- `lesson` al-19-errors (episode 23, draft): the outline for the blog and thirteen steps run at the pin: panic, Never, []S_IGNAL, []E_XIT, c_heck< and a_ssert<, then try, catch and finally ([]T_RAP, catch by []E_CODE, []H_ALT, []E_MESSAGE, []E_NSURE, []R_ETRY, t_ry< and f_inally<), and ages.xtl using them all. docs/array-languages-video-series-plan.md: episode 23 is the last of 2026; strings and glyphs (row 20) resume in 2027, after a Stack Languages series (the author).
- `docs` the README picture of the site, with episode 22.
- `chore` saga: al-18-boxes done, al-19-errors (episode 23, errors, assertions, and Never) begun.
- `lesson` al-18-boxes linked: uploaded as https://youtu.be/U_9_-nRSwvU (2026-12-19), embedded on the site.
- `lesson` al-18-boxes (4:53): https left on screen, not spoken (the author); the chapters and description redone for the longer video.
- `lesson` al-18-boxes, longer (the author): a 2 by 3 matrix of boxes mixed to rank 3 (shape 2 3 6); a real file, X_eTaL's README, cut into lines and each line into words (boxes nested two deep); common.xtl, its most common long words, punctuation stripped, counted all at once with an outer product (0.26 s, against 12.6 s one word at a time with e_ach). outline.md updated for the blog.
- `lesson` al-18-boxes, Array Languages episode 22, Arrays of Arrays in X_eTaL (3:24): boxes, d_isclose (and its rank error), e_nclose, e_ach with a train, m_ap, m_ix and e_nlist, p_artition into words; words.xtl, the lengths of the words of a text and the longest, with a doc test. Every step run at the pin; outline.md for the blog; narrated by velvetvoice in order; the music bell-carol (Holiday); the title picture a transparent Escher-style cube of boxes (the author). Title, description and chapters for the upload.
- `chore` saga: al-17-tuples done, al-18-boxes (episode 22) begun.

## 2026-12-18

- `docs` the README picture of the site, with episode 21.
- `lesson` al-17-tuples linked: uploaded as https://youtu.be/KyMOgbmSgB4 (2026-12-18), embedded on the site.
- `lesson` al-17-tuples, Array Languages episode 21 (5:23): narrated by velvetvoice, built scene by scene in order; .xtln said as letters run together ("The file type, ex tee el en, stands for X_eTaL notation", the author); the next-time line reworded after the voice reached its length limit. Title, description and chapters for the upload.
- `lesson` al-17-tuples: other formats, five scenes: the demos/xtln round trip of the settings to TOML and YAML and back (all four the same, untyped), a TOML list read with []L_IST, and a comparison with Rust serde. docs/xetal-asks.md: the in-memory .xtln ask (read and write text with the checks of []X_GET and []X_PUT, for typed JSON), with the file workaround checked.

## 2026-12-17

- `lesson` al-17-tuples, Array Languages episode 21, Tuples and Data Files in X_eTaL (draft for review): a pair, patterns, a function giving two values, the tuple type error, a record; then settings.xtln shown by xetal data (--types, --json), imported with d_ata< and f_ield<, read with a typed []X_GET (and the xtln-type error), and adduser.xtl writing it with []X_PUT. Every step run at the pinned X_eTaL; outline.md for the blog; the music merry-waltz (Holiday); the title picture block-notations.
- `docs` docs/xetal-asks.md: the needless-apply lint (X_eTaL 2c48b28b, V5) and the reduce along the last axis (the rank form, no change needed, V3) marked landed.
- `chore` saga: al-16-args-tool done, al-17-tuples (episode 21, tuples and .xtln) begun.
- `docs` the README picture of the site, with episode 20.
- `lesson` al-16-args-tool linked: uploaded as https://youtu.be/wdnYm4t_FjM (2026-12-17), embedded on the site.
- `lesson` al-16-args-tool, Array Languages episode 20, A Command-Line Tool in X_eTaL (4:46): head built in eleven steps, each run in the shell at the pinned X_eTaL (every output on screen is the shell output lesson.mjs records); help on four lines as a raw string with quotes inside; focus moved sentence by sentence; panels checked to fit eight rows. Narrated by velvetvoice, built scene by scene in order; the music sleigh-swing (Holiday); the title picture the blog dark-background glass prompt. Title, description and chapters for the upload.
- `fix` remotion/src/Panel.tsx: a multi-line entry keeps the left indent of the other lines.
- `lesson` al-16-args-tool/notes.txt: each line names its ordinal (first line to twelfth line), and the file ends without a final newline, so no output on screen ends with an empty line (the author).
- `lesson` al-16-args-tool stages reordered and extended (the author): help first as a one-line string, mistakes, standard input (pipes and redirection), then help on several lines as a raw string r#"..."# holding quotes of its own, and a one-line version; head.xtl is 41 lines; the outline follows.
- `feat` scripts/props.mjs and remotion/src/Panel.tsx: a multi-line X_eTaL source (a raw string) is rendered whole and drawn as one panel entry of several rows.
- `vendor` X_eTaL pinned at 530594b8 (from dec771ee): standard input from a pipe read again (dfa83942, the ask filed for head), the underline on a later letter an error (d9d711ce), and 115 more commits. The gate, the three library baselines and all 35 lessons pass unchanged; dice.xtl and head.xtl run, doc-test and lint clean.
- `docs` docs/xetal-asks.md: the pipe ask filed (head in a pipe, with the xetal installed after dec771ee) and landed.
- `feat` remotion/src/Story.tsx: a .png or .webp title picture (often transparent) is shown whole and unframed, with a glow that follows its outline; other pictures still fill a framed square.
- `lesson` al-16-args-tool (work in progress): head, the command-line tool of episode 20, step by step with the Args library: the whole program after each step (stages/), the finished head.xtl and notes.txt, the next episode example (next/: a tuple, settings.xtln read by d_ata< and f_ield<), and the outline for the blog (outline.md).
- `docs` docs/music.json: the ten Holiday tracks of music-pipe-rs, one for each video still to come this month (the author, 2026-12-17): sleigh-swing for al-16-args-tool, then merry-waltz, bell-carol, evergreen-box; the tracks planned before are spares.

## 2026-12-16

- `chore` saga: al-15-first-program done, al-16-args-tool (episode 20, head with Args) begun.
- `docs` the README picture of the site, with episode 19.
- `chore` saga: al-15-first-program in progress (recorded before publishing the site).
- `lesson` al-15-first-program linked: uploaded as https://youtu.be/jBNMhoGnNcQ (2026-12-16), embedded on the site.
- `lesson` al-15-first-program, Array Languages episode 19, Your First X_eTaL Program (4:40): the two-dice program typed into the libraries page editor in nine steps and run after each (faces, a roll, every sum, a type error fixed, a simulation, a chart, checks), then the file from the command line (doc tests, types, lints); next time, a head tool with the Args library (begin and end slides from the program, built and run). Narrated by velvetvoice, built scene by scene in order; the music first-light; the title image the glass dice. Title, description and chapters for the upload.

## 2026-12-15

- `build` scripts/xtl-png.mjs and `just xtl-png FILE OUT`: an X_eTaL program as a colored picture (render --html, the colors of remotion/src/theme.ts, JuliaMono), since GitHub does not color Markdown; dice-xtl.png shown in dice-xtl-rendered.md.
- `lesson` al-15-first-program/dice-xtl-rendered.md: the finished program as X_eTaL draws it (xetal render), for the blog to link; Unicode in a code block, outside the ASCII-only docs.
- `lesson` al-15-first-program/stages/: the whole two-dice program after each of its nine steps, each run at the pinned X_eTaL (04 stops at its type error and 08 reports its failing check, as in the video), linked from the outline for the blog.
- `fix` docs/music.json: first-light recorded as used by al-15-first-program (the gate failed on it after 8137c4e, which was committed with the gate failing).
- `lesson` al-15-first-program (work in progress): the two-dice program of episode 19, one file (dice.xtl), the steps as typed in the editor (steps/), the draft lint reads (draft.xtl) and the outline for the blog (outline.md).
- `fix` scripts/velvet.mjs: swap --partial before any audio is made (a title scene first) no longer fails.
- `chore` saga: al-14e-script done, al-15-first-program next.
- `docs` the README picture of the site, with episode 18.
- `lesson` al-14e-graphics, Array Languages episode 18, Graphics in X_eTaL (6:09): X_eTaL-graphics (the cube, a level and a maze walked through, a hundred thousand instanced cubes, rooms of lights and shadows), ray tracing (RayTrace, Glass, X_eTaL-gpu), 3D models for Sculta (the staircase, two castles turned and zoomed, the goblin), the Blender machines, the voxel world and Rubik cube of X_eTaL-extensions, X_eTaL-shaders as just started; next time, the two-dice program typed and run step by step in the libraries page editor (dice/). Narrated by velvetvoice, built scene by scene in order; the music aurora; the title image the ray-traced cube and pyramid. Uploaded as https://youtu.be/7Btm-ihegBo and linked.
- `build` scripts/capture.mjs: hold (a key held while dragging), wheel (zoom a 3D view), drag on an element, replay (a video from its start, filling the frame, looping); a page that streams is recorded after 3 s without waiting for the network to go quiet. The lesson schema takes them.
- `build` scripts/velvet-inorder.sh and `just narrate-inorder SLUG`: each scene complete on the review page (audio, whisper, picture) in order, page recordings run by run, then the full render.

## 2026-12-14

- `docs` the README picture of the site, with episode 17.

- `lesson` al-14d-fbp, Array Languages episode 17, Flow-Based Programming and Microservices in X_eTaL (5:50): X_eTaL-FBP (what it is, the Components pipeline, backpressure, a network as text with one port misspelled live, the scheduler, the Classical FBP Explorer and its bottleneck, composites, records) and X_eTaL-microservices (topology, load balancing, a canary rolled back, the proof of concept, the studio and its X_eTaL description); next time, graphics. Narrated by velvetvoice, uploaded as https://youtu.be/-TVyYnnAfXQ and linked; the music spring-court.
- `build` scripts/capture.mjs: CAPTURE_FROM=N and CAPTURE_RUNS="2 8" record only some runs again, so one broken page step no longer means recording every page.

## 2026-12-13

- `docs` the README picture of the site, in its two groups.
- `feat` the site in two groups, About X_eTaL (Array Languages, the assembly cell) and Built using X_eTaL (Throwback Thursday), with an intro that says so. The videos not on YouTube are other experiments, not coming to YouTube: they move to a page of their own, experiments.html, as thumbnails; the local preview server plays them from out/ (under /X_eTaL-video/local/), never in git or published.
- `lesson` cell-555 and tbt-2741 linked to their YouTube videos (GStCitdYkNo, 2026-11-27; z1GM6FI9Mc0, 2026-11-19), found by searching the channel since September; cell-555 gets a poster line.
- `docs` the README picture of the site, with its series sections and dates.
- `feat` the site: cards grouped by series (Array Languages, numbered; short demonstrations; the assembly cell; Throwback Thursday), each linked video with the date YouTube gives it (`published`, Pacific; in the schema; `just link SLUG URL [DATE]` records it), and only committed lessons shown. The dates were read from YouTube for all 17 linked videos, and every id was checked against the Array Languages playlist (all 16 episodes match). Episodes 15 and 16 are public: the site is published.
- `lesson` al-14c-math: episode 16, Math in X_eTaL (5:24), narrated by velvetvoice, uploaded (https://youtu.be/8QTpAPzRZxw): the libraries page live (a polynomial and its roots typed in; equations as a paper prints them; a line fit; a matrix, its determinant, inverse and the identity, typed and run; a convex hull around forty trees, then the trees as a table; trigonometry; graphs), then linear algebra (the dot product, unit vectors, a shape rotated and sheared by matrices, Eigencube, the transpose), and a look ahead at flow-based programming and microservices; music odd-hours; upload files.
- `fix` youtube.mjs: a sentence whisper heard as part of the one before it joins that caption, instead of failing the captions.
- `build` capture.mjs: `cursor`, an arrow drawn where the mouse is, since a headless browser draws none (in the lesson schema).

## 2026-12-12

- `lesson` al-14b-more uploaded, unlisted, public soon (https://youtu.be/cWPbl2BHC1c): its YouTube id and poster; the site is published once it is public. Forma is covered with graphics (14e).

- `lesson` al-14b-more: episode 15, What else you can do with X_eTaL (6:46), narrated by velvetvoice: 18 live pages recorded while running (demonstrations, games, extensions, the data structures, sorting), Life on a board that wraps like a donut, the Mandelbrot set zoomed by clicks at real speed, a maze walked around corners, towers placed and creeps destroyed, the robot cell running; the music visualizer recorded playing this episode music, harbor-bossa; small versions of cat, grep, sort and head checked against the real tools; Forma models; the math to come; upload files.
- `build` capture.mjs: a click at a point inside an element (`at`), and a fixed page clock (`clock`) so a game that seeds from the clock records the same every time.

## 2026-12-11

- `lesson` al-12-eager-lazy: its YouTube id (https://youtu.be/iJ-KiYzKKgs) and poster; episodes 12 to 14 public, the site published with them.
- `fix` Captions: YouTube refused al-14a-ml.srt (a cue ending before it started, line 633). velvet.mjs took the silence after the last word for a pause between sentences, and whisper had put a word past the end of the take; both ruled out, ret-2 timed again. youtube.mjs makes every cue end after it starts and before the next, or stops.
- `lesson` al-14a-ml uploaded, unlisted, public soon (https://youtu.be/eS9DqAVtQYE): its YouTube id and poster; the site is published once it is public.
- `lesson` al-14a-ml: episode 14, Why X_eTaL: machine learning (9:58), narrated by velvetvoice: the author on why; a layer, softmax and attention run; 21 live pages recorded (X_eTaL-ML, among them the arena and pipelines of equations; fine-tuning, manifolds, circuits, RSI, RET); the machine learning repositories as a table; WSP, just begun; upload files. Music canon-garden; the title and thumbnail carry the author's picture on the right.
- `build` velvetvoice says X_eTaL as Ex-tee-ell, take 6 of ten the author heard (out/review/xtl-test/); table slides take their own columns; a story title shows its picture on the right; a lesson names its thumbnail frame; the review page shows the thumbnail.
- `build` docs/music.json, every music track with the videos that use it and the ones it is planned for, and scripts/check-music.mjs in the gate: a track is used in one video only (the author). `plan` The machine learning episode: weight space programming, the recent work, its links and its music.
- `plan` The machine learning episode's outline, for the author's review; RET is live, no longer a plan; narration says demonstrations, not demos.

## 2026-12-10

- `lesson` al-13-read uploaded, unlisted, public soon (https://youtu.be/NRn5s3FZ0VA): its YouTube id and poster; the site is published once it is public.
- `fix` velvetvoice says demos wrong (DEE-moze): recorded in docs/voice-words.json, and velvet.mjs refuses to send a word recorded there as wrong (the author, for future videos; episode 13 is uploaded as it is).
- `lesson` al-13-read: episode 13, Read and understand it (4:22), narrated by velvetvoice and rendered: one program through pp, fmt, --box, repl, show, Notebook and Step, type, lint and Fix, expand, explore, debug with Back, edit; five browser recordings; upload files. Ends with machine learning next.
- `build` velvetvoice: scripts/velvetq.sh (its queue, one request at a time on large12.local, started by the author), velvet.mjs (a lesson narrated by it, beside VoxCPM) and velvet-follow.sh (the review page kept current as clips arrive); one whisper at a time; the review page plays both voices.
- `build` capture.mjs: fill, hover and keys actions, a setup before the recording, and a scale (a page laid out smaller and recorded sharp at full size); a heading over a recorded page is on the right, off its output.
- `docs` series plan: episode 13 started, its outline: one small program taken through every reading tool, at the command line and in the live demo; the live demo shows an expansion in its Debug page (checked).


## 2026-12-08

- `lesson` al-12-eager-lazy: a bolder thumbnail design (solid panel, larger and heavier title) that still reads in the 480-pixel copy YouTube player shows full screen; out/ keeps the uploaded one as thumbnail.jpg.
- `lesson` al-12-eager-lazy: the thumbnail is drawn at 2560 by 1440 (the photo as an image, not a canvas the browser scaled softly), for large screens.
- `docs` series plan, 14a: sw-MLPL was the first attempt; its ML part was bundled and did not scale, X_eTaL is extensible (the author).
- `docs` series plan, 14a: why X_eTaL was made, in the author's words; if 14a runs past 15 minutes the GPU and FPGA become their own part.
- `docs` series plan, 14a-14e (the author): train-xetal and the idiom finder left out (future tools), math short, ray tracing moved to graphics (14e), Forma in 14b and/or 14e.
- `docs` series plan: episodes 14a-14e inserted after 13 (the author): why X_eTaL, to study machine learning (the ML research repositories, GPU, FPGA); what else (demos, games, extensions); math; FBP and microservices; graphics (X_eTaL-graphics, Forma, Blender). Later episodes renumbered 15-19.
- `docs` series plan: episode 13 widened to every reading tool (the author): sections for render, pp, fmt, --box, repl, eval, notebook and Step, type and lint, expand, explore, debug, edit and the Terminal page, doc; episode 12 rendered.
- `lesson` al-12-eager-lazy: upload files: title.txt, description.txt (chapters, links, episode 11 added to the list), thumbnail.mjs (the author's beaver and sloth photo, block-eager-lazy.jpg, full height on the right; a photo, so no green-screen keying).

## 2026-12-07

- `lesson` al-12-eager-lazy: music is the author's new bed, music-pipe-rs video-beds/abercairney-drift.wav; rendered again and every review clip rebuilt.
- `lesson` al-12-eager-lazy: episode 12, Eager by default, lazy on request, and macros that say it (4:27), drafted from the blog draft Rabbit-hole #10, narrated and rendered for the author's review: right to left, an if as a function, a ~ parameter (never used, once used twice), not in the type, the Y combinator, a guard and i_f<, other languages, Common Lisp aif (run by SBCL), x:w_ith< and ## binds: it, shadows-anaphor, a fresh name in x:t_wice<; a preview of episode 13. Word clips: APL remade (Eh-pea-elle; whisper had heard APEL), y and t (heard as why and tea, homophones the author accepts), javascript.
- `lesson` al-11-check uploaded, public 2026-12-08 (https://youtu.be/VHs4elhPJB4): its YouTube id and poster (reading the error, frame 2250); the site is published once the video is public. The series plan marks episode 12 next.
- `lesson` al-11-check: episode 11, Check it: types and lints (4:06), narrated and rendered. xetal type (you never write a type: lang-choices T4), a type variable and its rule, a type names the item not the shape (T7), a type error before anything runs (nothing printed), reading it, a missing quote, shapes at run time and the shape lint first; 35 lint checks in six groups, four findings, --explain, --fix, warn/allow/deny, # lint: allow; a preview of episode 12 (eager, a ~ parameter, x:w_ith< binding it). Every type, error and finding from the pinned xetal; long printed text wrapped at 50 columns. Thumbnail from the author's block-roller-checklist (green screen keyed out); puzzle-A music; title and description with chapters.
- `plan` a new episode 12, Eager by default, lazy on request, and macros that say it (the author, from the blog draft Rabbit-hole #10), after episode 11, whose preview it becomes; episodes 12 to 17 become 13 to 18; stale repin notes cleared (dec771ee has explore, []ARGS, .xtln); saga steps al-11-script and al-12-script.
- `lesson` al-10-pipelines published (https://youtu.be/K4utz6nCSI0): its YouTube id and poster (the fork, frame 7350); the series plan marks episode 10 published and 11 next.
- `lesson` al-10-pipelines: the compose slide draws each socket where its argument is written (two functions on the left, the nearer first; the value on the right), the narration says so, and the compose scene shows the two functions swapped; the left-and-right scene adds the swapped tacks and the two lambdas; narrated and rendered (7:42); title and description with chapters for YouTube. Remotion: a curry box takes `left`, how many sockets are written on its left.

## 2026-12-05

- `lesson` al-10-pipelines narrated and rendered with the redone arguments section (7:25); every review clip rebuilt; parenthesis (heard as parentheses) said as brackets.
- `lesson` al-10-pipelines: the arguments section redone from X_eTaL docs/all-about-functions.md (the author: "always one argument" is wrong): one or two arguments, a right one and sometimes a left; unit for none, a tuple for three or more; how a line is read (xetal fmt); currying shown as what happens underneath; partial application fills the first slot. Slides only; narration next.
- `lesson` al-10-pipelines narrated again and rendered (6:54): the new scenes; the one argument scene names X_eTaL (the author: "here" was unclear) and says a function takes one argument even when it does not use it; socket said as slot, Niladic and comment reworded (heard wrong).
- `feat` remotion: a curry slide (the author: a schematic of how a function takes its arguments): a function as a box with a socket for each argument, typed; the argument fills the first, and out comes a smaller box or the value. al-10-pipelines draws power, a quoted minus and c_ompose with it; its valence scene now explains ambivalent.
- `lesson` al-10-pipelines: how a function takes its arguments (the author): APL valence (niladic, monadic, dyadic, ambivalent minus) against one argument always here; flow diagrams of power, a quoted minus and c_ompose taking their arguments one at a time, each step typed by xetal type; the recap and next slides now show all their items (steps count items).
- `lesson` al-10-pipelines: about a minute more (the author): an atop between two values; the same shapes in the Combinators library (cardinal and s_wap, warbler and a fork of i_d, thrush, Psi with no train); the episode 11 preview widened to a type error, type, lint, --explain, --fix and # lint: allow. Not yet narrated.
- `lesson` al-10-pipelines narrated and rendered (4:02): the title over the author's moving picture of a train, cropped to fill the frame; a thumbnail from the author's still with the title (lessons/al-10-pipelines/thumbnail.mjs); music game-music explore-A. Story draws a title scene's clip cropped to cover, its text upper left on a shade.
- `lesson` al-10-pipelines: episode 10 draft, Pipelines and function composition (27 scenes): a line as a pipeline, compose, atop trains, forks, hooks, a train holds functions only, the explorer tree of a fork, xetal expand of the composition macro; a preview of episode 11 (types and lints).
- `build` X_eTaL pin 095b39d8 -> dec771ee (explore, []ARGS, .xtln, file encodings, a ! lambda never generalized and a ! function generalized again); the gate, every baseline and all 24 lessons pass unchanged; saga steps 017 (pin) and 018 (al-10-script) added.

## 2026-12-04

- `lesson` al-09-functions published: https://youtu.be/YuRpdA3Vl_I; its card on the site; the series plan marks episode 9 published and 10 next.
- `lesson` al-09-functions ready to upload: title, description with 20 chapters, out/al-09-functions-youtube/ (5:23, 83 captions).
- `lesson` al-09-functions narrated and rendered (5:23 of narration, 20 words spell-tested first; the lone letter f reworded away).
- `lesson` al-09-functions: a variable holding a function and applying it (the author): f := 'r_ev, f 1 2 3 refused (adjacent values), (f)_ 1 2 3 applies it, (r_ev)_ is the long way round, a variable passed with no quote ('g is bad-quote). `feat` Remotion underlines an applied group's parentheses (.c-applied, as X_eTaL's pages do). `docs` ask: a lint for (r_ev)_ x.
- `lesson` al-09-functions drafted (episode 9, Functions as values, about 6:50): call or pass, a name holding a function, one reduce with four functions, scan, each, power, table and inner, a function that takes one and one that returns one, one type inside, currying, partial application, the unit value; a preview of episode 10 (compose, an atop train, a fork); every result from the pinned xetal; pre-voice preview.
- `plan` the series plan after episode 08 (the author): 09 functions as values, 10 pipelines, then two tools episodes (11 check it, 12 read and understand it) before 13 the first complete program, 14 a command-line tool with the Args library, 15 tuples with .xtln, 16 arrays of arrays, 17 errors; the other tools of the blog's X_eTaL Tools post go to a Programming Language Tools series; saga step 016 (al-09-script) begun.

## 2026-12-03

- 19:55 `lesson` al-08-bindings published: https://youtu.be/niLIxzX04SM; its card (poster, YouTube id) on the site; the series plan marks episode 8 published.
- 19:45 `lesson` al-08-bindings ready to upload: title, description with 24 chapters, out/al-08-bindings-youtube/ (6:32, 103 captions).
- 19:03 `lesson` al-08-bindings narrated and rendered (6:33 of narration): tuple said as toople and amend as a mend (tested, docs/voice-words.json); the author's rewordings: verified for checked, Rebind a name there, Impure functions are harder to test, the APL comparison (a name may change type in APL; in X_eTaL only a ! name changes, and only its value), a variable marked as mutable.

## 2026-12-02

- 20:22 `build` Rust pinned at 1.100.1 in rust-toolchain.toml (with rustfmt, clippy and the wasm32 target; the user, as in X_eTaL), so every machine and agent builds and lints with one version. `just warnings` (scripts/check-warnings.sh) runs the two never-deferred checks, a warning-free `cargo build --all-targets` and `cargo clippy --all-targets --all-features -- -D warnings`, in every Cargo workspace or those named; `just toolchain-bump [VERSION]` (scripts/toolchain-bump.sh) moves the pin after `rustup update` and runs the check. docs/toolchain.md says how; CLAUDE.md points to it. `just warnings` passes at 1.100.1.
- 18:12 `docs` CLAUDE.md: no compiler or clippy warnings before any commit or push (the user): fast checks before a commit and slow ones nightly, a test failure may be fixed forward, but `cargo build --all-targets` with no warnings and `cargo clippy --all-targets --all-features -- -D warnings` in every Rust workspace a change touches are never deferred; a warning is fixed, never silenced, and a new Rust release's warnings are fixed first.

## 2026-12-01

- Lesson: al-08-bindings: a preview of episode 9 after scene 30, shown not explained: a quote passes a function ('+ to reduce, 't_ally to a function of our own, 'u:m_yFn to each), each run in the pinned xetal.
- Lesson: al-08-bindings at the 095b39d8 pin: locals by default (M6) shown as the current rule in two scenes, a function bumping its own n! (the global stays 0) and the marked global h:n! (changed to 5), with the global-mutable lint; results show only the final value.
- Lesson: al-08-bindings drafted (episode 8, Bindings, values and immutability, about 8:45): bound once and error[rebind], amend, scopes, the discard, ! variables and their fixed type, hidden state, globals, a library variable (error[imported-name]), tuples and patterns, state through a pure function as a tuple, Rust and APL compared; every result and error from the pinned xetal; pre-voice preview.
- 11:44 `vendor` X_eTaL pin to 095b39d8: functions use locals (M6, steps 235 to 237). A name bound in a function is the function's own, a `!` one too; a function changes a global only through `h:n!` (or a library's `l:n!`); the lints global-assigned-in-function, global-mutable and shadowed-global. Every `!` line in the lessons is at the top level, so no lesson changes; the libraries' baselines, the 21 lessons' schema and X_eTaL timing, the preflight, spelling and markdown pass. Episode 08 can present M6 as the current rule.

## 2026-11-30

- Lesson: cell-mv published: https://youtu.be/pzzAfSIlk4w; title, description with 19 chapters, captions; its thumbnail the finished circuit powered on (lessons/cell-mv/thumbnail.mjs), and just youtube takes a lesson's own work/SLUG/thumbnail.jpg.
- Lesson: cell-mv retitled "A robot cell builds two blinking LEDs"; slides on how the cell is built (layers, libraries, approach, components), the algorithms (motion, contact, heat, the circuit, the planner), real X_eTaL from the cell libraries drawn as rendered (the facade, cp:c_learance, cp:o_rder and h:t_ry, cm:b_ands, each checked against its source), rendering, and more: stereo vision and MCP (Model Context Protocol) for agents; MCP as a checked clip (Em, See, Pea); landscape, 5:44.
- Feat: palettes for the Remotion videos (lesson.palette: blue, the default; copper for the cell; green; violet); the hard-coded blues moved into the theme.
- Build: the review page's voice tests mark a rejected take and show the clip the narration uses.
- Lesson: cell-mv: the assembly cell builds the two-transistor multivibrator at 32x, with a Remotion title and narration timed to the recording (7 stretches from the logged Play moment and the step list: tile and resistors, jumpers, transistors, left side, right side, battery and check); rendered landscape (1:43; sections to come). cell-run logs Play and the steps (run.json); produce skips the page recorder for a scene recorded by another recorder.

## 2026-11-29

- Build: just cell-run PROGRAM SPEED (scripts/cell-run.mjs): a cell program recorded start to end at a menu speed, the camera gliding between three vantage points where the work at the vise is rarely hidden (chosen from 16 angles at 10 moments of work); the two-transistor multivibrator recorded at 32x (76 s), narration to come.
- Lesson: al-07-reading published: https://youtu.be/Ffj80qgA6WI (the card: the two views of one program); series plan updated.
- Docs: series plan: g_lyphs (coming in X_eTaL) noted for a future strings episode; the pin line brought up to date.
- Lesson: al-07-reading: underscore l and r said right: the letters as checked word clips (@letter-l, @letter-r), one sentence each, ending on its clip ("el" was said as two letters, and a piece between two clips came out as "dot"); chapters and the upload folder updated.
- Lesson: al-07-reading: title, description with 24 chapters; out/al-07-reading-youtube/ built (7:19, 115 captions, thumbnail).
- Chore: step 14 (xetal-bump-bcdd353) added and closed.
- Vendor: X_eTaL pin moved from 0854fb71 to bcdd3530 (the underline-first lint, a prefixed name never a local, `w_ithout` and `e_nlist`, an empty text padding with spaces under `t_ake` and `r_eshape`); every change reviewed against episodes 6 and 7 and the al-07 draft: none contradicts them; the libraries' baselines, all 20 lessons and al-07-reading's panels are unchanged. The underline ask is partly landed (lint; the lexer refusal is X_eTaL step 233).

## 2026-11-28

- Lesson: al-07-reading: episode 8 previewed after its teaser with four bindings, shown and named, not explained (a lambda's own name, amend giving a new array, a tuple taken apart, a variable bound again), each run in the pinned xetal.
- Lesson: al-07-reading narrated and rendered (6:57): the names scene states the first-letter rule; axes typed as an underscore and digits after the name, not part of it; if is a macro too; the reading challenge runs ('u:d_ouble e_ach x c:K_ 7, from the blog lab); sentences reworded for whisper.
- Vendor: X_eTaL pin moved from d943de14 to 0854fb71 (an Int base with a decimal or negative superscript gives a Float, clearer power and axes messages, library globals); every change since 49c00785 reviewed against episodes 6 and 7, none contradicts them; the gate, baselines and 21 lessons pass; al-07 panels unchanged. Ask filed: an underline on a later letter of a name is accepted.
- Vendor: X_eTaL pin moved from 49c00785 to d943de14 (step 227: a code string parses wherever it stands, from this repo's finding; the ask recorded as landed); the gate, the libraries' baselines and all 21 lessons pass; al-07-reading regenerated, results unchanged, its strings scene now says a code string is checked before the program runs.
- Lesson: al-07-reading: macros (a name ending in <: u_se<, i_f<, f_ormat<), bound once (error[rebind]), variables end in ! (type fixed; effects end in ! too), pass the state through a pure function as a tuple instead, and the three strings (plain, raw r"...", code c"...", one Char vector); every sample run in the pinned xetal.
- Lesson: al-07-reading draft: episode 7, Reading and writing X_eTaL: the syntax poster panel by panel (research2 Video 08), 25 scenes, every sample drawn and its result from the pinned xetal (the import sample 42 c:K_ 17, from the blog lab); review page with stills and narration text before any voice.

## 2026-11-27

- Lesson: al-05-idioms published: https://youtu.be/YsfU6YFgkYo (linked; series plan; episode 6 description links it); saga: cell-555 reserved for the author's review and upload; al-07-script added.
- Lesson: al-06-tour published: https://youtu.be/q1LR7SaIg2g (the card: the built-ins table); series plan updated (05 made, upload pending; 06 published).
- Lesson: al-06-tour extended to 6:37: explicit or tacit (a spread both ways in J and X_eTaL, the same type), counting from one or zero, one symbol two meanings, how many built-ins (Dyalog 20, J Dictionary, ngn/k, BQN, the pinned reference), what each does best (sourced), where X_eTaL fits; episode 7 previewed from the syntax poster panel by panel (poster.mjs); BQN lines run in local CBQN (the overload line lowercase m, caught by the blog lab); title, description with 19 chapters, out/al-06-tour-youtube/ built.
- Build: the review page plays every voice test take (work/voice-spell.json) of the words a lesson says.
- Lesson: cell-555: title, description with 19 chapters; out/cell-555-youtube/ built (5:45, captions, thumbnail).
- Lesson: cell-555: recorded from the running page in real time, driven by pointer (4x, Close up / Whole cell, drags, scrolls), the step list following; joins read again from the page (the program changed: planned by search, 1128 s); narration reordered to it; the intro corrected to the one-arm bench (the cell README); scenes keep their span at 4x (voice.py atLeast). Tools: just cell-live, just cell-track.
- Lesson: cell-555: draft of the assembly cell building the 555 blinker: one narrated scene a join (16 joins from the live page step list), stills from the page, review page; the recording to follow the narration.
- Lesson: al-06-tour narrated (224 s of voice) and rendered; nine sentences reworded for whisper (a clip-ending sentence works best: "Reverse is a word in X_eTaL").
- Fix: al-06-tour README back to ASCII (the gate had failed on two APL glyphs, hidden behind a pipe); the APL train recorded as checked by the author on TryAPL (3.833333333), so every other-language line has now been run.
- Lesson: al-06-tour: claims confirmed by the author; lone letters reworded away; ASCII said "ass key" (spell-tested); README records the blog lab checks (CBQN, ngn/k) and the one line still untested (the APL train, a TODO for the author on tryapl.org).
- Lesson: al-06-tour: draft of episode 06, the language tour: five languages side by side (scan, reverse, right to left, a mean as a train), types, the family at a glance, ASCII typed and drawn; checked in GNU APL, J and Kona; review page.

## 2026-11-26

- Lesson: al-05-idioms: title and description with 17 chapters; full render (6:11) and out/al-05-idioms-youtube/ built (video, captions, narration, thumbnail).
- Tools: just slides SLUG [ID...] (scripts/slides.sh): a picture-only change on the review page in about 16 s, the changed scenes only, no full render (the author: changing a slide should take seconds).
- Lesson: al-05-idioms: slide 32 retitled Recap: Four More Idioms Covered (the author).
- Lesson: al-05-idioms: the two middle slides retitled in the author's words (Recap: Four Idioms Covered So Far; Next: Another Four Idioms...).
- Lesson: al-05-idioms: the eight new scenes narrated (6.2 min of voice in all); three sentences reworded for whisper (some more idioms, the member function, their ages).
- Lesson: al-05-idioms: four more idioms before the next episode (the author asked): positions (where, index of), membership, moving windows (n_wise), sorting by a key (grade, select); each with its Rust loop.
- Lesson: al-05-idioms narrated (4.6 min of voice) and rendered; five sentences reworded for whisper (the recap and pattern openings, the total, the @scalar clip, the language list); the two XTL hearings accepted.
- Lesson: al-05-idioms: the next-episode scene names the language tour (APL, J, K, BQN and X_eTaL, from research2); the series plan moves the tour up to 06 and drops mapping, filtering and reducing, which episode 02 covers (the author, 2026-11-26).

## 2026-11-25

- Publish: al-04-broadcast is on YouTube (https://youtu.be/-te7ZGCdIkE): poster frame 774 (the cube ladder), linked, the site republished; the series plan marks episode 04 published.
- Lesson: al-04-broadcast: the X_eTaL table step by step (the error; reshape and transpose stretch each; plus; then t_able in one step), the author asked for it; a silent teaser of four idioms for episode 05 (research2); upload folder rebuilt (6:17).
- Lesson: al-04-broadcast: the repeated column-plus-row cube scene replaced by the same table in X_eTaL (the author: what is the X_eTaL way?): the error, then t_able; upload folder rebuilt (5:54).
- Tools: just cubes (scripts/cubes/): arrays as Blender cubes, the geometry from X_eTaL at the pin through ../X_eTaL-extensions Bpy.xtl (read only), into work/cubes/; a silent picture scene gets a middle phrase of the music, as a break does.
- Lesson: al-04-broadcast gets two cube scenes with music (the rank ladder; a column plus a row); title, description with chapters, out/al-04-broadcast-youtube/ rebuilt (5:45).
- Lesson: al-04-broadcast narrated and rendered (334.8 s of narration): whisper misses fixed by rewording (the author: "The matrix has a shape of two by three"), Jay and Kay capitalized, and a BQN word clip (bee, queue, enn); one numeral flag left (3x2).
- Tools: voxq logs every cause of a failed call and sends the voice sample whole with its length; the 2026-11-25 failures ("send failed because receiver is gone") were macOS Local Network permission after iTerm2 updated itself, fixed by running voxq serve from Terminal.app.
- Lesson: al-04-broadcast drafted (saga 13): X_eTaL rule first, then the languages in one table and one by one; every example notebook style (argument and result boxes from xetal --box); music Ode Arcade.
- Docs: docs/comparing-languages.md, the expressions for APL, J, BQN, K, NumPy and X_eTaL with expected results, sources and REPLs, for the author to confirm; CLAUDE.md rule 10: special characters go in a PDF or an image, not README markdown.
- Publish: al-03-shape is on YouTube (https://youtu.be/JbKMtZZT6AY): poster frame 5040, linked, the site republished; the series plan marks episode 03 published.

## 2026-11-24

- Publish: al-03-shape title.txt and description.txt (chapters from the schedule, links to episodes 1 and 2 and code_report); just youtube builds out/al-03-shape-youtube/.
- 13:39 `lesson` al-03-shape: three sentences whisper heard wrong, broken into phrases or reworded (tally of the shape heard as sheep). `fix` review clips of the music scenes (title, breaks, close) rebuilt for the new music.
- 12:58 `feat` music.slides.starts: each silent break gets its own place in the track, a phrase starting on a downbeat (scripts/props.mjs, schema). `lesson` al-03-shape: new music, Sonata Sprint (music-pipe-rs video beds), its middle phrases under 5 s breaks and its ending only at the close; rank shown with u:r_ankOf throughout (a later episode covers user functions; a built-in is coming); ravel of a single number; 35 scenes.
- 11:27 `feat` story code panels take a {"box": ...} line: a result as xetal --box draws it (APL2 DISPLAY frames), one block set tight so the frame joins (remotion/src/Panel.tsx, types, schema). `lesson` al-03-shape: every result from the pinned xetal --box (lessons/al-03-shape/lesson.mjs), busy panels split to fit (33 scenes), rank as a function (u:r_ankOf), five flagged sentences reworded or broken into phrases. `docs` the series plan: tacit programming placement (07 a taste, 11 the introduction, a trains episode after 12) and the X_eTaL tools to use.

## 2026-11-23

- 22:11 `lesson` al-03-shape: word clips for NumPy, LeetCode, tensor, tensors, ravel (each right on its first take), spliced into the narration; recorded in docs/voice-words.json.
- 17:40 `lesson` al-03-shape: the first draft of episode 03 (26 scenes, about 6:20): shape, rank, axes; reduce, rotate, reverse, transpose along an explicit axis; rank 3; ravel; LeetCode 1672 and 1351 as challenges; tensors; the broadcasting preview beside APL, J, BQN, K and NumPy.
- 16:01 `lesson` al-02-loops published: its YouTube link (https://youtu.be/YiJYDiD7xqc), a poster frame for its card (the map code); the series plan marks episode 02 published.
- 11:50 `lesson` al-02-loops: description with chapters; out/al-02-loops-youtube/ built (5:01, 82 captions, the title card as thumbnail).

## 2026-11-22

- 23:10 `lesson` al-02-loops: three preview slides (shape, rank, axes), scalar and min word clips, flagged sentences said phrase by phrase or reworded (the author), the title, breaks and close padded; 5:01, every sentence heard right. `feat` voice.py: a phrase break, {word|word /}, sends the phrases of a sentence on their own and joins them.
- 21:50 `lesson` al-02-loops narrated (an axes word clip, the author approved) and rendered, 3:38; five sentences flagged for a listen. `feat` the review page lists only the lesson's own problem words.
- 21:55 `fix` review stills: 90% into a scene (a reused clip 60%), and before narration each sentence's start is estimated from its words (props.mjs), so a slide's steps and a panel's focus show in the script preview.
- 21:35 `lesson` al-02-loops: the script draft (19 scenes: map, filter, reduce, a mask to count, Rust iterator chains, three steps composed, the exercise), data.xtl run at the pin, the README with sources, music Sunburst; the review page. `fix` review-clips: no fingerprint error before a lesson has narration.
- 19:00 `vendor` X_eTaL pin moved 1df48523 -> 49c00785 (steps 150 numbers on a grid, 197 a comparison's number is Int, 198 c_heck< and a stopping a_ssert<); the gate passes unchanged. `plan` saga 11 (al-02-loops), episode 02.
- 00:30 `lesson` al-01-why published (https://youtu.be/NfdzVWjje2Y, blogged as Array Languages #21); the series plan marks episode 01 published, episode 02 begun (saga 11).

## 2026-11-21

- 18:32 `lesson` al-01-why: scene 30 in short sentences (the author: VoxCPM does better with shorter phrases), clean CPU and GPU clips (a new CPU word clip), arrays first in its sentence (as arrays ran together), X_eTaL runs faster with no word after the clip (a dot was heard before code).
- 18:10 `fix` just produce: a scene whose picture changed but not its audio gets a new review clip (scripts/changed-scenes.mjs, a hash of each scene's definition); the narration summary lists only this run's unverified takes, earlier ones counted.
- 18:00 `feat` a table slide (FROM, TAKEN, NOT TAKEN; a row an item, its sub and not), revealed a sentence at a time. `lesson` al-01-why: scene 21 is that table in place of the blog picture, Rust not taken is now the mut keyword and the borrow checker (a_ssert< will stop the program, the old one becomes c_heck<); scene 20 says IDE plugins, an IDE word clip (I, D, E tightened, fit to 1 s).
- 08:45 `fix` just produce refreshes the review page right after the render, so the whole video shows at once (it waited for the stills).
- 08:42 `feat` just youtube writes thumbnail.jpg (1280 by 720, the lesson's thumbnail frame, else its title card, through Remotion). `lesson` al-01-why: the description with 17 chapters from the timing (each at least 10 s, from 0:00), APL\1130, the coming-up section; out/al-01-why-youtube/ built (9:29, 110 captions).
- 08:35 `feat` tools/voxq, a Rust broker, the one client of the voice server (the author): requests are files in work/voxq/incoming/, served oldest first, one at a time, with plain HTTP (upload, /call/generate, its event stream, download), each result written to the output directory its request names (ID.wav, then ID.json); one voxq per root (an exclusive lock: fs4 try_lock_exclusive is Ok(false) when held, which a first version missed and ran two), the older shared lock held during each call, a timeout and retries, a heartbeat (status.json), crashed requests requeued. Measured: about 6 s a request where the Python gradio_client took about 90 s (the cause of episode 01's slowness, not the server or the voice sample). voice.py and voice-batch.py send every request through it (voice.voxq_call; ensure_voxq starts it, checking the heartbeat's pid is alive); just produce starts it; batching is opt-in (BATCH=1). A root Cargo.toml workspace so rust-analyzer finds the crate. `lesson` al-01-why: GPU and Adreno word clips spliced in scenes 29 and 30; a lone spelled letter (Uno queue) compared as the letter.

## 2026-11-20

- 17:10 `lesson` al-01-why: the keyboard-to-result slide uses the author's example, typed '* r_/ r_ange 4, drawn, checked Int, run 24 (data.xtl runs it).
- 17:05 `lesson` al-01-why: the keyboard-to-result slide shows the line as typed (ASCII) in its Typed box and as drawn in its Drawn box (the author: both must be seen).
- 17:00 `feat` The review page plays the whole video at the top (the current full render, with its time), above the problem words and the scenes.
- 16:55 `docs` Postmortem of episode 01 (docs/postmortem-al-01-why.md): where about 24 working hours went for 9 minutes of narration, what worked, what did not, what changed and what is still to do; docs/production-lessons.md opens with the workflow in order; CLAUDE.md (AGENTS.md links to it) gets "Producing a narrated video", eight rules (facts first, preflight, word clips, batched narration through just produce, the text sent to the voice, parallel agents through one queue, watch every event, estimates from the logs, the author's ear decides). `lesson` al-01-why: the history timeline shows APL\1130 and APL\360 under 1968; IBM, APL, arrays, lints and the ray tracer spliced from verified word clips; Meet X_eTaL, why, name and learn slides; new sentences on standard keyboards, editors, eager and lazy evaluation, a small core, GPUs and the ray tracer (the author); agent rewordings of two openings.
- 15:58 `feat` Batched narration: scripts/voice-batch.py SLUG [--size N] (just voice-batch) sends a lesson's unmade sentences and spliced sentences' text pieces to VoxCPM twelve to a request (a request costs about 90 s whatever its length: two words 91 s, eleven sentences 92 s), joined with ". ", through the shared queue; the take is cut at its sentence pauses (found against the take's own rising noise floor; by pause length when that gives the right count and plausible lengths, else placed by whisper's word times), each cut checked by whisper and written into work/voice-cache/ under voice.py's names, a misheard one sent again (three takes, then kept UNVERIFIED); one real request of twelve al-01-why sentences took 91 s and gave 7 checked sentences (9 with the cutter as committed). just produce runs it before the shards, which make only what is left. voice.py uses a spliced sentence's piece that voice-batch.py made and checked (KEY.J.wav with KEY.J.txt) on its first try. `test` The cutter on a synthetic take (scripts/test_voice.py). `docs` docs/production-lessons.md, batched narration.
- 15:17 `feat` just voice-preflight SLUG (scripts/voice-preflight.py): a lesson's problem words before any narration, with no voice server: every risky word (marks other than heteronym decisions, capitals and mixed case, the language name, lone letters and letter names, digits, possessives, hyphenated words, words no other lesson narrates), whether each is handled (a clip present, a spelling known to work, a word whisper heard right before), and a --word or --spell command for the rest; exits 1 while any is unhandled. `docs` The tested spellings and clips, and the failed ones, moved to docs/voice-words.json, which docs/production-lessons.md points to. `test` scripts/test_preflight.py, run by the gate.
- 13:15 `lesson` al-01-why after the author's listen: the name spelled "ex, tee, el" and APL "eh, pee, elle" (each tested on one sentence first: whisper heard XTL and APL; "ecks, tee, elle" came out XDL, "ay, pee, el" after "as" S-A-Y-P-L); the history sentence corrected (the author: APL\1130, 1968, was the first you could type at; APL\360 was used inside IBM before and publicly after), both timelines too; the double scene says "a similar program" and keeps its result (result := 2 * values), as the Rust loop does. `feat` The review page shows each narrated scene in four parts: the script, what was sent to the voice, the audio, what whisper heard. `fix` A misheard spelled acronym is never accepted as one word off; produce.sh says what it waits for and waits at most 5 minutes.
- 11:40 `lesson` al-01-why: X_eTaL said "ecks, tee, elle" (the author; the voice never gets the written name), scene 4 "APL inspired", the history scene a timeline shown a language at a time as each is named (slide.steps); re-narrated and rendered, 8:37. `feat` The text sent to VoxCPM has only commas, periods and a rare ? or ! (the author): contractions written out, hyphens and other punctuation removed; a test before any call (and in just voice --check) refuses unusual characters, digits and acronyms not spelled phonetically; scripts/test_voice.py, run by the gate; the review page shows what each sentence sent to the voice; whisper reads spelled letter names as letters.
- 10:30 `lesson` al-01-why says its name, "ex, ee, tall" (the author), in seven sentences, and opens with a narrated slide, Meet X_eTaL, in the author's words (APL-inspired, experimental, extensible, statically typed; influences Haskell and Rust); the spellings scene makes the rendering explicit (the editor renders the asterisk as a times sign; the rendered form is what is read); APL's spelled for the voice; possessives reworded; 8:38. `fix` just voice --check refuses a possessive; the review page shows what whisper hears in each scene's clip; produce.sh starts its stall clock when it starts. `docs` CLAUDE.md rule 4c: say X_eTaL as "ex, ee, tall", spell acronyms phonetically, no possessive apostrophes.
- 08:30 `lesson` al-01-why after the author's listen: BQN and GPU spelled for the voice ("bee, queue, en", "gee, pee, you"; APL, CPU and IBM fine as letters), the BQN sentence reworded so the N does not run into the next word, and the spellings scene shows X_eTaL as typed (an asterisk, as in J or K) and as read (a times sign, as in APL), with a sentence saying so; re-narrated (6 sentences), recorded and rendered by just produce. `docs` Public text says "the author", never "the user" or "the owner" (98 lines). `fix` A panel's label column is as wide as its longest label.

## 2026-11-19

- 20:55 `lesson` al-01-why narrated and rendered unattended (just produce): 25 scenes, 96 sentences, 8:04, 13 sentences kept unverified for a listen (the review page, orange); the browser editor recorded; every scene's clip on the review page. `fix` voice.sh writes the schedule even when voice.py exits 3 (timing.json was left stale); produce.sh takes a stop signal at once (it waited out its sleep, then stopped the next supervisor's workers), stops only its own workers, and runs the review follower itself.
- 19:52 `feat` Narration wastes fewer VoxCPM turns: a take whisper hears within one word of a sentence of six words or more is kept (flagged UNVERIFIED for a listen) without another turn, and two tries, not three, before a take is kept and flagged.
- 19:45 `feat` The review page keeps up while narration is made: scripts/review-clips.sh renders a scene on its own with its sound (props made for each clip, XETAL_PARTIAL for scenes not spoken yet), checks it (audio not silent, picture not black), retries once, else removes it; scripts/review-follow.sh renders each scene once ready and again only when its audio changes. Narration: a first-come-first-served queue for VoxCPM (tickets; the lock alone starved a worker for 20 minutes), workers take the next unmade sentence in order (scenes finish in turn), voice.py --ready writes finished scenes' seconds, voice.sh rewrites timing.json only when it changes. al-01-why: lone letters respelled (bee queue en, ay pee el, jay, kay, gee pee you) in sentences not yet made (the author).
- 18:40 `feat` just produce SLUG [WORKERS] (scripts/produce.sh): a video made unattended, the narration in shards (voice.py --shard K/N; VoxCPM still one request at a time) with the finished scenes assembled for the review page every 30 s (voice.py --ready), restarted on a stall (no new audio for 8 minutes) or a dead shard, then recordings, render and stills, each retried; one line per event. voice.py retries a failed server request six times with a growing wait. lesson al-01-why: the browser editor recorded (Run, Notebook, Step).
- 18:25 `fix` The whisper check reads "a hundred" and "a thousand" as 100 and 1000 (al-01-why halted on "one to a hundred", heard "1 to 100"; that run had started before the no-halt fix).
- 18:15 `fix` Narration never halts on one sentence (al-01-why stopped 15 minutes on a good take): a take whisper never matches is kept, flagged UNVERIFIED in the cache note, voice.json and the review page (orange), the run goes on, and just voice exits 3 at the end listing them; the whisper check spells thousands (4000 as four thousand).
- 18:20 `feat` Story panels (scene "panel"; remotion/src/Panel.tsx): code lines (X_eTaL drawn, other code as it is, labeled or not) with the spoken sentence's lines in focus, and an array's cells transformed one at a time (a loop) or all at once, their values evaluated by the pinned xetal; the schedule gives a loop panel's cells their progress (a sweep over the scene's middle, computed by X_eTaL after the stagger). `lesson` al-01-why: nine scenes as panels; a coming-up slide and five teasers before the exercise (the author: pipelines and equation macros, Verilog for a calculator, GPUs from Apple Silicon to an Adreno on an Arduino UNO Q, 3D models and ray tracing, fine-tuning), about 9:40.
- 17:40 `fix` just review-stills makes the props again when they are older than the lesson or its timing (stills of a changed lesson showed the old schedule).
- 17:30 `lesson` al-01-why to about 8 minutes (the author: 5 to 15 an episode, 8 is good): the author's why ("the dawn of Personal Programming Languages"), four values or a hundred, reduce given plus and times, a special keyboard, the name (a fourth silent slide), LaTeX reversed, borrowed on purpose, a small core; music hammond-glide.wav. `docs` The series plan answered (it replaces docs/curriculum.md, marked superseded; the brand; 5 to 15 minutes) and the X_eTaL changes coming (steps 150, 171, 196 to 199).
- 17:10 `vendor` X_eTaL pinned at 1df48523 (was abdd371d, 60 commits: amend, mix, the rank form, n-wise reduction, hashed m_ember?; the author: update to latest); the libraries' baselines and every lesson's timing unchanged.
- 16:55 `lesson` al-01-why, episode 1 of the array languages series, the script for review: twenty scenes (three silent slides: points, a timeline, a flow), the narration fit to speak, every X_eTaL line run at the pin (data.xtl), the APL, J and K lines checked with GNU APL, jconsole and k, the Rust loop compiled, each fact's source in its README; title and description drafts; a review page (just review al-01-why) with Remotion stills.
- 16:30 `plan` A new series, array languages (the author: the first video docs/research2.txt suggests, in the tbt-2741 pattern): docs/array-languages-video-series-plan.md (the episodes, the shape of every episode, the rules, episode 01 storyboarded with its sources and research2's corrections, what the renderer needs, saga 10, the open questions); docs/research2.txt tracked as archival. `chore` Saga tbt-2741 complete and archived; saga al-01-why started.
- `feat` Stories (`kind: "story"`, `remotion/src/Story.tsx`): videos that are not lessons on X_eTaL, in the pattern of video-publishing (title with music, narrated pictures and page recordings, the reused 99b and 99c closing clips); captures of any page with typing, keys, drags and the page's own sound; `just review`, a per-scene review page; the whisper check reads years and model numbers and ignores word breaks. `lesson` tbt-2741: APL\\360 on a 3D IBM 2741 (Throwback Thursday #15), 5:13.

## 2026-11-18

- 21:00 `fix` Pronunciation (saga pronunciation, step heteronyms; the author: the intro's "Code is read more often than it is written" was spoken with read as reed, "whisper cannot but you/your-subagent can and should"): narration marks a word said two ways {written|spoken}: captions and voice.json show the written word, VoxCPM gets the spoken one, whisper may hear either; just voice --check refuses an unmarked heteronym (a list in voice.py), so the author decides each one. Every lesson reviewed: the intro's "is read" respelled red; "the live page" (7 lessons) became "the demo page"; "axes", "lives", "export", "import" reworded away; "Read it", "to read it", "progress" marked as read the usual way. Only the changed sentences were spoken again (13; a lock per sentence now stops lessons narrated at once from making a shared sentence twice). Pages re-recorded, life-capture's Step click moved to 9.6 s, lights-out's poster to 1400, ten videos re-rendered. CLAUDE.md rule 4c.
- 20:15 `docs` The site published with all eleven lessons and no video (gh-pages from main 7bad9a1: 0.7 MB, thumbnails only, every card "Coming to YouTube" until linked); images/screencapture.png retaken.
- 20:00 `feat` Videos hosted on YouTube, never in git (the author: "videos are not text and git is text oriented"): just link SLUG URL (scripts/link.mjs) records a lesson's YouTube id ("youtube" in lesson.json, any URL form); the site embeds YouTube's player for a linked lesson and marks the rest "Coming to YouTube"; just pages renders no video and gh-pages carries none (thumbnails only). README: a table of all eleven videos and the produce, upload, link workflow; CLAUDE.md rule 11b; plan V11.
- 19:50 `lesson` The k-means short (saga voice, step kmeans-short, by a subagent in parallel): lessons/k-means from X_eTaL-ML: every point's distance to every center as one table, the nearest center as a one-hot, new centers as means, a poor start beside farthest-first, then the live page recorded. Its printed inertias match the demo's baseline. 61.5 s, portrait.
- 19:30 `lesson` The fourier-epicycles short (saga voice, step fourier-short, by a subagent in parallel): lessons/fourier-epicycles from X_eTaL-demos: a heart as eight rotating circles: one table of angles, two matrix products for the transform, one running sum for the chain of circles, every reconstruction and its error at once, then the live page recorded switching shapes. The demo runs unchanged under the pinned xetal. 60.8 s, portrait.
- 19:10 `lesson` The lights-out short (saga voice, step lights-out-short, by a subagent in parallel): lessons/lights-out from X_eTaL-games' Lamps.xtl: a press as a row of a 25 by 25 mask table, a move as a toggle mod 2 by one inner product, the solver as elimination mod 2, then the live page recorded asking for a hint. The game's functions run unchanged under the pinned xetal (l: renamed u:); a fixed puzzle of five presses. 52.2 s, portrait.
- 19:05 `lesson` intro-xetal, the first tutorial (saga voice, step intro-xetal, by a subagent in parallel): "Syntax you can see", 16 scenes, one for each panel of the pinned syntax poster (decorations, provenance, import, definitions, apply or pass, axes, power, lambdas, system names, the guard, ASCII input, trains), every sample rendered by the pinned xetal and its result on a board, then the poster page recorded and the links. 3:20, landscape, chapters in the description; first on the site (order 0).
- 18:45 `docs` docs/curriculum.md answers (the author): softwarewrighter takes everything here, hardwarewrighter (FPGA) postponed to about 2026-12-02; no trailers; comparisons with APL and Rust (vs-rust added, NumPy dropped).
- 18:20 `docs` docs/curriculum.md: the plan to showcase and teach X_eTaL (the author: tutorials on the overview, flow control, immutability, recursion; macros with many examples; libraries, demos, games, ML, GPU, FPGA; comparisons with other languages): tutorials (landscape) and shorts (portrait), five series (the language, macros, versus, what people build, beyond the CPU), the order to make them, what the renderer needs first, open questions.
- 18:10 `lesson` The sudoku short (saga voice, step sudoku-short, by a subagent in parallel): lessons/sudoku from X_eTaL-games' sudoku: the rules as a 27 by 9 table of units, every cell's candidates at once, a move as a mask, the puzzle solved in five rounds, then the live page recorded. data.xtl runs the game's own functions unchanged under the pinned xetal (renamed l: to u:, its puzzle written out). 66.0 s, portrait, narrated.
- 17:55 `lesson` The attention short (saga voice, step attention-short, by a subagent in parallel): lessons/attention from X_eTaL-ML's attention demo on its sentence ("the animal did not cross the street because it was tired"): queries and keys, rows meet columns in one inner product, a softmax by row, the weighted values, then the live page recorded picking the other sentence. data.xtl runs the demo's own lines under the pinned xetal (features and weights written out; its "tired" row matches the demo's baseline). 59.3 s, portrait, narrated; poster on the live page.
- 17:40 `lesson` life-capture narrated (saga voice, step narrate-life-capture, by a subagent in parallel): Life's reworded narration reused (cached clips), the rule and run scenes reworded so the page's Step and Play clicks land as they are spoken; the page re-recorded; 60.0 s, portrait; title and description.
- 17:35 `lesson` making-of narrated (saga voice, step narrate-making-of, by a subagent in parallel): a narration for each of its seven scenes (the language, Remotion and ffmpeg never named aloud), 69.1 s, portrait; poster 1080; the on-screen JSON shows the real 9.5 s; title and description.
- 17:20 `build` One format a video (the author: portrait only for 2.5 minutes or less, landscape only for longer): scripts/format.sh decides from the lesson's timing; just render, just still and just capture default to it, the site renders and links only that format (a portrait thumbnail centered on the page background, lengths over a minute as m:ss), just youtube gathers only it and refuses a video older than its narration.
- 16:40 `docs` The site published with Life and Mandelbrot narrated (gh-pages from main f398415); images/screencapture.png retaken; out/SLUG-youtube/ built for life, mandelbrot, nbody. voice.py pads a clip in the lesson's own folder, so lessons narrated at once never share a temporary file.
- 16:10 `lesson` Life and Mandelbrot narrated (saga voice, step narrate-life-mandelbrot; the author: narrate life and mandelbrot too, never more than one request to queenbee at a time): every narration now queues its VoxCPM request on one machine-wide lock (~/.cache/voxcpm-tts.lock, XETAL_TTS_LOCK), so lessons narrate in parallel safely; the whisper comparison accepts contractions and "-1" for "minus one". Narration reworded where VoxCPM or whisper stumbled. Life 48.4 s (stepFrames 5, poster 1260), Mandelbrot 47.2 s (stepFrames 9, the live page re-recorded with its clicks retimed); title.txt and description.txt for both.
- 15:00 `docs` The site published with the narrated N-body short.
- 14:55 `chore` Saga step youtube-files completed.
- 14:50 `feat` YouTube upload files (saga voice, step youtube-files; the author: where are the captions, the title and description): `just youtube SLUG` (scripts/youtube.mjs) gathers out/SLUG-youtube/: both videos, title.txt and description.txt (tracked in lessons/SLUG/, as the shorts projects have them), SLUG.srt closed captions from the exact sentences at their times (just voice now records each sentence's offset in voice.json), narration.txt. The N-body title and description written.
- 14:35 `chore` Saga step narrate-nbody completed.
- 14:30 `feat` Narration in the author's cloned voice (saga voice, step narrate-nbody; the author: curiosity is down, queenbee runs VoxCPM with Gradio, use the voice sample of this year's videos, verify with a local whisper, reword to avoid VoxCPM artifacts): `just voice SLUG` (scripts/voice.sh, voice.py) speaks each scene's narration a sentence a call with mike-medium-ref-1.wav and its exact transcript, checks every clip with whisper-cli (ggml-medium.en) and remakes mismatches, sets each scene's seconds to its audio, recomputes timing.json, records lessons/SLUG/voice.json; props.mjs refuses stale or missing audio; Lesson.tsx plays each scene's audio at its start (@remotion/media 4.0.543). The N-body narration reworded and spoken: 50.2 s, its page re-recorded, poster at frame 1300, both formats rendered.
- 13:41 `chore` Saga nbody archived; saga voice started.

## 2026-11-14

- 11:30 `docs` The site published with the N-body short (gh-pages from main 5df611d) and images/screencapture.png retaken from it.
- 10:01 `chore` Saga step nbody-short completed.
- 10:01 `lesson` The N-body short (saga nbody; the author: N-body next): lessons/nbody, seven scenes in 60 seconds: the figure-eight, every pair's displacement as tables stacked into a cube, every pair's pull, one reduce to the accelerations, the step repeated (data.xtl: the demo's own program, 420 steps of positions), then the published page recorded with fifty bodies, and the link. Boards gain `points` (bodies with trails, a step a frame) and number cells that fit any numbers. out/nbody-portrait-remotion.mp4 and out/nbody-landscape-remotion.mp4, 60.0 s.
- 08:55 `chore` Saga step readme-screenshot completed.
- 08:55 `docs` README: a picture of the live page under the link at the top (images/screencapture.png, taken from the published site; the author asked for it), both linking to https://softwarewrighter.github.io/X_eTaL-video/; just screencapture retakes it. The site is published and checked live (gh-pages from main 2c64dbb): the page and its videos load, a thumbnail plays.
- 08:50 `chore` Saga step landing-page completed.
- 08:50 `feat` The live page (saga site; the author: a landing page with thumbnails to the videos, its URL at the top of the README, the favicon the peers' logo in a very light gray): scripts/build-catalog.mjs and build-pages.sh build pages/ (a card a lesson: thumbnail, length, summary, both formats, the live demo, the lesson; videos rendered when missing or stale), publish-pages.sh publishes it as gh-pages, serve-pages.mjs previews it on port 8427; images/ has the gray logo and the favicon (X_eTaL's design on #f1f3f5, scripts/favicon.sh); lessons gain summary, order and poster; README links https://softwarewrighter.github.io/X_eTaL-video/ at the top.
- 08:40 `chore` Saga step mandelbrot-short completed.
- 08:40 `lesson` The Mandelbrot short (saga mandelbrot, step 2; the author: Mandelbrot, 60 seconds, mixed): lessons/mandelbrot, six scenes: the set, a number for every pixel by broadcasting, one step with a mask, the step repeated while the set appears (data.xtl: the demo's own program, the counts after each of 24 steps), then the published page recorded, and the link. Boards gain `heat` (ramp, escape). out/mandelbrot-portrait-remotion.mp4 and out/mandelbrot-landscape-remotion.mp4, 60.0 s.

## 2026-11-13

- 20:04 `chore` Saga step code-pan completed.
- 20:04 `fix` Long code lines pan, they are not shrunk (saga mandelbrot, step 1; the author: "fix size of '1 line' to be readable, pan from left to right, it doesn't have to fit in portrait mode"): a code or X_eTaL line keeps its full size and, when wider than its panel, pans from its start to its end over the scene by X_eTaL's in-out row; board labels sized by the picture. Life and making-of re-rendered. CLAUDE.md rule 4b.
- 19:27 `chore` Saga step xtl-lines completed.
- 19:27 `feat` X_eTaL shown as rendered, never as typed (saga rendered-code; the author: "I prefer to see as-rendered (and color syntax highlighted)"): a lesson line {"xtl": ...} is rendered by the pinned `xetal render --html` (scripts/props.mjs) and drawn in JuliaMono with X_eTaL's syntax colors (remotion theme; scripts/fetch-fonts.sh fetches the font, checksummed, not tracked); {"code": ...} stays for what is not X_eTaL. making-of and life converted; all six videos re-rendered. CLAUDE.md rule 4a, plan V13.
- 18:57 `chore` Saga step compare completed.
- 18:57 `plan` The two Life lessons compared (saga life, step 4, its last): docs/plan.md has the table (drawn from X_eTaL's arrays: reproducible, laid out for each format; recorded from the page: the real demo, not reproducible, the page's own layout); the author chooses, and a lesson can mix both. Saga life done.
- 18:47 `chore` Saga step life-capture completed.
- 18:47 `lesson` The Life lesson, recorded (saga life, step 3): lessons/life-capture shows the published life-microscope page itself: scripts/capture.mjs records it in headless Chromium (Playwright, a dev dependency of remotion/) at each format's capture area while the scenes' actions run (click, select, scroll, wait), one recording as long as its scenes; a scene's `capture` plays it, the recording's frame for every frame one more row of X_eTaL's schedule. just capture. out/life-capture-landscape-remotion.mp4 and out/life-capture-portrait-remotion.mp4, 64 s. Recordings are not tracked.
- 17:45 `chore` Saga step life-drawn completed.
- 17:44 `lesson` The Life lesson, drawn (saga life, step 2): lessons/life (lesson.json with narration for later, data.xtl, timing.json): the one-line rule, the nine shifted copies, their sum, the comparison and 47 generations of an R-pentomino, every board an array X_eTaL printed (data.xtl, after "== name" lines). scripts/props.sh carries a lesson's arrays; the schedule gains each frame's step and the fade into it; the schema gains stepFrames and a scene's boards; remotion/src/Boards.tsx draws them fitted to the room left. out/life-landscape-remotion.mp4 and out/life-portrait-remotion.mp4, 64 s. The draft renderer refuses lessons with boards.
- 16:36 `chore` Saga step housekeeping completed.
- 16:36 `docs` Housekeeping (saga life, step 1; the author's answers): docs/research.txt tracked, trimmed to the conversation (the chat application's sidebar and footer removed); Remotion's agent skills installed (`npx remotion skills add`, 13 skills; remotion/skills-lock.json tracked, the skills ignored); the foundation saga archived and saga life started (the Life lesson both ways: drawn from X_eTaL's output, and recorded from the published page); plan updated.
- 16:27 `chore` Saga step lesson-schema completed.
- 16:27 `build` The lesson schema (saga foundation, step 7, its last): schemas/lesson.schema.json (a lesson's form, nothing else allowed) and scripts/check-schema.mjs, a JSON Schema validator with nothing to install for the keywords it uses (an unknown keyword is an error; --self-test: two good lessons, twelve wrong ones); scripts/check-lessons.sh validates every lesson with it, then the slug and unique scene ids, then the timing.
- 16:24 `chore` Saga step spring-lib completed.
- 16:24 `lib` libs/Spring (saga foundation, step 6): Remotion's spring and measureSpring in closed form on whole arrays: `l:s_pring` (position at any time, a spring is (mass, damping, stiffness)), `l:s_ettle` (frames to settle), `l:r_atio`, `l:d_efault`, `l:s_mooth`. Checked against Remotion 4.0.543's own numbers (four places at nine frames; settle times 28, 23, 23, 56); as in Remotion, damping past critical moves as critical does. Tests basics.xtl and types.rgt.
- 16:15 `chore` Saga step remotion-making-of completed.
- 16:15 `feat` Remotion renders the making-of lesson (saga foundation, step 5; the author installed Remotion 4.0.543 and asked to try it): remotion/ (Root: LessonLandscape 1920x1080 and LessonPortrait 1080x1920, length from X_eTaL's timing; Lesson: layout only, no interpolate or spring, every number looked up), scripts/props.sh (the lesson and every frame's numbers from X_eTaL as one props file), scripts/render.sh, just render, still and studio (port 8427): out/making-of-landscape-remotion.mp4 and out/making-of-portrait-remotion.mp4, 58 s, about 20 s a render. The gate lints and type-checks remotion/ when its packages are installed. The lesson's last two scenes reworded to be true of both renderers. Voice is blocked: the TTS host is down.
- 16:01 `chore` Saga step making-of completed.
- 16:01 `lesson` The making-of video (saga foundation, step 4; the author: "create a demo video that describes how it was created"): lessons/making-of/lesson.json (seven scenes as data), scripts/schedule.sh and schedule.xtl.in (X_eTaL computes the schedule and every frame's scene, progress, fade, easing curves and line stagger, 1740 frames at once, with Timeline and Ease), scripts/frames.mjs (a PNG per frame with ImageMagick, layout only), scripts/draft-video.sh (ffmpeg encodes them): out/making-of-landscape.mp4 and out/making-of-portrait.mp4, 58 s, silent, not tracked. timing.json tracked and checked against X_eTaL by scripts/check-lessons.sh in the gate. just draft, frame, timing, lessons, check-lessons. A draft renderer with nothing to install; Remotion comes next.
- 13:39 `chore` Saga step ease-lib completed.
- 13:39 `lib` libs/Ease (saga foundation, step 3): ramps, lerps and easing curves ported from Remotion's interpolate and Easing: `l:c_lamp`, `l:r_amp`, `l:l_erp`, the quad and cubic curves in, out and in-out, `l:i_nOutSine`, `l:s_mooth`, and `l:s_tagger` (things animated in turn, a table of progress). Tests basics.xtl and types.rgt.
- 13:00 `chore` Saga step timeline-lib completed.
- 13:00 `lib` libs/Timeline (saga foundation, step 2): a video's schedule as arrays, ported from Remotion's Series and Sequence arithmetic: `l:f_rames`, `l:s_econds`, `l:s_tarts`, `l:e_nds`, `l:t_otal`, `l:s_cene`, `l:l_ocal`, `l:p_rogress`, `l:a_ctive`; one frame or a vector of frames. Tests basics.xtl and types.rgt (reg-rs), lint. The first ask in docs/xetal-asks.md: a reduce along the last axis whatever the rank (`l:s_cene` uses `e_ach` meanwhile).

## 2026-11-12

- 19:00 `chore` Saga step scaffold completed.
- 18:43 `build` The scaffold (saga foundation, step 1), after X_eTaL-demos and X_eTaL-libraries: CLAUDE.md with the agentrail briefing and this repository's rules (AGENTS.md a symlink to it), COPYRIGHT and LICENSE (MIT, the siblings'), README, .gitignore (the X_eTaL clone, generated media, node_modules, reg-rs caches), X_eTaL pinned at abdd371d in XETAL_COMMIT (scripts/xetal.sh builds bin/xetal), a justfile over scripts/ (xt: the pinned xetal with libs/ on its path; test-libs.sh: lint and reg-rs baselines per library; check-xetal.sh; check-spelling.py; gate.sh). docs/plan.md: decisions V1 to V12, the survey of the local projects that build videos with ffmpeg and API calls (video-publishing's vid-* tools, the shorts' build-video.sh and TTS client), the libraries and lessons to come, five sagas, open questions. docs/remotion-scripts.md: the proposed scripts for Remotion (install, voice, timing, capture, render, assemble), not yet run. docs/xetal-asks.md started. docs/research.txt (the author's) is kept local, not tracked, until the author confirms it should be public.
- 10:54 `docs` The repository created with an empty README (the author).
