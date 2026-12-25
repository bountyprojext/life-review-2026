# life-review-2026

[![make.fun · u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd](https://make.fun/badge/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd/bountyprojext/life-review-2026/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd/leaderboard)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd/bountyprojext/life-review-2026/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd)

A one-sentence review of my own 2026, built for the make.fun bounty
[Funniest One-Line Review of Your Own Life in 2026](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd).

## How it works

`main.ts` holds the entry sentence and writes it exactly as written to
`/output/entry.txt` when that folder exists, otherwise to `./entry.txt`.
An explicit path argument overrides both:

```sh
node main.ts            # writes ./entry.txt (or /output/entry.txt in the sandbox)
node main.ts out.txt    # writes out.txt
```

Before writing, the program checks the line against the published gate
(1–200 characters, a single non-empty line) and fails loudly if it drifts.

## License

MIT — see [LICENSE](LICENSE).
