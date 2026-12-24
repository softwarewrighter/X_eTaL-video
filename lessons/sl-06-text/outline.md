# Stack Languages, episode 6: Text and Numbers

The outline of the video, for its blog post. About 6 minutes. Every
Forth line below was run when the outline was written, and its output
is what that Forth printed: COR24 Forth (sw-embed/sw-cor24-forth, the
forth-from-forth kernel, as in episode 5) unless marked. COR24 Forth
has `EMIT CR SPACE BASE HEX DECIMAL`, but no strings (`." S" TYPE`),
no `SPACES` or `BL`, and no pictured numbers (`<# # #S HOLD SIGN #>`)
or `.R`. So the episode defines `SPACES`, `BL`, `TYPE`, the pictured
number words and `.R` from smaller words, and shows the string words
on Forthlet, which has them. None of the three Forths of the series
has `U.`, so it is named, not run. The series plan is
docs/stack-languages-video-series-plan.md.

## The words of this episode

`EMIT CR SPACE SPACES BL TYPE ." S" CHAR [CHAR] COUNT BASE HEX
DECIMAL <# # #S HOLD SIGN #> .R`

## Outline

1. **EMIT, CR, SPACE.** `EMIT` takes a number and prints it as a
   character; `CR` starts a new line; `SPACE` prints one space:
   ```
   65 EMIT CR 66 EMIT
   A
   B ok
   ```
2. **SPACES and BL, defined.** COR24 Forth has neither. `BL` is the
   number of a space, thirty two; `SPACES` prints that many, with the
   `?DO` loop of episode 4:
   ```
   : BL 32 ;      ok
   BL .      32  ok
   : SPACES ( n -- ) 0 ?DO SPACE LOOP ;      ok
   65 EMIT 3 SPACES 66 EMIT      A   B ok
   ```
3. **Strings: `."`, `S"` and TYPE.** On Forthlet. `."` prints the text
   up to the next quote. `S"` leaves the string on the stack as two
   items, its address and its length, and `TYPE` prints them:
   ```
   : GREET ( -- ) ." Hello, Forth" CR ; GREET      Hello, Forth
   S" stack" . .      5 6950
   S" stack" TYPE      stack
   ```
   A string is an address and a length: two numbers, like everything
   on the stack.
4. **TYPE, defined.** For COR24 Forth, `TYPE` is a loop over the bytes
   with `C@` (episode 5) and `EMIT`:
   ```
   : TYPE ( a n -- ) 0 ?DO DUP C@ EMIT 1+ LOOP DROP ;      ok
   ```
5. **CHAR, [CHAR] and COUNT.** On Forthlet. `CHAR A` leaves the number
   of the letter A; inside a definition it is `[CHAR]`. `COUNT` turns a
   counted string (its length in its first byte) into an address and a
   length:
   ```
   CHAR A .      65
   : A? ( c -- f ) [CHAR] A = ; 65 A? .      -1
   CREATE HI 2 C, 104 C, 105 C,  HI COUNT TYPE      hi
   ```
6. **BASE, HEX, DECIMAL.** `BASE` is a variable: the number base for
   reading and printing. `HEX` sets it to sixteen, `DECIMAL` to ten,
   and any base can be stored:
   ```
   BASE @ .      10  ok
   DECIMAL 255 HEX . DECIMAL      FF  ok
   2 BASE ! 5 . DECIMAL      101  ok
   ```
7. **Pictured numbers, defined.** Standard Forth builds a number's
   text from the right, a digit at a time, into a buffer: `<#` starts,
   `#` adds one digit, `#S` adds the rest, `HOLD` adds any character,
   `SIGN` adds a minus sign for a negative number, and `#>` leaves the
   text as an address and a length for `TYPE`. Standard Forth works on
   double numbers here; these take a single cell. For COR24 Forth:
   ```
   VARIABLE BUF  30 ALLOT  VARIABLE HLD  BUF .      7231  ok
   : <# ( n -- n ) BUF 30 + HLD ! ;      ok
   : HOLD ( c -- ) HLD @ 1- DUP HLD ! C! ;      ok
   : # ( n -- n/base ) BASE @ /MOD SWAP DUP 9 > IF 7 + THEN 48 + HOLD ;      ok
   : #S ( n -- 0 ) BEGIN # DUP 0= UNTIL ;      ok
   : #> ( n -- a len ) DROP HLD @ BUF 30 + OVER - ;      ok
   : SIGN ( n -- ) 0< IF 45 HOLD THEN ;      ok
   ```
   `#` divides by the base: the remainder becomes a digit (`48` is the
   character 0, and `7 +` skips to A for digits over nine), and the
   quotient stays on the stack for the next digit.
8. **Pictured numbers, used.** A time, a sign, leading zeros, and hex:
   ```
   1205 <# # # 58 HOLD #S #> TYPE      12:05 ok
   -42 DUP ABS <# #S SWAP SIGN #> TYPE      -42 ok
   7 <# # # #> TYPE      07 ok
   255 HEX <# #S #> TYPE DECIMAL      FF ok
   ```
   `58` is the colon. The stack, for the time: `1205`, then `120` with
   `5` held, `12` with `05` held, the colon held, then `0` with `12:05`
   held; `#>` leaves its address and length.
9. **.R, defined.** `.R` prints a number right aligned in a field of a
   given width, built from the pictured number words and `SPACES`:
   ```
   : .R ( n w -- ) SWAP <# #S #> ROT OVER - SPACES TYPE ;      ok
   42 5 .R         42 ok
   ```
10. **Idiom: a number table, aligned.** Squares and cubes in columns:
    ```
    : ROW ( n -- ) DUP 4 .R DUP DUP * 6 .R DUP DUP * * 8 .R CR ;      ok
    : TABLE ( n -- ) 1+ 1 DO I ROW LOOP ;      ok
    5 TABLE
       1     1       1
       2     4       8
       3     9      27
       4    16      64
       5    25     125
     ok
    ```
11. **Which Forth.** COR24 Forth is small: it has `EMIT`, `CR`, `SPACE`
    and `BASE`, and everything else here was built from them in a few
    lines. Forthlet has the string words. Reva has `spaces`, `.r` and
    the string words in lower case. Standard Forth also has `U.`,
    which prints a number as unsigned; none of the three has it.

## Next time

Inside a Forth: the return stack (`>R R> R@`), `EXECUTE`, tick, and
`EXIT`.

## The exercise

Define `BIN ( n -- )`, which prints a number in binary and leaves
`BASE` as it was: `10 BIN` should print `1010`.

## Links

- COR24 Forth in your browser: https://sw-embed.github.io/web-sw-cor24-forth/
- COR24 Forth: https://github.com/sw-embed/sw-cor24-forth
- The browser page: https://github.com/sw-embed/web-sw-cor24-forth
- Episode 5, Memory and Data: https://youtu.be/gguaE702F9M
