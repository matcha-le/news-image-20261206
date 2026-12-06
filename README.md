# 6 December 2026 in one image

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/matcha-le/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/matcha-le/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

A make.fun `news-image-20261206` entry: one 1024x1024 newspaper front page
summing up the world news of Sunday 6 December 2026. `main.ts` (Node 22,
standard library only, no network) copies `entry.png` to `/output/entry.png`
(or `$MAKEFUN_OUTPUT_DIR` when set); two runs write byte-identical output.

## Stories on the page

1. **Hormuz (hero)** — the US investigates whether friendly fire brought
   down its F-16 near the Strait of Hormuz; the pilot was rescued by a
   drone boat off Oman. Sources: CNN, WSJ, The Times, 5–6 Dec 2026.
2. **Fort Hood** — Nidal Hasan is executed by firing squad, the first US
   military execution since 1961 and the first firing squad since 1945.
   Sources: US Army (army.mil), CNN, WSJ, 5–6 Dec 2026.
3. **Ukraine war** — Ukrainian drones and missiles strike the Redkino
   chemical plant in Tver Oblast overnight; 10+ explosions reported.
   Source: The Kyiv Independent, 6 Dec 2026.
4. **The Gambia** — early marble-count results put President Adama Barrow
   ahead; the official declaration is due Sunday. Sources: IEC results
   reporting via The Alkamba Times, 6 Dec 2026.
5. **Pakistan** — the Reko Diq copper-mine siege ends: 8 hostages killed
   (3 foreigners among them), all 7 gunmen dead. Sources: CNN, AP,
   5–6 Dec 2026.
6. **Formula 1** — the Abu Dhabi season finale runs today; youngest-ever
   champion Kimi Antonelli closes the season at Yas Marina. Sources:
   Radio Times, Yalla Abu Dhabi, 6 Dec 2026.
7. **Ticker** — Gaza storms flood 20,000 tents (Anadolu/Daily Sabah);
   China tunnel fire kills 26 (CCTV/AFP); US payrolls fall 6,000 in
   November (BLS); Nvidia delays its 10-Q filing (SEC notice).

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
