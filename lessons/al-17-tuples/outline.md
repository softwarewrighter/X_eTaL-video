# Episode 21: Tuples and Data Files in X_eTaL

Array Languages, episode 21 (plan row 17). Tuples: a pair, patterns
that take it apart, a function that gives two values, the type error
of a tuple used as an array, and a record of name-value pairs. Then
the same record in a `.xtln` data file (X_eTaL notation, data only):
shown by `xetal data`, imported with `d_ata<` and `f_ield<`, read
with a typed `[]X_GET`, and written by a small tool, `adduser.xtl`,
with `[]X_PUT`. It starts and ends as the episode 20 preview showed:
the pair `("port", 8080)`, and `settings.xtln` read by a program
(8080). No user-defined macros and no Rust extensions. Every output in
the video is what the pinned `xetal` prints: `lesson.mjs` runs each
step when it writes the lesson.

## Scenes

1. Title: Tuples and Data Files in X_eTaL. Values that belong
   together, and files that hold only data.
2. Last time: a command-line tool, `head` (episode 20). Today: tuples,
   and `.xtln` data files.
3. The plan: tuples (values of different types, together); a data
   file (its values and their types); a tool that opens the file and
   changes it.
4. A pair: `p := ("port", 8080)`. Values in parentheses, separated by
   commas. `xetal type` gives `p : (Char, Int)`: a text, then a whole
   number.
5. Take it apart: `(name, port) := p`. Each part keeps its own type,
   so `port + 1` is 8081.
6. Two values back: `u:s_pan := { x -> ('m_in r_/ x, 'm_ax r_/ x) }`
   gives the smallest and the largest as a pair, `(1, 9)` for
   `3 1 4 1 5 9 2 6`; `(lo, hi) := ...`, `hi - lo` is 8.
7. Its type: `u:s_pan : Num a => a -> (a, a)`, worked out, not
   written.
8. A tuple is not an array: `p + 1` does not run;
   `error[type-mismatch]: expected an array, found a tuple`.
9. A record: `server := (("host", "x.local"), ("port", 8080),
   ("tls", 1 = 0))`; the pattern `((_, host), (_, port), (_, tls)) :=
   server` takes out the values, `_` skipping each name: `x.local`,
   `8080`.
10. Its type is the shape: `((Char, Char), (Char, Int), (Char, Bool))`.
11. A data file: `settings.xtln` holds the server and a list of users,
    as X_eTaL values with comments. `xetal data settings.xtln` prints
    every value.
12. Its values: the users are a list of boxed texts (drawn as boxes).
13. Types and JSON: `xetal data --types` gives `users : Box Char` and
    the server's type; `xetal data --json` gives the same values as
    JSON, for any other program.
13a. Other formats: X_eTaL comes with a demonstration program,
    `demos/xtln/roundtrip.xtl` (with Json.xtl, Toml.xtl, Yaml.xtl,
    Xtln.xtl, Tree.xtl, about 1,350 lines written with built-ins only),
    that reads JSON, TOML, YAML or `.xtln` and writes all four. From
    `xetal data --json settings.xtln > settings.json`, the settings as
    TOML: `server = { host = "x.local", port = 8080, tls = false }`,
    `users = ["ada", "grace", "ken"]`.
13b. As YAML: the same values, written another way.
13c. Checked both ways: each form is read back and compared, all four
    `same`. But on the way the values have no types: each is text with
    its kind, in one node table (kind, parent, key, text), like
    `serde_json::Value`.
13d. A TOML list: `"settings.toml" []L_IST "users"` reads a list of
    texts from TOML directly (lists and tables of text only); 3.
13e. Compared with serde: in Rust, serde turns typed values into many
    formats and back. `.xtln` is typed both ways (`d_ata<`, `[]X_GET`,
    `[]X_PUT`); JSON, TOML and YAML convert, untyped, through the
    demonstration. Typed JSON (like `serde_json::from_str::<Config>`)
    is the next step, asked of X_eTaL: reading `.xtln` from text, not
    only from a file (docs/xetal-asks.md).
14. Bring it in: `"d:" d_ata< "settings.xtln"` imports the file with a
    prefix, as a library is; `"port" f_ield< "d:server"` is 8080;
    `t_ally d:users` is 3.
15. Read it, typed: `("settings.xtln", "users") []X_GET 0 r_eshape
    e_nclose ""` reads one entry while the program runs; the last
    argument is an example of the type expected (an empty list of
    texts). 3 users.
16. The wrong type: with `0` as the example, `[]X_GET` refuses:
    `error[xtln-type]: ... the file has type Box Char, the program
    reads Int`.
17. A tool that writes: `u:a_dd` wants exactly one name, gets the
    users typed, refuses a name already there (`[]P_ANIC`), and
    `[]X_PUT` writes the list back with the new name at the end.
18. Run it: `./adduser.xtl linus` prints `added linus`; the file now
    ends `users := "ada" "grace" "ken" "linus"`; the same again gives
    `error[panic]: adduser.xtl: already a user`, exit code 1.
19. Types: `file : Char`, `u:a_dd : Box Char -> Char`.
20. In short: tuples, patterns, records, `.xtln` files (`d_ata<`,
    `[]X_GET`, `[]X_PUT`, `xetal data`).
21. Next time: arrays of arrays: boxes, `d_isclose`, `e_ach`. The
    users as a list of boxes; `'[t_ally d_isclose] e_ach w` gives
    `3 5 3`.
22. Before the next episode: write `deluser.xtl NAME`, which removes a
    user, and refuses a name that is not there with a failing exit
    code.
23. Subscribe, and the close.

## Facts checked

- Each step (stages/01 to 09, 08-wrong) was run at the pinned X_eTaL
  (530594b8). Stage 04 exits 1 (`error[type-mismatch]`), 08-wrong
  exits 1 (`error[xtln-type]`), the second `./adduser.xtl linus`
  exits 1 (`error[panic]`); the others exit 0.
- The type error of `p + 1` is found before the program runs:
  nothing is printed before it.
- `xetal data --json` gives `"tls": false`; `xetal data` prints the
  same value as `0`.
- `[]X_GET` needs an example of the same shape as the entry: for a
  list of texts, `0 r_eshape e_nclose ""` (an empty list of boxed
  texts), not a single text.
- `f_ield<` works on a name imported with `d_ata<`, not on a local
  name.
- `[]X_PUT` rewrites the file in its canonical form: the comments stay,
  but the blank line between the two entries is dropped.
- The JSON, TOML and YAML converters are demonstration programs in
  X_eTaL (`demos/xtln/`), not a library; JSON has no `\u` escapes, TOML
  lacks dotted keys and multi-line strings, YAML is a subset. The round
  trip of `settings.json` gives `same` for all four (checked at 530594b8).
- `adduser.xtl`: `xetal lint` clean; runs as `./adduser.xtl` through
  its `#!` line.

## Links for the blog

- The finished tool:
  https://github.com/softwarewrighter/X_eTaL-video/blob/main/lessons/al-17-tuples/adduser.xtl
- Each step:
  https://github.com/softwarewrighter/X_eTaL-video/tree/main/lessons/al-17-tuples/stages
- The converters (X_eTaL demos/xtln):
  https://github.com/softwarewrighter/X_eTaL/tree/main/demos/xtln
- The data file:
  https://github.com/softwarewrighter/X_eTaL-video/blob/main/lessons/al-17-tuples/settings.xtln
- The next episode's example (boxes):
  https://github.com/softwarewrighter/X_eTaL-video/tree/main/lessons/al-17-tuples/next

To run it:

```bash
xetal data --types settings.xtln
./adduser.xtl linus
```
