# Your first X_eTaL program: two dice, step by step

Array Languages, episode 19. A step-by-step tutorial: one short program,
built a few lines at a time in the live editor of the X_eTaL-libraries
page (https://softwarewrighter.github.io/X_eTaL-libraries/, Edit, Run),
run after every step. Then the same program as a file, checked from the
command line: types, doc tests and lints.

The program uses only built-ins, two functions of its own and plain
functions from two libraries (Plot, Check), brought in with `u_se<`. No
user-defined macros and no Rust extensions: those are for a later, more
advanced video.

The steps are in `steps/` (each file: what is already there, then
`#---`, then what is typed live); the finished program is `dice.xtl`.

## Outline

1. Title, and last time (graphics).
2. The plan: two dice. A roll, animated; every sum, exact; ten thousand
   rolls, simulated; and a program that checks itself.
3. The editor: ASCII typed on the left, drawn decorated on the right;
   Run; Seed 1 makes the random numbers repeat.
4. Step 1, the faces (`steps/01.xtl`): a die face is a 3 by 3 grid of
   0s and 1s; six faces are one 6 by 3 by 3 array. `[]G_RID` draws a
   rank-3 array as frames shown in turn, so the six faces appear one
   after another.
5. Step 2, a roll (`02`): `r_oll!` gives twelve random faces for each
   die; selecting them from `faces` gives 12 frames; the two dice are
   joined along their last axis (`c_at_3`), with a blank column
   between. The animation is just an array.
6. Step 3, every sum (`03`): `(r_ange 6) '+ t_able r_ange 6`, the outer
   product, a 6 by 6 table of the 36 sums.
7. Step 4, how many ways (`04`): count each total 2 to 12. Written with
   `m_ap`, the program does not run: the type checker says `ways` is a
   Box Int where numbers were expected, and points at where it got that
   type.
8. Step 5, the fix (`05`): `e_ach` keeps plain numbers; the bars
   (`p:b_ars`, Plot library) show 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1
   ways: 7 is the most likely sum.
9. Step 6, simulate (`06`): ten thousand rolls of two dice, counted the
   same way.
10. Step 7, the chart (`07`): exact counts (ways times 10000 over 36)
    and simulated counts on one chart (`p:f_unctionChart!`), the sums 2
    to 12 along the bottom; the two lines nearly agree.
11. Step 8, checks (`08`): four assertions with the Check library (36
    outcomes; six ways to make 7; symmetric; 7 the most common). One is
    written wrong on purpose (5 ways to make 7): the report says FAIL,
    expected 5, got 6.
12. Step 9, fixed (`09`): 4 checks, all passed.
13. The file (`dice.xtl`): the program saved as a file, `xetal run
    dice.xtl`; counting the ways becomes a function, `u:w_ays`, with a
    `##` doc comment and a `## >>` example.
14. Doc tests: `xetal doc --test dice.xtl` runs the example: 1 passed.
15. Types: `xetal type dice.xtl` lists the type of every definition
    (`u:w_ays : Int -> Int`, `exact : Float`, ...), all inferred, none
    written.
16. Lints: `xetal lint draft.xtl` (the program after step 9) finds a lambda that only
    passes its argument to `f_ormat` (redundant-lambda) and suggests
    `'f_ormat`; the finished file has no findings.
17. In short; next time: a second program, a command-line tool with the
    Args library; an exercise (three dice).

## Facts checked

- Every step and the finished file run at the pinned X_eTaL
  (XETAL_COMMIT) with X_eTaL-libraries; the outputs above are theirs.
- The live page runs the program as typed (Edit, Run), every library
  importable with `u_se<`.
- Random numbers differ from run to run; the live page has Seed 1.

## Links for the blog

- The finished program, one file:
  https://github.com/softwarewrighter/X_eTaL-video/blob/main/lessons/al-15-first-program/dice.xtl
- The whole program after each step, ready to paste and run (04 stops
  with its type error, 08 reports its failing check, on purpose):
  https://github.com/softwarewrighter/X_eTaL-video/tree/main/lessons/al-15-first-program/stages
- The steps as typed: https://github.com/softwarewrighter/X_eTaL-video/tree/main/lessons/al-15-first-program/steps
- The draft the lint finding comes from:
  https://github.com/softwarewrighter/X_eTaL-video/blob/main/lessons/al-15-first-program/draft.xtl
- Run it: paste dice.xtl into the editor of
  https://softwarewrighter.github.io/X_eTaL-libraries/ (Edit, Run), or
  `XETAL_PATH=<X_eTaL-libraries>/libs/Plot/src:<X_eTaL-libraries>/libs/Check/src xetal run dice.xtl`.
