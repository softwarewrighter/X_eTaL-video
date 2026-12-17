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
   a count (`-3` or `-n 3`), help and a version, pipes, and a clear
   message with a failing exit code for a mistake.
4. Step 1, the words: `[]ARGS` is the command line words, a list of
   boxed texts (`-3`, `notes.txt`).
5. Step 2, open the file: `[]N_GET` gives the whole file the first
   word names; `| tail -3` shows the output ends at the twelfth line.
6. Step 3, the first ten lines: `u:h_ead` finds the newlines
   (`w_here`) and takes the text up to the tenth. Run: the output now
   ends at the tenth line.
7. A count breaks it: `-3 notes.txt` takes `-3` as the file name
   (`error[io]`); a library does the reading of the words.
8. Step 4, a library: `"ar:" u_se< "Args"`. Without XETAL_PATH the
   library is not found; the error lists where X_eTaL looks (beside
   the file, `userlibs/`, XETAL_PATH, the standard libraries). Add its
   folder to XETAL_PATH.
9. Step 5, a count and a file: `u:m_ain` with `ar:c_ount` (the N of
   `-N`, or 10) and `ar:r_est` (the operands). Run: `-3` gives three
   lines.
10. Step 6, `-n`: `ar:o_r` gives the value of `-n`, or a default;
    `n_umbers` makes it a number. `-n 2` gives two lines.
11. Step 7, help: the usage as a one-line string in double quotes;
    `ar:h_elp? w ? usage` returns it early for `-h` or `--help`.
12. Step 8, mistakes: two files or none: `[]P_ANIC` with a short
    message; exit code 1 (`2>/dev/null; echo $?`).
13. Step 9, standard input: `u:t_ext` reads `/dev/stdin` when no file
    is named; more than one file is still a mistake. Pipes and
    redirection: `cat notes.txt | xetal run head.xtl -2` and
    `xetal run head.xtl -2 < notes.txt`.
14. Step 10, help on several lines: the usage as a raw string
    `r#"..."#`, three lines, holding quotes of its own (an example
    command, `"seq 100 | head.xtl -3"`): it ends only at a quote
    followed by `#`. The version, `-v` or `--version`, is a one-line
    string. Run: `--help` prints the three lines, quotes and all.
15. Step 11, a command: the first line `#!/usr/bin/env xetal`,
    `chmod +x head.xtl`, then `seq 1000 | ./head.xtl -3`.
16. Doc tests: the `## >>` example of `u:h_ead`, run by
    `xetal doc --test head.xtl` (1 passed).
17. Types: `xetal type head.xtl` (`u:h_ead : Int -> Char -> Char`,
    `u:t_ext : Box Char -> Char`); none were written.
18. In short: step by step; Args handles the words; strings of one
    line or many; standard input; a command of its own.
19. Next time: tuples and structured data, and `.xtln` files that hold
    only data. The start: a pair, `("port", 8080)`. The end:
    `settings.xtln` shown with `xetal data --types`, then read by a
    program with `d_ata<` and `f_ield<` (8080).
20. Before the next episode: write `tail.xtl` from `head.xtl`, with
    the same options.

## Facts checked

- Each stage (stages/01 to 10) was run at the pinned X_eTaL (530594b8)
  with `XETAL_PATH=X_eTaL-libraries/libs/Args/src`. Stage 03 with `-3`
  exits 1 (`error[io]`); stage 04 without XETAL_PATH exits 1
  (`error[library-not-found]`); stage 07 with two files exits 1
  (`error[panic]`); the others exit 0.
- Reading standard input from a pipe needs X_eTaL 530594b8 or later
  (dfa83942); the xetal installed before it failed with "Illegal seek".
- `head.xtl` (41 lines): `xetal doc --test` 1 passed; `xetal lint` clean; runs as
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
