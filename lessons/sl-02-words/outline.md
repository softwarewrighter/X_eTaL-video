# Stack Languages, episode 2: Words

The outline of the video, for its blog post. About 5 and a half
minutes. Every Forth line below was run when the lesson was written,
and its output is what that Forth printed. Most run on COR24 Forth
(sw-embed/sw-cor24-forth, the forth-from-forth kernel, commit 0f89bc3,
in the COR24 emulator). Four run on Forthlet (sw-vibe-coding/forthlet,
commit df1bfc1): `2SWAP` and `2OVER`, which COR24 Forth at that commit
returns in a different order, and `2*` and `2/`, which it does not
have. COR24 Forth is shown as it is; it is not being changed now. The
series plan is docs/stack-languages-video-series-plan.md.

## The words of this episode

`: ; ( \ WORDS SEE ROT NIP TUCK PICK ?DUP 2DUP 2DROP 2SWAP 2OVER
1+ 1- 2* 2/ NEGATE ABS MAX MIN /MOD`

## Outline

1. **Last time.** A stack, postfix, and the first words: `+ - * / MOD
   . .S DUP DROP SWAP OVER`. Today, words: listing them and defining
   new ones.
2. **The dictionary.** Forth keeps its words in a dictionary. `WORDS`
   lists them, the newest first. In Forth everything is a word, even
   `:` and `IF`. A word it does not know gets a question mark:
   ```
   FOO              ?  ok
   ```
3. **A new word.** A colon starts a definition: its name, then the
   words it runs. A semicolon ends it. The new word is used like any
   other:
   ```
   : SQUARE DUP * ;      ok
   5 SQUARE .        25  ok
   ```
   After it, `WORDS` lists `SQUARE` first.
4. **Comments and stack effects.** `( n -- n*n )` is a comment, by
   custom the stack effect: what the word takes and what it leaves.
   A backslash comments to the end of the line.
   ```
   : SQUARE ( n -- n*n ) DUP * ;      ok
   6 SQUARE .        36  ok
   ```
5. **SEE.** `SEE` shows what a word was compiled from:
   ```
   SEE SQUARE        DUP * ;
   SEE IF            LIT 0BRANCH , HERE @ LIT 0 , ;
   ```
   `IF` is itself a Forth word, defined in Forth.
6. **ROT, NIP, TUCK.** Three words that move the top three items
   (a stack picture each):
   ```
   1 2 3 ROT .S      <3 >2 3 1  ok
   1 2 NIP .S        <1 >2  ok
   1 2 TUCK .S       <3 >2 1 2  ok
   ```
   `ROT` brings the third item to the top, `NIP` drops the second,
   `TUCK` copies the top under the second.
7. **PICK and ?DUP.** `PICK` copies the item n down (0 is the top);
   `?DUP` copies the top only when it is not zero:
   ```
   10 20 30 2 PICK .S    <4 >10 20 30 10  ok
   5 ?DUP .S             <2 >5 5  ok
   0 ?DUP .S             <1 >0  ok
   ```
8. **Pairs.** The 2 words treat two items as one:
   ```
   1 2 2DUP .S           <4 >1 2 1 2  ok
   1 2 3 4 2DROP .S      <2 >1 2  ok
   \ on Forthlet
   1 2 3 4 2SWAP .S      <4 >3 4 1 2
   1 2 3 4 2OVER .S      <6 >1 2 3 4 1 2
   ```
9. **Small arithmetic.** Short words for common steps:
   ```
   5 1+ .  5 1- .        6 4  ok
   5 NEGATE .  -7 ABS .  -5 7  ok
   3 8 MAX .  3 8 MIN .  8 3  ok
   17 5 /MOD .S          <2 >2 3  ok
   \ on Forthlet
   5 2* .  9 2/ .        10 4
   ```
   `/MOD` leaves the remainder, then the quotient on top.
10. **Factoring.** Short words built from short words:
    ```
    : CUBE DUP SQUARE * ;      ok
    3 CUBE .              27  ok
    ```
    The Forth idiom: many small definitions, each keeping only two or
    three items on the stack.
11. **A word as a formula.** The sum of two squares:
    ```
    : SUMSQ ( a b -- a*a+b*b ) SQUARE SWAP SQUARE + ;
    3 4 SUMSQ .          25  ok
    ```
    Its stack, a word at a time: `3`, `3 4`, `3 16`, `16 3`, `16 9`,
    `25`.
12. **Redefining.** A new definition of a name hides the old one, and
    words defined before it keep the old one:
    ```
    : SQUARE DUP + ;      ok
    3 SQUARE .            6  ok
    3 CUBE .              27  ok
    ```
13. **Fixing a word.** Define it again, correctly; the newest
    definition wins, and the wrong one stays in the dictionary, hidden:
    ```
    : SQUARE DUP + ;      ok
    : SQUARE DUP * ;      ok
    3 SQUARE .            9  ok
    ```
    Standard Forth can also remove words: `FORGET SQUARE` (Forth-79
    and Forth-83; obsolescent in Forth 2012) removes the newest SQUARE
    and everything defined after it, and `MARKER name` (since 1994)
    makes a word that removes everything defined after it. Neither
    COR24 Forth nor Forthlet has them. Reva has `hide`, which makes
    the newest definition invisible, so the old one is found again
    (shown in section 2). The best habit: keep words in a file, fix
    the file, and load it again from a fresh start.
14. **Interpreting and compiling.** The same words run at once, or,
    between a colon and a semicolon, are compiled to run later:
    ```
    2 3 + .               5  ok
    : FIVE 2 3 + ;        ok
    FIVE .                5  ok
    SEE FIVE              LIT 2 LIT 3 + ;
    ```
15. **In the browser.** Defining `SQUARE` on the live page
    (https://sw-embed.github.io/web-sw-cor24-forth/) and using it.

## Exercise

Define `AVERAGE ( a b -- n )`, the average of two numbers, and try
`4 10 AVERAGE .` (it should print 7).

## Next time

Flags and decisions: comparisons, true and false, `IF ELSE THEN`.
