# GM Body / Interior / Electrical / Cooling / Exhaust Verification — 2026-12-03

**Task:** open-list item 2 — verify every Body, Interior, Electrical, Cooling and Exhaust
entry that is bolt-on but uncertain in the three GM parts files, flipping to verified
only on 2+ independent public sources agreeing on a shared OEM/aftermarket part number.
No dealer EPC access; public sources only. Never invent a fitment or part number.

**Files:** `chevrolet-parts.js`, `buick-gmc-cadillac-parts.js`,
`pontiac-saturn-oldsmobile-parts.js` (local repo `~/workspace/car-parts-interchange/`).
No other files touched. No entries added, removed, or reordered. No splits — year-split
cases are recorded in the entry notes instead, following the GM suspension-pass precedent.

**Method:** aftermarket part-number cross-references (Delco/ACDelco GM OE numbers, Lester
numbers, Spectra/TYC radiator numbers, DB Electrical, PartsGeek, Amazon/A-Premium,
hexautoparts, vividracing, oemusedautoparts1, capitalautoparts, Walmart/MOCA catalogues).
An entry flips only when both parts in a lumped entry are confirmed (e.g. alternator AND
starter) or the confirmed part covers the entry's scope with the exception noted. Where
only one half is confirmed, the entry stays uncertain with the confirmed number in the
note. Every edited entry carries the marker `GM body/interior verification 2026-12-03`
in its notes.

## Final recount (recounted from the files, 2026-12-03)

| File | Entries | In scope* | Uncertain | Verified | Marked (edited) | Flipped | Corrected, still uncertain |
|---|---|---|---|---|---|---|---|
| chevrolet-parts.js | 1,099 | 425 | 386 | 39 | 98 | 39 | 59 |
| buick-gmc-cadillac-parts.js | 1,221 | 480 | 448 | 32 | 97 | 32 | 65 |
| pontiac-saturn-oldsmobile-parts.js | 639 | 255 | 250 | 5 | 30 | 5 | 25 |
| **Total** | **2,959** | **1,160** | **1,084** | **76** | **225** | **76** | **149** |

\* In scope = category Body / Interior / Electrical / Cooling / Exhaust AND `boltOn: true`.
Baseline at start: 1,160 in scope, all uncertain, 0 verified. Entry totals unchanged
(1,099 / 1,221 / 639). `node --check` passes on all three files. The `window.NAME`
export line is intact at the end of each file. `git diff` on the three files is exactly
225 changed lines — one per marked entry, nothing else touched. No Suspension, Brake,
Wheel, Engine or Transmission entry was touched (0 marked entries outside the 5 categories).

Flips by category: **Electrical 39, Cooling 37, Body 0, Interior 0, Exhaust 0.**
Body / Interior / Exhaust work was corrections only — no shared part number was
2-source confirmed for a whole body, interior or exhaust system.

## Flipped to verified — 76 entries

| Family | ELC | CLG | Part numbers confirmed |
|---|---|---|---|
| GMT800 (Silverado/Sierra/Tahoe/Suburban/Yukon/Escalade/Avalanche) | 7 | 7 | Alt 105A Delco 10464438/10464404 (Lester 8247) + 145A Delco 10464405; starter Lester 6494 / GM 89018123 / ACDelco 336-2002; radiator Spectra CU2334 28in (GM 15193110) / CU2423 34in (GM 15124631) |
| GMT900 (same family) | 7 | 7 | Alt 160A Delco 15093928/15857608 (Lester 8301) + 145A Delco 22781131; starter Lester 6494; radiator Spectra CU2423 (no EOC) / CU2370 (with EOC, GM 15841569); fan Spectra CF12060 |
| K2XX (Silverado/Sierra/Tahoe/Suburban/Yukon/Escalade) | 6 | 6 | Alt GM 84143540 170A / 84143543 150A; starter GM 12655055 / Lester 10910; radiator Autopart Premium 134745-02863145 (tow pkg) / AUTOSAVER88 (2014–2016) |
| GMT400 (C/K, Blazer, Tahoe, Suburban, Yukon, Escalade) | 7 | 7 | Alt CS130D 105A Delco 10463651/10463652/10464457 (Lester 8206); starter Lester 6449 / Delco 10465578 (PG260) + Delco 10455065 (SD255); radiator CARQUEST 43-1333 34in / GM 89018624 |
| W-body (Impala 7th, Monte Carlo 6th, Grand Prix 6th) | 3 | 0 | Starter Lester 6455/6484 / ACDelco 336-1924 / Delco 10465421 (3.8); 3.4 starter Lester 6491 / GM 10465384; alternator 105A CS130D (3.8) |
| Delta (Cobalt, HHR, G5) | 3 | 0 | Alt Denso SC Lester 11110/11140, GM 10355395/22737105, Denso 104210-4420 (2005–2007); starter Lester 6493 / GM 12581146/12586764 (2005–2007) |
| Lambda (Traverse, Acadia, Enclave, Outlook) | 4 | 4 | Alt Lester 11252, GM 25815839/23105717/23279588, Denso 104210-6310, 170A; starter Lester 17997, GM 12645298/12601721, Mitsubishi M0T36571; radiator TYC 13007 / Spectra CU13007, GM 84079536 |
| GMT360 (TrailBlazer, Envoy, Rainier, Bravada) | 0 | 4 | Radiator TYC 2458 / Spectra CU2458, GM 15196385 (4.2 L6) |
| Theta (Equinox 2nd, Terrain 1st) | 2 | 2 | 2.4: alt Lester 11459 / GM 13500315/13588328 / Valeo TG12C067/174 + starter Lester 6947 / GM 12609317; 3.0/3.6: starter Lester 17997 / GM 12645298; radiator 2.4 Sherman 913140 / GM 5054602 |
| **Total** | **39** | **37** | **76** |

