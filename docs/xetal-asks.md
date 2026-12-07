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
| partly landed | bug | The underline belongs on a name's first letter only (the author, 2026-11-28), but a later letter is accepted: `u:ab_c := { _r }` runs, drawn with the b underlined, and lint is silent (lang-choices N2 says only "directly after a letter"). Repro: `u:ab_c := { _r }` then `u:ab_c 7` gives 7 | al-07-reading (the names scene: "only the first letter, and only once") | none: the episode states the rule; no sample uses a later letter. Lint landed in X_eTaL 2dd88be0 (step 232, in the pin since bcdd3530): `xetal lint` warns `underline-not-first` and `--fix` moves the underline; the lexer refusal is X_eTaL step 233, recheck when it lands. This repository has no such name (checked at bcdd3530) |
| landed | bug | A code string standing alone was not parsed: `t_ally c"1 + (2"` ran and gave 6, though a code string is declared to hold X_eTaL (ST5). Landed in X_eTaL step 227 (a08bda1c): every code string is lexed and parsed before any macro runs, the error placed inside the string; pinned at d943de14 on 2026-11-28 | al-07-reading (the strings scene says a code string is checked before the program runs) | none now |
| open | feature | A reduce along the last axis whatever the rank: `'+ r_/_2 x` is `error[axis]` when `x` is a vector, so a function written for a vector of frames (a matrix of comparisons, reduced along axis 2) fails for one frame (`'+ r_/_2 5 '>= t_able 90 240 300`: axis 2 does not exist in an argument of rank 1) | Timeline (`l:s_cene`: one frame or many) | `e_ach` over the frames, each reduced as a vector |

## At the next pin move

Changes in X_eTaL after the pin that this repository must take up in
the commit that moves `XETAL_COMMIT` past them, with the gate re-run
at the new pin.

- **The Combinators birds read in Smullyan's order** (X_eTaL step 270,
  merged as 777a1e71; decision CB6, design D241; breaking). A bird
  whose call writes two or more functions as operands now takes them
  as written: `'x 'y c:B_ z` is B x y z, x (y z), as `c_ompose` and
  `[x y]`. Changed: B, B1, B2, B3, D2, Eh, G, Q, S, Phi, Psi; the
  others (I, K, T, W, W1, C, F, R, V, O, Y, the starred birds) and the
  macro `c:B_<` are unchanged. Here one line uses a changed bird:
  al-10-pipelines' psi scene, `"hello" 't_ally '= c:P_si "world"`
  (`lesson.mjs` line 68 and `lesson.json`), which at the new X_eTaL
  is `error[type-mismatch]`. Write it `"hello" '= 't_ally c:P_si
  "world"` (Psi x y z w = x (y z) (y w): x is the join `'=`, y the
  function `'t_ally`); the result stays 1, checked at 777a1e71, and
  the narration needs no change. The published video
  shows the old spelling: its YouTube description carries an erratum.

## Not asks

Properties of the language this work lives with:

- Int and Float do not mix (`error[type-mismatch]`): a function that
  takes seconds or a frame rate as either converts with `f_loat`.
- There is no rounding built-in; to the nearest, a half up, is
  `f_loor 0.5 + x`.
