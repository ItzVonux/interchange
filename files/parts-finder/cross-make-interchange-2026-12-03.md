# Cross-Make Interchange Pass — 2026-12-03

Open-list item 7. Genuine cross-make donors added where a part provably bolts on
across makes: shared platforms, joint ventures, rebadges, or the same supplier
part with the same OEM part number. Never guessed — a shared platform alone was
treated as a candidate, not proof.

## Headline numbers

- **209 entries edited** across **16 parts files**, **305 donor strings added**.
- **84 already-verified entries** received **130 verified donors**.
- **125 uncertain entries** received **175 donors** and **stay uncertain** —
  the donor is proven where stated, but the entry itself was not re-verified.
- **0 uncertain → verified flips.** No entry had its `uncertain` flag changed.
- **0 entries added, 0 deleted, 0 `fitsVehicles` changed.** Only
  `donorVehicles` + `notes` were touched on each edited entry (field-level
  diff verified against HEAD for all 209 entries).
- Counts before/after identical: 8,774 entries, 8,619 `boltOn:true`,
  5,819 uncertain across the 16 files; 1 `window.*` export per file.
  `node --check` passes on all 16 files. Field-level diff verified against
  HEAD for all 209 entries (only `donorVehicles` + `notes` changed).

## Method

- Verified donor = 2+ independent public sources agreeing, shared OEM part
  number cited in the note where one exists. Uncertain entries may take
  verified or uncertain donors but keep `uncertain: true`. A verified entry
  never takes an unproven donor, and a verified entry is never downgraded to
  uncertain to accommodate a donor.
- Donor strings use the files' exact vehicle naming. Out-of-scope donor
  strings follow established precedent (Dodge Stealth / Eagle Talon /
  Plymouth Laser in `mitsubishi-parts.js`; Scion FR-S in `subaru-parts.js`).
- Stale note text fixed where an edit falsified it: 18 Vibe entries said
  "Matrix is not in the site's main Toyota list, so it is named here only,
  not as a donor link" — now reads "Matrix is now added as a cross-make
  donor below." The 4 remaining occurrences are in the Vibe BDY/INT entries,
  which got no Matrix donor (fascias/interiors differ), so the sentence is
  still true there.

## Per-pair findings

### Pontiac Vibe / Toyota Matrix (+ Toyota Corolla) — verified core, uncertain rest

Vibe is the NUMMI twin of the Matrix. `pontiac-saturn-oldsmobile-parts.js`
(20 entries) and `toyota-cars-parts.js` (mirror, see below).

- Vibe 1st gen: ENG, TRN, WHL got Matrix 1st gen (verified — entries were
  already verified). BRK-F/R, SUS-F/R, ELC, CLG, EXH got Matrix 1st gen
  (uncertain kept). Shared part numbers: front disc 275mm, Toyota OEM
  43512-20740 (SP Performance S52-270-P; TRQ BKA10570; EBC GD7110); rear disc
  269mm, Toyota OEM 42431-20390/20420/32110/32111/47030 (NiBK RN1440; SP
  S52-269; TRQ BKA11116). Sources: SP Performance, EBC, TRQ, NiBK, 1A Auto,
  Wikipedia Geo Prizm, Jalopnik, eManualOnline.
- Vibe 2nd gen: ENG, TRN, WHL, BRK-F/R, SUS-F/R, ELC, CLG, EXH got Matrix
  2nd gen. WHL verified; the rest uncertain kept. E150 struts: KYB
  339114/339115 fits Corolla E140 2009–2013 + Matrix 2009–2013 + Vibe
  2009–2010. Front disc 275mm: Brembo 09.A535.21 fits Corolla 2009–2019 +
  Matrix 2009–2013.
- Vibe BDY/INT skipped both gens — fascias and interiors differ by badge.
- Toyota side (`toyota-cars-parts.js`): 1ZZ-FE, 2ZZ-GE, C60-6MT, 2ZR-FE,
  2AZ-FE got Vibe + Matrix donors (verified); ELEC-COIL/WP/THERM-1ZZFE and
  ELEC-COIL-2ZRFE got Vibe/Matrix/Prizm donors (verified); ELEC-ALT/START/
  O2/MAF-1ZZFE, COOL-RAD-E120, EXH-MAN-1ZZFE, ELEC-ALT/COIL/WP-2ZRFE,
  EXH-MAN-2ZRFE got Vibe/Matrix donors (uncertain kept); BRK-DISC-275-E120,
  BRK-RDISC-269-E120, SUS-HUB-F-E120, WHL-AL15-5X100-E120 got Vibe 1st +
  Matrix 1st (verified); BRK-DISC-275-E150, SUS-STRUT-E150 got Vibe 2nd +
  Matrix 2nd (verified).
