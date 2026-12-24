# Stack Languages: video series plan

A second tutorial series beside Array Languages (the author,
2026-12-19), its own section on the live page, "Stack Languages:
episode N" on its title cards. Built with this repository's pipeline
(lessons, X_eTaL timing, Remotion, velvetvoice). 5 to 6 minutes an
episode. Array Languages pauses after episode 23 and resumes in 2027
with strings and glyphs.

Three sections: COR24 Forth (sw-embed/sw-cor24-forth,
sw-embed/web-sw-cor24-forth), Reva and reva-fork
(softwarewrighter/reva-fork), and Forthlet (sw-vibe-coding/forthlet).
Facts come from those repositories' docs; Tuplet, tuplet-rs and
DiscoveryOne only as Forthlet's docs describe them (the author,
2026-12-19). Every Forth example shown is run, as the X_eTaL ones are.

## Rules for the series (the author, 2026-12-19)

1. It is about stacks: every episode shows the stack at work, in Forth
   (or Tuplet) code run on screen, and a stack picture where it helps.
2. No repeats: a concept is shown in detail the first time, then only
   named in passing, unless it has changed (a word moved from
   assembler to Forth is shown again, because it changed).
3. The advanced Forthlet macros are shown through the Forth they
   produce: the words defined, and what happens at run time.
4. CoSy is CoSy.zip from cosy.com, a user of Reva (and potentially of
   reva-fork), mentioned, not featured.
5. Reva's graphics are IUP and CD (Tecgraf's CanvasDraw).

## Facts checked

