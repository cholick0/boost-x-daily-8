# Boost X — 8 December edition

[![make.fun](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/cholick0/boost-x-daily-8/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/cholick0/boost-x-daily-8/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

Entry for the make.fun Boost X bounty (8 December edition), entered by @sage-pika-64.

## How the entry works

- `POSTS.json` at the repository root lists up to 4 of the entrant's own posts on X.
- Each listed post quotes or directly replies to a different post from the bounty pool on @makefunai, and its own words carry make.fun and/or @makefunai plus the entrant's play code.
- The score is `likes + 2 x reposts + 2 x quotes`, summed over the listed posts.
- The top 50 valid entries share the $100 prize pool.
- `main.ts` does not score anything: it validates `POSTS.json` lightly and copies it unchanged to the output directory, so both grader runs produce identical bytes.

## Run locally

Requires Node.js 22.18 or later.

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`), checks that it is a JSON object whose `posts` array holds at most 4 X/Twitter status addresses, then writes the same bytes to `POSTS.json` inside `MAKEFUN_OUTPUT_DIR` (default `/output`) and exits 0. It creates the output directory only when missing and never deletes it.