- Caution recorded: Vibe/Matrix are 5x100, NOT 5x114.3 — nothing was added
  to `WHL-AL16-5X114-E150`. The 2.4L Corolla XRS uses a larger ~294mm disc
  (separate part).

### Chevrolet Prizm / Toyota Corolla — verified

Prizm = rebadged Corolla/Sprinter, NUMMI. 1ZZ-FE (1998–2002, 120 hp, 125 hp
with VVT-i from 2000) and 4A-FE/7A-FE earlier.

- `toyota-cars-parts.js`: BRK-DISC-255-E100, WHL-AL14-4X100-E100,
  SUS-SHOCK-R-E100, SUS-STRUT-E100 got Geo Prizm 1993–1997 + Chevrolet Prizm
  1998–2002 (verified). Front rotor 255mm: Toyota OEM 43512-02040; SP
  S52-7424; Brembo 09.5736.11; EBC USR747. Struts: KYB 333236/333237 fits
  Corolla E100/E110 1993–2002 (Prizm is the same car). COOL-RAD-E100 and
  ELEC-ALT-4AFE got Prizm donors (uncertain kept). 1ZZ-FE got Chevrolet
  Prizm 1998–2002 (verified). 4A-FE got Geo Prizm 1993–1997 (verified — the
  4A-FE was the base Prizm engine throughout 1993–1997, 7A-FE optional on
  LSi; Wikipedia Geo Prizm; Consumer Guide). Sources: Wikipedia Geo Prizm,
  Wikipedia Corolla (E110), The Autopian, NexaAutoParts, SP Performance,
  Brembo, PartsGeek.

### Toyota 86 / Subaru BRZ — verified core, uncertain rest

Joint Toyota-Subaru development; BRZ side was already done. Mirror added.

- `toyota-cars-parts.js`: FA20, FA24, TL70-6MT, A960E-6AT, BRK-DISC-294-ZN6,
  BRK-DISC-326-ZN8, WHL-AL17-5X100-ZN6, WHL-AL18-5X100-ZN8,
  WHL-HUB-5X100-ZN6 got BRZ donors (verified). SUS-STRUT-ZN6/ZN8,
  SUS-SHOCK-R-ZN6/ZN8, COOL-RAD-ZN6, EXH-MAN-FA20, EXH-MUFF-ZN6,
  INT-WHEEL-ZN6, INT-SHIFT-6MT-ZN6, BDY-HL-L-ZN6 got BRZ donors (uncertain
  kept; headlight note flags DRL/indicator layout differences by trim).
  326mm is the BRZ tS / GR86 Performance Pack Brembo front rotor.
- `subaru-parts.js`: BRK-ROT-F-294 got Toyota 86 1st gen (ZN6) (verified) —
  the one BRZ brake entry that had no 86 donor.

### GR Supra / BMW Z4 — verified (348mm only)

Supra is a BMW parts-bin car (ZF 8HP51Z, BMW wheel spec 5x112/66.6/M14x1.5).

- `toyota-cars-parts.js`: ZF8HP-8AT got BMW Z4 G29 (verified); GRSUPRA-6MT
  got BMW Z4 M40i manual 2024+ (verified — same ZF 6-speed hardware,
  linkages/shift feel differ; The Drive, Carscoops, MotorAuthority);
  BRK-DISC-348-A90-30 got BMW Z4 M40i (verified — same 348x36mm disc;
  GiroDisc A1-307, DBA DBA3417S, Brembo 09.D094.13 fit Supra 3.0 + Z4
  M40i); WHL-AL19/AL18-5X112-A90 got Z4 G29 (verified).
- **Rejected:** BRK-DISC-330-A90-20 (Supra 2.0) — Z4 sDrive30i front rotor
  is 330x**20**mm (Zimmermann 34216882245) vs Supra 2.0's 330x**24**mm.
  Same diameter, different thickness: not the same part. No Z4 donor added.

### Ford Probe / Mazda MX-6 + 626 — verified where proven

