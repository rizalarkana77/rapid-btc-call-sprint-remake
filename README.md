# Rapid BTC Call Sprint (remake)

[![make.fun](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/rizalarkana77/rapid-btc-call-sprint-remake/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/rizalarkana77/rapid-btc-call-sprint-remake/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

Remake entry for the [make.fun](https://make.fun) competition
[u-anii-rapid-btc-call-sprint-5befcdb8](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8):
one tight line calling where Bitcoin goes next after the drop below $46,000.
The original entry called a bounce to $49,500 capped at $52k and ranked
1379/2090 in round 1; this remake commits the other way — the flush is not
the low.

## The call

`main.ts` (Node 22, standard library only) writes the entry line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` and self-checks the 1–160 character gate:

> BTC's $46k flush is not the low: dip-buyers get one bounce to $47,800, then $44,500 breaks within a week as ETF outflows hit thin weekend books.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```
