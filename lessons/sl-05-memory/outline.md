# Stack Languages, episode 5: Memory and Data

The outline of the video, for its blog post. About 5 and a half
minutes. Every Forth line below was run when the lesson was written,
and its output is what that Forth printed: COR24 Forth
(sw-embed/sw-cor24-forth, the forth-from-forth kernel, commit 0f89bc3)
unless marked. COR24 Forth lacks `+! CELLS CELL+ FILL MOVE`, so the
episode defines the first three from smaller words, and runs `FILL`
and `MOVE` on Reva (reva-fork, commit 14e9ccb), which spells them in
lower case. `CREATE` runs on Forthlet (commit 50073ab). The series plan
is docs/stack-languages-video-series-plan.md.

## The words of this episode

`VARIABLE ! @ +! CONSTANT HERE , C, ALLOT CREATE CELLS CELL+ C@ C!
FILL MOVE`

## Outline

1. **VARIABLE, store and fetch.** `VARIABLE X` makes a word that
   leaves an address on the stack. `!` (store) takes a number and an
   address; `@` (fetch) takes an address and leaves the number there:
   ```
   VARIABLE X  X .      7118  ok
   5 X !  X @ .      5  ok
   ```
   The stack, a word at a time: `5`, `5 7118`, empty; `7118`, `5`.
2. **Plus store, a counter.** Standard Forth has `+!`, which adds a
   number to a variable. COR24 Forth does not, so it is defined from
   fetch and store:
   ```
   : +! ( n a -- ) DUP @ ROT + SWAP ! ;      ok
   VARIABLE HITS  0 HITS !      ok
   1 HITS +!  1 HITS +!  HITS @ .      2  ok
   ```
3. **CONSTANT.** A name for a number that does not change; it leaves
   the number itself, not an address:
   ```
   365 CONSTANT DAYS  DAYS .      365  ok
   DAYS 7 / .      52  ok
   ```
4. **HERE, comma, ALLOT.** The dictionary is memory, and it grows.
   Standard `HERE` leaves the next free address. In COR24 Forth,
   `HERE` is the variable that holds it, so `HERE @` leaves it. Comma
   adds a cell (three bytes here), `C,` one byte, `ALLOT` any number
   of bytes:
   ```
   HERE @ .      7098  ok
   7 , HERE @ .      7101  ok
   65 C, HERE @ .      7102  ok
   10 ALLOT HERE @ .      7112  ok
   ```
5. **CREATE.** Standard `CREATE` makes a word that leaves the address
   of what follows it: a named place in memory, filled with comma.
   On Forthlet:
   ```
   CREATE X 3 , 4 , X CELL+ @ .      4
   ```
   In COR24 Forth, `CREATE` makes only the bare header of a word, and
   `VARIABLE` is built from it (`SEE VARIABLE` shows `CREATE` first). So
   in COR24 Forth an array is a variable with more memory allotted.
6. **CELLS and CELL+.** A cell is one stack item: three bytes on
   COR24, a 24-bit CPU, four on Forthlet and Reva (`2 CELLS .` gives
   8 on Forthlet). COR24 Forth lacks both words, so:
   ```
   : CELLS ( n -- n*3 ) 3 * ;      ok
   : CELL+ ( a -- a+3 ) 3 + ;      ok
   2 CELLS .      6  ok
   100 CELL+ .      103  ok
   ```
7. **C@ and C!, bytes.** The same as fetch and store, a byte at a
   time:
   ```
   VARIABLE W  65 W C!  66 W 1+ C!      ok
   W C@ .  W 1+ C@ .      65 66  ok
   W C@ EMIT  W 1+ C@ EMIT      AB ok
   ```
8. **FILL and MOVE.** `FILL` sets a stretch of bytes to one value,
   `MOVE` copies a stretch. On Reva:
   ```
   create buf 8 allot  buf 8 42 fill  buf 8 type      ********
   create a 1 , 2 , 3 ,  create b 3 cells allot
   a b 3 cells move  b 2 cells + @ .      3
   ```
9. **Idiom, an array word.** Room for three cells, and a word that
   turns an index into an address:
   ```
   : CELLS ( n -- n*3 ) 3 * ;      ok
   VARIABLE DATA  2 CELLS ALLOT      ok
   : TH ( i a -- a' ) SWAP CELLS + ;      ok
   10 0 DATA TH !  20 1 DATA TH !  30 2 DATA TH !      ok
   1 DATA TH @ .      20  ok
   ```
   `VARIABLE` gives the first cell, `ALLOT` the other two.
10. **Idiom, few variables.** The stack first: a word takes its
    inputs and leaves its results there. A variable is for state that
    lasts between words, such as a counter or a setting.

## In short

`VARIABLE` names an address, fetch and store read and write it,
`CONSTANT` names a number, `HERE`, comma and `ALLOT` grow the
dictionary, and an array is an address plus an index times the cell
size.

## The exercise

Define `SUM ( a n -- sum )`, which adds the first n cells of an
array. With the array above, `DATA 3 SUM .` should print `60`.

## Next time

Text and numbers: `EMIT CR TYPE ." S"`, number bases, and formatted
output.