- `mazda-parts.js`: ENG-KL got Ford Probe 2nd gen GE (KL-DE 2.5 V6, 164 hp
  — Wikipedia Mazda K engine, Wikipedia Ford Probe, Hotcars; same GE
  platform, built side by side at Flat Rock; entry stays uncertain).
  TRN-5MT-F and TRN-4AT-OLD got Probe 1st gen GD + 2nd gen GE (uncertain
  kept). WHEEL-5X114-OLD got Probe 2nd gen GE (verified).
- Ford side already listed MX-6/626 donors (ENG-PROBE-01..05, TRN-PROBE-01/02,
  WHL-PROBE, BRK-F/R-PROBE-2ND-GEN-GE verified) — checked, nothing to add.

### Mazda Tribute / Ford Escape — verified core, uncertain rest

- `ford-parts.js` (29 entries): Escape 1st gen ENG-01 (2.0, Tribute
  2001–2004), ENG-02 (2.3, Tribute 2005–2007), ENG-04 (3.0 V6, Tribute
  2001–2007), TRN-4F27E, TRN-CD4E, BRK-F/R early + late, SUS-F/R early +
  late, WHL, ELE-ALT/STR, COO got Tribute 1st gen. Late 302mm front brakes
  confirmed by the Ford note citing a Dash4 kit fitting Tribute. Escape 2nd
  gen ENG-KUGA-08 (2.5, Tribute 2009–2011), -10 (hybrid, Tribute Hybrid
  2008–2009), -12 (3.0 V6, Tribute 2008–2011), TRN-KUGA-02 (6F35, Tribute
  2009–2011), BRK-F/R, SUS-F/R, WHL, ELE-ALT/STR, COO got Tribute 2nd gen.
  BRK/WHL verified where the entry was verified; ENG/TRN/ELE/COO uncertain
  kept except ENG-02/-04 and the transmissions, which were already verified.
- Skipped: ENG-ESCAPE-03 (hybrid — no Tribute 1st-gen hybrid), ENG-KUGA-07/
  -09/-11, TRN-KUGA-01/-03/-04, BOD/INT/EXH both gens (no part evidence).
- Mazda side already listed Escape donors for Tribute (ENG-TRIB-HYBRID,
  TRN-CD4E, TRN-6AT-TRIBCD, BRK-ROT-TRIB/-05/-CD, SUS-STRUT-TRIB, BODY-BUMP,
  INT-DASH, ELEC-ALT, COOL-RAD) — checked, nothing to add. Note:
  BRK-ROT-TRIB-05 carries a 278 vs 303mm conflict (uncertain).

### Mercury Villager / Nissan Quest — verified brakes, uncertain rest

Villager = rebadged Quest, same plant, VG30E (1st gen) / VG33E (2nd gen).
**Chassis-code correction found in this pass:** Villager 2nd gen is **V41**,
not V42 (the file's partCodes say V42, but partNames and the Quest file say
V41 1999–2002). Quest 3rd gen is V42 (2004–2009). Donor strings use V41.

- `mercury-parts.js` (14 entries): BRK-R, SUS-F/R, ELE-ALT/STR, COO, EXH
  for both gens got Quest 1st gen (V40) / 2nd gen (V41) donors (uncertain
  kept). ENG/TRN/BRK-F/WHL already listed Quest donors (verified). BOD/INT
  skipped.
- `nissan-parts.js`: BRK-QUE-V40V41 got Villager 1st (V40) + 2nd (V41)
  (verified — mirror of the already-verified Villager-side fitment; front
  disc 277mm). SUS-QUE-V40V41 got Villager both gens (uncertain kept).
- **Not added:** BRK-QUE-V42 / SUS-QUE-V42 are Quest **3rd gen** (V42,
  2004–2009) — the Villager ended in 2002, so there is no Villager twin.
  Originally planned, removed after the identity check.

### Saturn Astra / Opel + Vauxhall Astra H — verified core, uncertain rest

Rebadged Astra H, built in Belgium, same body/chassis/suspension,
5x110/65.1 hub, Z18XER 1.8. **Critical: US Astras got larger brakes than
their European Opel cousins (drivechicago) — brakes do NOT interchange.**

