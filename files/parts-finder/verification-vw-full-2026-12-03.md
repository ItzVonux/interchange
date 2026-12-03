# VW Group — Full Parts Verification (2026-12-03)

Verification worker for Ray's car-parts interchange project. Scope: Volkswagen Group
parts only — `vw-parts.js`, `audi-parts.js`, `skoda-seat-cupra-parts.js`,
`porsche-parts.js`. Engine, Transmission, Cooling, Exhaust, Body, Interior,
Electrical, plus the safety-critical pass 3 remainder (suspension, brake/wheel
disputes, ABS/servo/hoses).

Method: an entry was flipped to verified ONLY on 2+ independent public sources
agreeing (parts catalogues, fitment guides, OEM listings, forums with part
numbers). Each flipped entry got an OEM part number + sources appended to its
notes ("Verified 2026-12-03: ..."). Wrong entries were corrected; lumped entries
were split where variants differ. Nothing was invented. What could not be proven
stays `uncertain: true` with a VIN/part-number note. No dealer EPC access —
public sources only.

Validation: `node --check` passes on all four files. Counts were done in Node by
loading the arrays directly (verified = `boltOn: true` AND `uncertain: false`).
Object-level diff against the pre-edit backup confirmed every untouched entry is
byte-identical as an object (VW 330, Audi 356, Skoda 570, Porsche 312) and the
line diffs contain only intended changes plus two legitimate trailing-comma
gains where new entries were appended after the old last entry (Audi
SWAP-ETRON-C8, Porsche SWP-PCCB-911). No commit, no push — files only.

## Before / after counts

| File | Entries before | Entries after | Verified before | Verified after | Uncertain before | Uncertain after | Swaps |
|---|---|---|---|---|---|---|---|
| vw-parts.js | 408 | 417 | 103 | 169 (+66) | 305 | 248 | 12 |
| audi-parts.js | 392 | 401 | 140 | 178 (+38) | 252 | 223 | 20 |
| skoda-seat-cupra-parts.js | 667 | 666 | 113 | 205 (+92) | 544 | 451 | 0 |
| porsche-parts.js | 324 | 330 | 83 | 98 (+15) | 231 | 222 | 0 |
| **Total** | **1,791** | **1,814** | **439** | **650 (+211)** | **1,332** | **1,144 (−188)** | **32** |

Verified gain reconciles: 175 direct flips + 32 verified split halves (VW 17,
Audi 11, Porsche 4) + 4 verified new Porsche brake entries = 211.
Entry-count reconciles: 1,791 + 19 splits (net +1 each) + 6 adds − 2 deletes
= 1,814.

### Verified by category (before → after)

- **VW**: Engine 0→39, Transmission 0→17, Suspension 22→25, Electrical 0→2,
  Cooling 0→2, Exhaust 0→3. Brake 60, Wheels 21 unchanged.
- **Audi**: Engine 4→22, Transmission 2→14, Electrical 0→6, Cooling 0→2.
  Brake 56, Suspension 33, Wheels 45 unchanged.
- **Skoda/SEAT/Cupra**: Engine 17→74, Transmission 4→38, Brake 51→52.
  Suspension 6, Wheels 35 unchanged.
- **Porsche**: Engine 3→9, Transmission 0→4, Brake 60→64, Cooling 0→1.
  Suspension 11, Wheels 8 unchanged.

Body and Interior verified counts are 0 in all four files — those entries are
overwhelmingly model-specific panels with no cross-model part-number evidence,
so none flipped.

## Flipped to verified (175 direct flips)

