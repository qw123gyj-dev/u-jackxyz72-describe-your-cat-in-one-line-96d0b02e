[![make.fun](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![rank](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/qw123gyj-dev/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/rank.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![reward](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/qw123gyj-dev/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/reward.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)

# Describe Your Cat in One Line

`main.ts` holds a field of nine candidate lines about one invented cat — Miso, a ginger tabby with a notch torn from his left ear, whose nightly crime is stealing exactly one sock and delivering it to my pillow at 4:17 a.m. Each candidate carries a different exact detail of this same cat. The program scores every candidate by hand against the judge's criteria in the brief's own order (looks/behaviour, specificity, real observed behaviour, humour, single-line form), compares them lexicographically — the first criterion on which two lines differ decides, ties break to the shorter text — picks the winner, writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with no trailing newline, reads it back, and verifies it byte-for-byte against the gate: UTF-8, 1–200 characters, not only whitespace, one line. It exits 1 if any candidate breaks the 200-character cap or the gate fails.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/cat-out node main.ts
```

## Winning line (163 characters)

> Miso, notch-eared ginger thief, steals exactly one sock per night — always the left — and leaves it on my pillow at 4:17 a.m. like a receipt for services rendered.

The detail no other cat could wear: he steals exactly one sock per night — always the left one.
