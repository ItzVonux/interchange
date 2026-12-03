# Popular Extras — Full Verification Run 2026-12-03

**Scope:** Nissan, Infiniti, Mazda, Subaru, Mitsubishi parts files only.
**Worker:** verification worker (popular extras), session 6d1e6c5a.
**Method:** flip to verified ONLY on 2+ independent public sources agreeing
(parts catalogues, fitment guides, OEM listings, forums with part numbers).
OEM part number + sources added to each flipped entry's notes. What cannot be
proven stays `uncertain: true` with a VIN/part-number note. No dealer EPC
access — public sources only. No commits, no pushes (both forbidden by task).
**Validation:** `node --check` on every edited file; deterministic Node counts
by loading the arrays (eval); 0 holes, 0 duplicate partCodes on every file.
Verified = `boltOn` true AND `uncertain` false. Swaps are a subset of
uncertain, so verified + uncertain = total entries.

## Headline numbers

| File | Entries before | Entries after | Verified before | Verified after | Uncertain before | Uncertain after | Swaps |
|---|---|---|---|---|---|---|---|
| nissan-parts.js | 373 | 384 | 63 | 101 | 310 | 283 | 10 |
| infiniti-parts.js | 150 | 152 | 29 | 38 | 121 | 114 | 8 |
| mazda-parts.js | 352 | 359 | 29 | 41 | 323 | 318 | 12 |
| subaru-parts.js | 318 | 318 | 56 | 61 | 262 | 257 | 12 |
| mitsubishi-parts.js | 250 | 261 | 69 | 101 | 181 | 160 | 10 |
| **Total** | **1,443** | **1,474** | **246** | **342** | **1,197** | **1,132** | **52** |

**Net: +31 entries, +96 verified, −65 uncertain, swaps unchanged.**
Per-file verified gains: Nissan +38, Infiniti +9, Mazda +12, Subaru +5,
Mitsubishi +32. (Baseline recounts were verified exactly in Node against
HEAD; an earlier summary's "1,145 uncertain" total was an arithmetic error —
the per-file numbers sum to 1,197.)

### Current uncertain by category (after this run)

| File | Engine | Trans. | Brake | Susp. | Body | Interior | Electrical | Cooling | Exhaust | Wheels |
|---|---|---|---|---|---|---|---|---|---|---|
| Nissan | 54 | 15 | 7 | 44 | 56 | 40 | 22 | 21 | 18 | 6 |
| Infiniti | 22 | 10 | 1 | 16 | 19 | 12 | 12 | 10 | 9 | 3 |
| Mazda | 64 | 22 | 16 | 37 | 57 | 35 | 35 | 25 | 20 | 7 |
| Subaru | 48 | 23 | 24 | 29 | 43 | 26 | 24 | 17 | 16 | 7 |
| Mitsubishi | 40 | 15 | 12 | 20 | 24 | 13 | 12 | 11 | 8 | 5 |
| **Total uncertain** | **228** | **85** | **60** | **146** | **199** | **126** | **105** | **84** | **71** | **28** |

Brakes are now largely done (60 uncertain left, mostly pads/calipers/MC/ABS
and multi-model lumps). Engine is the biggest remaining block (228), then
Body (199), Suspension (146), Interior (126), Electrical (105).

## What was done, per file

### Nissan — brakes (script /tmp/pe-patch-nissan.py)
373 → 384 entries, 63 → 101 verified (+38), 310 → 283 uncertain.
Brake category 83 → 94 entries, brake uncertain 34 → 7.

**23 flips:** Altima L31 SE-R/3.5L 320mm; Sentra B15 Spec V Brembo 305mm;
Maxima A34 320mm; Xterra WD22 283mm; Rogue S35 296mm; Rogue T33 296mm;
Pathfinder R53 350mm; Murano Z53 350mm; Armada Y63 350mm; Versa C11 1.6
260mm; Versa N17 258mm; Versa N18 258mm; Kicks P15 258mm; Cube 280mm;
Frontier D41 296mm; Pathfinder WD21 2WD 267mm; 240SX S14 SE 280mm; 300ZX
Z32 280mm; Juke F15 296mm; Quest V40/V41 277mm; Quest V42 290mm; Quest
RE52 290mm; Qashqai J12 296mm.