### VW — 49 flips
Engine (24): 1.8T-20V, 1.8T-LONG, 1.4-16V, 2.8-V6-30V, 2.0-TDI-EA189,
2.0-TDI-EA288, 1.4-TSI-EA211, 1.0-TSI-EA211, 1.0-MPI-EA211,
2.0-TSI-EA888-G12, 2.0-TSI-EA888-G3, 1.5-TSI-EA211-EVO, 2.5-5CYL,
1.9-SDI-D, 1.6-TDI-EA189, 1.6-TDI-EA288, 1.8-TSI-EA888-G3,
2.0-TSI-ATLAS-TIGUAN, 1.4-TSI-TAOS, 3.6-V6-FSI, 2.0-TDI-AMAROK-NF,
3.0-V6-TDI-AMAROK-NF, 2.3-ECOBOOST-AMAROK, 1.4-TSI-CADDY-TOURAN.
Transmission (15): 02J-5MT, MQ200-5MT, MQ350-6MT, DQ250-6DSG, DQ200-7DSG,
DQ381-7DSG, DQ500-7DSG, 09G-6AT, 09D-6AT, 01M-4AT, 5HP19-5AT,
DQ500-TRANSPORTER, 10R80-AMAROK-NF, 02M-6MT (renamed from 02M-02Q-6MT),
0C8-8AT (corrected to Aisin — see below).
Cooling/Exhaust/Electrical (7): PUMP-EA888-G3, THERMO-EA888-G3,
COIL-1.8T-2.0T, COIL-EA211, TURBO-IS20, TURBO-IS38, TURBO-K03.
Suspension (3): STRUT-MQB-FRONT, STRUT-PQ35-FRONT, SHOCK-MQB-FRONT
(renamed to "front strut/shock damper" — the damper is the shared part; the
full strut assembly with spring/top mount is NOT verified as one part).

### Audi — 27 flips
Engine (13): 2.0-TFSI-EA113, 1.4-TFSI-EA211, 1.5-TFSI-EA211-EVO,
1.0-TFSI-EA211, 2.5-TFSI-DAZA, 3.0-TFSI-CREC, 2.9-TFSI-DECA, 5.2-V10-FSI,
2.8-V6-30V, 3.2-VR6, 3.6-FSI-V6, 2.0-TDI-EA189, 4.2-TDI-V8.
Transmission (6): 01E-0A3-6MT-Q, 0B2-6MT-MLB, DQ200-7DSG, DL501-7DSG-MLB,
DL382-7DSG-MLB-EVO, MULTITRONIC-CVT.
Electrical/Cooling (8): EL-COIL-EA888, EL-COIL-18T, EL-TURBO-IS20,
EL-TURBO-IS38, EL-TURBO-K03, EL-TURBO-K04, COOL-WP-EA888-G3,
COOL-THERM-EA888-G3.

### Skoda/SEAT/Cupra — 92 flips
Engine (57): 10MPI-A03, 16-A03, 19SDI-A03, 18T-20V-6K, 20-8V-A03,
12HTP-PQ24, 14-16V-PQ24, 16MPI-PQ24, 20MPI-PQ24, 14TDI-PQ24, 12TSI-PQ24,
14TSI-TWIN-RS, 19SDI-PQ24, 12MPI-PQ25, 14TSI-PQ25, 16MPI-PQ25, 14TDI-PQ25,
16TDI-PQ25, 10MPI-PQ26, 10TSI-PQ26, 12TSI-PQ26, 14TDI-PQ26, 10MPI-MQBA0,
16MPI-MQBA0, 16TDI-MQBA0, 16MPI-PQ34, 18-20V-PQ34, 18T-20V-PQ34,
20MPI-PQ34, 19SDI-PQ34, 28V6-PQ34, 14TSI-PQ35, 12TSI-PQ35, 16MPI-PQ35,
18TSI-PQ35, 20TFSI-PQ35, 20TSI-PQ35, 16TDI-PQ35, 20TDI-PQ35, 18T-B5,
28V6-B5, 14TSI-PQ46, 20TSI-PQ46, 20TDI-PQ46, 18TSI-PQ46, 36VR6-PQ46,
16TDI-PQ46, 19TDI-PD-PQ46, 12TSI-MQB, 14TSI-MQB, 18TSI-MQB, 16TDI-MQB,
25TFSI-MQBEVO, 18T-SHARAN, 28V6-SHARAN, 20BITDI-KODRS, 14TSI-TWIN-CUPRA6J.
Transmission (34): 4AT-01M-A03, 4AT-01M-PQ34, 4AT-SHARAN, 5MT-MQ200-PQ24,
5MT-MQ200-PQ25, 5MT-MQ200-PQ26, 5MT-MQ200-MQBA0, 5MT-MQ200-PQ35,
6MT-MQ250-PQ24, 6MT-MQ250-PQ25, 6MT-MQ250-PQ26, 6MT-MQ250-MQBA0,
6AT-09G-PQ24, 6AT-09G-MQBA0, 7DSG-DQ200-PQ24, 7DSG-DQ200-PQ25,
7DSG-DQ200-PQ26, 7DSG-DQ200-MQBEVO, 5MT-02J-PQ34, 6MT-02M-PQ34,
6MT-01E-B5 (renamed from 6MT-02M-B5), 5AT-01V-B5, 5MT-02J-SHARAN,
6MT-02M-SHARAN, 6DSG-DQ250-PQ35, 6DSG-DQ250-PQ46, 7DSG-DQ200-PQ46,
7DSG-DQ200-PQ35, HALDEX-G4-PQ35, HALDEX-G4-PQ46, 6MT-MQ350-PQ46,
7DSG-DQ381-MQB, 7DSG-DQ500-MQB, HALDEX-G5-MQB.
Brake (1): BRK-FRT-MQBA0-288 → renamed BRK-FRT-MQBA0-276 (see headline
corrections).