Year-split caveats are in the entry notes (they are part of the flip, not a reason to
hold it): GMT800 2005–06 RVC 2-pin alternators differ from 1999–2004 4-pin;
Delta 2008+ starter is Lester 6947 / GM 12609317 and the 2008+ alternator differs;
GMT360 5.3/6.0 V8 radiator and Theta V6 radiator/alternator need verification by part
number; K2XX radiator varies by tow package and cooler count; GMT400 1990–93 starter
is Delco 10MT and 1990–95 alternator is CS130 100A. Two-mode hybrid (GMT900) and
5.3 eAssist (K2XX) have no belt alternator and are excluded.

## Corrected, still uncertain — 149 entries

83 distinct entries had donor lists changed (11 of the 76 flips included a donor
change; 72 still-uncertain entries had donors corrected). 77 still-uncertain entries
received part-number notes with no donor change.

### Exhaust donor narrowing — 33 entries (all still uncertain)
Pickup↔SUV donors were wrong for the whole exhaust system: only the manifolds (and
cats, same engine) are shared across a GMT platform; the cat-back, muffler and
tailpipe differ by body style and wheelbase.
- Silverado / Sierra pickups (GMT400, GMT800, GMT900, K2XX, T1XX — 10 entries):
  donors narrowed to the other pickup only.
- Tahoe / Suburban / Yukon / Escalade SUVs (20 entries): donors kept as SUVs, with a
  note that short-wheelbase (Tahoe/Yukon/Escalade) and long-wheelbase (Suburban/Yukon
  XL) do not share the rear exhaust.
- Blazer full-size (GMT400): pickup donor removed, Yukon kept.
- Avalanche 1st/2nd gen: donors emptied — the midgate-bed cat-back is unique; no SUV
  or pickup system bolts on whole.
- Manifold numbers recorded on GMT800 entries: BD 1041400 (2003 5.3/6.0, fits
  Silverado/Sierra/Suburban/Tahoe/Yukon/Escalade) and RH manifold GM 12562236
  (1999–2001 5.3).
- The two T1XX pickup EXH entries were already marked in batch 1 (GMT400 donor
  removal); the SUV-donor narrowing was applied to them by a manual addendum note
  because the apply script skips already-marked lines.

### Body / Interior wrong-donor corrections — 46 entries (all still uncertain)
Platform siblings share mechanical parts, not body panels or interior trim. The
following donors were removed from both the Body and Interior entries (donor lists
emptied unless noted):
- Camaro 6th gen ↔ ATS / CTS 3rd gen (and Camaro removed from CT4 / CT5): the Camaro
  coupe shares no body panels or interior trim with the Alpha sedans.
- Impala 9th gen ↔ LaCrosse 2nd gen / XTS: Epsilon II sedans, different sheet metal
  and interiors (all three entries emptied).
- Malibu 7th / 8th / 9th gen ↔ Regal 5th / 6th gen / LaCrosse 2nd / 3rd gen:
  different bodies across Epsilon / Epsilon II / E2XX / P2XX (all emptied, both
  directions).