- `pontiac-saturn-oldsmobile-parts.js` (10 entries): ENG, TRN, SUS-R, WHL
  got Opel + Vauxhall Astra H (verified). SUS-F, BDY, INT, ELC, CLG, EXH
  got Opel + Vauxhall Astra H (uncertain kept; body note flags US
  bumpers/lights). BRK-F/R skipped — US brakes larger.
- `opel-vauxhall-parts.js` (12 entries, mirror): SUS-STRUT-F-ASTRA-H,
  SUS-HUB-F-5X110-ASTRA, WHL-ALLOY-5X110-ASTRA-H got Saturn Astra
  (verified). BRK-CAL-F/MC/ABS-ASTRA-GH, SUS-SHOCK-R/ARM-F/AXLE-R-ASTRA-GH,
  COOL-RAD-ASTRA-GH, BODY-BUMP-F-ASTRA-H, BODY-LIGHT-F-ASTRA-H got Saturn
  Astra (uncertain kept; brake notes carry the US-larger-brakes warning).
  The brake caliper/master/ABS entries are shared hardware, not rotors —
  the rotor-size difference does not apply to them, but they stay uncertain.

### Saturn Vue 2nd gen / Chevrolet Captiva Sport — verified suspension/wheels

Captiva Sport = rebadged Vue for US fleet 2012–2015 (TorqueNews; Wikipedia
Saturn Vue). Opel Antara was considered and **rejected entirely** for Vue
(see rejections).

- `pontiac-saturn-oldsmobile-parts.js` (7 entries): SUS-F/R and WHL got
  Captiva Sport (verified — front strut Monroe 72526 fits Equinox
  2007–2017 / Terrain 2010–2017 / Captiva Sport / Vue 2008–2010). BRK-F/R,
  BDY, INT got Captiva Sport (uncertain kept). Vue front rotor 321mm.
- **Rejected:** Vue ENG (Captiva 2.4 is LEA 182 hp direct-injection, not
  LE5 169 hp port-injection — Wikipedia GM Ecotec; confirmed this pass)
  and Vue TRN (Captiva Sport 2.4 uses 6T45, 3.0 V6 uses 6T50; Vue 2.4 uses
  6T40, 3.6 V6 uses 6T70 — different gearboxes). ELC/CLG/EXH skipped (no
  part evidence).

### Cadillac Catera / Opel Omega B — verified transmission + wheels

Rebadged Omega B, Rüsselsheim. GM 4L30-E (AR35) in Catera AND Omega B
(AR25/AR35).

- `buick-gmc-cadillac-parts.js` (7 entries): TRN-CATERA-1ST-GEN got Omega B
  (verified — 4L30-E/AR35; Wikipedia Catera; gearboxlist). WHL-CATERA-1ST-GEN
  got Omega B (verified — 5x110/65.1/M12x1.5 both; Element Wheels;
  tirewheelguide). BRK-F/R, SUS-F/R, BDY got Omega B (uncertain kept; body
  note flags nose/tail differences).
- **Rejected:** ENG (L81 200 hp vs X30XE 211 hp — different spec).

### Chevrolet Aveo / Daewoo Kalos (+ Pontiac Wave, Suzuki Swift+) — verified core

Aveo T200 = Kalos; same car as Pontiac Wave (T200) and Suzuki Swift+
(T200); 1.6 E-TEC.

- `chevrolet-parts.js` (all 12 Aveo T200 entries): ENG, TRN, WHL got
  Kalos + Wave + Swift+ (verified). BRK-F/R, SUS-F/R, BDY, INT, ELC, CLG,
  EXH got Kalos + Wave + Swift+ (uncertain kept; body note flags
  market fascia differences). Sources: Wikipedia Daewoo Kalos, Wikipedia
  Chevrolet Aveo (T200).

### Fiat 124 Spider / Mazda MX-5 ND — verified

- `fiat-alfa-maserati-parts.js`: BRK-ROT-F-280-124 got MX-5 ND (verified —
  Mazda N251-33-251 = Fiat OEM 6000612391, 280mm; PowerStop K7359 fits both).
  WHL-4X100-124 got MX-5 ND (verified — 4x100/54.1).
- `mazda-parts.js` (mirror): BRK-ROT-ND-280 and WHEEL-4X100-ND got Fiat
  124 Spider 1st gen (348) 2016–2019 (verified).
