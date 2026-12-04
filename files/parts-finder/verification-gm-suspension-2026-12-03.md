# GM Suspension Verification — 2026-12-03

Verification worker, item 1 (suspension). Scope: bolt-on uncertain suspension entries
(`boltOn: true`, `uncertain: true`) in the three GM parts files only.
Standard: flip to verified only when 2+ independent public sources agree on a shared
OEM/aftermarket part number. Part numbers + sources added to entry notes.
No dealer EPC; public sources only.

## Counts (recount-verified from the files after edits)

| File | Suspension entries | Bolt-on uncertain before | Bolt-on uncertain after | Flipped to verified | Marked (edited) in this pass |
|---|---|---|---|---|---|
| chevrolet-parts.js | 170 | 150 | 86 | 64 | 75 |
| buick-gmc-cadillac-parts.js | 192 | 177 | 132 | 45 | 68 |
| pontiac-saturn-oldsmobile-parts.js | 102 | 92 | 40 | 52 | 57 |
| **Total** | **464** | **419** | **258** | **161** | **200** |

- Entries checked and edited in this pass: **200** (161 flipped to verified, 39 corrected but left uncertain).
- Entries not touched in this pass: **219** — still uncertain, see "Still uncertain" below.
- Total entries in the three files unchanged: 1,099 / 1,221 / 639 (no entries added or removed).
- Bolt-on verified suspension total across the three files: 45 → **206**.
- All three files pass `node --check`. Marker "GM suspension verification" appears exactly 200 times
  (once per edited entry).

## Flipped to verified — by cluster (161)

### W-body 1st gen + Lumina 2nd gen + Intrigue — 16
- Front strut cartridge **KYB 366004**: Lumina 1st, Monte Carlo 5th, Grand Prix 5th, Regal 3rd,
  Cutlass Supreme, Lumina 2nd (6 entries).
- Rear strut **KYB SR4026**: Lumina 1st, Grand Prix 5th, Regal 3rd, Cutlass Supreme (4).
- Rear strut **KYB 335014** (1995–2001 cars only): Monte Carlo 5th, Lumina 2nd (2).
- Front strut **KYB SR4089** (+ Monroe 172903): Impala 8th (1).
- Front strut **Monroe 172177 / KYB SR4003 / KYB 339089** (Grand Prix-only): Grand Prix 7th (1).
- Front strut **Monroe 171670** / rear strut **Monroe 171671L/R** (Impala police/taxi only): Intrigue (2).

### B-body / D-body — 8
- Front shock **KYB KG4515** (+ KYB 344081): Caprice 4th, Roadmaster, Fleetwood RWD, Brougham, Caprice 3rd (5).
- Rear shock **KYB KG5504** (+ Monroe 5802): Caprice 4th, Roadmaster, Caprice 3rd (3).

### C-body / H-body — 17
- Front strut **KYB SR4022** (+ KYB 236007): LeSabre 6th/7th, Bonneville 8th/9th, Eighty Eight 10th,
  Park Avenue 1st, DeVille 7th, Ninety-Eight 12th, Fleetwood FWD front (9).
- Rear strut **KYB SR4023**: LeSabre 6th/7th, Bonneville 8th/9th, Eighty Eight 10th,
  Park Avenue 1st, DeVille 7th, Ninety-Eight 12th (8).

### J-body + Cavalier 2nd gen rear — 5
- Front strut **KYB SR4024** (+ KYB 334316, KYB 734038 AGX): Cavalier 3rd, Sunfire (2).
- Rear strut **KYB SR4025**: Cavalier 3rd, Sunfire (2).
- Rear shock **KYB 343177 / KG4536 / Monroe 5896**: Cavalier 2nd (1).

### L-body / N-body — 12
- Front strut year-split **KYB 231013/231014 (1990–91)** / **KYB 235604/235605 (1992–96/98)**:
  Corsica, Beretta, Skylark, Grand Am 4th, Achieva, Grand Am 3rd (6).