**10 splits (10 → 21 entries), 15 of the results verified:** Sentra B13
(SE-R 256mm uncertain / base 240mm verified); Sentra B14 (247mm verified /
1995-1997 base 232-vs-240 uncertain); Sentra B16 (base 280mm / SE-R 296mm,
both verified); Pathfinder R50 (1996-1998 283mm / 1999-2004 300mm, both
verified — changeover is build date after 12/1998); NV200 (US 283mm verified
/ JDM Vanette 257mm uncertain); Patrol (Y60 306mm / Y61 TB48 316mm, both
verified / Y61 diesel 295/305mm uncertain); X-Trail (T30 280mm / T31 296mm,
both verified); Qashqai (J10 conflict 320-vs-296 uncertain / J11 296mm
verified); Navara D23 (Thai pickup 296mm verified / cab-chassis 275mm
uncertain); GT-R (R32 base 296mm / R32 V-Spec + R33 + R34 324mm, both
verified).

**Headline corrections:** Altima L31 296mm narrowed to 2002-2004 all +
2005-2006 2.5L only (2005-2006 3.5L all trims = 320mm — the old "2.5 and
3.5 non-SE-R share 296mm" was wrong); Z32 TT-vs-NA (both 280mm front — the
old "TT larger than NA" was wrong; thickness 26 vs 30mm and calipers differ
by trim); EBC GD7293 283mm resolved (it is the 1996-1998 R50 / WD22 rotor,
NOT a D22 rotor); header comment fixed (D21 bore 100.1mm resolved, not
disputed; Versa C11 + Cube are 4x114.3/66.1, Versa N17/N18 + Kicks P15 are
4x100/60.1); wheels entry WHL-6X1397-OLD renamed (bore 100.1mm — name was
stale while its note already said resolved).
Cross-make donors added: R53/Z53 ↔ QX60 L51 + Outlander GM (shared Beck
Arnley 083-3818 350mm rotor); J11 ↔ T31/T32; Juke ↔ J10/T31; B16 base ↔
Cube/C11 1.8; B16 SE-R ↔ S35; Kicks ↔ Versa N17/N18.
**Quest donor add** (script /tmp/pe-patch-nissan-quest.py): BRK-QUE-V42 and
BRK-QUE-RE52 gained donor "Infiniti Q45 3rd gen (F50) 2002-2006" (shared
290mm rotor). Counts unchanged.

**Nissan left uncertain (brakes):** B13 SE-R 256mm (EBC only; Brembo
09.5253.10 lumps SE-R under its 240mm rotor, catalogues conflict); B14 early
232mm (TRQ) vs 240mm (LUSAUTO BRO17163), single-source each; Qashqai J10
320mm vs 296mm — split probably by body (5-seat vs 7-seat) or facelift year,
sources disagree; Navara D23 cab-chassis 275mm (DBA2182S/DBA42182 only);
Patrol Y61 diesel 305mm ZD30 (EBC D1348) / 295mm TD42 (EBC D444),
single-source each; NV200 JDM 257mm (Protex only).
Cube chassis-code discrepancy: the vehicle list calls the NA 2009-2014 Cube
"Z11" but Nissan's coding is Z12 (Z11 is the 2002-2008 JDM car) — the parts
entry keeps the vehicle-list name Z11 so it matches the site picker; flagged
in the entry note for a Step 1 correction (vehicle lists are out of scope).

### Infiniti — brakes (script /tmp/pe-patch-infiniti.py)
150 → 152 entries, 29 → 38 verified (+9), 121 → 114 uncertain.
Brake uncertain 8 → 1.