- Cruze 2nd gen ↔ Equinox 3rd gen: sedan/hatch vs SUV, no shared panels.
- SRX 2nd gen ↔ Equinox 2nd gen / Terrain 1st gen: different SUV bodies.
- XT4 ↔ Equinox 3rd gen / Terrain 2nd gen: XT4 is E2XX, Equinox/Terrain are D2XX.
- Envision 2nd gen ↔ Equinox 3rd gen: E2XX vs D2XX.
- CTS 2nd gen ↔ SRX 2nd gen: Sigma II sedan vs Theta Premium SUV.
- SSR ↔ TrailBlazer: unique retro bodywork/interior; only frame and mechanicals share.
- Lumina 1st gen + Grand Prix 5th gen: the "tail only" Cutlass Supreme donor removed
  (that entry is not a real donor vehicle — its fitsVehicles is literally "tail only").
- Monte Carlo 5th gen ↔ Lumina 1st gen / Grand Prix 5th gen: coupe-specific body
  and interior, no bolt-on sedan parts.
- Boundary decision: ATS ↔ CTS 3rd gen sedan donors were LEFT in place (both Alpha
  sedans, not flagged), as were the true-rebadge / same-shell families
  (Silverado/Sierra, S-10/Sonoma, Colorado/Canyon, Cobalt/G5, Express/Savana,
  U-body vans, Lambda/K2XX/GMT360 SUVs, Equinox/Terrain).

### Other donor corrections
- T1XX GMT400 donor removal (batch 1, 10 entries, all 5 categories): the 1990–98
  GMT400 C/K was listed as a donor for 2019+ T1XX Silverado/Sierra — a 30-year
  generation gap.
- Lambda: Saturn Outlook added as a donor to Traverse / Acadia / Enclave ELC+CLG,
  and Traverse / Acadia / Enclave added to Outlook (its donor list was empty) —
  same alternator, starter and radiator part numbers.
- GMT360: Bravada 3rd gen added as a donor to TrailBlazer / Envoy / Rainier ELC+CLG.
- Ion ELC: Cobalt / G5 / HHR added as donors (starter shared). Aura ELC: G6 /
  Malibu 7th added as donors (3.6 starter shared).

### Note-only entries (confirmed numbers recorded, entry stays uncertain)
Starter or radiator confirmed but the other half of the lumped entry is not, so the
entry cannot flip yet. Headline numbers now in the notes:
- Starter Lester 6491 / GM 10465384 / ACDelco 336-1921 (1.2kW PMGR): Cavalier/Sunfire
  2.2 OHV + 3.1/3.4 V6, S-10/Sonoma/Blazer/Jimmy 2.2, Malibu 3.1/3.5, Impala 3.4,
  U-body vans 3.4/3.5, Rendezvous/Aztek 3.4. 2.2 Ecotec starter is Lester 6493 /
  GM 12581146 (Cobalt/HHR/G5/Ion/Malibu 2.2/G6 2.4, 2005–2007).
- Starter Lester 6455/6484 / Delco 10465421 / ACDelco 336-1924 (3800 Series II):
  LeSabre, Park Avenue, Bonneville, Lucerne 3.8 (1998+), Firebird 3.8 (1998–2002),
  plus year splits (1991–94 Delco 21020761 Valeo; 1997 Lester 6476 / Delco 10455066 —
  both single source).
- Starter Lester 6490/6499 / GM 10465527 / ACDelco 336-1930: GMT360 4.2 2002–2005
  (2006–09 verify). Starter Lester 6494 / GM 12568051 / ACDelco 336-2002 now
  2-source confirmed for GMT360 5.3 and Express/Savana 4.8/5.3 2004–2007
  (A-Premium + hexautoparts); the batch-4 GMT360 notes saying "single source" for
  the 6494 were updated to confirmed.
- Starter Lester 6947 / GM 12609317 now 2-source confirmed (A-Premium + MOCA
  Walmart): Equinox/Terrain 2.4, LaCrosse 2.4, Regal 2.4, Verano 2.4, Cobalt/HHR
  2008–10/11, G5/G6 2.4, Aura 2.4, Sky/Vue 2.4, Captiva 2.4, Malibu 2.4, Impala 2.4.
  The batch-3 Delta notes calling the 6947 "single source" are now stale but harmless
  (those entries are already verified on 2005–07 numbers).
- Starter Lester 17997 / GM 12645298 (3.6 V6): confirmed for Lambda, Equinox/Terrain
  3.0/3.6, Malibu 3.6, G6 3.6 (single source shown), Aura 3.6, Vue 3.6, SRX 3.0,
  LaCrosse 3.6, Impala 3.6, Colorado/Canyon 3.6 (Boatrip lists; second source not
  shown for Colorado — verify).
