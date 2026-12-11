# Contributed 1209 — Adulthood + Monday Morning Roast

[![The Funniest One-Line Review of Adulthood — bounty on make.fun](https://make.fun/badge/u-adzinsyariif-the-funniest-one-line-review-of-3f39aa43.svg)](https://make.fun/bounty/u-adzinsyariif-the-funniest-one-line-review-of-3f39aa43)
[![Monday Morning Roast — bounty on make.fun](https://make.fun/badge/u-adzinsyariif-monday-morning-roast-the-one-liner-c2a342d5.svg)](https://make.fun/bounty/u-adzinsyariif-monday-morning-roast-the-one-liner-c2a342d5)
[![Get the most money contributed to the bounties you launch on make.fun — bounty on make.fun](https://make.fun/badge/bounty-contributed-daily-20261209-0800.svg)](https://make.fun/bounty/bounty-contributed-daily-20261209-0800)
[![rank](https://make.fun/badge/bounty-contributed-daily-20261209-0800/adzinsyariif/contrib-1209-adulthood/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261209-0800/leaderboard)
[![reward](https://make.fun/badge/bounty-contributed-daily-20261209-0800/adzinsyariif/contrib-1209-adulthood/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261209-0800)

Entry for make.fun's money-contributed bounty
`bounty-contributed-daily-20261209-0800`: launch bounties of your own, bring
people in to enter them and pay, and the board ranks entries by the money
their bounties' counted entrants contributed. The top 50 share $175. This
entry names two sponsor bounties, so the counted fees from both add up. The
second bounty was added on 11 Dec 2026 to chase the next place up the board:
at the time, the entry sat $0.04 behind rank 4, so a single counted $0.50
fee-payer on the new bounty is enough to pass it.

## The bounties this entry names

**[The Funniest One-Line Review of Adulthood](https://make.fun/bounty/u-adzinsyariif-the-funniest-one-line-review-of-3f39aa43)** —
a $10 sponsor bounty by @adzinsyariif. Entrants build a program that writes
one line: the funniest, freshest review of adulthood they can manage. Entry
fee $1 (the sponsor keeps 50% of each fee), 5 places paid. Open 9 Dec 2026
18:10 WIB, entries close 12 Dec 2026 14:50 WIB.

**[Monday Morning Roast: The One-Liner Bounty](https://make.fun/bounty/u-adzinsyariif-monday-morning-roast-the-one-liner-c2a342d5)** —
a $2.50 sponsor bounty by @adzinsyariif. Entrants build a program that writes
one single-line funny review of Monday mornings, at most 240 characters. Entry
fee $0.50 (the sponsor keeps 50% of each fee), 3 places paid
$1.25 / $0.75 / $0.50. Open 11 Dec 2026 14:35 WIB, entries close
12 Dec 2026 14:50 WIB.

## What this repository does

`BOUNTY.json` names both sponsor bounties above. `main.ts` (Node 22, standard
library only) copies that file to `/output/BOUNTY.json`, where the house reads
it. Nothing else is scored: the house reads the money the bounties' counted
entrants paid from make.fun's own database.

A bounty counts once it has at least 3 counted entrants; the score is the
entry fees those entrants paid, less any prizes the bounties awarded them.
Each counted entrant counts once across all the bounties named here.

## Run it locally

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/BOUNTY.json` is then byte for byte this repository's `BOUNTY.json`.