**5 flips + 2 splits (4 verified results) = +9:** J30 280mm; Q45 FY33
296mm; Q45 F50 290mm (donors added: Quest V42 + RE52); Q70 Sport 355mm;
QX30 320mm; QX4 split → 1997-1998 283mm + 1999-2003 300mm (both verified,
mirroring the Nissan R50 split, build-date changeover after 12/1998);
FX S51 split → FX35/FX37/QX70 320mm + FX50 5.0 V8 355mm Akebono (both
verified).
**Corrections:** Raybestos 96317R lists J30 + Q45 FY33 together — catalogue
cross-ref error, NOT cited (96317R is the 280mm J30 rotor family); EBC
RK7218 320mm FMSI D888 is FX/EX, NOT Q45 — do not use; old "Sport brakes
differ" note removed for the F50 (catalogues list all F50 trims under the
one rotor); Q45 FY33 note: same rotor as 1990-1996 Q45 G50 — G50 NOT in
vehicle list, noted only, not added as donor; F50 note: same rotor as
2003-2004 M45 Y34 — Y34 NOT in vehicle list, noted only.
**Still uncertain:** QX50 P71A / QX55 320mm — single source only (TAROX
2080). TRQ/BRA kits listing "QX50" are the J50 (2016-2017), wrong
generation — do not use.

### Mazda — brakes (script /tmp/pe-patch-mazda-brakes.py)
352 → 359 entries, 29 → 41 verified (+12), 323 → 318 uncertain.
Brake 39 → 46 entries, brake verified 18 → 30, brake uncertain 21 → 16.

**12 flips:** CX-9 TB 320mm; MX-5 ND 2.0 280mm; MX-5 ND 1.5 258mm (new
entry); RX-8 standard 303mm; CX-3 DK FWD 280mm; CX-3 DK AWD 295mm (new
entry); CX-30 DM 2.5 295mm; Mazda2 258mm all gens (DY/DE/DJ); Tribute EP
2001-2004 278mm; Tribute CD 2008-2011 303mm (new entry); rear Mazda3 BK/BL
280mm; rear Mazda6 GJ 278mm.
**Splits:** CX-3 FWD/AWD; ND 2.0/1.5; Tribute 01-04 / 05-07 conflict / CD;
MPS pads (new BRK-PAD-MPS6, both uncertain); NA/NB pads (new
BRK-PAD-MIATA-NB, both uncertain); NA/NB handbrake cables (new
BRK-HB-MIATA-NB, both uncertain). Donors added: CX-3 DK on Mazda3 280/295
entries; CX-30 DM on Mazda3 295; Mazda2 DY/DE/DJ on ND 1.5; ND on Mazda2;
Mazda5 CW on Mazda3 rear; Mazda3 BM/BN + BP on CX-3/CX-3-AWD/CX-30.
**Headline corrections:** Zimmermann 370.4405.20 cited for the CX-9 TB is
actually the TC rotor — do not cite it for the TB; ND Brembo package ALSO
uses 280mm front discs (same diameter, different caliper/pad shape FMSI
D1379) — old note's "larger front discs" was wrong; Mazda2 DY/DE/DJ discs
DO interchange (same 258mm rotor, RDA8066 covers all three) — old note's
"do NOT interchange" was wrong; CX-30 280mm figure was the Mazda3 2.0 NA,
not the CX-30 — all CX-30 2.5 cars (NA and Turbo) use 295mm front, resolving
the old Mazda USA vs Canada dispute; Mazdaspeed3 rear 280mm is shared by
ALL BK/BL trims (2.0, 2.2 diesel, 2.3, 2.5, MPS) — old note's "standard
cars differ" was wrong.
**Mazda brakes left uncertain:** Tribute EP 2005-2007 conflict 278mm
(Brembo/EBC) vs 303mm (TRQ + Ford 5L8Z2001AA/Mazda ZZC43323Z) — new
BRK-ROT-TRIB-05, split may be rear-drum vs rear-disc, unproven, verify by
VIN; 323/626/MX-6 1990s lump (idx 100); B-Series/BT-50 lump (102);
MPV/Mazda5/CX-7/CX-8 lump (103); pads M3 2.0 (106) + M3 2.3/2.5 (107, 300mm
disc has Brembo 09.9468.21 single source) + M6GJ/CX-5 (109, disc verified,
pads need FMSI); FD caliper (111); master cylinder (112); ABS (113).

