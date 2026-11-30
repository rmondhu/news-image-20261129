# Report — news-image-20261129 (30 Nov 2026)

**Entry:** `~/workspace/makefun/entries/news-image-20261129/entry.png`
**Size:** 287,421 bytes · PNG 1024×1024 RGB · SHA-256
`fa149cc5670c95d8cde7d71553bc6f9b69499666a60122f5c53681b1ff58765e`
**Status:** Built, verified, NOT pushed, NOT submitted — awaiting Hap's check.

## The 32 stories — why these

All events happened, or were first reported, on Sunday 29 November 2026.
Sources: Reuters, AP, BBC, CNN, AFP, Al Jazeera, The Guardian, France 24,
Euronews, PBS, Xinhua, The Hindu, Japan Times, CNBC, NPR, Formula 1,
MotoGP.com, ABC Australia. Full notes in `news.md`.

**Leads (the three stories a picture editor would lead with):**
1. **MADRID** — The People's Party and far-right Vox win a combined
   majority in Spain's snap election, ending Pedro Sánchez's eight years
   as prime minister. The day's biggest political shift — and the honest
   pill is CONFIRMED, with seat counts attributed to Reuters at 92%
   counted (PP ~134, Vox ~52–53, bloc ~187 of 350).
2. **JEDDAH** — Pakistan sends troops to Saudi Arabia under its new
   defence pact after Houthi attacks on Jeddah port and Saudi gas sites.
   The day's sharpest security escalation. Pill CONFIRMED for the troop
   deployment; the Houthi strikes themselves are attributed in the body
   ("the Houthis say they hit…"), not stated as fact.
3. **ZAPORIZHZHIA** — Russia and Ukraine trade a second straight night
   of record drone barrages, killing at least six, as US-mediated peace
   talks continue. Pill CONFIRMED for the deaths; both sides' drone
   tallies are attributed ("Russia says…", "Ukraine says…").

**Grid (breadth across 6 continents):**
- Middle East (2, 4, 5, 9, 22, 23, 26, 27): Eisenkot ends unity talks;
  Gaza stabilisation force approved; Antonelli wins the Qatar GP; Gaza
  storm floods 70,000 tents; Ramallah death-penalty request; Amman
  sentences upheld; Tehran rial at a record low.
- Europe (1, 3, 6, 10, 11, 12, 14, 19, 20, 30): Swiss referendums;
  France win the first Nations Championship; Márquez's MotoGP farewell;
  Tbilisi pro-EU march; Tolyatti plant hit; Tirana protests; Crete
  arrivals; Arsenal–Man City 2–2.
- Asia (16, 17, 18, 24, 29): Gopalganj clashes; Kohlu miners killed;
  China's Taiwan response; Shenzhou-23 undocks; Japan births rise.
- N. America (8, 13, 21, 25): SpaceX denies the Starlink claim; Cloud
  One breach reported; UN rapporteur in Mexico; largest US bank failure
  since 2024.
- Africa (15, 28): West Kordofan drone attacks; Dangote's ~$47bn
  refinery listing.
- Oceania (31): Feeney's first Supercars title.
- S. America (32): Innospace suborbital test from Alcântara (see swap).
- World (7): OPEC+ holds output steady.

**The #32 swap:** `news.md` story #32 (El Niño floods in Peru/Ecuador)
was flagged by the researcher as the weakest for "29 Nov" status — its 34
deaths in Ecuador are cumulative since late August, reported across the
28–29 Nov weekend, not a 29 Nov toll. It is replaced by the strongest
Alternate: South Korean startup Innospace's successful suborbital rocket
test from Alcântara, Brazil (29 Nov, Yonhap). The swap keeps South
America on the map and is a discrete, clearly dated 29 Nov event.
Brief 32 now reads "Alcântara: Innospace suborbital test succeeds",
pin at Alcântara, Brazil (-2.40, -44.42).

**What was left out (DATE CHECK box + `news.md`):** the 28 Nov stories
already covered in yesterday's edition (Kunar blast, Myanmar airstrike,
Houthi–Saudi strikes, Spain vote eve, UK pensions hack, 1,246 drones,
Uganda Ebola trial, Guinea-Bissau junta, Taiwan vote, N. Korea crypto,
LA quake, Macy's parade, Shiffrin, Falklands tribunal, VRAEM crash,
Lula pick, Argentina gambling ban), plus Mike Love (died 28 Nov), the WHO
measles report (27 Nov), S&P's France outlook (28 Nov) and the Duterte
trial (starts 30 Nov).

## Design decisions

- Winner system from the 20261126 winning entry (gentle-otter-27, final
  rate 0.858): white high-contrast broadsheet, huge black serif masthead
  on white, full-width top stat strip of 6 huge numbers, THE DAY IN UTC
  timeline row, 13 illustrated cards with WHY IT MATTERS lines on the
  leads, region chips, dotted world map with numbered pins, DATE CHECK
  box, verification pills.
