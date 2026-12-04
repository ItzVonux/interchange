# Stellantis Body / Interior / Electrical / Cooling / Exhaust verification — 2026-12-03

Open-list item 2. Worker: verification subagent (depth 2/2). Local commit **abb05e3** (NOT pushed — Ray's approval still needed for any GitHub push).

## Scope

- Files: `jeep-ram-parts.js`, `dodge-chrysler-parts.js`, `peugeot-citroen-ds-lancia-parts.js`, `fiat-alfa-maserati-parts.js`, `opel-vauxhall-parts.js`.
- Categories Body, Interior, Electrical, Cooling, Exhaust only. No Suspension, Brake, Wheel, Engine or Transmission entries were touched.
- Rule applied throughout: flip to verified only when 2+ independent public sources agree, with the OEM part number and sources in the note. Never invented a fitment or part number. No dealer EPC access; public sources only.

## Counts (recounted from the files, both `partName:` styles)

| File | Total entries | In-scope bolt-on | Verified | Uncertain |
|---|---:|---:|---:|---:|
| jeep-ram-parts.js | 341 (was 322) | 142 (was 123) | 11 (was 0) | 131 |
| dodge-chrysler-parts.js | 296 (was 279) | 136 (was 119) | 7 (was 0) | 129 |
| peugeot-citroen-ds-lancia-parts.js | 278 (was 257) | 128 (was 107) | 2 (was 0) | 126 |
| fiat-alfa-maserati-parts.js | 255 (was 255) | 104 (was 104) | 3 (was 0) | 101 |
| opel-vauxhall-parts.js | 284 (was 276) | 140 (was 132) | 0 (was 0) | 140 |
| **Total** | **1,454 (was 1,389)** | **650 (was 585)** | **23** | **627** |

Per category after the pass: Body 299 entries (3 verified), Interior 100 (0), Electrical 95 (8), Cooling 93 (10), Exhaust 63 (2). The verified entries are almost all Electrical/Cooling — Body and Interior parts almost never have published OE cross-references, which is why they stay uncertain.

## Flipped to verified — 23 entries

### Whole-entry flips (11)
| Entry | OE part number | Sources |
|---|---|---|
| Ignition coils (3.6 Pentastar), both US files | Mopar 05149168AI/AJ (Standard UF648) | youcanic + A-Premium + Alibaba listings |
| Ignition coils (5.7 Hemi), both US files | Mopar 56029129AA/AB/AF, superseded by 68238603AA (UF504) | Mishimoto + Go-Parts + A-Premium |
| Starter motor (5.7 Hemi), jeep-ram only | Mopar 56044736AC (R6044736AC, Lester 17948) | Amazon Grezuton + Youxmoto + newparts.com + mydrivecar |
| Radiator (WK2) / Radiator (WD Durango) | shared WK2/WD radiator, OE 55038001AG/AH, 55038185AE, 52014529AB (CU13200) | Mishimoto MMRAD-WK2-12 + SCITOO + eBay |
| Sliding door (ProMaster) / Sliding door (Ducato) | same X250 van, rebadged | Autoblog + MotorBiscuit + drive.com.au |
| Infotainment unit (500X), donor Renegade BU | same Uconnect system/screen | guideautoweb + JD Power + Jalopnik |
| Sliding door (Doblo K9), donors Berlingo/Partner K9 | rebadged 3rd-gen Berlingo/Partner (EMP2) | Wikipedia Fiat Doblo + Wikipedia Berlingo + RAC |

Caveats recorded in the notes: 2018+ PUG (JL/JT/WL/DT) 3.6 coil fitment disputed by one source; 2003–2005 Hemi uses a different coil; 2005–2008 Ram 1500 uses a different starter; 2016–2021 3.6 radiator is the CU1401-type; SRT/Trackhawk radiators differ; 500X screen sizes vary by trim/year; Doblo 2023 facelift changed the front end but not the sliding door.

### Verified variants created by splits (12)
| Entry | OE part number |
|---|---|
| Water pump (3.6 Pentastar, 2011–2017), both US files | Mopar 05184498AN (supersedes 5184498AI–AM) |
| Water pump (3.6 Pentastar, JK) | Mopar 68079412AE |
| Water pump (5.7 Hemi, 2009+), both US files | Mopar 53022192AE–AK / 68346912AA (Gates 43559) |
| Thermostat housing (3.6 Pentastar, JK/WK2/Durango) | Mopar 5184651AF/AH (Dorman 902-852) |
| Thermostat housing (3.6 Pentastar, LX/LD cars) | Mopar 5184977AD/AH (Dorman 902-3035) |
| Exhaust manifold, left/driver side (5.7 Hemi, 2009+ truck/SUV), both US files | Mopar 68045559BA |
| Alternator 180A (5.7 Hemi, Ram trucks 2010+), jeep-ram | Mopar 4801769 family (04801769AA–AD, 56029764AA) |
| Water pump (1.2 PureTech, non-turbo 68/75/82) | OE 9803442480 (Pierburg 7.07152.28.0; Opel/Vauxhall 3639521) |
| Ignition coils (1.2 PureTech turbo 100/110/130/155) | OE 9808653680 (Opel/Vauxhall 3553459) |

## Headline corrections

- **5.7 Hemi ignition coils: "16 coils" is wrong.** It is **8 coils and 16 spark plugs** (two plugs per cylinder). Corrected in both US files.
- **3.6 Pentastar exhaust manifold is NOT integrated into the head.** It has separate cast manifolds with integrated cats. The old note said otherwise — corrected in both US files.
- **308 T9 ↔ C4 B7 is a platform mismatch.** 308 T9 is EMP2; C4 B7 (2010–2018) is PF2. They share no body/interior/cooling parts. The C4 B7 donor was removed from 8 entries (side mirrors, front seats, steering wheel, HVAC blower, window regulator, radiator, cooling fan, AC condenser). EMP2 sibling is C4 Picasso (B78). Note: C4 B7 still appears as a donor on 5 Brake/Suspension/Wheel entries for the 308 T9 — out of scope for this pass, not assessed.
- **Grandland 2nd gen (OV64, 2024+) is STLA Medium, not EMP2.** Removed from the Grandland radiator fits (Opel + Vauxhall). It shares no radiator with the 3008 P84.
- **Fiat 124 Spider is a Mazda MX-5 ND twin (RWD, longitudinal).** Removed from the fits of 5 transverse 1.4 MultiAir entries (ECU, AC compressor, intercooler, exhaust manifold, downpipe). Kept in ignition coils, thermostat housing and O2 sensor (engine-mounted, plausible) with a VIN note.
- **ProMaster ≠ Ducato at the front end.** ProMaster is ~2 in wider with its own 3-piece fascia; pre-facelift Ducato (2006–2014) front end differs from 2014+ ProMaster. Bumper/headlight/mirror notes corrected; sliding door verified (same X250 van). Ducato diesel radiator vs ProMaster 3.6 petrol radiator are different — note corrected.
- **Group 94R battery does not cover LD cars.** 94R/H7 is right for WK2, JL, DS/DT Ram and WD Durango; LD Charger/Challenger/300 normally take Group 48/H6. Note corrected; entry stays uncertain.
- **3.6 Pentastar thermostat housing is two parts, not one.** 5184651 (JK/WK2/Durango) vs 5184977 (Charger/Challenger/300). Split and both verified.
- **3.6 Pentastar water pump is three parts, not one.** 5184498 (2011–2017 WK2/DS/cars), 68079412AE (JK), and the late JL/JT/WL/DT pumps (4893941AD / 4893942 series / 68311109AB for Pacifica — all single-source, left uncertain).
- **5.7 Hemi water pump is two generations.** 53022192 (2009+) verified; 53021380 family (2003–2008) and DT 2019+ (Gates 43579) left uncertain.
- **5.7 Hemi exhaust manifold: only the left/driver side is shared** (68045559BA, 2009+ trucks/SUVs). Passenger side differs DS Classic vs DT/Durango/Grand Cherokee; cars and pre-2009 differ.
- **5.7 Hemi starter (dodge-chrysler) NOT flipped.** Mopar 56044736AC is confirmed for the WK2/DS/DT donors (2+ sources) but the LX/LD car fitment rests on one catalogue only. Note records the part number; entry stays uncertain.

## Splits — 55 entries split (+64 entries total)

### Part-number splits (11 entries → 23)
Thermostat housing 3.6 (both US files), water pump 3.6 (both US files), water pump 5.7 (both US files), exhaust manifold 5.7 (both US files), alternator 180A 5.7 (jeep-ram), water pump 1.2 PureTech, ignition coils 1.2 PureTech. Each split keeps the original fits/donors partitioned exactly (asserted in the edit script); deliberate drops are documented in the script: Pacifica dropped as a jeep-ram water-pump donor (its pump is 68311109AB, handled in the dodge file), JK dropped as a dodge water-pump donor (its pump is 68079412AE, verified in the jeep file), LX/LD cars dropped as jeep thermostat donors (their housing is 5184977, verified in the dodge file), DT added as a dodge manifold donor (BD Diesel: driver side shared DS/DT/Durango/Grand Cherokee).

### Body / Interior generation splits (44 entries → 90)
Multi-generation lumps split into one entry per generation, all staying uncertain (no OE numbers): JK/JL and DS/DT taillights, fenders, mirrors, seats, steering wheels, consoles, blower, muffler (jeep-ram, 13 entries); 300 LX/LD hood, Neon PL 1st/2nd gen bumpers/headlights, LH 1st/2nd gen bumpers/headlights, Viper ZB I / ZB II / VX bumpers/headlights, JS Avenger/Sebring/200 bumpers/headlights (dodge-chrysler, 9); 308 T7/T9, 508 W2/R8, C3 FC/SC, C4 LC/B7, C5 DC/RD, Berlingo/Partner M49/B9 bumpers/headlights/sliding door, Ypsilon 840/843/846, 206/207 steering wheel and mirrors (peugeot, 17); Vivaro X83/X82/C bumpers/headlights/sliding doors, Combo D/E bumpers/sliding doors (opel, 5).

## Other corrections (notes fixed, entries stay uncertain)

- Alternator 160A (3.6): FCA recall P60 — CBWHP601AA (WD/WK) vs CBWHP602AA (LC/LD/LX) are different parts; CBWHP603AA fits all. 2016+ Ram 3.6 often 180A.
- Starter motor (3.6): three starters lumped (4801852AB, 56029852AA/AB, 56029780AC) — noted, not split (year ranges overlap and no second source pins each application).
- AC compressor (3.6): four families noted (68021835AF/68028917, 7SBH17C, Ram 68158901AB–AE, ProMaster 68149886AB).
- O2 sensor (3.6): position/year-specific numbers noted (5149171AA, 5149180AA, 56028994AA, 68224424AA).
- Alternator 180A (5.7, dodge-chrysler): 4801769 confirmed for Ram trucks only; 220A (56029644AA) also fitted; DT eTorque differs.
- Engine ECU/PCM (3.6 and 5.7, both US files) and ECU (1.6 THP, 2.0 GME, 1.6 petrol, 1.4 Turbo, 2.0 CDTI): VIN/calibration-coded, not plug-and-play.
- Giulia/Stelvio entries (9): Giorgio platform sharing noted, individual parts not confirmed by OE number.
- 46 flag-only notes added where an entry spans generations/models that use different parts (radiators across generations, DPFs, intercoolers, LX/LD interior parts, Viper headers/systems, 4.0 coil rail 2000+ only, 3.5 V6 year limits, BSI generations, headlight switches) — recorded as "verify by part number", not split, because the same-engine parts in those entries may genuinely be shared and splitting without part numbers would create false precision.

## Still uncertain — 627 entries, and why

- **Body (296 uncertain) and Interior (100 uncertain):** essentially no published OE cross-references exist for individual panels, seats, mirrors or trim. Platform sharing alone is not enough to flip. The generation splits above make these entries honest (one generation per entry) but they still need part-number proof.
- **Electrical/Cooling/Exhaust (~231 uncertain):** part numbers are thin or single-source for most entries — alternators, starters, AC compressors, O2 sensors, DPFs, radiators and ECUs that vary by year, side, position or trim. The notes now record the candidate numbers found so a follow-up pass can verify them.
- **Opel/Vauxhall (140 uncertain, 0 verified):** no flips — the file is mostly engine-family entries (1.6 petrol, 1.4 Turbo, CDTI) spanning many models with no OE numbers found in this pass, plus Body entries with no cross-references. The 5 generation splits (Vivaro, Combo) are the only structural change there.
- **Known lumps left as-is (flagged in notes, not split):** opel engine-family entries spanning Corsa B/C, Astra F/G/H, Vectra B, Zafira A etc.; multi-generation radiators/DPFs/intercoolers where the same engine may genuinely share the part. A follow-up pass with OE numbers should split these properly rather than by guesswork.

## Verification method

- Baseline counted by Python brace-parsing (not grep): 585 in-scope bolt-on + uncertain entries; 470 of them have no donors (like-for-like only), 115 have donor vehicles.
- All edits applied by a single Python script (`/tmp/stellantis-edit.py`, kept out of the repo) with per-entry assertions: each target matched exactly once, splits partition fits/donors exactly, no partName/partCode collisions, no non-in-scope category touched.
- Post-edit checks: `node --check` passes on all five files; each file's last line is still its `window.NAME` export; recount matches the predicted numbers exactly (23 verified, 627 uncertain, 1,454 total entries); diff vs backup is exactly 226 insertions / 161 deletions, all in the five files; no other repo files touched (other workers' in-flight files left alone). The pre-existing duplicate partName `Front hub, JK` (Wheel category, out of scope) is unchanged.
- Backup of the pre-edit files: `/tmp/backup-2026-12-03/`.