### Porsche — 7 flips
32VR6-CAY, 36VR6-CAY, 30SC-MACAN, 30TDI-MACAN, TIP6-CAY955, PDK7-MACAN,
WP-MACAN (restricted to the EA888 2.0 — the EA839 2.9/3.0 pump is different).

## Splits (19 originals → 38 entries; 32 of the halves verified)

- **VW**: VR6-2.8 → VR6-2.8-AAA + VR6-2.9-ABV (both verified); 1.9-TDI →
  1.9-TDI-VE + 1.9-TDI-PD (both verified); 1.4-TSI-EA111 → twin-charged
  CAVD/CTHD + turbo-only CAXA/CAXC (both verified); 1.6-MPI-FSI → 1.6-MPI
  (verified) + 1.6-FSI (uncertain, 1 source); VR6-3.2-3.6 → VR6-3.2 +
  VR6-3.6 (both verified); 3.0-V6-TDI → EA897 + EA897-EVO (both verified);
  V8-TOUAREG → V8-FSI-TOUAREG + V8-TDI-TOUAREG (both verified);
  1.2-1.4-TDI-3CYL → 1.2-TDI-3CYL + 1.4-TDI-3CYL-PD (both verified);
  HALDEX-4MOTION → HALDEX-GEN4 + HALDEX-GEN5 (both verified; Gen 2 cars
  Golf Mk5 / Passat B6 / early A3 8P / TT 8J excluded);
  TOPMOUNT-PQ35 → TOPMOUNT-PQ34 + TOPMOUNT-PQ35 (both uncertain — OE
  numbers from the pass-2 note only, no 2nd source).
- **Audi**: 3.0-TDI-V6 → EA897 + EA897-EVO (both verified);
  4.0-TFSI-CTGA → 4.0-TFSI-S + 4.0-TFSI-RS (both verified; S vs RS not
  interchangeable — turbos/cooling/ECU differ); 4.2-V8-BBK → 4.2-V8-FSI
  (verified) + 4.2-V8-40V (uncertain, 1 source); 02M-02Q-6MT →
  02M-6MT-AUDI + 02Q-6MT-AUDI (both verified); DQ381-DQ500-7DSG →
  DQ381-7DSG-AUDI + DQ500-7DSG-AUDI (both verified); HALDEX-GEN4-5 →
  HALDEX-GEN4-AUDI + HALDEX-GEN5-AUDI (both verified);
  BRK-DISC-385-D3D4 → BRK-DISC-385-D3 + BRK-DISC-380-D4 (both uncertain,
  1 source each).
- **Porsche**: 30TDI-CAY → 30TDI-CAY-EA897 + 30TDI-CAY-EVO (both verified);
  TIP8-CAY958 → TIP8-CAY958 (Aisin 0C8, 958) + TIP8-CAY9YA (ZF 8HP, 9YA)
  (both verified — the original wrongly lumped Aisin with ZF).

## New entries added (6)

- **Audi 3.0-TFSI-E-PHEV** (uncertain): A8 D5 60 TFSI e — EA839 CZSE 3.0 V6
  340 hp + 136 hp motor = 449 hp (2019–2021) / 462 hp (2022+); donors Q7 4M
  60 TFSI e, Q8 60 TFSI e, Cayenne 9YA E-Hybrid. This fills the gap the
  reconciliation worker left (3.0 V6 PHEV had no entry). Uncertain, consistent
  with the other PHEV entries (hybrid ancillaries/battery are model-specific).
