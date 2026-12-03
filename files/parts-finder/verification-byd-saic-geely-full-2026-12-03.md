# BYD / SAIC / Geely — Full Verification Pass, 2026-12-03

Scope: `byd-saic-geely-parts.js` only. No other file touched, no commit, no push.
Method: flip to verified only on 2+ independent public sources agreeing; add OEM part
number + sources to the entry's notes. Correct what's wrong; split lumped entries where
variants differ. Nothing invented. What cannot be proven stays uncertain.
Sources used: parts catalogues (DOLZ, MANN-FILTER, DENSO, KYB/TecDoc, Elring),
fitment guides (tirewheelguide, avtoreference, cars-size.com, FitmentX, wheel-fitment.com,
manchesteralloys, wolfrace), spec databases (auto-db, Wikipedia, 17vin, nanxipower,
BRISK, Partfinder, eautoexport, Guazi, xnmotors, sglauto, LFI Wheels, ANKUSI),
manufacturer listings (Dingzheng brake discs, epiesa.ro, onlinecarparts.co.uk).

## Counts (verified by Node eval, before and after)

| | Before | After | Change |
|---|---|---|---|
| Entries | 953 | 955 | +2 (splits) |
| Verified (boltOn true AND uncertain false) | 58 | 74 | +16 |
| Uncertain (incl. swaps) | 895 | 881 | −14 |
| Swaps (boltOn false) | 6 | 6 | 0 |
| Duplicate partCodes | 0 | 0 | 0 |

By category, before → after (total / verified):

| Category | Before | After |
|---|---|---|
| Engine | 101 / 0 | 103 / 14 |
| Transmission | 130 / 0 | 130 / 0 |
| Brake | 121 / 8 | 121 / 8 |
| Suspension | 121 / 3 | 121 / 4 |
| Body | 120 / 0 | 120 / 0 |
| Interior | 60 / 0 | 60 / 0 |
| Electrical | 60 / 0 | 60 / 0 |
| Cooling | 60 / 0 | 60 / 0 |
| Exhaust | 60 / 0 | 60 / 0 |
| Wheels | 120 / 47 | 120 / 48 |

Entries with donors: 119 (unchanged — no donor list was altered).
`node --check` passes on the edited file. File header updated (48 wheels / 4 struts
verified, plus a full-pass summary line).

## Flipped to verified (16)

### Engines (14, incl. 1 new split entry)
- `BYD-ENG-BYD483QA` — 1.8L in F3, G3, L3 (Wikipedia F3; DENSO; motortec; KOIN).
- `BYD-ENG-BYD473QE` — 1.5L in F3, Surui, G3, L3, Qin Pro (nanxipower; nofearautoparts;
  Wikipedia F3/L3; DOLZ; MANN). Fits corrected at the same time (see below).
- `BYD-ENG-BYD476ZQA` — 1.5T 154hp in all 8 listed models (BRISK; DOLZ; MANN; auto-db;
  BitAuto).
- `BYD-ENG-BYD483QB` — 2.0L in F6, G6, S6 (nanxipower; 17vin; DENSO; BitAuto).
- `BYD-ENG-4G69` — Mitsubishi 4G69, full code 4G69S4M, 2.4L in F6, S6
  (17vin; DENSO; BitAuto; Partfinder).
- `BYD-ENG-BYD487ZQA` — 2.0T 205hp in S7, Song, Tang 1st, Tang 2nd
  (BitAuto; 17vin; auto-db; eautoexport; DOLZ; Partfinder).
- `BYD-ENG-BYD472QA` — 1.5L DM-i in Qin Plus DM-i, Song Pro DM-i, Song Plus DM-i
  (auto-db; eautoexport; sglauto; 17vin). Renamed from `BYD-ENG-2021`; Song Plus added.
  Caveat noted: 2025+ Qin Plus facelift DM-i uses 472QC, not 472QA.
- `SAIC-ENG-15S4C` — 1.5L NA in MG GT, MG ZS 1st, MG3 1st, Roewe i5
  (nanxipower; Partfinder; Wikipedia MG5; accio). MG GT also used 15S4G in 2014-15 (noted).
- `SAIC-ENG-10E4E` — 1.0T 3-cyl in MG ZS 1st, MG6 2nd, Roewe i5, Roewe i6
  (nanxipower; Partfinder; auto-db; autohints). i5 1.0T is 2020+ only (noted).
- `SAIC-ENG-15C4E` — 1.5T in MG6 2nd, Roewe i5 (nanxipower). Same code, different tunes:
  133kW MG6 vs 127kW i5 (noted).