### Subaru — brakes (scripts /tmp/pe-patch-sub-mitsu.py, /tmp/pe-patch-subaru-rotors.py)
318 entries unchanged, 56 → 61 verified (+5), 262 → 257 uncertain.
Brake 48 entries, verified 20 → 24, uncertain 28 → 24.

**5 flips:** Crosstrek GP added to the 294mm entry (TRQ BRA24790/BKA24018
+ Detroit Axle + Brembo 09.A921.1X + Centric 320.47021; the old 277mm figure
came from an EBC PAD listing D1539, pad shape shared — not a rotor size);
early Legacy/Impreza base 260mm (EBC GD727 + SP S47-2024 + RDA642D + Protex
DR642 + Power Stop JBR358EVC + Tarox; 2.5RS/GT = 277mm, early 2.2/2.5
non-turbo vary by trim — measure before ordering); VB/BRZ rear 290mm
non-Brembo (DBA2663E-10 + DIXCEL 3657024 + ChassisDex; donors Legacy BM
GT/3.6R + Outback BR 3.6R; VB WRX tS Brembo rear is 326mm); STI 2018-2021
rear 326mm (ISDC Brembo catalogue + Brembo PRIME + Detroit Axle + DIXCEL
3657046 + FactionFab; one retailer lists 328mm — appears to be an error);
Ascent front 333mm (Detroit Axle + carsaddiction + thecarconnection +
carspecs.us; TRQ/Autopart Premium 13.15in/334mm is the same rotor rounded
up); Ascent rear 331mm (Detroit Axle + TRQ + Autopart Premium + Beck
Arnley; 330mm/13.0in listings are the same rotor rounded down).
**Headline correction:** Ascent front is 333mm, NOT 340mm — the old
partName was wrong (340mm is the STI front size). Entry renamed.
**Subaru brakes left uncertain:** pads 85-93 (need FMSI numbers: WRX
GD/GH non-Brembo, WRX VA, WRX VB, STI 4-pot, STI 6-pot, 2.5i, WRX rear, STI
Brembo rear), calipers 95-99, MC 100-101, booster 102, ABS 103-105, lines
106, parking 107, reservoir cap 113. Swaps 313/314 (STI Brembo onto VA/GD
WRX) stay uncertain by design.

### Mitsubishi — brakes, wheels, engines
250 → 261 entries, 69 → 101 verified (+32), 181 → 160 uncertain.
Brake 37 → 47 entries, brake verified 19 → 35, brake uncertain 18 → 12.
Engine 60 entries, engine uncertain 54 → 40.

**Wheels/brakes, first patch (script /tmp/pe-patch-sub-mitsu.py):** Eclipse
2G ALL trims incl. base RS/GS = 5x114.3/67.1 (the 4x114.3 figure was the 1G
non-turbo pattern misapplied to the 2G); Galant 8G flipped to verified with
corrected scope — JDM/EU EA cars with 1.8/2.0/2.4 (1996-2005) = 4x114.3/67.1,
USDM 1999-2003 (2.4/3.0) = 5x114.3 (boltpatternhq's claim of US 1999 Galant
4x114.3 conflicts with 5 USDM sources + OEM wheel MB929941 — NOT cited);
Outlander GM 350mm verified (Beck Arnley 083-3818 + EBC USR FMSI D2413 +
API OEF3 + Autopart Premium; donors Pathfinder R53 + QX60 L51 + Murano
Z53; Outlander PHEV shares this rotor).