- **Rejected:** 6MT-124-SPIDER — the 124's 6-speed is derived from the NC
  MX-5 gearbox (6 sources: autoevolution, miatafy, The Autopian, Wikipedia,
  6speedonline, autotrader) but the bellhousing is Fiat-specific (1.4
  MultiAir vs Mazda MZR), so the gearbox **assembly** is not a bolt-on
  donor. Internals share; the assembly does not. EXH and the 1.4 engine
  skipped (no shared part number).

### Infiniti QX30 / Mercedes-Benz GLA — verified brakes + wheels only

QX30 = Mercedes MFA platform (MotorTrend: "chassis, suspension, and
powertrain are sourced from the Mercedes-Benz MFA compact car platform").

- `infiniti-parts.js`: BRK-QX30 got GLA X156 (verified — Raybestos
  981775FZN 320mm fits QX30 + GLA250/CLA250/B250). WHL-5X112-QX30 got GLA
  X156 (verified — 5x112/66.6/M14x1.5).
- **Rejected:** SUS-QX30, COO-QX30, EXH-QX30 — the QX30 has unique
  suspension calibration (different springs, shock absorbers and bushings
  vs GLA, per qx30.org), so the strut/shock assembly is not the same part;
  no direct part evidence for radiator or exhaust. BDY/INT skipped.

### Mitsubishi Outlander / Peugeot 4007 + Citroen C-Crosser — verified brakes

4007 and C-Crosser are badge-engineered 2nd-gen Outlanders, built by
Mitsubishi in Japan, same 4B12 engine, GS platform (Wikipedia Peugeot 4007,
Wikipedia Mitsubishi Outlander, carmagazine).

- `mitsubishi-parts.js` (5 entries): BRK-OUT-CW got 4007 + C-Crosser
  (verified — DBA2422E 294x26; Herth+Buss j3305044). SUS-OUT-CW-F/R,
  SUS-OUT-CW-SWAY, CLG-OUT-RAD got 4007 + C-Crosser (uncertain kept).
- Note: 4007/C-Crosser have a PSA 2.2 HDi diesel option in Europe — the
  diesel engine is not shared; only the petrol 4B12 cars share the engine.
  No engine entry was touched.

### Honda Odyssey / Isuzu Oasis — uncertain kept

Oasis = rebadged Odyssey RA, 1996–1999, F22B6 (2.2) then F23A7 (2.3 VTEC),
4AT (Wikipedia Odyssey (NA), Edmunds, The Autopian).

- `honda-pilot-mdx-odyssey-parts.js` (3 entries): ENG-F22B6, ENG-F23A7,
  TRANS-4AT-RA got Isuzu Oasis 1st gen 1996–1999 (uncertain kept).

### Chrysler 300 / Lancia Thema — verified engine entry, uncertain body

Thema = rebadged Chrysler 300 (2011–2014), built at Brampton alongside the
300, 3.0 VM Motori diesel 190/239 hp + 3.6 Pentastar shared, unique bumpers
and grille (MotorAuthority, autoevolution, 1cars.org).

- `dodge-chrysler-parts.js` (3 entries): 3.0-VM-300-LD got Thema (verified
  donor onto the already-verified entry). BODY-HOOD-300-LX-LD-LD and
  BODY-DOOR-F-300-LD got Thema (uncertain kept; front fascia differs).
  Bumpers/grille/lights skipped.

### Citroen C1 / Toyota Aygo + Peugeot 107/108 — verified

Toyota-PSA triplets; same 1KR-FE and same 5-speed manual across all three.

- `peugeot-citroen-ds-lancia-parts.js`: 1.0-1KR-C1 and 5MT-C1 got Toyota
  Aygo 1st gen (AB10) + 2nd gen (AB40) + Peugeot 107 + Peugeot 108
  (verified — entries were already verified; notes cite Wikipedia Toyota KR
  engine and the shared 5-speed).
- `toyota-cars-parts.js`: 1KR-FE got Citroen C1 1st + 2nd gen, Peugeot 107
  + 108, Toyota Aygo 1st + 2nd gen (verified).
- **Rejected:** WHL-4X108-C1 (Aygo is 4x100, not 4x108) and 1.4-HDI-C1
  (different diesel — no Toyota equivalent).
- Note: no Yaris 1.0 5MT entry exists in `toyota-cars-parts.js` (the
  C50-5MT there is the Corolla A-family gearbox), so there was no Toyota-side
  mirror entry for 5MT-C1.

### Ford Ranger / Mazda B-Series — uncertain kept (multi-gen mapping corrected)

**Mapping correction found in this pass:** ENG-RANGER-06 (2.3), ENG-RANGER-11
(3.0 V6) and TRN-RANGER-04 (5MT) fit Ranger 2nd gen (tail), 3rd gen AND
4th gen — not 4th gen only. They got both B-Series 3rd gen (1994–1997,
1993–1997 Ranger fitment) and B-Series 4th gen (UN) 1998–2009 donors.
ENG-RANGER-08 (2.5) was missed in the plan and added in this pass — it fits
4th gen only and got the B-Series 4th gen (B2500 1998–2001).

- `ford-parts.js` (14 entries): ENG-RANGER-06/-08/-11/-16, TRN-RANGER-03/-04,
  BRK-F (both variants) + BRK-R, SUS-F/R, ELE-ALT/STR, COO, EXH (4th gen)
  got B-Series donors (uncertain kept). BOD/INT skipped.
- Mazda side already listed Ranger donors (TRN-5MT-RANGER, SUS-LEAF-BS,
  BODY-BUMP-BS, INT-SEAT-BS, ELEC-START-BS) — checked, nothing to add.

### Nissan PR25DD / Rogue + Outlander — uncertain kept

- `nissan-parts.js`: ENG-PR25DD got Nissan Rogue 3rd gen (T33) 2021–2022 +
  Mitsubishi Outlander 4th gen (GM) 2021–2026 (uncertain kept — same PR25DD
  2.5 VC-Turbo; Outlander uses the Rogue platform and engine;
  Renault-Nissan-Mitsubishi alliance).
- **Rejected:** BRK-ROG-T33 with an Outlander donor — Rogue T33 front rotor
  is 296mm, Outlander GM is 350mm. SUS-ROG-T33 skipped (no evidence).
  Outlander GM brakes already list Pathfinder R53/QX60/Murano donors
  (verified, 350mm) — checked, nothing to add.

## Already done — checked, nothing to add

- Dodge Stealth / Mitsubishi 3000GT and Eagle Talon + Plymouth Laser /
  Mitsubishi Eclipse (+ Neon donors): fully done in `mitsubishi-parts.js`.
- Toyota 86 / Subaru BRZ, Subaru side: fully done in `subaru-parts.js`
  (FA20/FA24, gearboxes, brakes, suspension, body, interior, cooling,
  exhaust, wheels — all verified with 86 donors). Only BRK-ROT-F-294 was
  missing; added here.
- Vibe → Corolla (Pontiac side): BRK-F/R, SUS-F/R, BDY, INT already listed
  Corolla donors (uncertain). ENG/TRN/WHL/ELC/CLG/EXH had none — Matrix
  donors added here.
- Probe → MX-6 (Ford side), Villager → Quest (Mercury side, ENG/TRN/BRK-F/
  WHL), Tribute → Escape (Mazda side), B-Series → Ranger (Mazda side),
  Outlander → Rogue engine (Mitsubishi side, PR25DD lists Rogue), Ranger
  entries already listing BT-50/Amarok donors, Lincoln LS already listing
  Thunderbird donors, QX30 notes already proving GLA sharing, 124 notes
  already proving ND sharing, C1 notes already verifying Aygo sharing.
- Files with nothing to add (checked): hyundai-parts.js, genesis-parts.js,
  vw-parts.js, audi-parts.js, skoda-seat-cupra-parts.js, porsche-parts.js,
  byd-saic-geely-parts.js, lexus-parts.js, jeep-ram-parts.js (Compass/Patriot
  vs Caliber is same-group), honda files other than pilot/odyssey,
  toyota-suvs-parts.js, toyota-trucks-vans-parts.js (no ProAce entries),
  lincoln-parts.js (LS/S-Type rejected — see below).

## Rejected — looks cross-make but is NOT bolt-on

| Pair / part | Reason |
|---|---|
| Saturn Astra brakes (Opel Astra H) | US Astras got larger brakes than European Opel cousins (drivechicago). |
| Saturn Vue / Opel Antara — everything | Antara front rotor 296mm vs Vue 321mm; wheels 5x115 but bore ~70.1 vs Vue 70.3; engines differ (Z24XE/Z32SE/CDTI vs LE5/LZ4/LY7). No shared part number for suspension. |
| Saturn Vue / Captiva Sport — engine | Captiva 2.4 is LEA 182 hp DI, not LE5 169 hp port-injected (Wikipedia GM Ecotec). |
| Saturn Vue / Captiva Sport — transmission | Captiva 2.4 uses 6T45, 3.0 V6 uses 6T50; Vue 2.4 uses 6T40, 3.6 V6 uses 6T70. |
| Cadillac Catera — engine | L81 200 hp vs Omega B X30XE 211 hp — different spec. |
| Fiat 124 — 6-speed manual assembly | Derived from NC MX-5 gearbox, but Fiat-specific bellhousing (1.4 MultiAir vs Mazda MZR). Internals share; assembly does not. |
| GR Supra 2.0 / BMW Z4 sDrive30i — 330mm rotor | Z4 is 330x20mm, Supra 2.0 is 330x24mm. Same diameter, different thickness. |
| Infiniti QX30 / Mercedes GLA — suspension, cooling, exhaust | QX30 has unique suspension calibration (different springs, shocks, bushings — qx30.org); no direct part evidence for radiator/exhaust. |
| Nissan Rogue T33 / Outlander GM — brakes | Rogue T33 front rotor 296mm vs Outlander GM 350mm. |
| Citroen C1 — wheels, 1.4 HDi | Aygo is 4x100, C1 is 4x108; 1.4 HDi diesel has no Toyota equivalent. |
| Vibe/Matrix — 5x114.3 wheels | Vibe/Matrix are 5x100, not 5x114.3. Nothing added to WHL-AL16-5X114-E150. |
| Saturn L-Series / Opel Vectra B | No shared part numbers (L61/L81 engines not in Vectra B; 4T40-E vs AF22). |
| Lincoln LS / Jaguar S-Type | Different V8s (AJ30 3.9 vs AJ26 4.0) and gearboxes (5R55 vs ZF 5HP24). |
| Chrysler Sebring/200 / Mitsubishi Galant (JS) | Different engines (GEMA 2.4 vs 4G69); no shared part number. |
| Quest 3rd gen (V42) / Mercury Villager | Villager ended 2002; Quest V42 is 2004–2009. No twin exists. |

No entries exist, so nothing was addable: Prizm (chevrolet file), Tracker/Metro,
Courier, Micra, Primastar, Colt, Thema, 4007/C-Crosser (peugeot file),
ProAce/Expert/Jumpy, Scion iA, Passport 1st gen / SLX (already documented by
SWAP-ISUZU-PASS), 300M/Concorde/Intrepid (dodge file), Mazda2 partName
entries, Aygo/107 (toyota + peugeot files — only the C1 side exists).

## Open questions

- Chrysler Sebring/Avenger 294mm rotor: Herth+Buss j3305044 lists
  Sebring/Avenger + Outlander — a single catalog cross-reference, not added.
  Needs a second source before any donor is added.
- SUS-STRUT-E120 (Toyota side): no part-number evidence for a Vibe/Matrix
  strut cross-reference was found in this pass; the Pontiac-side SUS entries
  note the same gap. Reverse-direction strut evidence would close it.
- Fiat 124 gearbox internals: the 6MT internals are shared with the NC
  MX-5, but no part-number cross-reference for individual gears/synchros was
  gathered. Assembly-level donor stays rejected.
- The 62-entry stats gap on the live site (repo 18,993 vs homepage 17,028
  before this pass) is unrelated to this work and remains flagged for a
  later check.

## Files changed (16)

pontiac-saturn-oldsmobile-parts.js (37), toyota-cars-parts.js (56),
subaru-parts.js (1), mazda-parts.js (6), ford-parts.js (44),
mercury-parts.js (14), nissan-parts.js (3), chevrolet-parts.js (12),
buick-gmc-cadillac-parts.js (7), fiat-alfa-maserati-parts.js (2),
infiniti-parts.js (2), opel-vauxhall-parts.js (12), mitsubishi-parts.js (5),
honda-pilot-mdx-odyssey-parts.js (3), dodge-chrysler-parts.js (3),
peugeot-citroen-ds-lancia-parts.js (2). Total 209 entries, 305 donor strings.

Note: several parts files are in already-staged pushes by other workers
(suspension, body/interior, Marauder, chassis-codes, flagged-entries). These
edits make those staged copies stale — expected; the coordinator re-stages.
