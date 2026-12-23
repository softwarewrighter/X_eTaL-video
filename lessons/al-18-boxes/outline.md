# Episode 22: Arrays of Arrays in X_eTaL

Array Languages, episode 22 (plan row 18). Boxes: an array held as one
item of another array. How many boxes there are and what one holds,
`d_isclose` (and its error on many boxes), `e_nclose` and `c_at`,
`e_ach` with a train, `m_ap` for results of different lengths, `m_ix`
and `e_nlist` to make it flat again, and `p_artition` to cut a text
into words. A matrix of boxes mixed into a rank-3 array. Then
`words.xtl`: the length of each word of a text, and the longest. Then
a real file, X_eTaL's README: its lines as boxes, each line's words as
boxes inside them (nested two deep), and its most common long words,
found all at once with an outer product (`common.xtl`). It starts as the episode 21 preview showed: the users as
boxes, and `'[t_ally d_isclose] e_ach w` giving `3 5 3`. No
user-defined macros and no Rust extensions. Every output in the video
is what the pinned `xetal` prints: `lesson.mjs` runs each step when it
writes the lesson.

## Scenes

1. Title: Arrays of Arrays in X_eTaL. Boxes, and how to open them.
2. Last time: tuples and `.xtln` data files (episode 21). Today:
   arrays that hold other arrays.
3. The plan: boxes; each; ragged results; back to flat; words.
4. A list of boxes: `w := "ada" "grace" "ken"`. Three names of
   different lengths, so each is boxed; the frames show it (an arrow
   along the top, `e` at the bottom for boxes; a terminal draws box
   characters).
5. How many, and what is inside: `t_ally w` is 3 (boxes);
   `d_isclose 2 s_elect w` is `grace` (selection is 1-based);
   `t_ally d_isclose 2 s_elect w` is 5 (letters).
6. One box at a time: `d_isclose w` is
   `error[rank]: d_isclose opens one box, got shape 3`.
7. Make a box: `(e_nclose 1 2) c_at e_nclose 3 4 5`, a list of two
   items, each a whole list of numbers (`~` at the bottom of a frame
   for numbers).
8. Each: `'[t_ally d_isclose] e_ach w` is `3 5 3`: the train opens a
   box and counts.
9. Ragged results: `e_ach` wants one value per item; `m_ap` boxes
   every result: `'r_ange m_ap 1 2 3` is three lists of three lengths.
10. Back to flat: `m_ix w` is a 3 by 5 matrix, the shorter names
    padded with spaces; `e_nlist w` is `adagraceken`.
10a. Higher rank: `2 3 r_eshape 'r_ange m_ap 1 2 3 4 5 6`, a 2 by 3
    matrix of boxes, each a range of a different length (the frame has
    a down arrow for its leading axis).
10b. Mix raises the rank: `s_hape b` is `2 3`; `s_hape m_ix b` is
    `2 3 6`, the longest range, the shorter ones padded with zeros.
    (The rank-3 array itself is not printed: it prints its two layers
    with a blank line between them.)
11. Words: `u:w_ords := { t -> (t != f_irst " ") p_artition t }`; the
    mask marks the letters that are not spaces, each run of ones is a
    word, one box each: `arrays` `of` `arrays` `are` `boxes`.
12. Their lengths: `u:l_engths` is the train from before on the
    words; `u:l_ongest` finds where the largest length is
    (`w_here`, `'m_ax r_/`) and opens that word.
13. Run it: `./words.xtl "arrays of arrays are boxes"` gives
    `6 2 6 3 5` and `arrays` (the first of the two longest).
14. Doc test: the example in `u:w_ords`'s comment passes
    (`xetal doc --test`).
15. Types: `u:w_ords : Char -> Box Char`, `u:l_engths : Char -> Int`,
    `u:l_ongest : Char -> Char`, none written.
