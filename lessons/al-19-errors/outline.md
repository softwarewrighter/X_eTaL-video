# Episode 23: Errors in X_eTaL

Array Languages, episode 23 (plan row 19): errors, assertions, and
Never. The last episode of the series for 2026: the series pauses for
a new series on stack languages, and resumes in 2027 with strings and
glyphs (the author, 2026-12-19).

How a program stops (`[]P_ANIC`, `[]S_IGNAL` with an error code of its
own, `[]E_XIT` with a status) and the type of what never returns,
Never; checks that report and assertions that stop (`c_heck<`,
`a_ssert<`); then error handling in full, X_eTaL's try, catch and
finally: a trap (`[]T_RAP`) that recovers, catches by error code and
lets every other error go on (`[]E_CODE`, `[]H_ALT`), reads the
error's message (`[]E_MESSAGE`), retries (`[]R_ETRY`), and cleans up
whatever happens (`[]E_NSURE`); the System macros that write the same
(`t_ry<`, `f_inally<`). Then `ages.xtl`, the mean of the ages in a
file, using every part. It starts as the episode 22 preview showed:
`u:a_ge` panics on a negative age, and a trap recovers from a missing
file. No user-defined macros and no Rust extensions. Every output in
the video is what the pinned `xetal` prints: `lesson.mjs` runs each
step when it writes the lesson.

## Scenes

1. Title: Errors in X_eTaL. Stop, check, catch: try, catch and finally
   (the picture: a chutes-and-ladders board, block-bosch-chutes).
2. Last time: arrays of arrays, boxes (episode 22). Today: errors.
3. The plan: stopping; checking; catching (try, catch, finally); a
   program that uses them all.

Part 1, stopping:

4. A panic: `u:a_ge := { a -> a < 0 ? []P_ANIC "an age is never
   negative"; a }`; `u:a_ge 42` is 42, `u:a_ge -1` stops with
   `error[panic]: an age is never negative`, pointing at the call,
   exit status 1.
5. Never: `xetal type` gives `u:s_top : Char -> Never` for a function
   that only panics, and `u:a_ge : Num a => a -> a`: the panic's type
   is Never, the type of what never gives a value, so it stands beside
   a number in the guard and the function still gives a number.
6. An error of your own: `"bad-age" []S_IGNAL "an age is never
   negative"` stops with `error[bad-age]`; the code (lowercase letters,
   digits and hyphens) names the kind of error, so a handler can tell
   it from others.
7. An exit status: `[]E_XIT 3` stops quietly, prints nothing, and the
   shell sees status 3 (`echo $?`); an exit is not an error.

Part 2, checking:

8. A check reports and goes on: `"1 > 2" c_heck< "one is not more than
   two"` writes `check failed: 1 > 2 (one is not more than two)
   [05.xtl:1]` to standard error, and the program goes on (`after the
   check`).
9. An assertion stops: `a_ssert<` the same condition gives
   `error[assertion]: assertion failed: 1 > 2 (...)`, as Rust's
   `assert!` does.

Part 3, catching: try, catch and finally:

10. A trap: `'{ @ -> []N_GET "no/such/file" } []T_RAP '{ e ->
    []R_ECOVER "no file, so nothing" }`. The body (a function of `@`)
    is the try; the handler takes the error `e` and answers: recover
    with a value of the body's type.
11. Catch by code: the handler recovers only from `io` errors
    (`([]E_CODE e) m_atch "io" ? []R_ECOVER ""`) and lets every other
    go on as it was (`[]H_ALT e`, a rethrow): the missing file gives no
    text (`t_ally` 0), a division by zero still stops
    (`error[division-by-zero]`).
12. What went wrong: `[]E_CODE e` and `[]E_MESSAGE e` give the code and
    the message: `bad-age: an age is never negative`.
13. Finally: `[]E_NSURE` runs the cleanup whether the body gave a value
    or an error: `working`, `cleaned up`, `2`; then for a division by
    zero, `cleaned up` and the error going on.