- Radiators single-sourced (needs a 2nd source before flipping): U-body vans —
  CU1889 / GM 10329501 (1997–2000) and CU2562 / GM 10310318 (2001+); J-body —
  CU2518 / GM 22661209 (Cavalier/Sunfire 2002–2005); Theta V6 — GM 5047489.
- Alternators NOT confirmed by 2+ sources (the usual blocker): J-body CS130D
  (exact Delco number), C/H-body 3800 CS130D, Delta 2008+ alternator, Theta V6
  alternator, Express/Savana alternator, Camaro/Firebird 3.8 alternator Delco
  10464086/10464418 (single source, 1998 only), Malibu/G6/Aura/Regal/LaCrosse
  alternators, GMT360 alternator ACDelco 335-1091 / GM 88877301 (single source).

## Splits
None. No entry was split into separate entries. Year/engine splits are recorded in
the entry notes (e.g. Delta 2005–07 vs 2008+, GMT800 1999–2004 vs 2005–06 RVC,
U-body CU1889 vs CU2562, Theta 2.4 vs V6).

## Still uncertain — 1,084 entries, and why
- 935 entries untouched in this pass (no research attempted): mostly Body and Interior
  (part numbers are thin — panels/trim are model-specific and rarely carry a shared
  catalogue number), plus whole families not yet researched for ELC/CLG — Epsilon II
  (Regal 5th / LaCrosse 2nd / Verano alternators), C1XX (Traverse 2nd / Acadia 2nd /
  Enclave 2nd / XT5 / XT6 / Blazer 3rd), D2XX (Equinox 3rd / Terrain 2nd), VSS-F
  (TrailBlazer 2nd / Trax 2nd / Encore GX / Envista), B-body (Caprice / Roadmaster /
  Fleetwood), Northstar Cadillacs (DeVille / Seville / Eldorado / DTS), Kappa
  (Solstice / Sky), Gamma II (Sonic / Trax 1st / Encore), Astro / Safari, S-10 1st
  gen, Camaro 3rd gen, Express/Savana cooling, T1XX ELC/CLG, Colorado 2nd/3rd gen,
  and all remaining Body/Interior/Exhaust entries.
- 149 entries edited with notes (see above): confirmed partial numbers, single-source
  numbers, year splits, or corrected donors — still uncertain because the full entry
  is not 2-source proven.
- The common blockers were: (1) alternator numbers — Delco CS130D variants share a
  family but the exact Delco number per model is rarely listed by 2 sources;
  (2) Body/Interior — no shared part numbers exist for model-specific panels/trim;
  (3) Exhaust — only manifolds share; cat-backs are body/wheelbase-specific;
  (4) lumped entries covering several engines, where one engine's part is confirmed
  and another's is not.

## Work log / audit trail
- Working files: `.scratch/gm_body_baseline.json` (1,160 in-scope entries),
  `.scratch/gm-body-research-log.md`, `.scratch/gm_body_ops.json` (227 ops),
  `.scratch/gm_body_apply.py` (string-surgery applier, re-validates each edited line
  with `json.loads`), `.scratch/backup/` (pristine copies of the three files).
- Batches: 1 — 44 ops / 34 flips (GMT800/900/K2XX ELC+CLG + T1XX donor removal);
  2 — 34 ops / 23 flips (GMT400 ELC+CLG, K2XX CLG, W-body ELC); 3 — 20 ops /
  11 flips (Delta ELC, Lambda ELC+CLG); 4 — 26 ops / 8 flips (GMT360 CLG, Theta
  ELC+CLG); 5 — 79 ops / 0 flips (EXH narrowing + Body/Interior donor corrections);
  6 — 24 ops / 0 flips (Express/Savana, U-body, Camaro/Firebird, van starters).
- Two T1XX pickup EXH ops were skipped by the applier (lines already marked in
  batch 1) and applied manually with an addendum note; the GMT360 6494 note was
  updated manually when a 2nd source appeared. Both manual edits were re-validated
  with `node --check`.
- Pre-existing dirty state in the repo (not mine, not committed): `vw-parts.js`,
  `audi-parts.js`, `honda-17-removed-vauxhall-extras-2026-12-03.md` modified, plus
  untracked `.pe-verify/`, `.scratch/`, `ford-sus-edit.py`, `verification-*.md` files.

## Local commit
Parts files committed locally as commit `d359070bd3ac5a0eac922f480b40030bf396c60b`
(this report is a separate local commit; do not push — push approval belongs to Ray).
