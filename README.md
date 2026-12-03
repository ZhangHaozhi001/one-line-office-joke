# One-Line Office Joke

[![make.fun · One-Line Office Joke Laugh-Off](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/ZhangHaozhi001/one-line-office-joke/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/leaderboard)
[![reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/ZhangHaozhi001/one-line-office-joke/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

My entry for the make.fun [One-Line Office Joke Laugh-Off](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1). The whole thing is one joke about the temperature war every open-plan office quietly fights:

> The office AC war ended the day someone stuck a fake thermostat on the wall: nobody has touched the real one since, and morale is up four degrees.

I wrote a couple of dozen candidates — expense reports, self-reviews, the commute to sit on video calls — and this one won because the ending does two jobs at once. The also-rans are in my notes, not in this repo.

## How it runs

`main.ts` is the whole program. It needs Node 22 and nothing else:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

That writes the joke to `out/entry.txt` (or `/output/entry.txt` when the variable is unset). Before writing, the program checks its own entry against the contest gate — 1 to 200 characters, a single line, not blank — and throws instead of writing if the line ever breaks those rules.

## License

MIT — see [LICENSE](LICENSE).