**Brakes, second patch (script /tmp/pe-patch-mitsu-brakes.py): 14 flips +
2 new verified entries = +16, 10 new entries total.**
Flips: Evo IV front 294mm GSR/RS 16-inch (DBA417X/417S + Paragon +
Ralliart catalogue; RS 15-inch = 276mm DBA4428 lead); Evo IV-VI rear 284mm
(DBA4429XS + Blue Print ADC44366 OEM MB895202/MR128661 + homologation +
Club VR-4; V/VI GSR = 300mm, split out); 3000GT VR-4 rear 295mm (EBC
RK887 FMSI D631, 5 retailers; Power Stop kit lists 297mm — 2mm discrepancy
noted); 3000GT Base/SL rear 266mm (EBC FMSI D383 + TRQ + Power Stop +
Dynamic Friction); Eclipse 3G rear 262mm (EBC 3GD FMSI D1037 + TRQ +
Detroit Axle + Autopart Premium + Raybestos; GT/GTS only, RS/GS have
drums); Galant 8G V6 276mm (TRQ BKA20766/BKA12427/BRA13980); Lancer CY
DE/ES/SE 276mm (NiBK RN1366V + DBA T2 + A-Premium + Autopart Premium; rear
262mm); Outlander CW 294mm (Herth+Buss j3305044 + DBA2422E + Embertek
EMB60952 + Tuners Capital; DBA417X 294x24/46h is a DIFFERENT part from
DBA2422E 294x26/45.5h); Outlander GF 2.0/2.2/2.4 294mm (DBA2422E + Brembo
UV + Embertek); Montero Sport KH/QE 294mm (TRW DF4920SS + Textar 92180205
+ NiBK RN1247V + oe12345 BRO20598 + Brembo 09.A868.11; donor Triton KA/KB);
Montero Sport K80 2000-2004 314mm (Project Mu + oe12345 BRO33410; Brembo
276mm conflict resolved — that is the 1997-1999 size); Triton K60 4WD 276mm
(Brembo 09.8071.11 + oe12345 BRO29176 + BRO12501 + drivparts + Project Mu;
donors V20 + K80 1997-1999; 2WD K60 = 254mm single source oe12345
BRO40477); Raider 312mm (Detroit Axle + Autopart Premium + TRQ + EBC FMSI
D1084 + Centric 320.67065F + Power Stop AR8763EVC; NOT 302mm — an early
search guess was wrong); Mirage CJ 1998-2003 256mm (Project Mu + EBC
RK7356 FMSI D904).
New verified entries: Lancer CY GTS/Ralliart front 294mm + rear 302mm
(Detroit Axle + Autopart Premium + DBA2422E).
Splits: Eclipse 3G/4G rear; Galant 8G/9G front; Lancer CS ES/LS vs
Ralliart; Lancer CY DE/ES/SE vs GTS/Ralliart (front+rear); Outlander GF
2.0/2.2/2.4 vs 3.0; Mirage CA/CJ/A00 (1 → 3); Misc lump GA/GK split out.
Donors added: Triton KA/KB on Montero Sport KH/QE; V20 + K80 on Triton
K60; V20 + Triton K60 on Montero Sport K80 1997-1999 (BRK-MONS-F, already
verified).
**Mitsubishi brakes left uncertain:** Montero V60/V80 front (no source
found); Montero V20 3.5 314mm (Project Mu single source); Mirage CA 236mm
(Project Mu single source); Outlander GF 3.0 320mm (Bendix GCT single
source; DBA2422E explicitly does NOT list the GF 3.0); Lancer CS Ralliart
276mm (R1 Concepts single source); Eclipse 4G rear TBD; Galant 9G front
TBD (9G 3.8 may be 294mm, DBA417X/BRO29396 single source); Outlander
Sport/Eclipse Cross 294mm (Herth+Buss single source); Diamante F30 294mm
(DBA417X single source, noted in BRK-MISC-F); Endeavor/Delica TBD.
Note: 3000GT VR-4 front already correctly split (91-93 = 297mm EBC RK888,
94+ = 314mm, both verified) — the DSMtuners "295mm" figure for the 91-93
front is a rounding of the 297mm EBC part; not changed.

