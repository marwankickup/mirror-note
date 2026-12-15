# Mirror Note

[![make.fun](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/marwankickup/mirror-note/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/leaderboard)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/marwankickup/mirror-note/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)

An entry for the [The Funniest One-Line Note You'd Stick on a Bathroom Mirror](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31) bounty on make.fun: one short note of 1-140 characters, written the way a real person would stick it on a bathroom mirror for a partner or housemate to find in the morning.

The note is for anyone whose five-minute shower has never once lasted five minutes — and for the person in the hallway who applauds anyway.

## How to run

Requires Node.js 22.18 or later. No dependencies; pure Node standard library.

```sh
node main.ts
```

This writes the entry line to `/output/entry.txt`. To write somewhere else, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

To validate the line and print it without writing anything:

```sh
node main.ts --check
```

The output is deterministic: every run writes the same bytes.