- Rear shock year-split **KYB 343177/KG4536/Monroe 5896 (1990–94)** / **KYB 343402/KG4552 (1995–96/98)**:
  same six (6).

### N-body 5th gen front — 4
- Front strut **KYB SR4001** (+ KYB SR4037): Malibu 5th, Grand Am 5th, Alero, Cutlass 8th (4).

### GMT400 trucks/SUVs — 14
- Front shock (4WD) **Bilstein 33-061399 / 24-024037** (+ Monroe 34798): Silverado C/K, Sierra C/K,
  Tahoe 1st, Suburban 8th, Yukon 1st, Escalade 1st, Blazer full-size — front + rear (14).
  Rear: **Monroe 34985 / 911086 / 32265** + Bilstein 24-021791. 2WD C1500 front shock differs — noted.

### GMT800 SUV rears — 4
- Rear shock **Bilstein 24-143806**: Tahoe 2nd, Suburban 9th, Yukon 2nd, Avalanche 1st (4).
  Excludes Z55 Autoride; ZW7 Nivomat needs Bilstein spring 199020.

### GMT900 — 12
- Front strut **Bilstein 24-317825**: Silverado 2nd, Sierra 2nd, Tahoe 3rd, Suburban 10th, Yukon 3rd,
  Avalanche 2nd (6).
- Rear shock (pickup) **Bilstein 24-293082**: Silverado 2nd, Sierra 2nd (2).
- Rear shock (SUV) **Bilstein 24-186933 / 24-187237**: Tahoe 3rd, Suburban 10th, Yukon 3rd, Avalanche 2nd (4).

### K2XX — 7
- Front strut **Bilstein 24-337113** (OE GM 23124589): Silverado 3rd, Sierra 3rd, Tahoe 4th,
  Suburban 11th, Yukon 4th (5).
- Rear shock (pickup) **Bilstein 33-238319**: Silverado 3rd, Sierra 3rd (2).

### T1XX pickups front — 2
- Front strut (4WD) **Bilstein 24-337052** (Trail Boss 24-337069; B6 24-351430):
  Silverado 4th, Sierra 4th (2).

### GMT360 rears — 5
- Rear shock **KYB 343395 / Monroe 37241 / Gabriel G63842**: TrailBlazer 1st, Rainier, Envoy,
  Bravada 3rd, SSR (5). Air-suspension models need a conversion kit — noted.

### Lambda rears — 4
- Rear shock **KYB 349125 / 554378 / Monroe 37315**: Traverse 1st, Acadia 1st, Enclave 1st, Outlook (4).

### Epsilon rears — 4
- Rear shock **KYB 343454 / 349008 / Monroe 5780**: Malibu 6th, Malibu 7th, G6, Aura (4).

### Delta rears + Ion front — 6
- Rear shock **KYB 349043 / 343308 / Monroe 5779** (FE1 = 343308): Cobalt, G5, HHR, Ion, Astra (5).
- Front strut **KYB 333461/333462** (Ion-only) + Monroe 72203: Ion front (1).
  Ion rear shares with Cobalt/HHR/G5; Ion front does NOT — Ray's 2005 Ion note respected.

### Theta — 10
- Rear shock **KYB 345055 / 554353**: Equinox 1st, Equinox 2nd, Terrain 1st, Torrent, Vue 2nd (5).
- Front strut **KYB SR4161/SR4162** (2007–09 confirmed; 2005–06 Equinox / 2006 Torrent not confirmed):
  Equinox 1st, Torrent, Vue 2nd (3).
- Front strut **KYB 339053/339054** (Vue-only) / rear shock **KYB 343433** (Vue-only): Vue 1st (2).

### D2XX — 4
- Front strut **KYB SR4434/SR4435** (BSR4434/BSR4435): Equinox 3rd, Terrain 2nd (2).
- Rear shock **KYB 3440096 / Monroe 37390** (4WD confirmed; FWD verify by VIN): Equinox 3rd, Terrain 2nd (2).

