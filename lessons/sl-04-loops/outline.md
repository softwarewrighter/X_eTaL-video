# Stack Languages, episode 4: Loops and Recursion

The outline of the video, for its blog post. About 5 minutes. Every
Forth line below was run when the lesson was written, and its output is
what that Forth printed: COR24 Forth (sw-embed/sw-cor24-forth, the
forth-from-forth kernel, commit 0f89bc3) unless marked. COR24 Forth and
Forthlet lack `LEAVE`, so it runs on Reva (reva-fork, commit 04c13ef),
which spells it `leave`. None of the three has `+LOOP`; a `BEGIN WHILE
REPEAT` loop does the same. Like `IF`, the loop words work only inside
a definition. The series plan is docs/stack-languages-video-series-plan.md.

## The words of this episode

`BEGIN UNTIL WHILE REPEAT AGAIN DO LOOP +LOOP ?DO I J LEAVE UNLOOP
RECURSE`

## Outline

1. **BEGIN UNTIL.** The loop runs its body, then `UNTIL` takes a flag:
   false goes around again, true ends the loop. A countdown:
   ```
   : COUNTDOWN ( n -- ) BEGIN DUP . 1- DUP 0= UNTIL DROP ;      ok
   5 COUNTDOWN      5 4 3 2 1  ok
   ```
2. **BEGIN WHILE REPEAT.** The test in the middle: `WHILE` takes a
   flag, true runs the rest and `REPEAT` goes back to `BEGIN`, false
   leaves the loop. The greatest common divisor, by Euclid:
   ```
   : GCD ( a b -- gcd ) BEGIN DUP WHILE TUCK MOD REPEAT DROP ;      ok
   48 18 GCD .      6  ok
   ```
3. **The stack of GCD.** A pass at a time: `48 18`, `18 12`, `12 6`,
   `6 0`; the zero ends the loop, `DROP` leaves 6.
4. **DO LOOP and I.** `DO` takes a limit and a start from the stack;
   `I` is the index; the loop stops before the limit. A table of
   squares:
   ```
   : SQUARES ( n -- ) 1+ 1 DO I DUP * . LOOP ;      ok
   5 SQUARES      1 4 9 16 25  ok
   ```
5. **Steps.** Standard Forth has `+LOOP`, which adds a step to the
   index. None of the three Forths has it; `BEGIN WHILE REPEAT` does
   the same:
   ```
   : EVENS ( -- ) 0 BEGIN DUP 10 < WHILE DUP . 2 + REPEAT DROP ;      ok
   EVENS      0 2 4 6 8  ok
   ```
6. **?DO.** `DO` always runs its body at least once; `?DO` skips the
   loop when the limit and the start are equal:
   ```
   : NONE ( -- ) 0 0 ?DO I . LOOP ;      ok
   NONE       ok
   ```
7. **Nested loops and J.** In an inner loop, `J` is the index of the
   outer one. A multiplication table:
   ```
   : TABLE ( -- ) 4 1 DO 4 1 DO I J * . LOOP CR LOOP ;      ok
   TABLE
   1 2 3
   2 4 6
   3 6 9
    ok
   ```
8. **Leaving early.** `LEAVE` ends a loop at once (on Reva, `leave`);
   `UNLOOP` drops the loop's index and limit before `EXIT` leaves the
   whole word:
   ```
   \ on Reva
   : l 10 0 do i dup . 4 = if leave then loop ;  l      0 1 2 3 4
   : FIND5 ( -- ) 10 0 DO I 5 = IF I . UNLOOP EXIT THEN LOOP ;      ok
   FIND5      5  ok
   ```
   The index and limit live on a second stack, the return stack
   (episode 7).
9. **RECURSE.** A word can call itself with `RECURSE`. The factorial:
   ```
   : FACT ( n -- n! ) DUP 1 > IF DUP 1- RECURSE * THEN ;      ok
   5 FACT .      120  ok
   ```
10. **The sum of 1 to n, three ways.** A loop, recursion, and Gauss's
    formula:
    ```
    : SUMN ( n -- sum ) 0 SWAP 1+ 1 DO I + LOOP ;      ok
    : SUMR ( n -- sum ) DUP IF DUP 1- RECURSE + THEN ;      ok
    : SUMF ( n -- sum ) DUP 1+ * 2 / ;      ok
    100 SUMN .  100 SUMR .  100 SUMF .      5050 5050 5050  ok
    ```
11. **A loop must balance.** Each pass must leave the stack as the loop
    expects; Forth does not check it, as with the two ways of `IF`
    (episode 3).
12. **AGAIN.** `BEGIN AGAIN` never ends; `SEE` shows a branch back:
    ```
    : FOREVER BEGIN AGAIN ;      ok
    SEE FOREVER      BRANCH -3 ;
    ```
    The interpreter that reads each line is such a loop.

## Exercise

Define `COLLATZ ( n -- steps )`: while n is over 1, halve it when even,
or make it 3n + 1 when odd, counting the steps. `6 COLLATZ .` should
print 8.

## Next time

Memory and data: `VARIABLE CONSTANT ! @ +! HERE , ALLOT CREATE`.
