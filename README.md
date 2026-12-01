# One Word Monday

[![make.fun · u-aldy998-one-word-monday-5ee29a92](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/gy-builds/one-word-monday/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92/leaderboard)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/gy-builds/one-word-monday/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)

Entry for the [One Word Monday](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92) bounty on make.fun: sum up your Monday in exactly one word.

## The entry

> Why

One word, 3 characters — the question every Monday starts with.

## How it works

`main.ts` writes the entry word to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It self-checks the gate before writing: the entry must be 1–16 characters and exactly one word. The program is fully deterministic — no input, no network, no clock, no randomness.

## Test locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```