### U-body — 17
- Front strut **KYB SR4091** (+ KYB 334227): Venture, Montana 1st, Silhouette 2nd (3).
- Front strut **KYB SR4102** (+ KYB 335061, Monroe 172231/182231; FWD only): Uplander, Terraza,
  Relay, Montana SV6 (4).
- Front strut **Monroe 271820** (+ KYB 234019, A-Premium APSA1860): Lumina APV, Silhouette 1st (2).
- Rear shock **KYB 344338 / KG54325 / Monroe 37156** (same part across all U-body gens):
  Venture, Montana 1st, Silhouette 2nd, Uplander, Terraza, Relay, Montana SV6 (7).
- Rear shock **KYB 344338**: Aztek (1).

### S-10 family fronts — 10
- Front shock **KYB 344040 / Monroe 37129** (2WD, no ZQ8) / **KYB 344042 / Monroe 32194** (4WD):
  S-10 1st/2nd, Sonoma 1st/2nd, Jimmy 1st/2nd, Blazer (S-10) 1st/2nd, Bravada 1st/2nd (10).

## Corrections applied (donor lists fixed)

Wrong donors removed (entry corrected; verified entries flipped, others left uncertain):

- **W-body rear split**: Cutlass Supreme rear lost Monte Carlo 5th (KYB 335014 car, not SR4026);
  Monte Carlo 5th rear donors replaced with Lumina 2nd gen only; Lumina 2nd front donors replaced with the
  KYB 366004 family (Lumina 1st, Monte Carlo 5th, Grand Prix 5th, Regal 3rd, Cutlass Supreme);
  Lumina 2nd rear donors replaced with Monte Carlo 5th only. The old Lumina 2nd donors (Century 6th,
  Regal 4th, Grand Prix 6th) are Monroe 171661/71662 cars.
- **Impala 8th front**: Grand Prix 7th removed (its strut is Monroe 172177/KYB SR4003, Grand Prix-only).
  Grand Prix 7th front donors emptied (Impala 8th + LaCrosse removed).
- **Intrigue**: donors shrunk to Impala 7th gen only, police/taxi package only (Monroe 171670/171671L/R).
  Monte Carlo 6th, Century 6th, Regal 4th, Grand Prix 6th removed.
- **B-body**: Fleetwood FWD removed from Caprice 4th + Roadmaster (FWD struts vs RWD shocks).
- **DeVille 7th**: Fleetwood RWD removed (D-body shocks, not C-body struts).
- **GMT400 Yukon**: both S-10 Blazer donors removed.
- **GMT800 SUV rears**: Escalade 2nd removed from Tahoe/Suburban/Yukon/Avalanche rears (Z55 Autoride);
  Silverado GMT800 removed from Avalanche rear (pickup leaf-spring rear ≠ SUV coil rear).
  Escalade 2nd rear donors emptied — left uncertain (Autoride).
- **GMT900**: Escalade 3rd removed from every front/rear donor list (MagneRide/Autoride);
  Tahoe/Suburban removed from Silverado/Sierra pickup rears; Silverado removed from Avalanche rear.
  Escalade 3rd F+R donors emptied — left uncertain.
- **K2XX**: Escalade 4th removed from every front/rear donor list (MagneRide Z95);
  Tahoe/Suburban removed from Silverado/Sierra pickup rears. Escalade 4th F+R donors emptied — left uncertain.
- **T1XX**: GMT400 C/K donor removed from Silverado/Sierra 4th (30-year generation gap);
  Tahoe/Suburban/Yukon removed from pickup fronts (SUV share unconfirmed); Escalade 5th removed everywhere.
  Escalade 5th F+R donors emptied — left uncertain.
- **U-body fronts**: Montana 1st removed from Uplander/Terraza/Relay/Montana SV6 fronts (KYB SR4091 car, not SR4102);
  Terraza + Montana SV6 removed from Venture front (KYB SR4102 cars, not SR4091).
