# Specs enrichment slice 5 — VW Group (2026-12-06)

## What was done

All **159 VW Group vehicles** now carry `specs` objects (schema D11):
Volkswagen 57, Audi 39, Skoda 20, SEAT 21, Cupra 4, Porsche 18.
Local commit: `6c50b2c`. Only `vw-vehicles.js` changed; no parts entries touched; no existing vehicle fields changed
except the restore below.

**Fields added:** 1,919 engine rows (**1,647 verified / 272 uncertain**),
444 transmission rows applied, suspension on all 159, wheels on all 159,
brakes on 147, ride height on 14.

Counts note: the patch JSONs held 1,919 engine rows at 1,660 verified /
259 uncertain; the apply script's dispCc soft-check flipped 13 rows to
uncertain (engine code matches no entry label — kept, flagged as entry
corrections, Crown S180 precedent). 1,660 − 13 = 1,647; 259 + 13 = 272.
Transmission rows: 486 in patches, 42 dropped as genuine entry gaps,
444 applied; 427 of the applied rows were rewritten to the pilot
"<generic> <real>" style (e.g. "7DSG DQ381").

## Remote-base comparison — RESTORE, same class as slices 3–4

Remote `vw-vehicles-data.js` at HEAD `78e084a0`: blob `dd733444…`
(105,982 bytes). Local pre-edit base: blob `f16a3dc2…` (109,143 bytes).
Same 159 entries, nothing added or lost — but the remote is the **older
pre-verification version**: 24 `uncertain: true` entries vs 6 locally.
This push **restores verified 2026-12-03 vehicle corrections the repo
lost** (same class as the slice-3 Bravada GMT330 and slice-4 Ford
restores). No Freebuff content is overwritten. Restored corrections:

- Polo Mk2 / Golf Mk2 / Jetta Mk2 engine lists verified (Golf Mk2 gains
  the 1.8 G60); Scirocco Mk2 engine list verified.
- Jetta Mk5: chassis 1K2 added, engines 1.6 FSI + 1.6 TDI added.
  Jetta Mk7: Typ BU verified, 1.6 TDI removed (never offered), 1.2 TSI
  (Sagitar) + 1.6 MSI added.
- Passat B9: Typ CJ (remote wrongly says 3J). Passat NMS: A32/A33
  verified, engines 1.4 TSI + 3.0 VR6 added.
- Beetle A5: factory code 5C (remote lists A5 as the code).
- T-Roc Mk1: Typ A11/D11 (remote says A1), engines 1.2/1.4 TSI added,
  R trim. T-Roc Mk2: 1.5 Hybrid + R added.
- Taos: Typ CL/CL1 verified. CC: Typ 357 verified. Arteon end year
  resolved (liftback 2023, Shooting Brake end-2024).