**Engines (script /tmp/pe-patch-mitsu-engines.py): 14 flips, 1 correction.**
Flips (engine code + specs + application list vs Wikipedia + 2nd source):
4G13 (Orion 1,298cc; Wiki Orion + autopartswd + mitsipedia); 4G15 (Orion
1,468cc; Wiki Orion + autopartswd + mitsipedia); 4G18 (Orion 1,584cc; Wiki
Orion + autopartswd); 4G63-NA (Sirius 1,997cc DOHC NA; Wiki Sirius +
enginedna); 4G63T-EVO (Sirius 1,997cc DOHC turbo, 280 PS, MIVEC on IX; Wiki
Sirius + hotcars + enginedna); 4G64 (Sirius 2,351cc; Wiki Sirius +
avtotachki); 4B10 (World Engine 1,798cc DOHC MIVEC; 4B1 Wiki mirror +
motor-car.net + mitsipedia); 4B11 (World Engine 1,998cc, 147-155 PS; 4B1
Wiki mirror + motor-car.net + mitsipedia); 4B11T (World Engine 1,998cc
turbo; 4B1 Wiki mirror + mitsipedia; Evo X 217 kW twin-scroll, Ralliart
177 kW single-scroll); 4B12 (World Engine 2,359cc, 170 PS; 4B1 Wiki mirror
+ motor-car.net + mitsipedia + Mitsubishi service manual PTAE1225);
6G72 (Cyclone V6 2,972cc; 6G7 Wiki mirror + fandom + eBay GMB fitment);
6G73 (Cyclone V6 2,497cc; 6G7 Wiki mirror + namu.wiki); 6G74 (Cyclone V6
3,497cc; 6G7 Wiki mirror + fandom); 6G75 (Cyclone V6 3,828cc, 230-263 hp;
6G7 Wiki mirror + fandom + eBay GMB fitment).
**Correction:** 4G63-NA loses the Starion (Starion 2.0T is the G63B SOHC
8v, not the 4G63 NA).
**Clarification:** 4B12 note now states the GM (Outlander 4th gen) fitment
is PHEV-only — the petrol GM uses the Nissan PR25DD.
**NOT flipped (flagged):** 4G61 and 4G67 — the CB Lancer 1.6/1.8 twin-cams
are the Orion 4G92/4G93, not the Sirius 4G61/4G67 (Lancer 6th-gen engine
table lists 4G92/4G93; Sirius 4G61/4G67 were 1980s Lancer/Galant + Colt
Turbo). These two entries are likely misattributed; needs a correction
pass, not a flip. 4G69 — Outlander CU (Airtrek) fitment doubtful (Airtrek
used the 4G64, not the 4G69); needs the CU checked before flipping.

## Reconciliation string fixes (vehicle-spec pass; reported separately)

Applied 2026-12-03, script /tmp/pe-patch-recon.py. **71 strings updated,
zero stale strings remain** (verified by exact-substring counts
before/after). All `node --check` pass. No fitment boundaries moved except
where noted.

- **Mazda (6):** "Mazda 929 2nd gen in scope (HE) 1991-1995" → (HD) (1
  fitsVehicles) + "929 HE" → "929 HD" (1 notes); 3.3 diesel partName "3.3
  T3 e-Skyactiv D" → "3.3 T3-VPTS e-Skyactiv D" (1) + note "3.3-litre T3
  e-Skyactiv D" → "3.3-litre T3-VPTS e-Skyactiv D (engine code T3-VPTS)"
  (1); 3.3 petrol partName "3.3 e-Skyactiv G/X" → "3.3 H3T e-Skyactiv G"
  (1) + note rewritten: old "Engine codes for the 3.3 petrol inline-6 are
  not consistently published" → "engine code H3T … (The 3.0 e-Skyactiv X
  is a separate CX-60-only engine, code not published.)" (1). PartCodes
  ENG-T3 / ENG-33G left unchanged (internal shorthand, not canonical engine
  codes). "Y3" had zero occurrences in mazda-parts.js — nothing to remove.
  CX-70/CX-80: zero refs in mazda-parts.js (correct — CX-70 is the US 2-row
  twin of CX-90, not listed separately). Engine codes verified against
  Wikipedia (SkyActiv page: petrol 3.3 = H3T, 3,283cc turbo I6, CX-60/CX-90/
  CX-70/CX-80; diesel 3.3 = T3-VPTS; CX-60 powertrain table confirms both).
  NOTE: motorreviewer/mymotorlist give the petrol engine's full code as
  H3-VPTS (H3T = H3-VPTS, same engine) — parts file follows the vehicle
  file's H3T for alignment.