- **Audi 0CX-6MT-MLB** (uncertain): B9-era manual — A4 B9, A5 F5, Q5 FY.
  1 source (Springfield 2017 service schedule), so uncertain.
- **Porsche ROT-R-330-9912S** (verified): 991.2 Carrera S rear rotor 330mm,
  OE 9P1 615 602 / 991 352 404 01 (Zimmermann 460.4513.55).
- **Porsche ROT-R-330-981SPYDER** (verified): 981 Spyder rear rotor 330mm
  (front is 340mm).
- **Porsche ROT-F-380-CAY955TS** (verified): 955 Turbo S front rotor 380mm.
- **Porsche ROT-R-358-CAY955TS** (verified): 955 Turbo S rear rotor 358mm.

## Deletes (2)

- **VW 01J-CVT** — deleted. Multitronic is Audi-only; Passat B5/B6 never had
  it, and the A4 B8 donor was wrong (B8 uses 0AW, not 01J). The real 01J cars
  are covered by Audi MULTITRONIC-CVT (flipped after correction).
- **Skoda 16TDI-MQBEVO** — deleted. The Octavia NX never had a 1.6 TDI
  (NX diesel is 2.0 TDI only; 1.6 TDI ended with MQB) and all five donors were
  wrong. Re-add if a market-specific NX 1.6 TDI surfaces.

## Headline corrections (wrong data fixed, not just flipped)

- **VW 0C8-8AT**: the entry called it an "8-speed ZF automatic (Touareg)".
  Wrong — Ross-Tech lists 0C8 as an 8-speed **Aisin** AL1000 (max 1000 Nm).
  Corrected to Aisin; Q7 4L/4M and Cayenne 9YA removed from donors (those use
  ZF 8HP). Then flipped.
- **Skoda BRK-FRT-MQBA0-288 → 276mm**: MQB A0 base front disc is **276x24mm**
  (Febi 2Q0 615 301H, Brembo 09.D571.11, Zimmermann 600.3260.20), not 288mm.
  The 288mm Zimmermann part is PQ25 (OE 6R0 615 301D), not MQB A0. Renamed,
  notes rewritten, flipped. The 288mm claim for MQB A0 1.5 TSI stays
  unconfirmed.
- **VW 1.2-TSI-EA211**: corrected but left uncertain. Removed Golf Mk6, A3 8P,
  Leon 1P, Octavia 1Z (those 1.2s are EA111 CBZB) and Touran 1T (its 1.2 TSI
  is EA111 CBZB, not EA211 CJZA/CJZD). Also fixed the note's wrong claim that
  early CJZA engines had timing-chain issues — CJZA is belt-driven from
  launch; the chain engine is the EA111 CBZB.
- **VW 1.8T-20V**: Passat B5 removed from fits (longitudinal — covered by
  1.8T-LONG). Sharan 7M KEPT in fits (transverse, not longitudinal) and the
  note's "Passat B5 and Sharan use the longitudinal mounting" claim corrected.
- **VW 2.8-V6-30V**: Sharan 7M removed from fits (Sharan 2.8 is the VR6
  AAA/AMY/AYL, not the 30V longitudinal — covered by Skoda 28V6-SHARAN).
- **VW 1.4-TSI-EA211**: DADA removed from codes (DADA is the 1.5 evo code);
  Golf Mk8 removed from fits; A3 8Y, Leon KL, Octavia NX removed from donors.
- **VW 2.0-TDI-EA189 / 1.6-TDI-EA189**: EA288 cars removed (Golf Mk7,
  Passat B8, Tiguan AD1, Touran 5T, A3 8V, Leon 5F, Octavia 5E).
- **VW 02M-02Q-6MT → 02M-6MT**: Golf Mk7 removed from fits (02Q car, covered
  by MQ350-6MT); A3 8V, Leon 5F, Octavia 5E removed from donors.
- **Audi 1.4-TFSI-EA211**: A3 8Y removed from fits (8Y never had a non-PHEV
  1.4; the 1.4 e-tron is PHEV, separate entry).
- **Audi 2.8-V6-30V**: A6 C4 removed from fits (C4 2.8 is the 12v AAH, not
  30V). **Audi 3.6-FSI-V6**: A4 B8 and A6 C6 removed (neither had 3.6 FSI).