- Amarok 1st gen: Typ 2H verified (Wikipedia's lone "2F" rejected);
  2nd-gen 3.0 V6 TDI is Ford's Lion/Power Stroke V6, not VW EA897.
- Audi A4 B9: RS4 2.9 TFSI V6 added. A6 C8: 2.0 TFSI e PHEV added.
  A6 C9: engine ratings verified. A7 C8: 55 TFSI e is a 2.0 (not 3.0).
  Q3 F3: 45 TFSI e is 1.4 TFSI + motor. Q3 FJ: PHEV is 1.5 e-hybrid
  (not 2.0), RS Q3 removed (not announced).
- Skoda Kodiaq 1st gen: NS7 (remote says NS). Kodiaq 2nd gen: PS7
  resolved (GD is a rescue-sheet body code, not a Typ code).
- Cupra Terramar: KP verified by VIN (Swiss type-approval records).
- Porsche 911 992: "3.6 Twin eTurbo T-Hybrid" (Turbo S, 701 hp).
  718: petrol production ended Oct 2025 — confirmed. Panamera 971:
  end year 2023 (not 2024). Panamera 3rd gen: both 972 + 976 filed,
  GTS 4.0 V8 added.

## Hybrid convention

hp = combined system output (pilot convention) for all full/PHEV
hybrids; torque is system torque where published, else engine torque
(stated in the row note). Exception: 48V mild hybrids (eTSI / e-TEC /
mHEV — Golf Mk8, Octavia 4, Superb 4, Kodiaq 2, Leon 4, Tarraco,
Cupra Leon/Formentor/Terramar, Passat B9) — the published figure is the
engine output and the motor adds no counted peak power, so the row
carries the published figure with a "mild hybrid" note.

## CNG — schema gap

The schema has no CNG `fuel` value. CNG engines (Polo Mk6 1.0 TGI,
up! eco-up! 1.0, Caddy 2.0 EcoFuel, Leon 3rd gen 1.4 TGI, Golf Mk8
1.5 TGI) are filed as fuel "petrol" with a note. Schema change is a
parent decision, not a slice decision.

## Transmission rows dropped (42 — all genuine entry gaps)

Real gearboxes the entries omit; every one is flagged as an entry
correction in the per-group reports, not lost:

- **09G 6AT (Aisin):** Golf Mk6, Golf Mk7, Jetta Mk4, Jetta Mk7,
  New Beetle, Beetle A5, A3 8P.
- **DQ400e 6DSG (PHEV):** Passat B8, Passat B9, Q3 F3, Octavia 4,
  Superb 4, Kodiaq 2, Cupra Leon, Cupra Formentor.
- **AWF8F35 8AT:** Arteon, Octavia 4.
- **DQ250 (02E) 6DSG:** A1 GB, Q3 8U (as "02E (DQ250)").
- **09L (ZF 6HP):** A4 B8, A5 8T, Q5 8R (as "09L (ZF 6HP)").
- **02M 6MT:** Fabia 1st gen, Octavia 1st gen, Toledo 2nd gen.
- **Others:** Jetta Mk5 0AM (DQ200), Jetta Mk6 02E (DQ250),
  Jetta Mk7 MQ200, Passat B3 020, Passat B5 01N, Passat B6 0A4,
  Passat B8 DQ250 (02E), Passat NMS 0AM, A5 B10 ZF 8HP, A8 D2 01E
  + ZF 4HP24, Q3 8U 09M (Aisin TF-60SN), Q3 F3 09S (Aisin),
  Q7 4L 0A3, TT 8N 09A, Octavia 1st gen 01V, Superb 2nd gen MQ250.

## Engine rows flagged uncertain by the apply script (13)

dispCc matches no entry label — kept, flagged uncertain, entry
correction: Passat B7 3.0 VR6; A3 8P 1.2 TFSI + 2.5 TFSI (RS3);
A3 8V 1.0 TFSI + 2.5 TFSI (RS3, two rows); A3 8Y 2.5 TFSI (RS3,
two rows); A4 B8 4.2 FSI (RS4); Rapid 1.0 TSI (two rows);
Leon 3rd gen 1.0 TSI; Toledo 4th gen 1.0 TSI.

## Headline disputes (full lists in the 8 research reports)

- **Golf Mk4 "2.0 TDI" doesn't exist** — no 2.0 TDI in any Mk4 list;
  it arrived with the Mk5. No row included. Polo Mk2 "1.1" ended
  1983 — no row for the 1990–94 tail.
- **Macan entry labels are wrong:** 95B.1 S "3.0 Turbo V6" is
  actually supercharged (EA837); no twin-turbo 3.0 Macan exists —
  the "3.0 Twin-Turbo V6" is the 95B.2 S single-turbo (354 PS).
  Rows coded correctly with correction notes.
- **Touareg 7L 3.0 V6 TDI:** VW Newsroom splits 224 PS/500 Nm
  (2004–07) vs 240 PS/550 Nm (2007–10) — followed Newsroom over
  Wikipedia's conflated 225/550.
- **Q7 4M 55 TFSI torque: Wikipedia is wrong** — table says 450 Nm;
  auto-db + carfolio confirm 500 Nm.
- **A6 C6 facelift 2.0 TFSI "251 PS" (Wikipedia) doesn't exist** —
  row omitted as a Wikipedia error. A6 C6 3.2 FSI facelift:
  240 PS (Wikipedia) vs 265 PS (catalogues, CALA) — used 265,
  uncertain.
- **New Beetle 2.0 ABA torque:** Wikipedia's "122 Nm" is a unit
  error — 122 lb-ft = 165 Nm, confirmed by 5 sources.
- **Passat B9 340mm front brakes confirmed** (workshop manual +
  OEM part 3G0615301M) — parts file's 340mm claim stands.
  B8 340mm still unconfirmed.
- **9YA Cayenne S rear brakes are 330mm, not 365mm** (365 is the
  Turbo PSCB package only).
- **992 Turbo engine is 3,745cc marketed as 3.8; 997 GT2 RS is a
  3.6, not a 3.8.** S E-Hybrid output: 416 PS (Porsche) vs 422 PS
  (Wikipedia) — used 416, uncertain.
- **A3 8V e-tron system torque 350 vs 329 Nm** — used Audi's 350,
  uncertain. Touareg 7P Hybrid combined 380 vs 374 PS — used 380,
  uncertain. Touareg CR 3.0 TSI torque 450 vs 500 Nm — used 450.
- **Octavia 4th gen "1.6 TDI" doesn't exist** — gen-4 diesels are
  2.0 TDI only. Roomster "6MT" never existed. Rapid omits facelift
  1.0 TSI engines. Fabia 1 / Octavia 1 omit the 6MT on RS / 1.9
  TDI-PD 4x4 cars.
- **Golf Mk5/Mk6 base brakes 280 vs 288mm** is PR-code dependent —
  both marked uncertain. Mk8 306mm front disc unresolved.
- **A5 B10 wheels:** 5x112 with **66.6mm** bore (not 57.1mm) —
  no B10 wheel entry exists in audi-parts.js; row uncertain.
- **BRK-DISC-R-330-S4 inconsistency:** named "S4 B8 / RS4 B9 rear"
  but fitsVehicles lists only A4 B9/A5 F5 — mirrored for B9/F5
  only; the parts file needs a name-or-fitment fix.

## Specs left unlisted and why

- **Brakes:** 12 of 159 entries have no brakes object (up! front
  disc size, Taos, T-Cross/Taigo, T-Roc Mk2, A6 C4/C9, Q3 F3/FJ,
  Q5 GU, Q7 4L rear, A6 C5/C6 rear, A8 D4 front standard, RS4 B5
  front 360mm, TT 8J rear unresolved) — sizes unestablished or
  disputed; never guessed.
- **Ride height:** only 14/159 (not in public spec sheets for the
  rest — never guessed).
- **Wheel offset:** omitted everywhere (trim-dependent).
- **7 engine rows have no hp/torqueNm** (unpublished): Polo Mk2
  1.3 EA111, Passat B6 2.0 FSI CCTB (torque only), Touran 1.4 TSI
  (torque only), A6 C4 AFM 2.4, A6 C6 BVG 2.0 TDI, Q7 4L CJTB
  3.0 TFSI 280 PS, SEAT Ibiza 1.7 (torque only).
- **1 engine row has no dispCc:** none in this slice (all rows
  carry dispCc; the slice-4 Super Duty precedent was not needed).

## Entry corrections flagged (NOT applied — full lists in reports)

A consolidated headline list; the per-group reports hold the detail:

- **Wrong engines listed:** Golf Mk4 2.0 TDI (never existed); Polo
  Mk2 1.1 (ended 1983); Jetta Mk2 4AT (3-speed only); Passat B5
  CVT (never fitted); New Beetle 5AT (fitted 4AT 01M / 6AT 09G);
  Octavia 4 1.6 TDI (never existed); Roomster 6MT (never existed);
  Fox Mustang-style label errors: A1 GB 40 TFSI uses 6-speed S
  tronic, not 7DSG; A5 B10 RS5 uses 8-speed ZF, not 7DSG.
- **Engines missing from entries:** Polo Mk3 1.7 SDI / 1.9 D /
  1.9 TD; Polo Mk4 2.0 8V; Polo Mk5 2.0 TSI R WRC; Golf Mk3 1.9 TD;
  Golf Mk5 1.4 TSI / 1.6 8V / 2.0 SDI; Golf Mk6 1.4 80 PS /
  1.8 TSI; Golf Mk7 1.8 TSI / 1.6 MSI; Golf Mk8 1.4 TSI / 1.5 TGI;
  Jetta Mk4 1.4/1.6 FSI/1.9 SDI; Jetta Mk6 1.6 TDI/2.0 MPI;
  Passat B6 1.4 TSI/1.8 TSI/1.6 TDI; Passat B8 1.8 TSI; Beetle A5
  1.6 TDI; Passat B3 1.9 D; Passat B4 1.9 TD; 911 991.1 GT3 3.8
  (no label); Cayenne 958 4.2 V8 S Diesel; Panamera 970 facelift
  S/4S 3.0 twin-turbo V6; Ibiza 2nd gen 1.0 16V / 1.9 D / 1.9 TD;
  Ibiza 4th gen 1.6 / 1.8 TSI Cupra / 1.4 TDI / 1.9 TDI; Leon 3rd
  gen 1.0 TSI 115; Leon 4th gen 1.5 e-Hybrid 204; Toledo 2nd gen
  1.4 16V; Toledo 3rd gen 1.8 TSI; Toledo 4th gen 1.0 TSI; Altea
  1.2/1.4 TSI; Arona 1.6 MPI; Rapid facelift 1.0 TSI.
- **Gearboxes missing from entries:** the 42 dropped rows above,
  plus A3 8Y 1.4 TFSI e PHEV; A4 B7 2.0 / 2.0 FSI / 2.5 TDI /
  3.0 V6; A8 D2 6MT + 4AT; Q3 8U 6DSG + 6AT; Q5 8R 6AT; Q7 4L 6MT;
  Toledo 2nd gen 6MT; Cordoba 2nd gen 09G; Cupra Leon/Formentor
  DQ400e; Octavia 4 / Superb 4 / Kodiaq 2 DQ400e; Tiguan 5N DQ250;
  Tiguan AD1/CT1 NA 8AT; T-Roc Mk1 5MT; T-Cross LATAM 6AT; Taos
  RU 5MT/6MT; Touran 1T 09G.
- **Parts-file flags:** BRK-DISC-R-330-S4 name/fitment mismatch
  (above); A5 B10 wheel entry missing (66.6mm bore); 972 brakes
  have no parts-file coverage (350/330 carried from 971, flagged
  uncertain); Cupra Ateca brakes 340/310 widely listed but not in
  the parts file (patch uses verified MQB pool 312/272, uncertain);
  Passat B8 340mm front still unconfirmed.

## Verification (all pass)

- `node --check` passes on the edited file and on the staged copy.
- Array-parse recount: 159 entries, all with `specs`; 1,919 engine
  rows (1,647 verified / 272 uncertain); 444 transmission rows;
  suspension 159; wheels 159; brakes 147; ride height 14.
- Diff vs pre-edit backup: exactly 160 insertions / 159 deletions
  (159 entry lines + 1 header line) — no other changes.
- Backup sha256 == file at git HEAD before applying (genuine
  pre-slice original, blob `f16a3dc2…`).
- Repo HEAD re-verified immediately before staging: `78e084a0`
  (slice 4) — unchanged. FREEBUFF.md re-read from current HEAD
  and the slice-5 section appended onto it (pure append).
- Remote-base comparison: remote blob `dd733444…` vs local base
  `f16a3dc2…` — remote is the older version; push restores the
  verified corrections listed above.

## Files

- Consolidated report: this file.
- Per-group research reports: `specs-slice5-vw-small-cars-research.md`,
  `specs-slice5-vw-sedans-research.md`,
  `specs-slice5-vw-suvs-vans-research.md`,
  `specs-slice5-audi-cars-research.md`,
  `specs-slice5-audi-suvs-research.md`, `specs-slice5-skoda-research.md`,
  `specs-slice5-seat-cupra-research.md`, `specs-slice5-porsche-research.md`.
- Patch JSONs + apply script: `.scratch/specs-slice5-*.json`,
  `.scratch/apply-specs-slice5.py`.

## Next

Remaining rollout after this slice: 681 vehicles — Hyundai (130),
popular extras (234), Stellantis (219), Vauxhall (38),
BYD/SAIC/Geely (60). Site totals unchanged by this push: 19,540
entries / 5,635 verified / 1,531 vehicles (no parts entries added
or removed). Vehicles specced after this slice: 850/1,531.
