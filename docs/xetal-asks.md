# Asks for X_eTaL

Features this repository needs that X_eTaL does not have yet, and
bugs it uncovered. This repository does not change X_eTaL: each ask
is filed here (and taken to `../X_eTaL`), the library or lesson uses
the workaround noted below or waits, and the workaround is removed
when the ask lands in the pinned release (`XETAL_COMMIT`, now X_eTaL
dec771ee, pinned 2026-12-05).

Each entry: status (open, filed, partly landed, landed, dropped), kind (feature, bug
or speed), where it is needed, why, a minimal repro or example, and
the workaround in use. The last section lists language properties
this work lives with that are not asks.

| Status | Kind | Ask | Needed by | Workaround |
| ------ | ---- | --- | --------- | ---------- |
| open | feature | A lint for an applied group around a function name: `(r_ev)_ 1 2 3` and `('r_ev)_ 1 2 3` are a longer way to write `r_ev 1 2 3`, and no lint group reports them (all five enabled with -W, at 095b39d8); a fix would rewrite them as `r_ev 1 2 3`, as `redundant-lambda` rewrites `'{ x -> n_eg x }` as `'n_eg`. `(f)_ x` for a plain variable `f` is the way to apply a held function and is not affected (the author asked, 2026-12-04) | al-09-functions (the applying scene shows `(r_ev)_` as the long way round) | none: the episode calls it a longer way to write reverse |
| landed | bug | The underline belongs on a name's first letter only (the author, 2026-11-28), but a later letter was accepted: `u:ab_c := { _r }` ran, drawn with the b underlined. Landed in X_eTaL step 233 (d9d711ce, N2, D253; ask V1 in X_eTaL's ledger): `u:ab_c` is `error[bad-name]`, and the message gives the right spelling (`a_bc`). Not yet in the pin (dec771ee), where it is the lint `underline-not-first` | al-07-reading (the names scene: "only the first letter, and only once") | none: the episode states the rule; no sample uses a later letter (every program here read by the new lexer, 2026-12-16) |
| landed | bug | A code string standing alone was not parsed: `t_ally c"1 + (2"` ran and gave 6, though a code string is declared to hold X_eTaL (ST5). Landed in X_eTaL step 227 (a08bda1c): every code string is lexed and parsed before any macro runs, the error placed inside the string; pinned at d943de14 on 2026-11-28 | al-07-reading (the strings scene says a code string is checked before the program runs) | none now |
| open | feature | A reduce along the last axis whatever the rank: `'+ r_/_2 x` is `error[axis]` when `x` is a vector, so a function written for a vector of frames (a matrix of comparisons, reduced along axis 2) fails for one frame (`'+ r_/_2 5 '>= t_able 90 240 300`: axis 2 does not exist in an argument of rank 1) | Timeline (`l:s_cene`: one frame or many) | `e_ach` over the frames, each reduced as a vector |

## Not asks

Properties of the language this work lives with:

- Int and Float do not mix (`error[type-mismatch]`): a function that
  takes seconds or a frame rate as either converts with `f_loat`.
- There is no rounding built-in; to the nearest, a half up, is
  `f_loor 0.5 + x`.
