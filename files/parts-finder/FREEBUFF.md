# FREEBUFF — how to use the data files in this folder

This file tells the Freebuff agent exactly what each data file is, how to load it,
and the rules for showing it. Read this before wiring anything in.

## Load order (script tags, in this order per page)

1. The family's `-data.js` file FIRST (it declares its array on `window`).
2. The family's loader `.js` SECOND (it reads that `window` array).
3. `index.html` loads `data.js` then `app.js` — that page is the vehicle search only.

## Data files — what they are

| File | Array (`window.*`) | Entries | Verified bolt-on | Uncertain | Swaps (not bolt-on) |
|---|---|---|---|---|---|
| data.js | HONDA_VEHICLES | 180 vehicles | — | 55 vehicles | — |
| parts-data.js | HONDA_CIVIC_INTEGRA_PARTS | 76 | 43 | 28 | 6 |
| brakes-data.js | HONDA_CIVIC_INTEGRA_BRAKES_SUSPENSION | 57 | 35 | 17 | 5 |
| remaining-data.js | HONDA_CIVIC_INTEGRA_REMAINING_PARTS | 580 | 178 | 358 | 45 |
| accord-data.js | HONDA_ACCORD_TSX_TL_PARTS | 1,260 | 411 | 814 | 35 |
| pilot-data.js | HONDA_PILOT_MDX_ODYSSEY_PARTS | 661 | 209 | 424 | 28 |
| crv-data.js | HONDA_CRV_HRV_ELEMENT_PARTS | 417 | 83 | 317 | 17 |
| fit-data.js | HONDA_FIT_JAZZ_PARTS | 223 | 19 | 194 | 10 |
| s2000-data.js | HONDA_S2000_NSX_PARTS | 89 | 17 | 66 | 6 |
| kei-data.js | HONDA_KEI_PARTS | 168 | 14 | 148 | 6 |
| toyota-vehicles-data.js | TOYOTA_VEHICLES | 316 vehicles | — | 85 vehicles | — |
| toyota-cars-data.js | TOYOTA_CARS_PARTS | 493 | 100 | 373 | 22 |
| toyota-suvs-data.js | TOYOTA_SUVS_PARTS | 3,216 | 79 | 3,137 | 25 |
| toyota-trucks-vans-data.js | TOYOTA_TRUCKS_VANS_PARTS | 468 | 78 | 374 | 16 |
| lexus-data.js | LEXUS_PARTS | 532 | 136 | 378 | 18 |

Honda total: 9 parts files, 3,531 entries (1,009 verified bolt-on, 2,366 uncertain,
158 swaps) + 180 vehicles. Scope: 1990–2026, Honda + Acura only, no pure EVs.
Hybrids with a petrol engine are in.

Toyota total: 4 parts files, 4,709 entries (393 verified bolt-on, 4,262 uncertain,
81 swaps) + 316 vehicles. Scope: 1990–2026, worldwide, Toyota + Lexus, no pure EVs.
Hybrids / plug-in hybrids with a petrol engine are included. Every one of the 316
vehicle entries is covered by exactly one parts file.

## Pages — which file loads which

| Page | Data file | Loader |
|---|---|---|
| index.html | data.js | app.js (vehicle search) |
| civic-integra-parts.html | parts-data.js | parts.js |
| civic-integra-brakes.html | brakes-data.js | brakes.js |
| civic-integra-body.html | remaining-data.js | remaining.js |
| accord-tsx-tl.html | accord-data.js | accord.js |
| pilot-mdx-odyssey.html | pilot-data.js | pilot.js |
| crv-hrv-element.html | crv-data.js | crv.js |
| fit-jazz.html | fit-data.js | fit.js |
| s2000-nsx.html | s2000-data.js | s2000.js |
| kei.html | kei-data.js | kei.js |
| toyota-cars.html | toyota-cars-data.js | toyota-cars.js |
| toyota-suvs.html | toyota-suvs-data.js | toyota-suvs.js |
| toyota-trucks-vans.html | toyota-trucks-vans-data.js | toyota-trucks-vans.js |
| lexus.html | lexus-data.js | lexus.js |

## Rules — do not break these

1. **Interchange = direct bolt-on only, no modifications.** `boltOn: true` = it bolts
   straight on. `boltOn: false` = a famous swap / conversion. NEVER show a
   `boltOn: false` entry as a direct fit — only under "Conversions" / "Swaps",
   clearly marked as NOT a bolt-on.