- **Vue 1st**: Equinox 1st + Torrent removed from front and rear (Vue-only KYB 339053/339054 front, KYB 343433 rear).
- **Aztek rear / Rendezvous rear**: Rendezvous removed from Aztek rear; Aztek removed from Rendezvous rear
  (KYB 344338 fits Aztek, not listed for Rendezvous).
- **SRX 2nd**: Equinox 2nd + Terrain 1st removed (Theta Premium ≠ Theta) — left uncertain.
- **CTS 2nd**: SRX 2nd removed (Theta Premium ≠ Sigma II) — left uncertain.
- **XT4**: Equinox 3rd + Terrain 2nd removed (E2XX ≠ D2XX) — left uncertain.
- **Envision 2nd**: Equinox 3rd removed (E2XX ≠ D2XX) — left uncertain.
- **Cruze 2nd**: Equinox 3rd removed (J400 ≠ D2XX) — left uncertain.
- **Vibe 1st**: Corolla 10th removed (E140; Vibe 1st is E120) — left uncertain.

## Splits

No entries were split into separate entries. Year-split cases are recorded in the entry notes instead,
because the donor relationship is the same in both year bands:
- L-body/N-body front (1990–91 KYB 231013/231014 vs 1992–96/98 KYB 235604/235605) and rear
  (1990–94 KYB 343177/KG4536 vs 1995–96/98 KYB 343402/KG4552): Corsica, Beretta, Skylark, Grand Am 4th,
  Achieva, Grand Am 3rd.
- Theta front (2007–09 KYB SR4161/SR4162 confirmed; 2005–06 Equinox / 2006 Torrent pre-facelift not confirmed):
  Equinox 1st, Torrent.

## Still uncertain — 258 entries

### Edited in this pass but still uncertain (39)
- **Escalade MagneRide/Autoride** (10): GMT800 rear, GMT900 F+R, K2XX F+R, T1XX F+R — donors emptied,
  MagneRide/Autoride part numbers not confirmed.
- **K2XX SUV rears** (3): Tahoe 4th, Yukon 4th (Bilstein 24-251761), Suburban 11th (24-253246) — one source
  only (truautomotive); needs a second source.
- **T1XX** (8): Silverado/Sierra pickup rears (rear shock number not confirmed); Tahoe/Suburban/Yukon
  F+R (SUV strut/shock numbers not confirmed).
- **SRX 2nd** (2), **CTS 2nd** (2), **XT4** (2), **Envision 2nd** (2), **Cruze 2nd** (2), **Vibe 1st** (2):
  wrong-platform donors removed; model-specific numbers not confirmed.
- **Fleetwood RWD rear, Brougham rear** (2): KYB KG5504 listed by one source only (1A Auto kit) — needs a second source.
- **Eighty Eight 9th gen F+R** (2): KYB SR4022/SR4023 lists show Olds 88 only from 1992; 1990–91 not confirmed.
- **Fleetwood FWD rear** (1): KYB SR4023 lists do not explicitly show Fleetwood FWD.
- **Cavalier 2nd front** (1): KYB 231013/231014 listed for Cavalier 1991/1994 by one source only.
- **Lumina APV / Silhouette 1st rears** (2): KYB 344338 lists start at Venture 1997; APV rear likely KYB 343160,
  unconfirmed cross-model.
- **Rendezvous rear** (1): KYB 344338 not listed for Rendezvous; Rendezvous rear shock number not confirmed.

### Not researched in this pass (219)
Still bolt-on uncertain, untouched. Main clusters:
- **Camaro 3rd gen / Firebird 3rd gen** (donors each other), **Corvette C4/C5/C6/C7/C8 + XLR**
  (C5/C6/XLR donors each other), **Caprice PPV**, **GTO**, **Solstice/Sky** (Kappa).
- **Cruze 1st / Verano / Cascada** (Delta II), **Sonic / Trax 1st / Encore 1st** (Gamma II),
  **Trax 2nd / TrailBlazer 2nd / Encore GX / Envista** (VSS-F).
