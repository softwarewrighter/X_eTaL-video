# Episode 20: A Command-Line Tool in X_eTaL

Array Languages, episode 20 (plan row 16). A second X_eTaL program,
`head`, built step by step and run from the shell after every step,
with the Args library of X_eTaL-libraries. No user-defined macros and
no Rust extensions. Every output in the video is what the pinned
`xetal` prints: `lesson.mjs` runs each stage when it writes the lesson.

## Scenes

1. Title: A Command-Line Tool in X_eTaL. Your second program, step by
   step.
2. Last time: the first program, two dice (episode 19). Today: a
   command-line tool.
3. The plan: `head` prints the first lines of a file, 10 by default;
   a count (`-3` or `-n 3`), help (`-h`, `--help`), a clear message
   and a failing exit code for a mistake.
4. Step 1, the words: `[]ARGS` is the command line's words, a list of
   boxed texts (`-3`, `notes.txt`).
5. Step 2, read the file: `[]N_GET` reads the file the first word
   names; `| tail -3` shows the output ends at twelve, the whole file.
6. Step 3, the first ten lines: `u:h_ead` finds the newlines
   (`w_here`) and takes the text up to the tenth; the output now ends
   at ten.
7. A count breaks it: `-3 notes.txt` reads `-3` as the file name
   (`error[io]`). Reading the words by hand gets hard; a library does
   it.
8. Step 4, a library: `"ar:" u_se< "Args"`. Without XETAL_PATH the
   library is not found; the error lists where X_eTaL looks (beside
   the file, `userlibs/`, XETAL_PATH, the standard libraries). Add its
   folder to XETAL_PATH.
9. Step 5, a count and a file: `u:m_ain` with `ar:c_ount` (the N of
   `-N`, or 10) and `ar:r_est` (the operands). `-3` gives three lines.
10. Step 6, `-n`: `ar:o_r` gives the value of `-n`, or a default;
    `n_umbers` makes it a number. `-n 2` gives two lines.
11. Step 7, help: a `usage` text, and `ar:h_elp? w ? usage` returns it
    early for `-h` or `--help`.
12. Step 8, mistakes: two files or none: `[]P_ANIC usage` stops the
    program with the usage, exit code 1.
13. Step 9, a command: the first line `#!/usr/bin/env xetal`,
    `chmod +x head.xtl`, then `./head.xtl -3 notes.txt`.
14. Doc tests: the `## >>` example of `u:h_ead`, run by
    `xetal doc --test head.xtl` (1 passed).
15. Types: `xetal type head.xtl` (`u:h_ead : Int -> Char -> Char`,
    `u:m_ain : Box Char -> Char`); none were written.
16. In short: step by step; Args reads the words; help and mistakes;
    a command of its own.
17. Next time: tuples and structured data, and `.xtln` files that hold
    only data.
18. Next, the start: a pair, `("port", 8080)`.
19. Next, the end: `settings.xtln` shown with `xetal data --types`,
    then read by a program with `d_ata<` and `f_ield<` (8080).
20. Before the next episode: write `tail.xtl` from `head.xtl`, with
    the same options.

## Facts checked

- Each stage was run at the pinned X_eTaL with
  `XETAL_PATH=X_eTaL-libraries/libs/Args/src`. Stage 03 with `-3`
  exits 1 (`error[io]`); stage 04 without XETAL_PATH exits 1
  (`error[library-not-found]`); stage 07 with two files or none exits
  1 (`error[panic]` with the usage); the others exit 0.
- `head.xtl`: `xetal doc --test` 1 passed; `xetal lint` clean; runs as
  `./head.xtl` through its `#!` line.
- `head.xtl` is a teaching version of the Args demo
  (X_eTaL-libraries `libs/Args/demos/head.xtl`); its `u:h_ead` is
  shorter: a file with fewer lines than asked for, ending in a
  newline, is printed with one blank line more.

## Links for the blog

- The finished program:
  https://github.com/softwarewrighter/X_eTaL-video/blob/main/lessons/al-16-args-tool/head.xtl
- The program after each step:
  https://github.com/softwarewrighter/X_eTaL-video/tree/main/lessons/al-16-args-tool/stages
- The file it reads:
  https://github.com/softwarewrighter/X_eTaL-video/blob/main/lessons/al-16-args-tool/notes.txt
- The Args library:
  https://github.com/softwarewrighter/X_eTaL-libraries/tree/main/libs/Args
- The next episode's example (a tuple, a `.xtln` file):
  https://github.com/softwarewrighter/X_eTaL-video/tree/main/lessons/al-16-args-tool/next

To run it:

```bash
git clone https://github.com/softwarewrighter/X_eTaL-libraries
export XETAL_PATH=$PWD/X_eTaL-libraries/libs/Args/src
xetal run head.xtl -3 notes.txt
```