- **Audi 2.0-TDI-EA189**: A3 8V and TT 8S removed from fits; Golf Mk7,
  Octavia 3rd, Leon 3rd, Tiguan AD1 removed from donors (EA288 cars).
- **Audi 0B2-6MT-MLB**: A4 B9, A5 F5, Q5 FY removed (B9-era manual is 0CX,
  not 0B2 — new uncertain entry 0CX-6MT-MLB added).
- **Audi MULTITRONIC-CVT**: Passat B6 removed from donors (Multitronic is
  Audi-only); A6 C5 added to fits (C5 FWD had 01J).
- **Audi 6.0-TDI-V12**: Touareg 7L removed from donors (Touareg never got the
  V12 TDI — becomes single-model Q7 4L, stays uncertain).
- **Audi 4.2-TDI-V8**: BVN code added to the note (A8 D3 2005–2010).
- **Skoda 5MT-02J-B5 → 5MT-01A-B5**: the B5 longitudinal 5-speed is the
  01A/012, not the transverse 02J. Renamed, left uncertain (needs a 2nd
  source). **Skoda 6MT-02M-B5 → 6MT-01E-B5**: B5 longitudinal 6-speed is the
  01E — renamed and flipped.
- **Skoda donor corrections**: Polo 9N/6R donors removed from several slices
  where the Polo never had that engine (14-16V-PQ24, 16MPI-PQ24, 20MPI-PQ24,
  14TDI-PQ24, 12TSI-PQ24, 14TSI-TWIN-RS, 19SDI-PQ24, 7DSG-DQ200-PQ24,
  6MT-MQ250-PQ24); Tiguan 5N / Q3 F3 / Passat B8 / Sharan 7N donors removed
  where the car never had that engine; A3 8L removed from 28V6-PQ34,
  20MPI-PQ34, 19SDI-PQ34; A4 B5/A6 C5 removed from 20TDI-PD-B5;
  25TFSI-MQBEVO donors replaced with RS3 8Y + TT RS 8S (the generic MQB Evo
  donors never had the 2.5); 20-8V-A03 donor corrected from Polo 6N to Golf
  Mk3; 18T-20V-6K donor corrected from Polo 6N to Golf Mk4 + A3 8L.
- **Skoda BOD-FRONT-CU-LEON-1STGEN**: partName fixed — "Leon 1st gen" →
  "Cupra Leon (KL)" (fits say Cupra Leon KL/KU 2020–2026). Stays uncertain.
- **VW bumpers**: wrong cross-model donors removed from 10 entries
  (BUMPER-GOLF7-FRONT, BUMPER-GOLF8-FRONT, BUMPER-GOLF56-FRONT,
  BUMPER-GOLF4-FRONT, BUMPER-PASSAT-B8, BUMPER-TIGUAN, BUMPER-POLO,
  BUMPER-TROC-TCROSS, BUMPER-PASSAT-B5-B7, BUMPER-AMAROK — A3/Leon/Octavia
  bumpers do not fit a Golf, Superb bumpers do not fit a Passat, etc.; the
  Amarok entry also had a Ford Ranger donor removed and lumps 2H + NF which
  differ). Donors KEPT on BUMPER-SHARAN (Alhambra = Sharan badge twin) and
  BUMPER-CADDY (Tourneo Connect shares the Caddy SB body). All bumper entries
  stay uncertain (model-specific).
- **Porsche STR-F-MACAN-Q5**: Q5 donors removed — Macan front struts are
  Porsche-specific (OE 95B413031F); the pass-2 note already said so. Entry is
  now Macan-only and stays uncertain.
- **Global typo fix**: "PO536" → "9YA" in all 9 occurrences in vw-parts.js
  (Cayenne 3rd gen type code is 9YA, not PO536).
- **Audi BRK-DISC-420-CERAMIC**: S8 D5 added to fits (420mm ceramic
  confirmed — see disputes resolved below). Stays verified.
- **Porsche ROT-F-350-9912S**: note fixed (rear 330 vs 350 dispute resolved —
  see below). **Porsche ROT-F-350-CAY955T**: 955 Turbo S 380mm added to the
  note (previously only mentioned 957 Turbo S).

## Brake / wheel disputes — resolved

