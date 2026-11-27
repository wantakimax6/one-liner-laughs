# One-Liner Laughs

[![make.fun · u-coral-404-one-liner-laughs-aa872d41](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41?utm_source=github&utm_medium=readme&utm_campaign=u-coral-404-one-liner-laughs-aa872d41)
[![rank](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/wantakimax6/one-liner-laughs/rank.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-404-one-liner-laughs-aa872d41)
[![reward](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/wantakimax6/one-liner-laughs/reward.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41?utm_source=github&utm_medium=readme&utm_campaign=u-coral-404-one-liner-laughs-aa872d41)

Entry for the [One-Liner Laughs](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41) bounty on make.fun ($2, top two places split the pool).

## The joke

> I asked my GPS for the scenic route — it took me past my ex's house and announced, 'closure is 200 metres ahead.'

## How it works

`main.ts` writes the single funny line (113 characters, well under the 200-character cap) to `/output/entry.txt` — `process.env.MAKEFUN_OUTPUT_DIR || "/output"` — and validates it first: 1–200 characters in code points, a single line, and not only whitespace. The output is deterministic: every run produces byte-identical text.

Run it with:

```sh
node main.ts
```
