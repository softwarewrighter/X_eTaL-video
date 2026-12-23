# Stack Languages, episode 3: Flags and Decisions

The outline of the video, for its blog post. About 5 minutes. Every
Forth line below was run when the lesson was written, and its output is
what that Forth printed: COR24 Forth (sw-embed/sw-cor24-forth, the
forth-from-forth kernel, commit 0f89bc3) unless marked. `U<` runs on
Reva (reva-fork, commit bc90546), which spells it `u<`: COR24 Forth and
Forthlet lack it. COR24 Forth and Forthlet lack `TRUE` and `FALSE`, so
they are defined here; Reva has `true` and `false`. `."` runs on
Forthlet (sw-vibe-coding/forthlet, commit df1bfc1), as COR24 Forth lacks
it. The series plan is docs/stack-languages-video-series-plan.md.

## The words of this episode

`= <> < > 0= 0< U< TRUE FALSE AND OR XOR INVERT IF ELSE THEN`

## Outline

1. **A flag.** Three four less than asks, is three less than four. Three goes on, then four. Less than takes both, and leaves a flag. It is true, minus one. Four three less than is false, zero.
2. **True is all ones.** Minus one is a number with every bit set, and false has every bit clear. Forth seventy nine used one for true. Forth eighty three changed it to minus one. ANS Forth kept it, and named the two values TRUE and FALSE.
3. **Comparisons.** Each comparison takes two numbers and leaves a flag. Equals, not equal, less than, and greater than. Two more test a single number. 0= asks, is it zero. And 0< asks, is it negative.
   ```
   3 4 < .      -1  ok
   4 3 < .      0  ok
   3 3 = .      -1  ok
   3 4 <> .      -1  ok
   3 4 > .      0  ok
   0 0= .  5 0= .      -1 0  ok
   -5 0< .  5 0< .      -1 0  ok
   ```
4. **Unsigned.** Minus one is less than one. But read as an unsigned number, minus one is the largest there is. U< compares that way. COR24 Forth and Forthlet do not have it, so here it runs on Reva, in lower case.
   ```
   -1 1 < .      -1  ok
   \ on Reva
   -1 1 u< .      0
   1 -1 u< .      -1
   ```
5. **TRUE and FALSE.** Standard Forth names the two flags TRUE and FALSE. COR24 Forth does not have them, but two short definitions make them. Reva has them, in lower case.
   ```
   : TRUE -1 ;      ok
   : FALSE 0 ;      ok
   TRUE . FALSE .      -1 0  ok
   \ on Reva
   true . false .      -1 0
   ```
6. **AND, OR, XOR, INVERT.** AND, OR, XOR, and INVERT work on bits. Twelve is one one zero zero, and ten is one zero one zero. AND keeps the bits set in both, eight. OR keeps the bits set in either, fourteen. XOR keeps the bits that differ, six.
   ```
   \ 12 is 1100, 10 is 1010
   12 10 AND .      8  ok
   12 10 OR .      14  ok
   12 10 XOR .      6  ok
   ```
7. **Combining flags.** Since true is all ones, the same words combine flags. Three less than four, AND five less than six, is true. And INVERT turns true into false, and false into true.
   ```
   3 4 < 5 6 < AND .      -1  ok
   -1 0 AND .      0  ok
   0 -1 OR .      -1  ok
   TRUE INVERT .      0  ok
   0 INVERT .      -1  ok
   ```
8. **IF THEN.** IF takes a flag. When it is true, the words up to THEN run. When it is false, they are skipped. IF works only inside a definition. Question neg prints negative, for a negative number. This runs on Forthlet, which has dot quote, to print text.
   ```
   \ on Forthlet
   : ?NEG ( n -- ) 0< IF ." negative" THEN ;
   -5 ?NEG      negative
   5 ?NEG
   ```
9. **ABS with IF.** Here is ABS, the absolute value, written with IF. Duplicate the number, and test it with 0<. If it is negative, negate it.
   ```
   : ABS ( n -- u ) DUP 0< IF NEGATE THEN ;      ok
   -7 ABS .      7  ok
   7 ABS .      7  ok
   ```
10. **Its stack.** Minus seven goes on. DUP copies it. 0< leaves true, minus one. IF takes the flag. NEGATE makes seven. And THEN ends the choice. For seven, the flag is false, and IF skips to THEN.
11. **IF ELSE THEN.** With ELSE, one of two ways runs. Big question prints Y for a number over a hundred, and N otherwise. EMIT prints a character by its code, eighty nine for Y. Each way leaves one code on the stack, and EMIT takes it. So BIG? as a whole leaves nothing, as its stack effect says.
   ```
   : BIG? ( n -- ) 100 > IF 89 ELSE 78 THEN EMIT ;      ok
   500 BIG?      Y ok
   5 BIG?      N ok
   ```
12. **MAX with IF.** MAX copies the pair, and compares them. If the first is less, swap them. Last, drop the top. The larger one remains.
   ```
   : MAX ( a b -- max ) 2DUP < IF SWAP THEN DROP ;      ok
   3 8 MAX .      8  ok
   8 3 MAX .      8  ok
   ```
13. **Flags as numbers.** A flag is a number, so it works in arithmetic. AND with a flag keeps a value, or makes it zero. And NEGATE turns true into one, for counting.
   ```
   5 3 > 10 AND .      10  ok
   5 7 > 10 AND .      0  ok
   3 4 < NEGATE .      1  ok
   ```
14. **A sign word.** SIGNUM leaves minus one, zero, or one, for the sign of a number. One IF can sit inside another. Each IF has its own THEN.
   ```
   : SIGNUM ( n -- -1|0|1 ) DUP 0< IF DROP -1 ELSE 0= IF 0 ELSE 1 THEN THEN ;      ok
   -9 SIGNUM .  0 SIGNUM .  9 SIGNUM .      -1 0 1  ok
   ```
15. **SEE THEN.** IF, ELSE, and THEN are Forth words too. They run while a definition is compiled, and build a branch, a jump. SEE shows their Forth. How they work comes in a later episode.
   ```
   SEE THEN      HERE @ OVER - SWAP ! ;   ok
   SEE ELSE      LIT BRANCH , HERE @ LIT 0 , SWAP HERE @ OVER - SWAP ! ;   ok
   ```
16. **Try it.** Try it on the COR24 Forth page (https://sw-embed.github.io/web-sw-cor24-forth/): `: ABS DUP 0< IF NEGATE THEN ;` answers `ok`, and `-7 ABS .` prints `7  ok`.

## Exercise

Define `CLAMP ( n lo hi -- n' )`, which keeps n between lo and hi, and
try `15 0 10 CLAMP .` (it should print 10).

## Next time

Loops and recursion: `BEGIN UNTIL WHILE REPEAT DO LOOP RECURSE`.