- All 13 scenes are new, written fresh from the ILLUSTRATION lines in
  `news.md` — flat SVG, 2–4 colour palettes, subjects raised into the
  top ~34 units of a 200×48 viewBox because the stat ribbon covers the
  slot's bottom. Nothing copied from any previous entry.
- Verification pills set honestly: Bern = OFFICIAL (Federal Statistical
  Office); SpaceX and Cloud One = REPORTED (single-source reports vs
  denials); Jeddah and Zaporizhzhia = CONFIRMED for the verified facts,
  with the contested claims attributed in the body text.
- Map rebuilt from fresh data: Natural Earth countries.geo.json (180
  countries) downloaded for this edition; dotted landmass generated in
  the build script; pins placed by lat/lon with a repulsion pass
  (minimum badge-centre distance 16.9px) and leader lines where a badge
  was pushed from its true location (Israel/Gaza/Jordan cluster,
  Madrid/Valencia). Shared locations (Washington ×2, Gaza ×2, Beijing
  ×2, London ×2) share one dot with badges fanned out.
- Three fonts, distinct jobs, Google Fonts (SIL OFL): Playfair Display
  700 (masthead/headlines), Libre Franklin 400 (body/labels), Oswald 600
  (stat bands, labels, badges). Woff2 files downloaded fresh into
  `fonts/`.

## Fixes found in the first renders

1. **Page 129px too tall** (footer bottom y=1153) → stat number wrapped
   to 2 lines ("2,000 MIGRANTS" at 23px); masthead 56→50px; lead WHY
   lines trimmed to one line; briefs tightened; DATE CHECK trimmed to
   2 lines; legend to 1 line. Footer now bottoms at y=1021.
2. **Feature labrow wrapped to 2 lines** (34px) — city + region + pill
   too wide for 184px cards → short region labels (MIDEAST, N AMERICA).
3. **Pins 4 and 5 only 1.2px apart** (Jerusalem/Gaza) → repulsion pass
   with leader lines; minimum badge distance now 16.9px.
4. **Madrid scene read empty** (tiny ballot box, crowd cut by ribbon) →
   rebuilt bigger: taller buildings with more windows, larger flags,
   bigger ballot box and table, crowd heads raised with raised arms.
5. **Jeddah plane read as a dark blob** → redrawn as a clean transport
   silhouette: rounded fuselage, tail fin, wing, engines, cockpit
   windows, Pakistani flag, control tower.
6. **Knesset scene sparse** → added chamber benches with seated figures
   on both sides and larger central figures.
7. **Briefs 16, 23, 25, 26 clipped** (scrollWidth > clientWidth) →
   trimmed; brief 30 trimmed after the second pass.

## Verification

- PNG 1024×1024, 287,421 bytes (< 1 MiB). ✔
- `node render.mjs` run twice → identical SHA-256
  `fa149cc5670c95d8cde7d71553bc6f9b69499666a60122f5c53681b1ff58765e`.
  Deterministic. ✔
- `main.ts` run with MAKEFUN_OUTPUT_DIR set to two different empty dirs
  → exit 0 both times, all three entry.png SHAs identical. ✔
- Layout measurement (Playwright, work-dir `measure.mjs`): page
  scrollWidth/scrollHeight exactly 1024; 0 clipped cards; 0 wrapped
  headlines (all 2 lines); 0 clipped briefs; all 32 pins visible,
  minimum badge-centre distance 16.9px (≥ 15). ✔
- Visual inspection at full size + 2× leads/feature zooms + 2× map zoom:
  all 13 scenes legible and relevant; stat ribbons readable inside every
  scene; map is real dotted country outlines with all 32 badges legible;
  no clipped or colliding text. ✔

## Cosmetic flaws noticed

- The Jeddah transport plane is still a fairly simple silhouette; the
  wing reads as a small fin at this size, but the plane shape is clear.
- The Lusail F1 car is a thin silver wedge — recognisable as a race car
  only with the chequered flag and floodlights around it.
- The dotted map reads light at full-page scale (by design, as in the
  winning entry); the Europe/Middle East pin cluster is dense, though
  every badge is legible and leader lines point to the true locations.
- The Gaza scene's watchtower and the Tbilisi banner are small details
  that only resolve at 2× zoom.

## Files

- `entry.png` — the image for Hap to grade.
- `main.ts`, `render.mjs`, `news.md`, `REPORT.md`, `TESTS.md`,
  `README.md`, `LICENSE`, `.makefun/owner.json` — payout wallet
- `fonts/` — PlayfairDisplay-700.woff2, LibreFranklin-400.woff2,
  Oswald-600.woff2 (Google Fonts, SIL OFL 1.1)

Build-time-only files (NOT in the repo) live in
`~/workspace/makefun/entries/news-image-20261129-work/`: `gen_entry.py`
(generator), `scenes.py` (the 13 scenes), `render.html` (generated page),
`measure.mjs` / `debug.mjs` / `debug2.mjs` (layout checks),
`countries.geo.json` (fresh Natural Earth download, source data).

## Not done (by design)

- No GitHub repo created, nothing pushed, nothing submitted to make.fun.
- No transcript bundle built (needed only for a real submission).
- No X post.