2. **Uncertain entries are not confirmed fits.** `uncertain: true` means verify by
   VIN / OEM part number before publishing. Never show its `donorVehicles` as a
   confirmed fit. Show them only as "Candidate donors — not confirmed" with the
   VIN-check warning. The loaders already do this — do not change that behaviour.
3. **Honda and Acura stay separate.** Never merge them. Cross-references only
   (e.g. "Acura MDX → fits Honda Pilot"). Same for every make pair.
4. **US Accord ≠ Euro/JDM Accord.** TSX is the Euro/JDM Accord, not the US Accord.
   Do not cross that split. HR-V Global (RV) ≠ HR-V North America (RZ) — different
   cars, do not merge. S2000/NSX share with almost nothing — do not force donors.
5. **Bolt patterns are safety-critical.** 5x114.3 and 5x120 never mix. Type R
   (FK2/FK8/FL5) and Type S (DE5) are 5x120, M14x1.5. EK9/DC2 Type R are 5x114.3.
   Do NOT change WHEEL-FK8TR-20, WHEEL-FL5TR-19, or WHEEL-DE5TS-19 in
   remaining-data.js — those entries are intentionally left as-is (DE5 centre bore
   is disputed: 64.1mm in some sources, 70.1mm in others — verify by VIN).
6. **Known disputes — leave marked uncertain, do not resolve by majority:**
   DE5 bore (above); TLX 2nd-gen / RLX 5x120 hub bore 64.1 vs 70.1mm; TLX 2nd-gen
   base studs M12 vs M14; 11th-gen Accord front rotor 293mm vs 312mm.
7. **No glass/windshield entries exist on purpose** — they could not be verified
   by part number, so they were omitted rather than guessed. Do not invent them.
8. **Do not invent part numbers, fitments, or donors.** If a fitment cannot be
   verified from the data, leave it out or mark it uncertain.

## Still to do on the Freebuff side

- Add jump links to the 5 new family pages in `index.html` (jumps section) and in
  each family page's jumps section, so every page links to every other family.
  The 5 new pages already link to each other and back to the existing pages.
- `app.js` (vehicle search) needs NO change — it reads `HONDA_VEHICLES` from
  `data.js`, which already lists every Honda/Acura generation.
- After this push, re-deploy from this repo so the live site picks up the new
  files. Then run the search test in `freebuff-search-test-plan-2026-12-02.md`
  (in the project workspace): 1999 Civic Si front brakes → 262mm rotor;
  2017 Civic Type R FK8 wheel → 5x120 only; 2004 Acura TSX K24A2 → TSX + Euro
  Accord CL9, never the US Accord.

## Corrections already applied in this push (2026-12-02)

- `data.js`: Odyssey North America 5th gen (RL6) engine corrected J35Y6 → J35Y7.
- `accord-data.js`: updated 1,251 → 1,260 entries (Inspire 6th-gen split into
  6th/7th gen, CL1 platform error fixed in 13 entries, ATTS claim removed, RLX
  removed from the e-CVT entry, WHL-5X120-UB5 flipped to uncertain).
- New families added: Pilot/MDX/Odyssey, CR-V/HR-V/Element, Fit/Jazz, S2000/NSX, Kei.
- `brakes-data.js` and `remaining-data.js` unchanged in this push.

## Toyota Step 1 — vehicle list only (2026-12-02)

- `toyota-vehicles-data.js` — array `TOYOTA_VEHICLES`, 316 entries (269 Toyota +
  47 Lexus), 129 nameplates (111 Toyota, 18 Lexus), 85 uncertain. Scope:
  1990–2026, worldwide, Toyota + Lexus, no pure EVs. Hybrids / plug-in hybrids
  with a petrol engine are included.
- **Vehicle list only — no parts fitment yet.** This file lists vehicles, not
  parts. Do not show parts interchange from it. Load it alongside
  `data.js` / `HONDA_VEHICLES` (the Honda vehicle list) when the site needs a
  Toyota/Lexus vehicle picker; Toyota parts files come later.
- Master research list: `toyota-master-list.md` in this same folder.
- Rules that carry over: **Toyota and Lexus stay strictly separate** (same as
  Honda/Acura — cross-references only, never merged). **Scion is listed under
  Toyota**, never as a separate make. **No pure EVs.** Uncertain entries
  (`uncertain: true`, 85 of them) must be verified by VIN before publishing
  any fitment — same rule as Honda rule 2 above.