- Forth: the first FORTH was written by Chuck Moore at Mohasco
  Industries on an IBM 1130 in 1968; the name is FOURTH cut to the 1130's
  five-letter file names (Moore, "Forth - The Early Years",
  https://colorforth.github.io/HOPL.html; Rather, Colburn and Moore,
  "The Evolution of Forth", HOPL II,
  https://www.forth.com/resources/forth-programming-language/). Moore
  moved to the National Radio Astronomy Observatory in 1971: Forth ran
  there on a Honeywell 316 and a DDP-116 (later a PDP-11), controlling
  the 11-meter (36-foot) radio telescope at Kitt Peak. No source puts an
  IBM 1130 at an observatory. FORTH, Inc. (Moore, Elizabeth Rather,
  Edward Conklin): 1971 in one place of the HOPL II paper, after 1973 in
  another, so no year is narrated.
- Other stack languages, named in passing in episode 1 (each date to
  check before it is narrated): HP's RPN calculators and RPL,
  PostScript, the Unix desk calculator dc, Joy and Factor
  (concatenative), Uiua (a stack-based array language derived from APL,
  https://aplwiki.com/wiki/Uiua), and the stack machines under Java
  bytecode, WebAssembly and .NET.

## The classic Forth words

The standard words (Forth 2012, https://forth-standard.org/): CORE is
133 words, CORE EXT 49 more. What each of the author's Forths has
(counted 2026-12-19 from each one's `WORDS`, and for Reva also by
trying each word, as Reva's `words` does not list them all):

| Forth | CORE (of 133) | CORE EXT (of 49) | Notable gaps |
| ----- | ------------- | ---------------- | ------------ |
| COR24 Forth (forth-from-forth) | 80 | 10 | no `."`, `TYPE`, `S"`, `<#` `#` `#>`, `DOES>`, `POSTPONE`, `+LOOP`, `LEAVE`, `CELLS`, `LSHIFT` |
| Reva 2011.2 (reva-fork) | 91 | 21 | not ANS by design: its own loops (no `BEGIN` `UNTIL`), no `0=` `0<`, `IMMEDIATE`, `POSTPONE`, `S"`; it has its own words for each |
| Forthlet | 98 | 16 | no `<#` `#` `#>`, `*/`, `+LOOP`, `LEAVE`, `INVERT`; it adds `CATCH` `THROW`, `DEFER` `IS`, `VALUE` `TO`, tuples |

So the words are woven through the series in groups used together,
about 10 to 20 new words an episode, each run once with its stack
effect shown (about 10 to 15 seconds a word, two to three minutes of
an episode), then used in passing. A word is run on COR24 Forth where
it has it, else on Forthlet (the nearest to the standard), and Reva's
own spelling is shown in section 2. Every episode adds an idiom: a
short program using its words. With the words, an episode is about 5
to 6 minutes; the series grows from 16 episodes to 20.

| Group | Words | Episode |
| ----- | ----- | ------- |
| The stack, arithmetic | `+ - * / MOD . .S DUP DROP SWAP OVER` | 1 |
| Defining; more stack words | `: ; ( \ WORDS SEE ROT NIP TUCK ?DUP 2DUP 2DROP 2SWAP 2OVER PICK 1+ 1- 2* 2/ MAX MIN /MOD NEGATE ABS` | 2 |
| Flags and decisions | `= <> < > 0= 0< U< TRUE FALSE AND OR XOR INVERT IF ELSE THEN` | 3 |
| Loops, recursion | `BEGIN UNTIL WHILE REPEAT AGAIN DO LOOP +LOOP ?DO I J LEAVE UNLOOP RECURSE` | 4 |
| Memory, data | `VARIABLE CONSTANT ! @ +! C@ C! HERE , C, ALLOT CELLS CELL+ CREATE FILL MOVE` | 5 |
| Text, numbers | `EMIT CR SPACE SPACES TYPE ." S" COUNT CHAR [CHAR] BL BASE HEX DECIMAL U. .R <# # #S #> HOLD SIGN` | 6 |
| The return stack, execution | `>R R> R@ EXECUTE ' ['] EXIT FIND` | 7 |
| Compiling | `STATE [ ] LITERAL IMMEDIATE POSTPONE DOES> :NONAME` | 8 |
| The primitives | `NAND SP@ SP! RP@ RP! LSHIFT RSHIFT` | 10 |
| Reva's own words | its loops, `0if`, strings, `needs`, `help` | 12 |
| Errors, late binding | `CATCH THROW DEFER IS VALUE TO EVALUATE` | 17 |

## The episodes

Each episode: a title (8 s), the last time (10 s, from episode 2), the
plan (14 s), the body, In short (15 s), Next time (8 s), Before the
next episode (an exercise, 14 s), the closing call to action and close
(the reused clips, about 25 s). The body is about 240 to 290 s, so an
episode is 5 to 6 minutes. Seconds below are the body's scenes.

### Section 1: COR24 Forth

**1. What is a stack language?** (5:00; words: `+ - * / . .S DUP DROP SWAP OVER`)
1. A stack (16): a pile; on at the top, off at the top; drawn.
2. Infix and postfix (14): `3 + 4` against `3 4 +`; postfix is reverse
   Polish notation, named for a Polish logician's notation of the 1920s,
   operator first.
3. Three four plus dot (20): a picture a sentence: 3 on, 4 on, `+`
   takes two and puts back 7, `.` takes 7 and prints it.
4. In Forth (10): `3 4 + .` gives `7  ok`.
5. No parentheses (16): `2 3 + 4 * .` gives 20, `2 3 4 * + .` gives 14:
   the order of the words is the order of the work.
6. Minus and divide (12): order matters, `10 3 - .` 7, `7 2 / .` 3,
   `7 2 MOD .` 1.
7. Seeing the stack (12): `1 2 3 .S` gives `<3 >1 2 3`, top on the right.
8. DUP, DROP, SWAP, OVER (24): each with `.S`, a stack picture each;
   `5 DUP * .` gives 25.
9. Words and the stack (12): every word takes its inputs from the
   stack and leaves its outputs there; the stack effect `( a b -- c )`.
10. Other stack languages (18): HP calculators, PostScript, dc, Joy,
    Factor, Uiua (a stack language with arrays, from the APL family),
    and the stack machines under Java and WebAssembly.
11. Forth, 1968 (16): Chuck Moore, Mohasco, an IBM 1130; FOURTH cut
    to five letters.
12. Forth, 1971 on (16): the National Radio Astronomy Observatory, the
    radio telescope at Kitt Peak; FORTH, Inc.; the standards of 1979,
    1983 and 1994.
13. COR24 Forth (16): COR24, MakerLisp's 24-bit RISC CPU for an FPGA,
    and the Forth for it; the three Forths of this series.
14. In the browser (20): the live page, typing `3 4 + .` (a recording).
Exercise: `(2 + 3) * (4 - 1)` in postfix (`2 3 + 4 1 - * .` gives 15).

**2. Words** (5:30; words: `: ; ( \ WORDS SEE ROT NIP TUCK ?DUP 2DUP 2DROP 2SWAP 2OVER PICK 1+ 1- 2* 2/ MAX MIN /MOD NEGATE ABS`)
1. The dictionary (14): `WORDS`, newest first; everything is a word.
2. A new word (18): `: SQUARE DUP * ;`, `5 SQUARE .` 25; the colon
   compiles, the semicolon ends.
3. Comments and stack effects (12): `( n -- n*n )`, `\`.
4. SEE (12): `SEE SQUARE`; `SEE IF` shows IF is itself Forth.
5. ROT, NIP, TUCK, PICK (24): each with `.S` and a picture.
6. Pairs (14): `2DUP 2DROP 2SWAP 2OVER`.
7. Small arithmetic (18): `1+ 1- 2* 2/ NEGATE ABS MAX MIN /MOD`.
8. Idiom, factoring (24): `: CUBE DUP SQUARE * ;`, short words built
   from short words; stack juggling kept to two or three items.
9. Idiom, a word as a formula (20): `: HYPOT2 ( a b -- a*a+b*b ) SQUARE
   SWAP SQUARE + ;`, its stack drawn step by step.
10. Redefining (12): a new SQUARE hides the old one; the old users
    keep the old.
11. Interpreting and compiling (16): the same text, run now or
    compiled for later.
Exercise: define `AVERAGE ( a b -- n )`.

**3. Flags and decisions** (5:30; words: `= <> < > 0= 0< U< TRUE FALSE AND OR XOR INVERT IF ELSE THEN`)
1. A flag (14): `3 4 < .` gives -1; true is all bits set, false 0.
2. Comparisons (18): `= <> < > 0= 0< U<`, each run.
3. AND, OR, XOR, INVERT (18): bitwise, so they combine flags too.
4. IF THEN (18): only in a definition; `: ?NEG 0< IF ." neg" THEN ;`
   (Forthlet; COR24 Forth has no `."`, shown with `EMIT`).
5. IF ELSE THEN (16): the stack before and after each branch must
   match.
6. Idiom, ABS and MAX written with IF (20).
7. Idiom, flags as numbers (16): `0= ` to invert a flag; arithmetic
   with flags.
8. Idiom, a sign word (16): `: SIGNUM ( n -- -1|0|1 )`.
9. SEE IF (14): IF and THEN compile a branch: a first look at
   compiling words (detail in episode 8).
Exercise: `CLAMP ( n lo hi -- n' )`.

**4. Loops and recursion** (5:30; words: `BEGIN UNTIL WHILE REPEAT AGAIN DO LOOP +LOOP ?DO I J LEAVE UNLOOP RECURSE`)
1. BEGIN UNTIL (18): count down.
2. BEGIN WHILE REPEAT (18): the test in the middle; GCD.
3. DO LOOP and I (18): limit and start on the stack; a table of squares.
4. +LOOP, ?DO (14): steps; nothing when empty.
5. Nested, J (14): a multiplication table.
6. LEAVE, UNLOOP (14): leaving early; the loop indices are on the
   return stack (detail in episode 7).
7. RECURSE (18): factorial.
8. Idiom, sum of 1 to n three ways (24): a loop, recursion, a formula.
9. AGAIN (10): a loop that never ends: the outer interpreter is one.
Exercise: the Collatz steps of a number.

**5. Memory and data** (5:30; words: `VARIABLE CONSTANT ! @ +! C@ C! HERE , C, ALLOT CELLS CELL+ CREATE FILL MOVE`)
1. VARIABLE, `!`, `@` (18): an address on the stack.
2. `+!` (10): a counter.
3. CONSTANT (12).
4. HERE, `,`, ALLOT (18): the dictionary is memory, growing.
5. CREATE (16): a named address; an array of cells.
6. CELLS, CELL+ (14): a cell is three bytes on COR24, four on Forthlet
   and Reva.
7. C@, C! (14): bytes.
8. FILL, MOVE (14).
9. Idiom, an array word (24): `CREATE DATA 10 CELLS ALLOT`, `: TH ( i
   a -- a' ) SWAP CELLS + ;`.
10. Idiom, few variables (14): the stack first, variables for state.
Exercise: a word that sums an array.

**6. Text and numbers** (6:00; words: `EMIT CR SPACE SPACES TYPE ." S" COUNT CHAR [CHAR] BL BASE HEX DECIMAL U. .R <# # #S #> HOLD SIGN`)
1. EMIT, CR, SPACE, SPACES (16).
2. `."` and `S"` with TYPE (18): a string is an address and a length,
   two items on the stack.
3. CHAR, `[CHAR]`, BL, COUNT (16).
4. BASE, HEX, DECIMAL (16): `HEX FF . DECIMAL`.
5. U. and .R (14).
6. Pictured numbers (30): `<# # #S HOLD SIGN #>`, a time as `12:05`.
7. Idiom, a number table, aligned (20).
8. Which Forth (12): COR24 Forth has no `."` or `TYPE`; these run on
   Forthlet.
Exercise: print a number in binary.
Title picture: block-text-numbers-dragon.jpg, from the author images folder (the author, 2026-12-24); block-defier-stacks.jpg went to episode 5.

**7. Inside a Forth** (5:30; words: `>R R> R@ EXECUTE ' ['] EXIT FIND`)
1. Two stacks (16): data and return.
2. `>R R> R@` (18): parking a value; balanced within a word.
3. `'` and EXECUTE (18): a word as a number on the stack.
4. Threaded code (24): a colon word is a list of addresses; direct
   threaded on COR24.
5. NEXT (18): three COR24 instructions.
6. The dictionary header (16): name, link, code; FIND.
7. The inner and outer interpreters (20).
8. The browser debugger (30): stepping a word, the registers and both
   stacks (a recording).
Exercise: a word that applies an execution token to 1 to 10.

**8. Compiling** (5:30; words: `STATE [ ] LITERAL IMMEDIATE POSTPONE DOES> :NONAME`)
1. STATE (14): interpreting or compiling.
2. `[` and `]`, LITERAL (18): computing at compile time.
3. IMMEDIATE (18): a word that runs while compiling; IF is one.
4. POSTPONE (16).
5. CREATE DOES> (24): defining words; a CONSTANT of your own.
6. `:NONAME` (12).
7. Idiom, your own control word (24): writing UNLESS.
8. Which Forth (12): COR24 Forth has no DOES> or POSTPONE; it builds
   its own IF from smaller words (episode 9).
Exercise: a defining word for arrays.

**9. From assembler to Forth, part 1** (5:30)
1. The first kernel (20): all assembler, about 65 primitives, March
   2026.
2. Primitives and colon words (16).
3. forth-in-forth (24): IF, THEN, ELSE, BEGIN, UNTIL, comments, `=`,
   `0=`, `.`, `.S`, WORDS, SEE moved into Forth.
4. Before and after (30): one word as assembler, then as Forth
   (shown again because it changed).
5. The numbers (16): 65 entries to 50; 93 percent assembler.
6. The boot (16): 100 instructions to a million and more.
Exercise: write `0=` from `=`.

**10. From assembler to Forth, part 2** (5:30; words: `NAND SP@ SP! RP@ RP! LSHIFT RSHIFT`)
1. forthish (16): as little assembler as possible.
2. One NAND (24): AND, OR, XOR, INVERT from NAND, run.
3. SP@ (20): `: DUP SP@ @ ;`, DROP, SWAP, OVER from it.
4. `*`, `-`, `/MOD` in Forth (20): loops of addition.
5. `:` and `;` in Forth (20): `,DOCOL`.
6. The outer interpreter in Forth (20): WORD, FIND, NUMBER, QUIT.
7. The cost (16): ten million instructions to boot.
Exercise: OR from NAND.

**11. Forth from Forth** (5:30)
1. The cross-compiler (24): Forth that writes the kernel.
2. An assembler in Forth (20): primitives as Forth words.
3. The fixed point (24): the kernel rebuilds itself, byte for byte;
   the Rebuild kernel button (a recording).
4. What is outside (14): the text still goes through cor24-asm.
5. The bug (20): six months on NUMBER and a minus sign.
6. The four kernels side by side (20).
Exercise: find a word in each of the four kernels.

### Section 2: Reva, CoSy and reva-fork

**12. Reva** (5:30; Reva's own words)
1. Reva (20): Ron Aaron's native-code Forth for 32-bit x86, from
   RetroForth, about 30k; 2011.2 the last.
2. Not ANS (24): its loops, `0if`, run side by side with the standard
   words of section 1.
3. Strings, `needs`, help (24).
4. CoSy (20): Bob Armstrong's APL-inspired language, CoSy.zip from
   cosy.com, built on Reva (mentioned, not featured).
5. Idiom (30): a short Reva program.
Exercise: rewrite an episode 4 loop in Reva.

**13. reva-fork** (5:30)
1. Why x86 was a wall (16): 32-bit x86 only.
2. A Rust VM for the x86 Reva uses (24): vx86, gateways.
3. Three hosts (24): the command line, the browser (a web worker),
   the desktop app.
4. Files, saved images (20).
5. A stack in the VM (24): one word traced.
Exercise: run an episode 2 word in reva-fork in the browser.

**14. IUP and CD** (5:30)
1. IUP and CD (16): Tecgraf's toolkit and CanvasDraw.
2. A virtual IUP (24): no native library; reva-fork answers the calls.
3. Dialogs in the browser and at a terminal (30, recordings).
4. A CD canvas (24): the CD demo.
5. The workbench (20).

**15. Fractals** (5:30)
1. Turtle words (20): forward, turn, on the stack.
2. Koch and Sierpinski (30): recursion with a depth on the stack.
3. The dragon, Hilbert (24).
4. A tree and a plant (24): L-systems.
5. The stack at depth (20): how deep the return stack goes.

### Section 3: Forthlet

**16. From Tuplet to Forthlet** (5:30)
1. Tuplet (24): a tuple-first language with 2D source, a design first.
2. tuplet-rs and DiscoveryOne (20): as Forthlet's docs describe them.
3. A signature is a stack effect (24).
4. On COR24 Forth first (16): cor24-v0.1.
5. A new Forth, from reva-fork (20).

**17. Forthlet's Forth** (5:30; words: `CATCH THROW DEFER IS VALUE TO EVALUATE`)
1. What differs from reva-fork (24): no x86; a token-threaded VM in
   Rust; 32-bit cells.
2. The compiler in Forth (20): the COR24 layers, cross-compiled.
3. CATCH, THROW (24).
4. DEFER, IS (16).
5. VALUE, TO (16).
6. EVALUATE (14).

**18. The 2D syntax** (5:30)
1. Minting a verb (24): `Square`, with inline Forth.
2. Power (30): rails and guards, run.
3. Typing the glyphs (16).
4. `--stages` (30): the 2D source, the Forth it lowers to, the stack at
   run time.

**19. Macros** (6:00)
1. A macro is a verb ending in `!` (16).
2. Fold! (40): the Forth it produces, the words defined, the stack at
   run time.
3. Enum! (30): the words it defines.
4. Hygiene (20): renamed loop variables.
5. Expand! and MACROS (24).
6. The plain-Forth twins (20).

**20. Tuples and more** (5:30)
1. Tuple variables (24): `coord2`, fields onto the stack.
2. Life (30, a recording).
3. A mini APL (30): back to where Array Languages started.
4. The TUI and the live page (24).
