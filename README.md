# news-image-06dec

[![make.fun · u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/encoderrrr/news-image-06dec/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/encoderrrr/news-image-06dec/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)

Entry for the [make.fun "Today's News in One Image: sum up Sunday 6 December 2026 in a single page" bounty](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1).

## The image

A newspaper front page for Sunday, 6 December 2026, drawn entirely in code
(`make_image.py`, Pillow flat vector art + DejaVu type — no external images):

- **Lead — Strait of Hormuz:** the U.S. military is investigating whether
  friendly fire downed its F-16 near the strait; Iran's Guards say five
  tankers were struck by explosions and caught fire; a Houthi drone bound
  for Riyadh was shot down today.
- **Pakistan:** gunmen storm Barrick's Reko Diq copper-gold camp; eight
  hostages are killed, including three foreigners, and seven attackers die
  as troops free over 1,000 people.
- **Gambia:** Gambians vote by dropping glass marbles into drums; with
  18.87% counted, President Adama Barrow leads with 49.0%.
- **Space:** Reuters reports China fired a projectile from a satellite at a
  missile launched from Earth; a U.S. admiral calls the test "brazen".
- **Also today:** the MH370 search resumes; Trump names Mike Waltz press
  secretary; U.S. stocks begin 23-hour trading; floods swamp tent camps in
  Gaza.

All headlines were verified against reporting dated 6 December 2026 (CNN,
Gulf News, Reuters, CBS News) — see `submission-record.md` in the bounty
directory for sources.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png (1024x1024 PNG, deterministic)
```

`main.ts` (Node 22, standard library only) copies the shipped `entry.png` to
the output directory, refusing to run if the image breaks the gate's limits
(1 MiB, 1024x1024). The image itself is built by `make_image.py`.