- `SAIC-ENG-15FDE` — 1.5T 188hp in MG7 2nd, Roewe RX5 3rd (Wikipedia MG7/RX5; xnmotors).
- `SAIC-ENG-15E4E` — 1.5T 169hp in GS, HS, MG RX5, Roewe RX5, RX5 Max, i6
  (nanxipower; Wikipedia RX5/RX5 Max; auto-db; dhengine).
- `SAIC-ENG-20L4E` — 2.0T in GS, HS, MG RX5, Roewe RX5, RX5 Max
  (alfawiki; Wikipedia RX5/RX5 Max; gestarauto/asiapartsstore; carsart).
- `BYD-ENG-BYD476ZQD` (NEW, split from `BYD-ENG-2022`) — 1.5T 185hp in Song Plus
  1.5T petrol 2020-2021 and Song Pro 1.5T 185hp (2021 Xiaoyun / Pro II)
  (DOLZ; Wikipedia Song Plus table; MANN; 17vin; eautoexport).

### Suspension (1)
- `MG-SUS-MGZS1-FSTRUT` — KYB 3340406 (front right) / 3340407 (front left), Excel-G,
  for the MG ZS 1st gen (PicClick + epiesa.ro TecDoc-based + onlinecarparts.co.uk
  TecDoc equivalents; OE MG 10242085/10352327/10477011/10573459/11148554/11595676).
  Single-model entry: the part numbers and ZS fitment are verified, no donor claimed.