15a. A real file: `t := []N_GET "README.md"` (X_eTaL's README at the
    pin); `(t != f_irst "\n") p_artition t` cuts it into lines, 614
    with text in them (empty lines are left out).
15b. Boxes in boxes: `lw := '[u:w_ords d_isclose] m_ap l` cuts every
    line into words, each line a box of word boxes, nested two deep;
    `d_isclose 14 s_elect lw` is the words of `readability, tooling,
    and machine learning?`, without the commas or the question mark.
15c. A word, without punctuation: `letters := "abc...XYZ0123456789_"`
    and `u:w_ords := { t -> (t m_ember? letters) p_artition t }`: a
    word is a run of letters, digits and underscores; its doc example
    (`t_ally u:w_ords "arrays, of arrays!"` is 3) passes.
15d. The most common words (`common.xtl FILE`): all the words, those
    longer than four letters, `u_nique` (each word once), `u
    i_ndexOf l` (each word numbered by its place among them), `'+ r_/
    (u i_ndexOf l) '= t_able r_ange t_ally u` (an outer product
    compares every word with every number at once; the sum counts),
    `8 t_ake g_rade n_eg c` (the counts in order, largest first).
15e. Run it on the README: `./common.xtl README.md` gives 6135 words;
    the most common long ones `xetal` 52, `X_eTaL` 43, `literate` 40,
    `library` 32, `https` 31, `every` 31, `github` 22, `decorated` 21.
15f. All at once: counting one word at a time with `e_ach` (`'{ k ->
    '+ r_/ k = u i_ndexOf l } e_ach r_ange t_ally u`) took 12.6 s on
    the author's machine; the outer product 0.26 s, with the same
    counts.
16. In short: boxes (`e_nclose`, `d_isclose`), each, map, flat again
    (`m_ix`, `e_nlist`), words (`p_artition`).
17. Next time: errors, assertions, and Never. `u:a_ge` panics on a
    negative age (`error[panic]`, after printing 42 for a good one);
    a trap (`[]T_RAP`) catches a missing file and recovers with a
    value of its own.
18. Before the next episode: add the shortest word, and the words
    sorted by length.
19. Subscribe, and the close.

## Facts checked

- Each step (stages/01 to 12, 02-wrong, 09b) was run at the pinned X_eTaL
  (530594b8). 02-wrong exits 1 (`error[rank]`); the others exit 0.
- `words.xtl`: `xetal doc --test` 1 passed; `xetal lint` clean; runs
  as `./words.xtl` through its `#!` line, the text as its one
  argument.
- `common.xtl`: `xetal doc --test` 1 passed; `xetal lint` clean. The
  README is X_eTaL's at the pin (530594b8), 705 lines; the counts above
  are for that version and change as the README does.
- The timings (12.6 s and 0.26 s) were measured once with `/usr/bin/time`
  at the pin on the author's Mac; they are a comparison, not a
  benchmark.
- `m_ix` pads with the fill of the items' kind: a space for
  characters, 0 for numbers (the reference); the panel trims the
  trailing spaces of each printed row.
- `[]P_ANIC` and `[]T_RAP` (the preview) are at the pin; their result
  type for a panic is Never.

## Links for the blog

- The finished program:
  https://github.com/softwarewrighter/X_eTaL-video/blob/main/lessons/al-18-boxes/words.xtl
- The README analysis, common.xtl:
  https://github.com/softwarewrighter/X_eTaL-video/blob/main/lessons/al-18-boxes/common.xtl
- The README it was run on:
  https://github.com/softwarewrighter/X_eTaL/blob/main/README.md
- Each step:
  https://github.com/softwarewrighter/X_eTaL-video/tree/main/lessons/al-18-boxes/stages
- The next episode's examples (a panic, a trap):
  https://github.com/softwarewrighter/X_eTaL-video/tree/main/lessons/al-18-boxes/next

To run it:

```bash
./words.xtl "arrays of arrays are boxes"
./common.xtl README.md
```
