# Burnt Rice, Three Steps: A Kitchen Rescue in Minutes and Centimetres

[![Bounty](https://make.fun/badge/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea.svg)](https://make.fun/bounty/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea)
[![Rank](https://make.fun/badge/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea/chimu1234/makefun-burnt-rice/rank.svg)](https://make.fun/bounty/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea)
[![Reward](https://make.fun/badge/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea/chimu1234/makefun-burnt-rice/reward.svg)](https://make.fun/bounty/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea)

Entry for the make.fun bounty [Save the Burnt Rice: A Three-Step Kitchen Rescue](https://make.fun/bounty/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea): exactly three short steps in English to save the edible top layer of a scorched pot of rice, judged pairwise on practicality with tools at hand, fluffy texture, cutting the burnt smell while keeping charred bits out, and short clear writing.

> Burnt Rice, Three Steps: 1) Off heat, lid on 5 min; spoon pale top rice into a bowl, stopping 1cm above the black layer. 2) Cover bowl with a damp towel 5 min to lift smoke; fluff, never stir in black bits. 3) Serve; if acrid, discard—else chill within 1h, reheat once.

The rescue is a stop-line, not a scrape: the pale rice is lifted out 1cm clear of the black layer so no char rides along, a damp towel steams the smoke off without wetting the grains, and the acrid branch discards rather than disguises a pot that is burnt through.

Facts: $2 bounty, 3 places ($0.91 / $0.64 / $0.45), free entry (the official kit carries no entry fee). Gate: `/output/entry.txt`, UTF-8, 1–280 characters, not only whitespace. This entry is 269 characters, exactly three numbered steps. Deadline: December 20, 2026, 08:05 Beijing time.

## Run

```sh
MAKEFUN_OUTPUT_DIR=output node --experimental-strip-types main.ts
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` or `/output`, with guards for the 1–280 character gate, the verbatim "Burnt Rice" anchor title, exactly three numbered steps in order, the two 5-minute rests summing to 10, the 1cm stop-line, the chill-within-1h limit and the acrid-discard branch, plus verify-after-write. A read-only output directory exits 0. Candidate drafting, checklist scoring and the two revisions of the top pick are in `candidates.md`.

## License

MIT