14. Retry: a body that fails twice (`"busy" []S_IGNAL "not yet"`) and
    a handler that answers `[]R_ETRY e`: it runs again, `1 2 3`, then
    `done` (shown on one line, `| paste -sd' ' -`; at most 1000 runs,
    then `error[retry-limit]`).
15. The macros: the System macros write the same traps, shorter:
    `c"1 d_iv 0" t_ry< c#"@ r_ecover< "-1""#` gives -1; catch by code,
    `c#"[]N_GET "no/such/file""# t_ry< c###""io" c_atch< c##"@
    r_ecover< c#""none""#"##"###` gives `none`; `f_inally<` writes
    `[]E_NSURE` (`cleaned up`, then the error going on). Each macro
    takes its code as a code string (`c#"..."#`), and a code string
    inside another takes one more `#`, so the quotes inside need no
    escapes; the code inside is parsed before the macro runs and checked
    by `xetal lint` (`code-check`: a made-up function two levels down is
    an error), and drawn decorated, where a raw string would be plain
    text. (System macros,
    built into every file, not user macros.)

Part 4, a program:

16. ages.xtl: `u:a_ge` signals `bad-age`; `u:l_oad` is try/catch (an
    `io` error gives no text, others go on); `u:m_ean` checks for an
    age over 120 (`c_heck<`); `u:m_ain!` catches `bad-age` and tells
    it, and prints `checked FILE` in a finally (`[]E_NSURE`). The `!`
    marks a function with an effect (lint's `missing-bang`).
17. Run it: `ages.txt` (34 29 42) gives `checked ages.txt` and `35.0`;
    `bad.txt` (34 -3 42) gives `bad age: an age is never negative`;
    `old.txt` (34 131 42) gives the check's report and `69.0`; a
    missing file gives `no ages`; no file at all is a panic. `checked`
    comes first because the finally runs before the program prints its
    value.
18. Types: `u:a_ge : Num a => a -> a`, `u:l_oad : Char -> Char`,
    `u:m_ean : Char -> Char`, `u:m_ain! : Box Char -> Char`.
19. In short: stop (panic, signal, exit; Never), check (check,
    assert), catch (trap, recover, catch by code, halt, retry,
    finally).
20. Next time: the last video of the series this year. The series
    resumes next year with strings and glyphs, and more.
21. Before the next episode: make `ages.xtl` exit with status 2 on a
    bad age, after telling it, and still print `checked`.
22. Subscribe, and the close.

## Facts checked

- Each step (stages/01 to 13) was run at the pinned X_eTaL
  (530594b8). Steps 01, 03, 06 exit 1; step 04 exits 3; steps 08 and
  10 recover or clean up and then stop with `error[division-by-zero]`
  (exit 1); the others exit 0.
- `ages.xtl`: `xetal lint` clean; runs as `./ages.xtl FILE` through its
  `#!` line. `n_umbers` gives Floats, so the count is made a Float
  (`f_loat t_ally a`) before the division (`/` gives a Float).
- `[]E_XIT` unwinds as an error does, so `[]E_NSURE` cleanups run, but
  no `[]T_RAP` handler sees it (the reference).
- `c_heck<` and `a_ssert<` landed as X_eTaL step 198; the Never type
  is in the pin (the reference: `[]P_ANIC` is `Char -> Never`).

## Links for the blog

- The finished program:
  https://github.com/softwarewrighter/X_eTaL-video/blob/main/lessons/al-19-errors/ages.xtl
- Each step:
  https://github.com/softwarewrighter/X_eTaL-video/tree/main/lessons/al-19-errors/stages
- The test files: ages.txt, bad.txt, old.txt in
  https://github.com/softwarewrighter/X_eTaL-video/tree/main/lessons/al-19-errors

To run it:

```bash
./ages.xtl ages.txt
./ages.xtl bad.txt
```
