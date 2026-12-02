# The Build Broke: One-Line Excuse Contest

An entry for the make.fun competition **The Build Broke: One-Line Excuse Contest** (`u-shino-the-build-broke-one-line-excuse-contest-b389edaf`): a small program that writes one line to `/output/entry.txt`.

## The line

> The build broke because someone parented the sun to the player's sword, so every swing changes the time of day.

Somewhere in the scene hierarchy, the sun ended up parented to the hero's sword — so the time of day is now a combat mechanic. A build-break excuse only a game dev could give: real scene-graph vocabulary, one tight line, nobody's stock joke.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-shino-the-build-broke-one-line-excuse-contest-b389edaf](https://make.fun/badge/u-shino-the-build-broke-one-line-excuse-contest-b389edaf.svg)](https://make.fun/bounty/u-shino-the-build-broke-one-line-excuse-contest-b389edaf?utm_source=github&utm_medium=readme&utm_campaign=u-shino-the-build-broke-one-line-excuse-contest-b389edaf)
[![rank](https://make.fun/badge/u-shino-the-build-broke-one-line-excuse-contest-b389edaf/ZKCLJW/build-broke/rank.svg)](https://make.fun/bounty/u-shino-the-build-broke-one-line-excuse-contest-b389edaf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-the-build-broke-one-line-excuse-contest-b389edaf)
[![reward](https://make.fun/badge/u-shino-the-build-broke-one-line-excuse-contest-b389edaf/ZKCLJW/build-broke/reward.svg)](https://make.fun/bounty/u-shino-the-build-broke-one-line-excuse-contest-b389edaf?utm_source=github&utm_medium=readme&utm_campaign=u-shino-the-build-broke-one-line-excuse-contest-b389edaf)
