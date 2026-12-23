# Stack Languages, episode 1: What Is a Stack Language?

The outline of the video, for its blog post. About 5 minutes. Every
Forth line below was run on COR24 Forth (sw-embed/sw-cor24-forth, the
forth-from-forth kernel, commit 0f89bc3, in the COR24 emulator), and
its output is what that Forth printed. The series plan is
docs/stack-languages-video-series-plan.md.

## The words of this episode

`+ - * / MOD . .S DUP DROP SWAP OVER`

## Outline

1. **A stack.** A pile of values: a value goes on at the top, and comes
   off at the top. The last one on is the first one off.
2. **Infix and postfix.** Most languages write `3 + 4`, the operator
   between its operands (infix). A stack language writes `3 4 +`, the
   operator after them (postfix), also called reverse Polish notation:
   Polish notation, from a Polish logician in the 1920s, puts the
   operator first; reverse Polish puts it last.
3. **Three four plus dot, a word at a time.** `3` goes on the stack.
   `4` goes on top of it. `+` takes the top two, adds them, and puts back
   7. `.` takes the 7 and prints it. (A stack picture for each step.)
4. **In Forth.** `3 4 + .` prints `7  ok`: the result, then ok, ready
   for the next line.
5. **No parentheses.** `(2 + 3) * 4` is `2 3 + 4 *`, and
   `2 + 3 * 4` is `2 3 4 * +`:
   ```
   2 3 + 4 * .      20  ok
   2 3 4 * + .      14  ok
   ```
   The order of the words is the order of the work.
6. **Order matters.** The second operand is the top of the stack:
   ```
   10 3 - .         7  ok
   7 2 / .          3  ok
   7 2 MOD .        1  ok
   ```
7. **Seeing the stack.** `.S` shows the stack without changing it: the
   depth, then the items, the top on the right.
   ```
   1 2 3 .S         <3 >1 2 3  ok
   ```
8. **DUP, DROP, SWAP, OVER.** The words that rearrange the stack:
   ```
   5 DUP .S         <2 >5 5  ok
   1 2 DROP .S      <1 >1  ok
   1 2 SWAP .S      <2 >2 1  ok
   1 2 OVER .S      <3 >1 2 1  ok
   5 DUP * .        25  ok
   ```
   `DUP` copies the top, `DROP` throws it away, `SWAP` trades the top
   two, `OVER` copies the second over the top. `5 DUP *` squares 5.
9. **Words and the stack.** Every Forth word takes its inputs from the
   stack and leaves its outputs there. Its stack effect says which:
   `+ ( a b -- sum )`, `DUP ( a -- a a )`, `SWAP ( a b -- b a )`.
   Values pass from word to word on the stack, with nothing between
   the words but spaces.
10. **Other stack languages.** Forth is not the only one: HP
    calculators with reverse Polish entry; PostScript, the page
    language of printers; dc, the Unix desk calculator; Joy and Factor;
    Uiua, a stack language with arrays, from the APL family; and the
    stack machines under Java bytecode and WebAssembly.
11. **Forth, 1968.** Chuck Moore wrote the first FORTH at Mohasco
    Industries, on an IBM 1130, in 1968. He meant it as fourth
    generation software, but the 1130 kept file names to five letters,
    so FOURTH became FORTH (Moore, "Forth - The Early Years",
    https://colorforth.github.io/HOPL.html).
12. **Forth from 1971.** Moore moved to the National Radio Astronomy
    Observatory in 1971, where Forth ran the 11-meter radio telescope at
    Kitt Peak, Arizona, on Honeywell computers and later a PDP-11.
    FORTH, Inc. followed (Moore, Elizabeth Rather and Edward Conklin),
    then the standards: Forth-79, Forth-83 and ANS Forth in 1994
    (Rather, Colburn and Moore, "The Evolution of Forth",
    https://www.forth.com/resources/forth-programming-language/).
13. **COR24 Forth.** COR24 is a 24-bit RISC CPU designed by MakerLisp,
    a soft CPU for an FPGA, with a Rust emulator. COR24 Forth is the
    author's Forth for it, the first of the three Forths of this
    series: COR24 Forth, reva-fork, and Forthlet.
14. **In the browser.** COR24 Forth runs in the browser, on the COR24
    emulator compiled to WebAssembly:
    https://sw-embed.github.io/web-sw-cor24-forth/ . Type `3 4 + .`,
    and it prints 7.

## Before the next episode

Write `(2 + 3) * (4 - 1)` in postfix, and run it in the browser
(`2 3 + 4 1 - * .` prints `15  ok`).

## Next time

Words: listing the words Forth knows, and defining new ones.

## Links

- COR24 Forth in the browser: https://sw-embed.github.io/web-sw-cor24-forth/
- COR24 Forth: https://github.com/sw-embed/sw-cor24-forth
- The Forth timeline: https://sw-embed.github.io/web-sw-cor24-forth/forth-timeline/
