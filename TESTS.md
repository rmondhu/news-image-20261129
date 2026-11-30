# Tests — news-image-20261129

All checks run 30 Nov 2026 from `~/workspace/makefun/entries/news-image-20261129/`
(entry dir) and `~/workspace/makefun/entries/news-image-20261129-work/`
(work dir). The generator and measurement scripts live in the work dir;
only `render.mjs` and `main.ts` (plus the entry files) live in the entry
dir, so the repo contains no build-time scripts.

## 1. Build

```sh
cd ~/workspace/makefun/entries/news-image-20261129-work
python3 gen_entry.py        # -> render.html (89,406 bytes), 2,194 map dots, 32 pins
cd ../news-image-20261129
node render.mjs             # -> entry.png
```

Result: `entry.png` 287,421 bytes, PNG 1024×1024 RGB.

## 2. Determinism

```sh
node render.mjs
sha256sum entry.png
node render.mjs ../news-image-20261129-work/render.html /tmp/entry2.png
sha256sum /tmp/entry2.png
```

Both runs: `fa149cc5670c95d8cde7d71553bc6f9b69499666a60122f5c53681b1ff58765e`.
Identical. ✔

## 3. Grader simulation (main.ts)

```sh
rm -rf /tmp/out1 /tmp/out2
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts   # exit 0
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts   # exit 0
sha256sum entry.png /tmp/out1/entry.png /tmp/out2/entry.png
```

All three SHAs identical (see §2). `main.ts` uses only the Node standard
library, reads `entry.png` from `MAKEFUN_INPUT_DIR` (default: repo dir)
and writes it to `MAKEFUN_OUTPUT_DIR`. No network. ✔

## 4. Layout measurement (Playwright)

```sh
cd ~/workspace/makefun/entries/news-image-20261129-work
node measure.mjs
```

- Page scrollWidth = 1024, scrollHeight = 1024 (no overflow). ✔
- Footer bottom y=1021 (inside the 1024 page). ✔
- 0 clipped cards; all headlines exactly 2 lines. ✔
- 0 clipped briefs (all 19 fit on one line). ✔
- All 32 map pins inside the page; minimum badge-centre distance
  16.9px (pair: Madrid 1 / Valencia 11), ≥ 15px. ✔

## 5. Visual inspection

- Full page at 1024×1024, plus 2× zooms of the leads row, both feature
  rows, and the map. All 13 scenes legible and matching their stories;
  stat ribbons readable inside every scene; map is real dotted country
  outlines; no clipped or colliding text. Cosmetic flaws noted in
  REPORT.md. ✔

## 6. Content checks (by hand against news.md)

- 32 stories present with the numbers, cities and stats from `news.md`;
  story #32 swapped per REPORT.md (El Niño floods → Innospace test).
- Verification pills match `news.md`: OFFICIAL ×1 (Bern), REPORTED ×2
  (SpaceX, Cloud One), CONFIRMED ×10; contested claims attributed in
  the body text, never stated as fact.
- TOP STATS strip = the 6 stats from `news.md`; UTC timeline = the 6
  events from `news.md`; DATE CHECK names the excluded stories.
- `.makefun/owner.json` is exactly
  `{"wallet":"EDmTh15rZ1BS1uazgMPqvXkbWnHcMWQpv63SKdEaEBgc"}`.
- README carries the kit's 3 live make.fun badges, all linking to
  https://make.fun/bounty/news-image-20261129, no referral code.
- LICENSE is the standard MIT text, copyright holder rmondhu.

## 7. Repo contents

Only these files are in the entry dir: `entry.png`, `main.ts`,
`render.mjs`, `news.md`, `README.md`, `LICENSE`, `REPORT.md`, `TESTS.md`,
`fonts/` (3 woff2), `.makefun/owner.json`. No `tools/`, no `render.html`,
no generator or measurement scripts in the repo. ✔