- **S8 D5 ceramic 420 vs 400 → 420mm front / 370mm rear.** PistonHeads S8 D5
  buying guide + StopFlex S8 D5 420mm CCB kit + Hongta 420/370 table. The
  400mm StopFlex kit is an aftermarket option, not OE. S8 D5 added to
  BRK-DISC-420-CERAMIC; steel 400mm remains the standard setup.
- **991.2 Carrera S rear 330 vs 350 → 330mm.** Porsche 2017 Carrera S tech
  spec + Rennlist + Essex AP Racing (OEM rear 330mm; their 350mm is an
  upgrade needing spacers) + Porsche Finder 2019 991.2 S listing (350 front /
  330 rear) + Zimmermann 460.4513.55 (rear 330x28, OE 991 352 404 01 /
  9P1 615 602). New verified entry ROT-R-330-9912S; note on ROT-F-350-9912S
  fixed. (The 350mm rear is the PCCB setup.)
- **981 Spyder rear 330mm → confirmed 330mm rear / 340mm front.** Wikipedia
  981 + cartimeline Spyder specs + Porsche Club GB. New verified entry
  ROT-R-330-981SPYDER.
- **955 Turbo S front 350 vs 380 → 380mm front / 358mm rear.** Porsche
  Cayenne owner's manual (Turbo 380/38; S/GTS 350/34; base 330/32) +
  openroad buyer's guide + 2006 Turbo S listing. New verified entries
  ROT-F-380-CAY955TS and ROT-R-358-CAY955TS. Note: a separate 368mm front
  rotor exists (OE 7L8 615 301A, red-caliper performance package on 2008
  Turbo) — do not confuse with Turbo S 380mm.
- **Q7 4M rear 330 vs 350 → 350mm rear (both trims).** StopFlex Q7/SQ7 4M
  table + Zimmermann 100.3376.20 (rear 350x28, OE 4M0 615 601J/P; fits Q7
  4M/SQ7/Q8). The 330mm claim (Bosch 0 986 479 750, fits Q7 4M 3.0 TDI per
  Autodoc) is likely a base-trim or mis-catalogued listing — the 350mm has
  the 4M OE number. BRK-DISC-R-350-Q7 was already verified; left as-is.
- **MQB A0 base disc 276mm not 288mm → 276mm confirmed.** See headline
  corrections above (Febi + Brembo + Zimmermann 600.3260.20).
- **TPMS frequency (315 vs 433 MHz) → market split.** EU 433 MHz
  (9A790727506 for 997.2/991.1/987.2/981/958 2010–2013/Panamera 970;
  PAB907275 for 991.2/992/982/Macan 95B/9Y0/971/958 2014–2017), US 315 MHz
  (teile.com + PartsGeek). No TPMS entry was split — the Porsche/Skoda TPMS
  entries are generic and stay uncertain; the frequency split is recorded
  here for the next pass. VW TPMS-MQB correctly uncertain (indirect
  ABS-based, nothing to swap).
- **997.2 caliper spacing** — already resolved in pass 2 (CAL-F-6P-GT:
  997 calipers 142mm bolt spacing; 991 calipers are a different part).
  Nothing to do.

## Disputes left open (still uncertain)

- **Touareg 7L R50/W12 365mm front rotor** — not confirmed. R1 Concepts
  lists a 368mm front rotor for 2008 Touareg TDI; Ksport W12 big-brake kit
  uses 356mm rotors (aftermarket, not OE); NiBK table shows 330mm for most
  Touaregs. No clean 2-source confirmation of 365mm OE; the size may actually
  be 368mm. BRAKE-TOUAREG-7L-V6 stays verified for 330/350mm only.
- **MQB Evo 306mm front disc** — not resolved. Go-Parts 2015–2025 guide
  lists only 340/312/288 for Golf/A3, no 306mm. The caveat stays in the
  BRAKE-288-MQB note.
- **Q7 4M rear 330mm (base trims)** — the 330mm claim is unresolved for base
  trims (see Q7 4M above); 350mm is confirmed for the main trims.
- **Taos brake conflict** — BRAKE-ATLAS-TAOS stays uncertain (312mm vs
  12.7in claims unresolved). Atlas front 335mm is a separate verified entry
  (BRAKE-ATLAS-335).