## Toyota Step 2 — parts for all Toyota + Lexus models (2026-12-02)

- `toyota-cars-data.js` — array `TOYOTA_CARS_PARTS`, 492 entries (66 verified,
  404 uncertain, 22 swaps). Cars, hatchbacks, coupes, sports cars, kei cars.
  Page: `toyota-cars.html` + `toyota-cars.js`.
- `toyota-suvs-data.js` — array `TOYOTA_SUVS_PARTS`, 3,216 entries (14 verified,
  3,177 uncertain, 25 swaps). SUVs & crossovers. Page: `toyota-suvs.html` +
  `toyota-suvs.js`.
- `toyota-trucks-vans-data.js` — array `TOYOTA_TRUCKS_VANS_PARTS`, 467 entries
  (59 verified, 392 uncertain, 16 swaps). Trucks, vans & MPVs. Page:
  `toyota-trucks-vans.html` + `toyota-trucks-vans.js`.
- `lexus-data.js` — array `LEXUS_PARTS`, 478 entries (35 verified, 425 uncertain,
  18 swaps). Lexus only, labelled Lexus throughout. Page: `lexus.html` +
  `lexus.js`.
- **Still to do on the Freebuff side:** add jump links to the 4 new pages in
  `index.html` and in each family page's jumps section, then re-deploy from
  this repo. `app.js` needs no change.
- **Safety-critical traps in these files (do not "fix" them away):** GR Supra is
  5x112 / 66.6mm (BMW pattern); LC100/LC200 + Sequoia XK60 are 5x150, not
  6x139.7; Tundra pattern changed twice (6x139.7 → 5x150 → 6x139.7, bores
  differ); Hiace H300 is 6x130; LS went 5x114.3 → 5x120 at the 2007 LS 460;
  LX pattern is not constant (6x139.7 → 5x150 → 6x139.7); 86/GR86 bore is
  56.1mm. Avanza 3rd-gen pattern is disputed (5x100 vs 5x114.3) — leave
  uncertain. Most brake rotor diameters are deliberately unstated ("measure
  the rotor") — a verification pass is still needed; do not guess them.

## Toyota safety-critical verification pass 1 (2026-12-02)

- Brakes/Suspension/Wheels only, all 4 Toyota files. 219 entries flipped net to
  verified on 2+ independent public sources; ~104 corrected. In-scope uncertain
  466 → 303. Entry totals after the pass: Cars 493, SUVs 3,216, Trucks/Vans 468,
  Lexus 532 (4,709 total — Lexus grew by splits of wrong multi-generation
  groupings; Cars +1 from the GR Supra rotor split; Trucks +1 new Sienta wheel).
- Biggest corrections in this pass: FJ Cruiser front rotor is 319mm, not 338mm
  (338mm needs 4Runner calipers); RAV4 Prime brake pads are D1324, standard
  RAV4 XA50 pads are D2076 — never mix them; Grand Highlander and Century SUV
  are 5x120, not 5x114.3 (no 17in GH wheel, no 21in Century SUV wheel); LC200
  front rotor 340mm (2008–2015) / 354mm (2016–2021), not 338mm; GR Supra 2.0 =
  330mm front, 3.0 = 348mm front, bore 66.5mm (the old 340mm/60.1mm entry was
  split); Supra A80 Turbo front rotor is 323mm (315mm is the rear disc); TX/LM
  AH40 are 5x120/M14x1.5; CT200h is 5x100/54.1; LC500 front rotors are 400mm;
  LiteAce S400 is 5x114.3, not 4x100; 1st-gen Sienta is 4x100, not 5x100.
- **After this push, just re-deploy from this repo — no index.html / app.js /
  loader changes are needed for this pass.** The pages and loaders are unchanged.
- Full report: `verification-toyota-safety-critical-2026-12-02.md` in this same
  folder (Lexus detail: `verification-lexus-safety-critical-2026-12-02.md`).
- Still uncertain after the pass (303 safety-critical entries, mostly
  Suspension — springs, links, LCAs, rear shocks — and lumped brake entries
  that need splitting). Disputes left open: Avanza W100 pattern, Sienta 3rd-gen
  wheel size, Coaster bore 106.1 vs 110.1mm, Avanza 3rd-gen pattern, Pixis
  4x100 vs 4x110, LS460 brake-size trim boundary, GX550/LX600 rear 335 vs 320mm.