- **Equinox 4th / Terrain 3rd** (2025+), **Blazer 3rd / XT5 / Acadia 2nd / Traverse 2nd / Enclave 2nd / XT6**
  (C1XX), **Traverse 3rd / Acadia 3rd / Enclave 3rd** (C1XX-2, 2024+).
- **Colorado/Canyon 1st (GMT355), 2nd (31XX), 3rd (31XX-2)**; **S-10 family rears** (fronts verified, rears not);
  **Astro/Safari, Express/Savana, G-van, Chevy Van**.
- **CTS 1st / STS / SRX 1st** (Sigma), **CTS 3rd / ATS / CT4 / CT5** (Alpha), **CT6** (Omega),
  **Camaro 5th/6th, G8, SS** (Zeta/Alpha), **ELR/Volt, Allante, Catera**.
- **Malibu 8th/9th, Regal 5th/6th, LaCrosse 2nd/3rd, Impala 9th, XTS** (Epsilon II / E2XX / P2XX).
- **A-body** (Century 5th, Cutlass Ciera), **G-body** (LeSabre 8th, Park Ave 2nd, Bonneville 10th, Lucerne,
  DTS, DeVille 9th, Seville 5th, Aurora, Riviera 8th, Eldorado 11th), **K-body** (Seville/DeVille/Eldorado),
  **E-body Riviera 7th**.
- **Saturn S-Series / L-Series, Aveo, Spark, City Express**; **N-body 5th gen rears** (fronts verified SR4001,
  rear shock number not confirmed); **Malibu 5th / Grand Am 5th / Alero rears** likewise.
- **Envision 1st** (D2XX — platform-correct donors, part numbers not confirmed), **Vibe 2nd** (Corolla 10th
  donor is platform-correct, part numbers not confirmed), **Rendezvous front, Aztek front**.

## Deviations from the pre-pass plan (recorded for the record)
- Escalade 2nd gen rear was planned as a 24-143806 verify; left uncertain instead — 24-143806 fitment lists
  explicitly exclude Z55 Autoride and Escalade 2nd gen has Autoride standard. Escalade removed as a rear donor
  from the other GMT800 SUVs for the same reason.
- Fleetwood RWD rear and Brougham rear were planned as KYB KG5504 verifies; left uncertain — only one source
  (1A Auto kit) ties KG5504 to those two cars specifically.
- K2XX SUV rears (24-251761 / 24-253246) left uncertain — one source only (truautomotive).
- T1XX pickup fronts verified with Bilstein 24-337052 but Tahoe/Suburban/Yukon removed as donors — the
  pickup↔SUV front share is unconfirmed for T1XX.

## Method
- Research: public parts catalogues and fitment guides (KYB, Monroe, Bilstein listings via
  autopartsprime, partshawk, 1A Auto, PartsGeek, shocksurplus, JEGS, Summit Racing, NAPA, AutoZone,
  speedwaymotors, moog-suspension-parts, transitauto, frsport, buybrakes, go-parts, a-premium,
  springrates, urotuning, carlab, eliteperformance, blackopsautoworks, realstreetperformance,
  bilstein-shop, bpfauto, suspensionlifts, absautorepair, truautomotive, berryperformancesales,
  excelsuspension, 1aauto TRQ kits, kyb.com official catalog, and others). 2+ independent sources required
  per part number; single-source leads were left uncertain with a note.
- Edits: line-based string surgery (Python, `.scratch/gm_susp_apply.py`) on the single-line entry objects —
  donor array replacement, notes append, `uncertain` flip. Each edited line re-parsed as JSON and validated
  before writing. No entries added, removed, or reordered. No other files touched.
- Counts verified with `node --check` on all three files plus a Node require recount (not grep estimates).
- Working files: `.scratch/gm_susp_uncertain.json` (419-entry baseline dump),
  `.scratch/gm-suspension-research-log.md` (research log), `.scratch/gm_susp_apply.py` (edit script, idempotent).