### Wheels (1)
- `BYD-WHL-SEALDMI1-5X120` — Seal DM-i 5x120 / 64.1mm / M14x1.5
  (ANKUSI Seal 07 2025 + LFI Wheels Seal fitment guide, PCD per BYD owner's manual).
  The Alibaba 5x114.3/66.5/M12 claim is a single low-quality source and is rejected.

## Corrections (no flip — stays uncertain)

- `MULTI-ENG-4G18` → `BYD-ENG-4G18` (F3 1.6 only) + NEW `GLY-ENG-JL4G18`
  (EC7 1.8). The file lumped two different engines: the F3's 1.6 is the Mitsubishi
  4G18/DA4G18; the EC7's 1.8 is Geely's JL4G18 (Elring; carfat; MotorSift).
- `BYD-ENG-BYD488QA` — G6 removed from fits. No source puts the 2.4 in the G6
  (Valeo lists the G6 as 476ZQA + 483QB only). S6 2.4 = 488QA is confirmed
  (BitAuto; 17vin; KOIN; DOLZ; evparto) but the entry is now single-model.
- `BYD-ENG-2017` → `BYD-ENG-BYD476ZQA-SONGDM` — the Song DM 1.5T is 476ZQA
  (jh-usedcar; MANN). Duplicate of `BYD-ENG-BYD476ZQA`, kept per convention.
- `BYD-ENG-2022` → `BYD-ENG-BYD476ZQB` (Song Pro 1.5T petrol 2019-2021, 160hp) +
  NEW `BYD-ENG-BYD476ZQD` (verified, above). Two different engines were lumped:
  476ZQB (160hp, 6MT/6DCT) vs 476ZQD (185hp, 7-DCT). The Song Pro DM hybrid also
  uses 476ZQB. Note: Wikipedia's Song Plus infobox says the petrol is "BYD472ZQA" —
  that conflicts with its own powertrain table (476ZQD) and with DOLZ/MANN/17vin;
  476ZQD is used.
- `RW-ENG-2024` → `RW-ENG-15FDE-D5X` — the RX5 3rd-gen D5X PHEV engine is 15FDE
  (Wikipedia; avtotrend). Duplicate of `SAIC-ENG-15FDE`, kept per convention.
  D5X tune is 110kW vs eRX5 138kW — same code, different calibration.
- `GLY-ENG-4G15` — Emgrand 4th gen removed from fits (its 1.5 is JLC-4G15B 2021-22,
  then BHE15-AFD 2023+). EC7-only now; EC7 1.5 = JLY-4G15/JL4G15D.
- `GLY-ENG-BHE15` — code is BHE15-AFD for 2023+ cars (mymotorlist; carnewschina;
  racer-house; Wikipedia); 2021-2022 cars are JLC-4G15B (114hp), 2026+ is
  BHE15-CFN. Year split recorded in the note, entry not split.
- `BYD-ENG-BYD473QE` — Qin 1st gen (DM) removed from fits (Qin DM = 476ZQA);
  Qin Pro/Plus added (473QE is the Qin Pro 1.5L petrol trim only; DM-i = 472QA,
  1.5T = 476ZQA). Flipped (above).

## Engine codes added to notes (single-model entries, stay uncertain)

All seven DM-i / DM-p singles that said "no public engine code found" now have codes:
- Qin L DM-i 5.0 = **BYD472QC** (Wikipedia infobox; Guazi; madeinchina). The Wikipedia
  powertrain table's "BYD476QC" looks like a typo — 476QC appears nowhere else.
- Song Pro 1.5T DM = **BYD476ZQB** (MANN; auto-db; 17vin).
- Song Plus 1.5 DM-i = **BYD472QA** (sglauto; 17vin). Duplicate of `BYD-ENG-BYD472QA`.
- Han 1.5T DM-i = **BYD476ZQC** (MANN; centuryautomobile; chinausedevs; BitAuto).
  Note: 2025+ Han DM-i (DM 5.0) may use 472ZQB instead — verify by VIN/year.
- Han 1.5T DM-p = **BYD476ZQC** (same engine as DM-i; motors/AWD differ).
- Seal DM-i 1.5 = **BYD472QA** for 2023-2024 121km (17vin x2; carfolio);
  Seal 07 DM-i (2024+) 1.5 = **BYD472QC** (17vin).
- Seal DM-i 1.5T = **BYD476ZQC** for 2023-2024 (MANN; eautoexport; 17vin; BitAuto);
  Seal 07 DM-i (2024+) 1.5T Flagship = **BYD472ZQB** 115kW (17vin; BitAuto).

## Disputes worked, still open (notes updated with fresh evidence)

- **S6/S7/Song bore 60.1 vs 64.1** — unchanged split. Fresh: tirewheelguide (all
  markets, all trims) also says 60.1; a Song Plus OE alloy listing says 64.1.
  Now 60.1 = tirewheelguide + sizemywheels (OEM marking d60.1); 64.1 = avtoreference +
  FitmentX + BONOSS + Song Plus listing. No flip.
- **ZS 1st bore 56.1 vs 57.1** — still split. Fresh: manchesteralloys (UK) + tyrelia
  join 56.1; cars-size.com + tirewheelguide re-confirmed 57.1. Note: cars-size.com says
  the 2024+ petrol ZS is 56.1 and the ZS Hybrid+ is 5x112/57.1 — different cars.
- **GS bore 57.1 vs 56.1** — still split, now 4v3 for 57.1, but the 56.1 side has
  hub-measurement-type evidence (sizemywheels OEM marking d56.1, BONOSS CB56.1
  spacers, wolfrace "57.1 wheel / 56.1 vehicle, spigots supplied"). Working hypothesis
  recorded: the guides may list the wheel bore (57.1) while the hub is 56.1.
  Genuinely unresolved — measure the hub.
- **HS 1st-gen bore (pre-facelift 66.6 vs facelift 57.1)** — the split itself is
  confirmed (tirewheelguide 2020 = 66.6 all trims; cars-size.com facelift 2022-2024
  = 57.1; manchesteralloys AS23 = 57.1; primespares 2024 Trophy OE wheel 10949788
  = 57.1) but the changeover year is still fuzzy (2020 vs 2022) and the eHS bore is
  itself disputed (57.1 per ANKUSI vs 66.6 per wheelfitment.eu/driftshop). Entry
  stays lumped and uncertain per the pass-1 decision — no split, no flip.
- **HS 2nd-gen / RX5 3rd-gen bore 57.1 vs 66.6** — still open. For 57.1:
  cars-size.com (HS 2024-2026) + tirewheelguide RX5 III (2026/2027, ET38). For 66.6:
  FitmentX (MG RX5 2023-2027, AS33-specific) + avtoreference (HS II) + ANKUSI
  (HS 2025). Swiss ASTRA type data lists BOTH 57.1 and 66.6 for the HS Hybrid/PHEV.
  A China-57.1 vs export-66.6 market split is possible but unproven. No flip.
- **Lynk 06 market split (5x108 China vs 5x114.3 global)** — not resolved. No PCD/bore
  values surfaced in fresh searches (wheel-size.com has a 06 page, updated Aug 2026,
  but its values did not surface; Rengas24 confirms only the Lynk 01 at 5x108/63.4).
  Still single-source (tirewheelguide). Entry unchanged.
- **Surui bore 64.1 vs 60.1** — still disputed, but new evidence favours 60.1 for the
  rear: Dingzheng's Surui rear disc (OE 3502111, TRW DF8048, 259mm) has a hub
  centering diameter of 62mm — a 62mm disc centre hole cannot fit over a 64.1mm hub.
  Front hub still unmeasured. No flip.
- **Qin L thread** — still unknown (M12 vs M14). Not re-searched in this run; no new
  source found. Entry unchanged.
- **RX5 Max wheel** — still single-source (tirewheelguide 2019/2020, 5x112/66.6).
  Entry unchanged.
- **MG5 2nd front disc 280 vs 300** — still disputed. Fresh: Wagner ZD768A pad lists
  the 2021-2024 MG MG5 with a 280mm rotor, but the same pad fits VW PQ35 cars and
  EV Accessories lists the MG5 EV front disc at 300mm — which MG5 the Wagner listing
  covers is unclear. No flip.
- **Tang 1st front disc 328mm** — still single independent source (Dingzheng). Full
  dimensions now recorded: 328x28mm, 26mm min, centering 66mm, height 53.8mm,
  5+2+2 holes, PCD 120, vented, 9.48kg, Tang June 2015-June 2018, OE S6DM3501011,
  TRW DF8316S. Rear disc for reference: 315mm, OE S6DM3502011, TRW DF8317S.
  Needs a second source (autodoc/Brembo/TRW catalogue). No flip.
- **S6 front disc, Surui front disc, RX5 Max front disc** — sizes still unpublished.
  No flip. (Surui rear disc now recorded: 259mm, OE 3502111, TRW DF8048 — see below.)
- **GS 1.5T front struts 10342813/10342814** — still single-source. carchinaparts
  lists the pair on a second product page, but it is the same source. No flip.
- **RX5 rear shock OE 10331161** — OE number already has 2 sources (oe12345 +
  trustarauto) but no cross-model donor is confirmed; no new evidence in this run,
  so the pass-1 decision to leave both RX5 entries uncertain stands. No flip.

## Why Transmission / Cooling / Exhaust / Body / Interior / Electrical had no flips

These categories contain almost no verifiable interchange claims. They are
single-vehicle generic placeholders with no donor, no part number and no size —
e.g. Transmission = "5MT gearbox" per model; Cooling = "Radiator assembly";
Exhaust = "Exhaust rear silencer"; Body = "Headlight assembly" / "Front bumper
cover"; Interior = "Front seat assembly"; Electrical = "Engine control unit (ECU)".
There is nothing to verify against a second source: the part is not identified
beyond its generic name, and no cross-model claim is made. They stay uncertain,
as expected. The same applies to the Geely engine entries (per-model generic
displacement names, no codes, single-model each) and the single-model BYD/SAIC
engine singles that were not part of a multi-fit code (4G15S, 473QD, 473QF, 20A4E,
486ZQC) — codes were not invented for them.

## Notes and open leads (for a future pass)

- The file's Brake category is front-only by design: there are no rear disc or rear
  pad entries at all. The Surui rear disc (259mm, OE 3502111, TRW DF8048) and Tang
  rear disc (315mm, OE S6DM3502011, TRW DF8317S) data found in this pass is recorded
  in the front-disc / wheel notes, not as new entries.
- Song Max 1.5T = 476ZQB (MANN; DOLZ) — if Song Max is in the vehicle list, check
  whether its engine entry exists and is correct.
- 15E4E also fits the MG6 2nd (pre-facelift) and MG5 2nd; 10E4E also fits the MG5 2nd
  (nanxipower; dhengine) — flagged in the flipped notes, not restructured.
- nanxipower lists 473QF also in "F3 | Qin 1.5L petrol (2019-2021)" — too fuzzy to
  act on; needs a check.
- Qin Pro 2019+ and Song 2020+ 1.5T = 476ZQB variants — noted on the 476ZQA entry;
  a future pass could add 476ZQB fits for those models.
- GS rear shock sharing with the RX5 (OE 10331161) — accio lumps RX5/GS in one
  listing without separating them; needs a source that separates GS vs RX5 rears.
- DOLZ catalogue also gives BYD water-pump OE numbers that may help a future
  Cooling pass: 476ZQA pump OE 1052781700; 487ZQA pump OE 1100582700;
  473QE/QB/QF pump OE 1005536400; 488QA pump OE 1047975400.
- Hubs stay uncertain throughout (file convention — no hub part-number evidence).
- Type R wheel entries were not touched (different file, Ray's decision stands).

## What was NOT done

- No commit, no push to GitHub. No change to FREEBUFF.md, index.html, home.js, list.js,
  or any other file. Only `byd-saic-geely-parts.js` was edited (plus this report).
- Note: `git diff --stat` also shows `.project/TASKS.md` and
  `honda-17-removed-vauxhall-extras-2026-12-03.md` as modified — those changes are
  not mine; they were already in the working tree (this run only wrote the parts file).