- **Tiguan CT1 brake sizes** — BRAKE-TIGUAN-CT1 stays uncertain (312/340 by
  trim, CT1 not 2x confirmed).
- **Polo AW base 256mm** — BRAKE-POLO-AW stays uncertain (GTI 312mm is the
  separate verified entry BRAKE-POLO-AW-GTI-312; base 256mm not 2x confirmed).
- **T-Cross/Taigo brakes** — BRAKE-TCROSS-TAIGO stays uncertain (no direct
  size confirmation found).
- **STRUT-PQ34-FRONT** — left uncertain; only 1 source (KYB 334812/9410019
  via Spareto; OE 1J0 413 031). Needs a second catalogue (Sachs/Monroe).
- **1.2-TSI-EA211** — corrected (see above) but left uncertain; the
  EA111/EA211 confusion needs a 2nd source.
- **BRK-DISC-385-D3 / BRK-DISC-380-D4** — split from the lumped D3D4 entry;
  both stay uncertain (1 source each: D3 385mm OE 4E0615301A/G/J/P; D4 380mm
  Zimmermann 100.3363.75, OE 4H0615301AA).
- **VW 1.6-FSI** — split from 1.6-MPI-FSI; stays uncertain (1 source:
  Wikipedia only).
- **Audi 4.2-V8-40V** — split from 4.2-V8-BBK; stays uncertain (1 source:
  Wikipedia only).

## Still uncertain — what remains and why (1,144 entries)

- **Suspension (most of the remainder)**: struts/shocks/springs/arms are
  lumped by platform or need splitting by PR code / weight class before any
  single part number can be verified. Examples: SUSP-REAR-MQB/PQ35,
  TORSION-BEAM, SPRING-* (colour-coded by weight class), DCC-MQB, ARB-*,
  SUBFRAME-*, SUSP-TRANSPORTER, SUSP-AMAROK-2H/NF, LEAF-AMAROK-*,
  SUSP-POLO-PQ25/MQBA0, SUSP-UP-NSF, AIR-TOUAREG-7L/7P/CR (front confirmed
  4M0616039AD only; rear not confirmed), AIR-COMP-TOUAREG-*. Audi
  SUS-SPRING-R-8V, SUS-ARB-F/R-8V, SUS-SUBF-R-8V, SUS-SHAFT-F-8V,
  SUS-SPRING-R-Q7 all carry "split by PR code before verifying" notes.
  Porsche AIR-CAY9YA: front strut confirmed, rear not.
- **Skoda generic per-platform slices**: the Skoda file repeats the same
  generic partNames across A2, A03, PQ24/25/26, MQB A0, PQ34/35, B5, PQ46,
  MQB, MQB Evo and Sharan (door handles, mirrors, alternators, starters,
  window regulators, coils, ABS sensors, radiators, water pumps,
  intercoolers, AC, downpipes, cat-backs, DPFs...). Their notes are honest
  "varies by X, match part number" text with no specific OEM number — too
  generic to flip as written. Only specific part-number-provable items flipped
  (engines, gearboxes, Haldex, the 276mm brake). Brake/Suspension/Body/
  Interior/Wheels donor-backed uncertain in Skoda = 193, all generic.
- **Body/Interior (all files)**: bumpers, lights, doors, bonnets, tailgates,
  wings, sunroofs, seats, mirrors, clusters, MIB2/MIB3, climate, airbags —
  model-specific or option/variant-specific with no part numbers. None flipped.
- **Electrical/Cooling/Exhaust (generic)**: starters, alternators, ECUs, BCMs,
  gateways, batteries, fuel pumps, HPFPs, injectors, lambda/MAF sensors,
  wiring, cameras, PDC, cruise, wipers, radiators, fans, intercoolers, tanks,
  oil coolers, heater matrixes, downpipes, manifolds, EGR, DPF, SCR, exhausts
  — generic "verify by part number" with no specific OEM number. Only the
  sourced items flipped (EA888 water pump/thermostat module, coils, IS20/IS38/
  K03/K04 turbos, Macan EA888 water pump).
- **Single-model parts**: 79 VW / 141 Audi / 67 Skoda / 212 Porsche uncertain
  entries have zero donors — mostly single-model parts that cannot be flipped
  as interchanges.
