# Asks for X_eTaL

Features this repository needs that X_eTaL does not have yet, and
bugs it uncovered. This repository does not change X_eTaL: each ask
is filed here (and taken to `../X_eTaL`), the library or lesson uses
the workaround noted below or waits, and the workaround is removed
when the ask lands in the pinned release (`XETAL_COMMIT`, now X_eTaL
530594b8, pinned 2026-12-17).

Each entry: status (open, filed, partly landed, landed, dropped), kind (feature, bug
or speed), where it is needed, why, a minimal repro or example, and
the workaround in use. The last section lists language properties
this work lives with that are not asks.

| Status | Kind | Ask | Needed by | Workaround |
| ------ | ---- | --- | --------- | ---------- |
| open | feature | In-memory `.xtln`: read a value from text, and write a value as text, with the checks of `[]X_GET` and `[]X_PUT` (proposed as X26, 2026-12-17). Today they work only on files. Wanted: something like `text []X_READ example` (the value, with the example's type, or `error[xtln-type]` naming what differs) and `[]X_SHOW value` (the canonical `.xtln` text). Then JSON (or TOML, YAML) to a typed value is three steps with no second type checker: the demos/xtln converters read it into the node table, write it as `.xtln` text, and `[]X_READ` checks it, the way `serde_json::from_str::<Config>` works in Rust. A library cannot do this generically: a function that takes any type cannot see that type when it runs (`error[xtln-type]`). Example: `("host", ""), ("port", 0)` as the example, the text `server := (("host", "h"), ("port", 9))` | al-17-tuples (episode 21 names typed JSON as the next step, in its serde scene); a later JSON library in X_eTaL-libraries | write the text to a file, then read it: `_ := r#"server := (("host", "h"), ("port", 9))"# []N_PUT "tmp.xtln"` and `("tmp.xtln", "server") []X_GET (("host", ""), ("port", 0))` gives `(("host", "h"), ("port", 9))` (checked at 530594b8) |
| landed | bug | Reading standard input from a pipe failed after the old pin: `printf "a\\n" \| xetal run f.xtl`, where f.xtl is `[]N_GET "/dev/stdin"`, gave `error[io]: []N_GET: /dev/stdin: Illegal seek (os error 29)` with the xetal installed on 2026-12-16 (newer than dec771ee); dec771ee printed `a`. A redirect (`< file`) worked, a pipe did not, and a program run by its `#!/usr/bin/env xetal` line uses the installed xetal (found 2026-12-17). Landed in X_eTaL dfa83942 (D254, ask V4), pinned at 530594b8 on 2026-12-17 | al-16-args-tool (head reads standard input when no file is given: `cat notes.txt \| xetal run head.xtl -2`, `seq 1000 \| ./head.xtl -3`) | none now; the lesson runs `./head.xtl` with the pinned xetal first on PATH |
| landed | feature | A lint for an applied group around a function name: `(r_ev)_ 1 2 3` and `('r_ev)_ 1 2 3` are a longer way to write `r_ev 1 2 3`, and no lint group reports them (all five enabled with -W, at 095b39d8); a fix would rewrite them as `r_ev 1 2 3`, as `redundant-lambda` rewrites `'{ x -> n_eg x }` as `'n_eg`. `(f)_ x` for a plain variable `f` is the way to apply a held function and is not affected (the author asked, 2026-12-04). Landed in X_eTaL 2c48b28b (D255, ask V5): the lint `needless-apply` (complexity, warn, with a fix); not yet in the pin (530594b8) | al-09-functions (the applying scene shows `(r_ev)_` as the long way round) | none: the episode calls it a longer way to write reverse |
| landed | bug | The underline belongs on a name's first letter only (the author, 2026-11-28), but a later letter was accepted: `u:ab_c := { _r }` ran, drawn with the b underlined. Landed in X_eTaL step 233 (d9d711ce, N2, D253; ask V1 in X_eTaL's ledger): `u:ab_c` is `error[bad-name]`, and the message gives the right spelling (`a_bc`). In the pin since 530594b8 (2026-12-17) | al-07-reading (the names scene: "only the first letter, and only once") | none: the episode states the rule; no sample uses a later letter (every program here read by the new lexer, 2026-12-16) |
| landed | bug | A code string standing alone was not parsed: `t_ally c"1 + (2"` ran and gave 6, though a code string is declared to hold X_eTaL (ST5). Landed in X_eTaL step 227 (a08bda1c): every code string is lexed and parsed before any macro runs, the error placed inside the string; pinned at d943de14 on 2026-11-28 | al-07-reading (the strings scene says a code string is checked before the program runs) | none now |
| landed | feature | A reduce along the last axis whatever the rank: `'+ r_/_2 x` is `error[axis]` when `x` is a vector, so a function written for a vector of frames (a matrix of comparisons, reduced along axis 2) fails for one frame (`'+ r_/_2 5 '>= t_able 90 240 300`: axis 2 does not exist in an argument of rank 1). Landed with no change to X_eTaL (2c48b28b, ask V3): the rank form reduces the last axis at any rank, `1 '{ '+ r_/ _r } r_ank x` (6 15 for `2 3 r_eshape r_ange 6`, 8 for `3 1 4`, checked at the pin), and the reference now shows it | Timeline (`l:s_cene`: one frame or many) | `e_ach` over the frames, each reduced as a vector (the rank form can replace it) |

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
