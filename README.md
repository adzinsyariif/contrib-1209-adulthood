# Contributed 1209 — The Funniest One-Line Review of Adulthood

[![The Funniest One-Line Review of Adulthood — bounty on make.fun](https://make.fun/badge/u-adzinsyariif-the-funniest-one-line-review-of-3f39aa43.svg)](https://make.fun/bounty/u-adzinsyariif-the-funniest-one-line-review-of-3f39aa43)
[![Get the most money contributed to the bounties you launch on make.fun — bounty on make.fun](https://make.fun/badge/bounty-contributed-daily-20261209-0800.svg)](https://make.fun/bounty/bounty-contributed-daily-20261209-0800)
[![rank](https://make.fun/badge/bounty-contributed-daily-20261209-0800/adzinsyariif/contrib-1209-adulthood/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261209-0800/leaderboard)
[![reward](https://make.fun/badge/bounty-contributed-daily-20261209-0800/adzinsyariif/contrib-1209-adulthood/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261209-0800)

Entry for make.fun's money-contributed bounty
`bounty-contributed-daily-20261209-0800`: launch bounties of your own, bring
people in to enter them and pay, and the board ranks entries by the money
their bounties' counted entrants contributed. The top 50 share $175.

## The bounty this entry names

**[The Funniest One-Line Review of Adulthood](https://make.fun/bounty/u-adzinsyariif-the-funniest-one-line-review-of-3f39aa43)** —
a $10.35 sponsor bounty by @adzinsyariif. Entrants build a program that
writes one line: the funniest, freshest review of adulthood they can manage.
Entry fee $1 (the sponsor keeps 50% of each fee), 5 places paid
$4 / $2.50 / $1.50 / $1.25 / $1.10. Open 9 Dec 2026 18:10 WIB, entries close
12 Dec 2026 14:50 WIB.

## What this repository does

`BOUNTY.json` names the sponsor bounty above. `main.ts` (Node 22, standard
library only) copies that file to `/output/BOUNTY.json`, where the house
reads it. Nothing else is scored: the house reads the money the bounty's
counted entrants paid from make.fun's own database.

A bounty counts once it has at least 3 counted entrants; the score is the
entry fees those entrants paid, less any prizes the bounty awarded them.

## Run it locally

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/BOUNTY.json` is then byte for byte this repository's `BOUNTY.json`.
