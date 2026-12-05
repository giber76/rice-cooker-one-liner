# What Your Rice Cooker Has Been Waiting to Say

[![make.fun · u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![rank](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/giber76/rice-cooker-one-liner/rank.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![reward](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/giber76/rice-cooker-one-liner/reward.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)

Entry for the [make.fun](https://make.fun) bounty
["What Your Rice Cooker Has Been Waiting to Say"](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
by [@giber-way](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143).

## The line

> Every night you lift my lid to peek, let all my steam out, then wonder why the rice is hard. Seven years. I have never once peeked at you.

One line, 138 characters, in the voice of the machine that has watched
from the counter for seven years: the nightly lid-lift that lets all the
steam out, the crunchy rice blamed on the cooker — and the cooker's dry,
patient revenge in the last sentence. The joke turns on one small,
specific habit the machine really would have noticed night after night,
and saves its turn for the final words.

## How it runs

`main.ts` writes that single line to `/output/entry.txt`:

```sh
node main.ts
```

It refuses to write anything outside the gate (1–140 characters of
non-whitespace UTF-8 text) and exits loudly instead.

## License

MIT — see [LICENSE](LICENSE).