- **Mitsubishi (5):** "Mitsubishi Triton 6th gen (MV) 2023-2026" →
  "(LC/MV)" (5). Montero Sport KS2W/KS6W: zero refs confirmed; KR1W/KR3W/
  KR5W/KS3W also zero refs; parts file uses "Montero Sport 3rd gen (QE)"
  (6 strings), matching the vehicle file's generation label "3rd gen (QE)"
  with chassisCodes [KR1W, KR3W, KR5W, KS1W, KS3W, KS5W] — no change
  needed. (Vehicle file note: "KS2W/KS6W were unverified and removed".)
  PartCode "6AT-MV" and partName "(Triton 6th gen)" left unchanged (no
  stale code in them).
- **Nissan (27):** "Nissan Altima 6th gen (L34) 2019-2025" → 2019-2026 (8);
  "Nissan Patrol Y61 1997-2010" → 1997-2024 (13; vehicle file: Y61
  1997-2024, mainstream markets ended 2014-2016, Gulf/Africa/UN production
  to 2024); "Infiniti QX50 2nd gen (P71A) 2019-2026" → 2019-2025 (3
  donors); "Infiniti QX55 1st gen (P71A) 2022-2024" → 2022-2025 (3 donors).
  Catalogue-range quotes inside notes (e.g. Detroit Axle kit "fits
  2019-2025" in the Altima brake note) were NOT changed — they quote the
  catalogue as published.
- **Infiniti (26):** "Nissan Altima 6th gen (L34) 2019-2025" → 2026 (5
  donors); "Infiniti QX50 2nd gen (P71A) 2019-2026" → 2019-2025 (11);
  "Infiniti QX55 1st gen (P71A) 2022-2024" → 2022-2025 (10). Vehicle file:
  QX50 P71A 2019-2025 (production ended Dec 2025, 2025 final MY; QX65
  successor for 2027), QX55 P71A 2022-2025 (production ended Dec 2025). The
  QX50 "2019-2026" strings (14 total across both files) were NOT in the
  task's enumerated count (the task counted only the QX55 "2022-2024" ×13)
  but were equally stale vs the vehicle file — fixed alongside and reported
  separately.
- **Subaru (7):** "Subaru Outback 7th gen 2026-2026" → "Subaru Outback 7th
  gen (BU) 2026-2026" (6 fitsVehicles: BRK-ROT-F-316-CUR, BRK-HUB-5X114,
  BRK-HUB-R-5X114, WHL-17X7-5X114-LEG, WHL-NUTS-M12-SUB, WHL-TPMS-433) +
  header comment "Outback BG/BH/BP/BR/BS/BT/2026;" → "…/BU;" (1). Vehicle
  file: Outback 7th gen (BU), 2026-2026, engines FB25/FA24F. The FB25/FA24F
  engine entries were NOT given the BU (adding a vehicle to fitsVehicles is
  a fitment claim needing verification — the BU is a new platform; mounts/ECU
  may differ). Only existing strings were fixed.
- BYD parts file was already reconciled separately — not my files, no action.

## Disputes left open (all in entry notes, verify by VIN)

- Nissan B13 SE-R 256mm vs 240mm; B14 early 232 vs 240mm; Qashqai J10
  320 vs 296mm (body/facelift split unproven); Navara D23 cab-chassis
  275mm; Patrol Y61 diesel 295 vs 305mm; NV200 JDM 257mm.
- Infiniti QX50/QX55 320mm (TAROX only).
- Mazda Tribute 2005-2007 278 vs 303mm (rear-drum vs rear-disc split
  unproven); Mazda3 1.6 rear 265mm (Basco single source).
- Subaru pads/calipers/MC/booster/ABS/lines/parking (need FMSI numbers).
- Mitsubishi Montero V60/V80 front (no source found); V20 3.5 314mm;
  Outlander GF 3.0 320mm; Lancer CS Ralliart 276mm; Eclipse 4G rear;
  Galant 9G front; Outlander Sport/Eclipse Cross 294mm; Diamante F30
  294mm; Endeavor/Delica TBD; Mirage CA 236mm; 1995-1997 Mirage CJ size.
- VR-4 rear 295mm vs Power Stop kit 297mm (2mm, likely nominal vs actual
  measurement — EBC's precise spec + 5 retailers wins; verify by part
  number).
