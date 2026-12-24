# A Timeline of APL, Live

The outline of the video, for its blog post. About 5 and a half
minutes. It is a tour of the live site https://sw-apl.softwarewrighter.com/,
the author's timeline of APL (source: sw-vibe-coding/sw-apl, commit
198db2d), recorded from the page. It starts on the timeline at 1970,
then opens each live demo in turn, about 30 seconds each. Each of the six
demos from A'70 to E'95 has a 3D model of its machine, shown in its
Full, Half and Closeup views, and the expressions are typed in the
Closeup view only. The last three are the author's own array languages,
each on its own site. The facts are from the site's timeline
(data/timeline.json) and its notes (docs/apl-timeline.md, docs/mode-*.md).
Every expression below was run in that mode of sw-apl (the
command-line interpreter, the same modes as the page) or with the
pinned X_eTaL; E'95, cor24 and sw-MLPL are run on their pages when
recorded.

## Outline

1. **The timeline.** The site opens on 1970: earlier history to the
   left, later years and the author's own APLs to the right. Each
   callout with a live demo opens it.
2. **A'70: APL\360, with domino.** The IBM Program Product, typed on
   an IBM 2741. The author learned APL on a 2741 in 1972. The model:
   the 2741, Full, Half, Closeup. Typed:
   ```
         ⍳5
   1 2 3 4 5
         +/⍳10
   55
         2 3⍴⍳6
   1 2 3
   4 5 6
   ```
3. **U'74: University of Maryland APL.** APL 1100, on the UNIVAC 1110,
   from cards punched on an IBM 029 keypunch; the author punched decks
   at SUNY Albany in 1976 and 1977. The 029 has no APL characters, so a
   glyph is a dollar sign and two letters: `$IO` is iota. The model: the
   029. Punched:
   ```
   $IO 5              1 2 3 4 5
   +/$IO 10           55
   3 3$RH$IO 9        a 3 by 3 table of 1 to 9
   ```
4. **B'75: the IBM 5100.** APL from APLSV, on a desk. IBM announced it
   in September 1975. The model: the 5100. Typed:
   ```
         +\⍳5
   1 3 6 10 15
         ×/⍳5
   120
         ○1
   3.1416
   ```
5. **C'80: APL80 on the TRS-80.** For the TRS-80 Model I, typed in
   APL80's own characters on a green 64 by 16 screen: a shifted letter
   for each glyph (`i` for iota, `p` for rho). The author used APL80 in
   1980. The model: the TRS-80. Typed:
   ```
         i5
   1 2 3 4 5
         +/i10
   55
         3 3pi9
   1 2 3
   4 5 6
   7 8 9
   ```
6. **D'83: IBM PC APL.** From the IBM Madrid Scientific Center; it
   required the 8087 math coprocessor. The model: the IBM PC. Typed:
   ```
         ×/⍳5
   120
         2 2⍴⍳4
   1 2
   3 4
   ```
7. **E'95: APL2 Version 2, on VM/CMS.** Typed on a 3279 color graphics
   terminal, with graphs drawn on the same screen; the author used it in
   the mid-1990s. Nested arrays, the step past flat arrays. The model:
   the 3279. Typed, from the page's own list of lines to try:
   ```
   (1 2 3) (4 5) 6 (7 8 9 10)
   ⊃'ONE' 'TWO' 'THREE'
   ```
   and a sine wave drawn through AP 126.
8. **sw-cor24-apl.** The author's APL on the COR24-TB development
   board, in C: an integer-only subset of APL, written with names in
   place of glyphs. Its live page,
   https://sw-embed.github.io/web-sw-cor24-apl/, with a sum and a range
   typed in its names.
9. **sw-MLPL.** The author's first custom array language, in Rust, for
   Machine Learning and general purpose application development. Its
   live page, https://mlpl.softwarewrighter.com/, with an array line and
   a picture of its result.
10. **X_eTaL.** The author's newest custom eXperimental Extensible
    Typed Array Language, in Rust, used to run math on CPUs, GPUs, and
    FPGAs. Its live page, https://softwarewrighter.github.io/X_eTaL/,
    with the same three lines as A'70, in its words:
    ```
    r_ange 5                  1 2 3 4 5
    '+ r_/ r_ange 10          55
    2 3 r_eshape r_ange 6     1 2 3 / 4 5 6
    ```
11. **Close.** APL from 1970 to now, from a typewriter terminal to
    an FPGA, the same few lines in each. The site:
    https://sw-apl.softwarewrighter.com/.
