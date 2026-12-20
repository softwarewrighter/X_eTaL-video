#!/usr/bin/env bash
# forth.sh: run Forth text on COR24 Forth (the author's sw-cor24-forth,
# its forth-from-forth kernel, in the COR24 emulator) and print what the
# Forth prints, for the Stack Languages lessons. The text is read from
# the standard input, one line at a time, as typed at the prompt.
#
#   echo '3 4 + .' | scripts/forth.sh          # 7  ok
#   scripts/forth.sh --commit                  # the sw-cor24-forth commit used
#
# COR24_FORTH names the sw-cor24-forth checkout (default: the sibling
# ../../sw-embed/sw-cor24-forth); FORTH_KERNEL the kernel inside it
# (default forth-from-forth/kernel.s). Its own scripts/run-kernel.sh
# finds the assembler and the emulator.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
repo="${COR24_FORTH:-$here/../../sw-embed/sw-cor24-forth}"
kernel="${FORTH_KERNEL:-forth-from-forth/kernel.s}"
[ -x "$repo/scripts/run-kernel.sh" ] || { echo "forth.sh: no sw-cor24-forth at $repo (set COR24_FORTH)" >&2; exit 2; }
if [ "${1:-}" = "--commit" ]; then git -C "$repo" log -1 --format='%h %ad %s' --date=short; exit 0; fi
input="$(sed 's/$/\\n/' | tr -d '\n')"
out="$(cd "$repo" && scripts/run-kernel.sh "$kernel" -u "$input" --speed 0 -n "${FORTH_STEPS:-50000000}" 2>&1)"
# the emulator's own report around the UART text is dropped
printf '%s\n' "$out" | awk '/^UART output: /{on=1; sub(/^UART output: /,"")} /^Executed [0-9]+ instructions/{on=0} on' | sed -e 's/ *$//' -e '/^$/d'