- Mitsubishi 4G61/4G67 entries likely misattributed (CB Lancer 1.6/1.8
  twin-cams are the Orion 4G92/4G93); 4G69 Outlander CU fitment doubtful.
- Cube Z11 vs Z12 chassis-code discrepancy (vehicle-list naming, flagged
  for a Step 1 correction).

## Still to do (for the next worker, in priority order)

1. **Engines — Nissan, Infiniti, Mazda, Subaru** (228 uncertain total;
   Mitsubishi done except 4G61/4G67/4G69 flags above). Same method:
   engine-family searches (VQ, EJ/FA/FB, Skyactiv, etc.), Wikipedia + a
   second source per family; correct wrong applications (as with the
   4G63-NA Starion); do not add vehicles to fitsVehicles without
   verification.
2. **Transmissions** (85 uncertain): gearbox codes — CD009, RE5R05A,
   JF011E, etc. — shared OEM part numbers.
3. **Cooling / Exhaust / Electrical** (84 / 71 / 105 uncertain): shared OEM
   part numbers for water pumps, alternators, starters, exhaust manifolds.
4. **Suspension** (146 uncertain — the biggest safety-critical remainder):
   no part-number research yet; KYB/Monroe/Timken/SKF shared numbers.
5. **Mazda + Subaru brake remainders:** Mazda 323/626/MX-6 1990s lump,
   B-Series/BT-50 lump, MPV/Mazda5/CX-7/CX-8 lump, pads, FD caliper, MC,
   ABS; Subaru pads, calipers, MC, booster, ABS, lines, parking, reservoir
   cap (need FMSI numbers).
6. **Body / Interior splits** (199 / 126 uncertain): Nissan multi-gen body
   entries to split include 201 (J30/A32), 211 (WD21/R50), 218 (Z50/Z51),
   221 (WD22/N50), 222 (WA60/Y62), 224 (C11/N17), 235 (P15/P16), 236
   (V40/V41), 237 (V42/RE52), 238 (Y60/Y61), 239 (T30/T31), 240 (J10/J11),
   243 (Z11+NV200); similar multi-gen lumps exist in Mazda, Infiniti,
   Subaru, Mitsubishi body/interior files. New split entries stay
   uncertain. (Body/interior rule: bumpers/headlights almost never cross
   generations; seats only split where generations are on different
   platforms.)
7. **Wheels** (28 uncertain): mostly changeover boundaries (Titan/Armada
   2007, 350Z 2006, G35 2004 — verify by VIN).

## Files changed (local only — NOT committed, NOT pushed)

- `nissan-parts.js`, `infiniti-parts.js`, `mazda-parts.js`,
  `subaru-parts.js`, `mitsubishi-parts.js` (all validated: `node --check`
  pass, 0 holes, 0 duplicate partCodes).
- Patch scripts (in /tmp): pe-patch-nissan.py, pe-patch-infiniti.py,
  pe-patch-mazda-brakes.py, pe-patch-subaru-rotors.py,
  pe-patch-sub-mitsu.py, pe-patch-nissan-quest.py, pe-patch-recon.py,
  pe-patch-mitsu-brakes.py, pe-patch-mitsu-engines.py.
- Backups (in /tmp): mit-pre-brakepatch.js, mit-pre-enginepatch.js,
  mazda-pre-brakepatch.js, subaru-pre-rotorpatch.js; HEAD versions at
  /tmp/{nis,inf,maz,sub,mit}-head.js.
- Research log: /tmp/pe-research.md (updated through the Mitsubishi
  engine patch).
- Counting scripts: /tmp/count.js, /tmp/countall.js, /tmp/countmit.js,
  /tmp/getentry.js, /tmp/dumpcat.js.

**Nothing else was touched.** No other files, no FREEBUFF.md, no index.html
/ home.js / list.js, no commits, no pushes. Other workers were active in
the same repo on 2026-12-03 (modified audi/buick/chevrolet/ford/lexus/
toyota/vw parts files, .project/TASKS.md, untracked .pe-verify/) — not
touched.