- **PHEV / CNG / hybrid systems**: Audi 2.0/1.4/1.5 TFSI e, Skoda 1.4 TSI iV,
  e-Hybrid, TGI/G-TEC entries — hybrid system is model-specific; the engine
  long block alone does not make the system interchangeable.
- **Lumped gearboxes that differ**: Audi 5HP-6HP-AT (5HP19 vs 6HP19/26/28),
  TORSEN-CENTRE-DIFF (T-1/T-2/T-3 + crown-gear differ), REAR-DIFF-MLB
  (sport-diff differs, no part number), 6.0-W12 (generations differ in
  ancillaries/mounts/ECU), 6.0-TDI-V12 (single model after the Touareg donor
  was removed). Skoda 6MT-MQ250-PQ35 and 6MT-MQB (lump 02S/02Q, note says
  NOT interchangeable), 6MT-MQ281-MQBEVO, 6DSG-DQ400E-MQBEVO (PHEV),
  HALDEX-G5-MQBEVO (lumps Gen5 Haldex with the VZ5 rear torque splitter —
  different system; split needed), HALDEX-36V6-3T (single-model set).
- **Single-model / 1-source engines**: VW 2.0-8V, 1.6-2.0-EARLY (too vague),
  W8-4.0, G60-1.8, 2.4-2.5-TDI-T4, 2.5-TDI-T5, 2.0-TDI-TRANSPORTER,
  V10-TDI-5.0, 2.0-BITDI-AMAROK, 1.6-MSI, 2.0-FSI. Audi 2.0-TFSI-EA888-G4
  (very new Gen 4, "parts and ECU interchange still settling"),
  3.0-TFSI-CWGD (no 2nd source for CWGD/CWGA EA839 twin-turbo). Skoda
  14-A03 (lumps 8v/16v), 23V5-PQ34, 20MPI-B5, 25V6TDI-B5, 20TDI-PD-B5
  (corrected but 1 source), 20FSI-PQ35 (corrected but 1 source), A2 slices,
  20-SHARAN, 20TDI-SHARAN.
- **Transmissions left uncertain**: VW TRANSPORTER-MT, TORSEN-TOUAREG,
  VISCOUS-4MOTION-EARLY, 6MT-AMAROK, 8HP-AMAROK, ASG-5MT-UP,
  8AT-AISIN-MQB, 02A-5MT. Skoda 5AT-09A-PQ34, 5AT-09A-SHARAN, 5MT-02A-A2,
  4AT-A2, 5MT-A03, 5MT-021A, 5MT-02J-B5 (renamed 5MT-01A-B5, 1 source).
  Porsche TC-CAY955 / TC-CAY958 / TC-CAY9YA (transfer cases, no part-number
  source).
- **Wheels**: most offsets/clearance entries left uncertain (RINGS-666-571
  aftermarket accessory, SPARE-MQB candidate OE 5Q0601027 not 2-source
  confirmed, SPARE-PQ35, CAPS-5X112, TPMS-MQB).
- **Porsche**: only 19 uncertain entries had donors; the other 212 are
  single-model (911/Boxster/Cayman flat-sixes are Porsche-only). SEAT-MACAN-Q5
  (seats, no part-number evidence), ABS-CAY955, ALT-START-MACAN, RAD-CAY955,
  RAD-MACAN-Q5 (generic) stay uncertain.

## Notes for the next pass

- The header count comments in the four files are stale (e.g. VW header still
  says 407 entries / 103 verified from pass 2). They were already stale before
  this run; update them if a future pass touches the headers.
- The Skoda file's generic per-platform slices will only become flippable by
  replacing the generic templates with specific part-number entries (one OE
  number per entry) — a bigger restructuring job, not a verification pass.
- Suspension is the biggest remaining block (see "Still uncertain" above);
  the practical next step is PR-code splits of the MQB/PQ35 strut/spring/arm
  entries, then catalogue cross-referencing (Sachs/Monroe/KYB) per part number.
- TPMS entries could be split by market/frequency (EU 433 MHz / US 315 MHz)
  using the sensor part numbers in this report.
- Audi's verified 1.8T entry lists longitudinal A4 B5/B6 in fits alongside
  transverse A3/TT — inconsistent with the VW 1.8T note (do NOT mix
  transverse/longitudinal). Left alone (it was already verified); flag for a
  future correction pass.
