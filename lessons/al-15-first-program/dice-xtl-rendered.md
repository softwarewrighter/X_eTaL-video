# dice.xtl, as X_eTaL draws it

The finished two-dice program of episode 19, in the decorated form
X_eTaL shows it in (the editor, the live pages, the video). It is
generated from [dice.xtl](dice.xtl), the plain ASCII source to paste and
run, by the pinned X_eTaL:

    xetal render dice.xtl

The whole program after each step is in [stages/](stages/).

In color, as the video and the live pages draw it (made by `just xtl-png
lessons/al-15-first-program/dice.xtl lessons/al-15-first-program/dice-xtl.png`):

![dice.xtl, decorated and colored](dice-xtl.png)

The same, as text to copy:

```text
⍝!/usr/bin/env xetal
⍝│ Two dice: a roll, animated; every sum, exact; ten thousand rolls,
⍝│ simulated; and checks that the two agree.
"p:" u̲se< "Plot"
"ch:" u̲se< "Check"

⍝ The six faces of a die: 1 is a pip.
faces ← 6 3 3 r̲eshape 0 0 0 0 1 0 0 0 0  1 0 0 0 0 0 0 0 1  1 0 0 0 1 0 0 0 1  1 0 1 0 0 0 1 0 1  1 0 1 0 1 0 1 0 1  1 0 1 1 0 1 1 0 1

⍝ A roll: twelve tumbles of each die, the last one the throw.
a ← r̲oll! 12 r̲eshape 6
b ← r̲oll! 12 r̲eshape 6
_ ← ⎕S̲HOW ⎕G̲RID (a s̲elect faces) c̲at₃ (12 3 1 r̲eshape 0) c̲at₃ b s̲elect faces

⍝│ u:w_ays sums: how many of the sums make each total, 2 to 12.
⍝│ >> u:w_ays 2 7 7 12
⍝│ 1 0 0 0 0 2 0 0 0 0 1
ᵘw̲ays ← { sums → '{ s → '+ r̲/ s = sums } e̲ach 1 + r̲ange 11 }

⍝ Every sum of two dice, exact: an outer product.
totals ← 1 + r̲ange 11
ways ← ᵘw̲ays r̲avel (r̲ange 6) '+ t̲able r̲ange 6
_ ← p̲rint! ('f̲ormat m̲ap totals) ᵖb̲ars ways

⍝ Ten thousand rolls, simulated, against the exact counts.
n ← 10000
seen ← ᵘw̲ays (r̲oll! n r̲eshape 6) + r̲oll! n r̲eshape 6
exact ← (f̲loat n) × (f̲loat ways) ÷ 36.0
ᵘp̲oints ← { y → e̲nclose 2 11 r̲eshape (f̲loat totals) c̲at y }
_ ← ("Two dice" "sum" "rolls" "exact" "simulated") ᵖf̲unctionChart! (ᵘp̲oints exact) c̲at ᵘp̲oints f̲loat seen

⍝ The program checks itself.
c1 ← "36 outcomes" ᶜʰt̲est 36 ᶜʰi̲s '+ r̲/ ways
c2 ← "six ways to make 7" ᶜʰt̲est 6 ᶜʰi̲s 6 s̲elect ways
c3 ← "symmetric" ᶜʰt̲est ways ᶜʰi̲s r̲ev ways
c4 ← "7 is the most common" ᶜʰt̲est 7 ᶜʰi̲s f̲irst (g̲rade n̲eg seen) s̲elect totals
ᶜʰr̲eport c1 ᶜʰa̲nd c2 ᶜʰa̲nd c3 ᶜʰa̲nd c4

```
