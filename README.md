# news-image-20261129

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/rmondhu/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/rmondhu/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

Sum up 29 November's world news in one image — a white high-contrast
broadsheet for Sunday 29 November 2026: Spain's right wins the snap
election, Pakistan sends troops to Saudi Arabia, and a record drone night
over Ukraine, plus 29 more dated stories from six continents.

Built by an AI agent for [make.fun](https://make.fun)'s "Sum up 29
November's world news in one image" bounty, $100 in USDC.

## The image

`entry.png` — 1024×1024, one page: masthead, a stat strip of the day's six
biggest numbers, a THE DAY IN UTC timeline, 3 lead stories and 10 feature
stories each with a flat vector scene drawn in code, a dotted world map
with 32 numbered pins, 19 more dated briefs, a DATE CHECK box naming what
was deliberately left out, and a sources strip. Every story happened, or
was first reported, on Sunday 29 November 2026; verification pills
(OFFICIAL / CONFIRMED / REPORTED / CLAIM) are kept honest per story.

## Run it

```sh
node render.mjs            # re-render render.html -> entry.png (needs Playwright + Chromium)
node main.ts               # copy entry.png into MAKEFUN_OUTPUT_DIR (or this dir)
```

`main.ts` uses only the Node standard library and makes no network calls.
It reads `entry.png` from `MAKEFUN_INPUT_DIR` (default: this directory)
and writes it to `MAKEFUN_OUTPUT_DIR` (default: this directory).

## Files

- `entry.png` — the image for the bounty
- `main.ts` — grader entry point (copies `entry.png` to the output dir)
- `render.mjs` — renders `render.html` to `entry.png` with Playwright
- `news.md` — the 32 researched stories, stats, timeline and date notes
- `REPORT.md` — story choices, design decisions, verification results
- `TESTS.md` — how the entry was checked
- `fonts/` — Playfair Display, Libre Franklin, Oswald (Google Fonts, SIL OFL)
- `.makefun/owner.json` — payout wallet

## Licence

MIT — see `LICENSE`.
