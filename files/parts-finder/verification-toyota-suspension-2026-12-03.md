# Toyota / Lexus Suspension Verification — 2026-12-03

Scope: every bolt-on but uncertain (`boltOn: true`, `uncertain: true`) suspension entry in
`toyota-cars-parts.js`, `toyota-suvs-parts.js`, `toyota-trucks-vans-parts.js`, `lexus-parts.js`.
Method: shared OEM part numbers (KYB/Monroe/Toyota OE strut, shock, spring, control-arm numbers,
catalogue cross-references). Flipped to verified ONLY when 2+ independent public sources agree.
No dealer EPC; public sources only. Suspension only.

## Headline numbers (recount-verified from the files, Python JSON scan)

| File | Suspension entries | Verified | Uncertain bolt-on | Other |
|---|---|---|---|---|
| toyota-cars-parts.js | 45 (was 29) | 26 (was 3) | 18 (was 25) | 1 |
| toyota-suvs-parts.js | 50 (was 49) | 32 (was 21) | 14 (was 24) | 4 |
| toyota-trucks-vans-parts.js | 37 (was 32) | 11 (was 3) | 26 (was 29) | 0 |
| lexus-parts.js | 88 (was 86) | 33 (was 23) | 53 (was 61) | 2 |
| **Total** | **220 (was 196)** | **102 (was 50)** | **111 (was 139)** | **7** |

- **Entries checked:** all 139 uncertain bolt-on suspension entries at start, plus the 24 new
  split entries created during the pass.
- **Flipped to verified:** 42 original entries + 10 new verified split entries = **52**.
- **Split:** 24 new entries created (10 verified, 14 uncertain).
- **Corrected:** 14 entries had a wrong lumped claim, wrong donor, wrong trim note, or wrong
  part-number attribution (see "Headline corrections" below).
- **Still uncertain:** 111 bolt-on suspension entries (listed per file below).
- All four files pass `node --check`. Audit line added to each file header with that file's
  pass numbers.

## Headline corrections (wrong before this pass)

1. **Corolla E100/E110 + Carina/Corona T190 strut was lumped and wrong.** Corolla uses KYB
   333236/333237; Carina T190 uses 333197/333198 (1.6) / 334137/334138 (2.0). Split.
2. **Corolla E120 + Celica T230 + Avensis T250 strut was lumped and wrong.** Three different
   KYB numbers: Corolla 334450/3340079/3340080, Celica 334276/334277, Avensis 334815/334816. Split.
3. **Corolla E140/E150 + Auris + Scion xB strut was lumped and wrong.** USDM Corolla 339114/339115,
   EUDM Corolla + Auris 339700/339701, xB gen 2 339204/339205. Split.
4. **Camry XV30 + XV40 strut was lumped and wrong.** XV30 = 334387/349151; XV40 = 339023/339024
   (+ 339183 Avalon). Split. Same for **Camry XV50 + Avalon XX40**: XV50 = 339288/339289,
   Avalon XX40 = 3350002/3350003 (+ 3350004 Touring/Limited). Split.
5. **Prius XW30 + XW50 strut was lumped and wrong.** XW30 = 339242/339243; XW50 = 3350026/3350027
   (also Corolla E210). Split. **Trap re-confirmed: 3350026/3350027 are E210/XW50, NOT E150.**
6. **86 ZN6 + GR86 ZN8 strut/shock was lumped and wrong.** ZN6 = 339369/339370 + rear 340113;
   ZN8 uses different parts (candidates 339031/339032 + 3410070, single source only). Split.
7. **Yaris XP130 + XP210 + Aqua strut was lumped and wrong.** XP130 + Aqua NHP10 = 334472/334473
   (Prius C is Aqua NHP10); XP210 (GA-B) is a different car. Split.
8. **Camry XV40 rear lower control arm did NOT extend to XV50.** XV40 arm = TRQ PSA73569 /
   Dorman 905-807 / Moog RK641864 (OE 48730-07020 family). XV50/XX40 arm unconfirmed. Split.
9. **Scion xB front lower control arm differs from Corolla E150 arm.** xB = Moog RK641288/641289
   (OE 48068-12300/48069-12300). Corolla E150 arm number still unconfirmed. Split.
10. **Camry XV70 "TRD uses different struts" was WRONG.** TRD shares the sport strut KYB
    3340247/3340248 with SE/XSE/Hybrid SE + Avalon XLE/Hybrid XLE. Corrected.
11. **Highlander XU20 front strut: Harrier XU10 donor REMOVED.** XU10 front is KYB 334261/334262,
    not 334399/334400; 334263/334264 is the REAR strut, not front. Corrected + verified.
12. **LC200 upper control arm: Sequoia XK60 donor REMOVED.** Complete arm differs (LC200
    48630-60030/60050 vs Tundra/Sequoia 48630-0C011); only ball joint + bush are shared. Corrected.
13. **KYB 3440115 is a REAR shock (C-HR + UX), NOT a front strut.** Confirmed by position in
    A-Premium/JEGS/Summit listings. UX rear flipped on it; UX front is 3350052/3350053.
14. **KYB 334428/334429 are Highlander XU20 (2001-2003) front struts, NOT XU70.**
    **KYB 339334/339335 = RAV4 XA40 + Lexus NX, NOT Harrier XU60.**
    **KYB 3340047/3340048 = Corolla E170, NOT E150. KYB 334472/334473 = Yaris XP90/Prius C,
    NOT Corolla. KYB 339114 = Corolla E140 strut, NOT a Harrier XU60 part.**
15. **Tundra 2nd/3rd gen front shock was lumped and internally contradictory.** 2nd gen =
    KYB 341480 (2007-2021 4WD); 3rd gen (TNGA-F) is different. Split.
16. **Hilux 7th/8th gen front shock was lumped and wrong.** 7th gen 2WD = KYB 341397/341398;
    7th gen 4WD/High Rider = KYB 341372; 8th gen (Revo) is different. Split.
17. **GS L10 front strut pass-2 revert RESOLVED.** KYB 5510026/5510027 (non-AVS RWD) now confirmed
    in 2+ sources (PartsGeek, go-parts, jdmuscleusa, goturbo, A-Premium, NAPA). Flipped back.
18. **Lexus UX/CT/HS were wrongly grouped.** Three different chassis (UX = GA-C, CT = Prius MC,
    HS = Avensis MC), three different struts. UX = 3350052/3350053, CT = 3350064/3350065,
    HS still unconfirmed.
19. **Hilux UCA: 48068-0K040/48069-0K040 are the LOWER arms, not uppers** (Domo catalogue).
    Upper arm (4WD) = 48610-0K040/48630-0K040. Corrected.

## Flipped to verified — Cars (15 originals + 8 new)

- SUS-STRUT-E100 — Corolla E100/E110, KYB 333236/333237 (JEGS, Summit, AutoZone, PartsGeek, frsport, jdmuscleusa, Autodoc UK)
- SUS-STRUT-E120 — Corolla E120, KYB 334450 + 3340079/3340080 (OE 48510-A9320 etc.)
- SUS-STRUT-T230 (new) — Celica T230, KYB 334276/334277 (CARiD, ShockSurplus, PartsGeek, Autodoc)
- SUS-STRUT-T250 (new) — Avensis T250, KYB 334815/334816 (Autodoc, Spareto, KYB catalogue)
- SUS-STRUT-E150 — USDM Corolla E140, KYB 339114/339115 (also Matrix/Vibe as text)
- SUS-STRUT-E150-EU (new) — EUDM Corolla + Auris E150, KYB 339700/339701
- SUS-STRUT-XB2 (new) — Scion xB gen 2, KYB 339204/339205
- SUS-STRUT-XV30 — Camry XV30, KYB 334387/349151 (also ES330 as text)
- SUS-STRUT-XV40 (new) — Camry XV40 + Avalon XX30 + Aurion XV40, KYB 339023/339024 + 339183
- SUS-STRUT-XV50 — Camry XV50 (+ Aurion XV50 platform twin), KYB 339288/339289 (OE 48510-09871/09874)
- SUS-STRUT-XX40 (new) — Avalon XX40, KYB 3350002/3350003 (+ 3350004 Touring/Limited)
- SUS-STRUT-XV70 — Camry XV70 + Avalon XX50 sport strut, KYB 3340247/3340248 (everythingtruckparts, goturbo, PartsGeek, jdmuscleusa, cspracing, eliteracefab)
- SUS-STRUT-XW30 — Prius XW30 + Prime, KYB 339242/339243 (OE 48510-80578 etc.)
- SUS-STRUT-XW50 (new) — Prius XW50 + Prime, KYB 3350026/3350027, donor Corolla E210
- SUS-STRUT-ZN6 — 86 ZN6 + FR-S, KYB 339369/339370
- SUS-SHOCK-R-ZN6 — 86 ZN6 + FR-S rear, KYB 340113
- SUS-STRUT-XP130 — Yaris XP130 + Aqua NHP10, KYB 334472/334473, donor Yaris XP90 (2007-2011)
- SUS-SHOCK-R-E100 — Corolla E100/E110 rear, KYB 333116/333117 (OE 48530-12570 etc.)
- SUS-ARM-R-XV40 — Camry XV40 + Avalon XX30 + Aurion XV40, TRQ PSA73569 / Dorman 905-807 / Moog RK641864 (OE 48730-07020 family; Hollander 513-59457R), donor Camry XV30
- SUS-ARM-F-XB2 (new) — Scion xB gen 2 front LCA, Moog RK641288/641289 (OE 48068-12300/48069-12300), donor Scion tC 2nd gen
- SUS-ARM-F-XV70 — Camry XV70 + Avalon XX50 front LCA, Moog RK623939/623940 + TRQ PSA72903/72905/72906 + Dorman 527-015/527-016 (OE 48068-06200/48069-06200 + 48068-33090/48069-33090)
- SUS-HUB-F-XV40 — Camry XV40/XV50 front hub, Toyota OE 43502-28090, donor Camry XV30
- SUS-SHOCK-R-L50 — Tercel L50 rear, KYB 341191 (OE 48530-19566 etc.; A-Premium, frsport, 1A Auto TRQ, cars245, AM Autoparts, PartsGeek)

## Flipped to verified — SUVs (11)

- SU-STRUT-RAV4-XA50-F — KYB 3350044/3350045 (US) / 3350086/3350087 (EU); Harrier XU80 donor confirmed
- SU-SHOCK-RAV4-XA50-R — KYB 3440181 (EU 3440083); Venza/Harrier XU80 donor confirmed; pass-2 revert resolved (1A Auto listing live again + Summit)
- SU-LINK-RAV4-XA50-F — Toyota OE 48820-0R050 / Moog K750966; Venza + Highlander XU70 donors confirmed
- SU-SHOCK-HL-XU40-R — FWD KYB 339235 / AWD KYB 339216; Venza AV10 donor confirmed (FWD rear-right mate 339237 single source; AWD rear-left unconfirmed)
- SU-STRUT-HA-XU80-F — KYB 3350044/3350045; RAV4 XA50 donor confirmed
- SU-STRUT-HL-XU20-F — CORRECTED + verified: KYB 334399/334400, Highlander XU20 front only (Harrier XU10 donor removed; 334263/334264 is the rear strut)
- SU-UCA-LC200-F — CORRECTED + verified: OE 48630-60030/48610-60060, LC200 + LX570 (Sequoia donor removed)
- SU-LCA-LC200-F — OE 48068-60030/48069-60030, LC200 2007-2021
- SU-LCA-PRADO150-F — OE 48068-60040/48069-60040, Prado 150 + 4Runner N280 + FJ + GX460 (KDSS variant unconfirmed)
- SU-SHOCK-LC80-F — KYB 345020 front, LC80 1990-1997 (also KG54300, MonoMax 565026)
- SU-STRUT-CHR-F — 1st gen verified on KYB Strut-Plus SR4779/SR4780; bare strut number added in this pass: KYB 3350052/3350053 fits C-HR 2020-2022 (JEGS, Summit, Speedzone, go-parts)

## Flipped to verified — Trucks/Vans (7 originals + 1 new)

- SHOCK-FRONT-HILUX-78 — Hilux 7th gen 2WD, KYB 341397/341398 (winparts.ie, eBay UK, Shopee; OE 48520-09C60 family)
- SHOCK-FRONT-HILUX-7-4WD (new) — Hilux 7th gen 4WD/High Rider, KYB 341372 (eBay UK, carluxautomobile; OE 48510-09J00 family)
- UCA-HILUX-78 — Hilux 7th gen 4WD upper arm, OE 48610-0K040/48630-0K040 (Domo catalogue, okmadautoparts, eepauto)
- BALLJOINT-LOWER-HILUX — Hilux 7th gen lower ball joint, OE 43330-09510/09295/09490 (gap-autopart, topshineparts, Quinton Hazell QSJ3567S, pneutec, Rexwell SB-3882)
- SHOCK-FRONT-TACOMA-3G — Tacoma 3rd gen 4WD, KYB Strut-Plus SR4800/SR4801 (AutoZone, ShockWarehouse, jdmuscleusa, PartsGeek)
- SHOCK-FRONT-TUNDRA-23 — Tundra 2nd gen 4WD, KYB 341480 2007-2021 (ShockSurplus, frsport, PartsGeek)
- SHOCK-FRONT-HIACE-H300 — Hiace H300, KYB 3310006/3310007 + OE 48520-80647 (Shopee x2 sellers + made-in-china OE listing; marketplace caveat noted — verify by VIN before ordering)
- STRUT-FRONT-SIENNA-3G — Sienna 3rd gen, variant split: FWD 3.5 V6 = KYB 339293/339294; AWD + 2.7L = KYB 339295 (L) (ShockSurplus, PartsGeek, newparts kit 3024370)

## Flipped to verified — Lexus (9 originals + 1 new)

- SUS-NX-F1 — NX 1st gen, KYB 339334/339335, donor RAV4 XA40 (KYB.com, Summit, partshawk, ShockSurplus, frsport)
- SUS-NX-F2 (new) — NX 2nd gen, KYB 3350044/3350045, donors RAV4 XA50 + Harrier/Venza XU80
- SUS-NX-R1 — NX 1st gen rear, KYB 349024, donor RAV4 XA40 (KYB.com product guide, frsport, autopartsprime, FinditParts, buybrakes)
- SUS-UX-F1 — UX200/UX250h 2019-2022, KYB 3350052/3350053, donor C-HR 1st gen (JEGS, Summit, Speedzone, go-parts; OE 48510-80A67/80A69/80B15)
- SUS-UX-R1 — UX200/UX250h rear, KYB 3440115 (A-Premium, JEGS, Summit, 1A Auto TRQ; OE 48530-10430 family)
- SUS-CT-F1 — CT200h 2011-2017, KYB 3350064/3350065 (JEGS, PartsGeek, AutoZone, O'Reilly, motoshockpro)
- SUS-GS-F2B — GS L10, KYB 5510026/5510027 non-AVS RWD + AVS 7210000-7210003 (pass-2 revert resolved; also fits RC350 Base)
- SUS-RC-F1 — RC200t/RC350 Base 2015-2018, KYB 5510026/5510027, donor GS L10
- SUS-LX-F1B — LX450 J80 front, KYB 345020 (also KG54300, MonoMax 565026), donor Land Cruiser 80
- SUS-LX-R1B — LX450 J80 rear, KYB 345010 (also KG54301), donor Land Cruiser 80

## Still uncertain — Cars (18)

- SUS-STRUT-T190 (new) — Carina/Corona T190 + Carib front strut; candidates 333197/333198 + 334137/334138 single source family only
- SUS-SPRING-E120 — Corolla E120 vs Celica T230 springs differ by engine/trim; no shared number
- SUS-SHOCK-R-T190 (new) — Carina/Corona T190 rear shock; no number found
- SUS-ARM-R-XV50 (new) — Camry XV50 + Avalon XX40 rear arm; no number confirmed (48730-33160 is TNGA, not XV50)
- SUS-ARM-F-E150 — Corolla E140/E150 + Auris front LCA; no number found (xB arm split out, verified separately)
- SUS-SWAY-F-E120 — Corolla E120 vs Celica sway bar; diameters differ by trim
- SUS-SWAY-F-XV50 — Camry XV50 vs Avalon sway bar; diameters differ by trim
- SUS-HUB-F-E150 — EUDM Corolla + Auris + xB front hub; no shared number (5x100 vs 5x114.3 split stands)
- SUS-HUB-F-AVALON (new) — Avalon XX30/XX40 + Aurion hub; candidates 43502-AA020/43502-0E030 unconfirmed
- SUS-HUB-F-XP10 — Yaris XP10/XP90 + Vios + bB + xB gen 1 hub; no shared number found
- SUS-STRUT-JZA80 — Supra A80 front strut; only single-source lead (KYB KG6800, blackopsautoworks)
- SUS-STRUT-ZN8 (new) — GR86 ZN8 front strut; candidate 339031/339032 Autodoc only
- SUS-SHOCK-R-ZN8 (new) — GR86 ZN8 rear shock; candidate 3410070 AutoZone only, ambiguous
- SUS-STRUT-XP210 (new) — Yaris XP210 + Aqua XP210 front strut; candidate 339757 AutoZone only
- SUS-BEAM-XP10 — Yaris XP10/XP90 rear torsion beam; no part number; sedan/hatch differ
- SUS-STRUT-S180 — Crown S180/S200 + Mark X front strut; no KYB number in public catalogues (JDM-only)
- SUS-SHOCK-R-L40 (new) — Tercel L40 + Starlet rear shock; candidates 341125 (L40) + 341191 (Starlet) single source each
- SUS-STRUT-T240 — Allion/Premio T240/T260 + Avensis T250 strut; Avensis number 334815/334816 known but Allion/Premio sharing unconfirmed

## Still uncertain — SUVs (14)

- SU-SPRING-RAV4-XA50-F — spring rates vary by engine/trim
- SU-STRUT-HL-XU70-F — shared XU70/Venza assembly lead only (KYB Strut-Plus BSR4446-4449, AutoZone); bare strut number + year fitment unconfirmed; Grand Highlander donor unconfirmed
- SU-LCA-HL-XU70-F — Grand Highlander + Crown Signia donors; no number found
- SU-STRUT-HA-XU60-F — Harrier XU60 front strut is KYB New SR Special NST5673R/L (Shopee, single source); RAV4 XA40 strut 339334/339335 does NOT fit Harrier XU60
- SU-SHOCK-LC300-F — OE conflict 48510-80B69 vs 48510-80C89, likely KDSS/GR Sport/AVS trim split
- SU-SPRING-LC200-F — spring rates vary by engine
- SU-SPRING-PRADO150-R — rates vary; 4Runner donor
- SU-LEAF-LC70-F / SU-LEAF-LC70-R — load ratings vary
- SU-SPRING-LC80-R — diesel vs petrol rates differ
- SU-STRUT-CHR-F2 (new) — C-HR 2nd gen; different TNGA-C revision
- SU-STRUT-YC-XP210-F — Yaris Cross front strut; hatch strut KYB 3348147/3348148 (Autodoc, single source) unconfirmed for the Cross
- SU-SHOCK-YC-XP210-R — no number found
- SU-STRUT-GH-F — Grand Highlander; no KYB aftermarket number (too new); Highlander XU70 donor unconfirmed

## Still uncertain — Trucks/Vans (26)

- SHOCK-FRONT-HILUX-8 (new) — Hilux 8th gen (Revo) front shock; 7th-gen numbers do not fit
- LEAF-REAR-HILUX — rear leaf; count/rate varies by generation, cab, payload
- COIL-FRONT-HILUX-4WD — 4WD front coil; rate varies by engine
- UCA-HILUX-8 (new) — Hilux 8th gen upper arm; no number found
- BALLJOINT-LOWER-HILUX-6G (new) — Hilux 6th gen lower ball joint; 7th-gen 43330-09510 not listed for 6th gen
- LEAF-REAR-TACOMA — rear leaf, 1st-3rd gen; varies by generation/cab
- COILOVER-TACOMA-4G — Tacoma 4th gen (TNGA-F); no interchange with earlier gens
- COIL-REAR-TACOMA-4G — Tacoma 4th gen rear coil
- SHOCK-FRONT-TUNDRA-3G (new) — Tundra 3rd gen (TNGA-F) front shock; 2nd-gen 341480 does not fit
- LEAF-REAR-TUNDRA-12 — rear leaf, 1st/2nd gen; 3rd gen uses coils
- COIL-REAR-TUNDRA-3G — Tundra 3rd gen rear coil
- LEAF-REAR-HIACE — Hiace H100/H200 rear leaf
- SHOCK-REAR-SIENNA-34 — Sienna 3rd/4th gen rear shock; 4th gen hybrid-only, different tune
- STRUT-FRONT-PREVIA-23 — Previa/Estima 2nd/3rd gen front strut
- STRUT-FRONT-NOAH — Noah/Voxy/Esquire 1st-4th gen front strut
- STRUT-FRONT-WISH — Wish 1st/2nd gen + Isis front strut
- STRUT-FRONT-SIENTA — Sienta 1st-3rd gen front strut
- STRUT-FRONT-AVANZA — Avanza 1st-3rd gen + Veloz; 3rd gen is DNGA, does not interchange with 1st/2nd
- SHOCK-REAR-AVANZA-INNOVA — RWD Avanza/Innova rear shock
- STRUT-FRONT-INNOVA-ZENIX — Innova Zenix FWD (AG10) front strut
- HUB-FRONT-HILUX-6LUG — Hilux 6th-9th gen front hub; cross-generation uncertain
- HUB-FRONT-TACOMA-6LUG — Tacoma 1st-3rd gen front hub; 4th gen uses 95.1mm/M14, never mix
- HUB-FRONT-TUNDRA-2G — Tundra 2nd gen front hub; note already has 2026-12-02 verification data (OE 43570-0C010/0C011, Moog 515103, Timken BM500017/18) but 2WD vs 4WD hubs differ and sources disagree — still uncertain
- HUB-FRONT-MPV-5X114 — Sienna/Alphard/Previa front hub; spec varies by model/generation
- SWAYLINK-TRUCK — Hilux/Tacoma stabiliser link; Hilux and Tacoma links are NOT interchangeable
- SWAYBAR-REAR-MPV — Sienna/Alphard rear stabiliser bar; diameter varies by model/trim

## Still uncertain — Lexus (53)

- SUS-ES-F1, SUS-ES-R1 — ES XV10/XV20 struts; no shared numbers confirmed
- SUS-ES-F2C — ES300 XV30 front strut; ES330 is 334386/334387 (2004-06 only), ES300 2002-03 number unconfirmed
- SUS-ES-R2C, SUS-ES-F3, SUS-ES-R3 — ES rear / ES XZ10 struts
- SUS-IS-F1, SUS-IS-R1, SUS-IS-R2C — IS XE10/XE20/XE30 struts
- SUS-F-F1, SUS-F-R1 — IS F struts (check-only, no donor)
- SUS-GS-F1B, SUS-GS-R1B — GS S140/S160 struts (note points to 341266 as a lead, single source)
- SUS-GS-R2, SUS-GS-R2B — GS S190/L10 rear struts
- SUS-LS-AIR-F, SUS-LS-AIR-R — LS air suspension (no aftermarket numbers)
- SUS-LS-R1 — LS400 rear strut; single-source KYB rear assembly for 1998 LS400 only
- SUS-LS-F2, SUS-LS-R2 — LS XF40/XF50 struts
- SUS-SC-F1B, SUS-SC-R1, SUS-SC-R1B — SC Z30/Z40 struts (SC430 front 341266 is a lead, single source)
- SUS-RC-R1 — RC rear strut
- SUS-LC-F1, SUS-LC-R1 — LC 500 struts
- SUS-LFA-F1, SUS-LFA-R1 — LFA (check-only, no donor)
- SUS-RX-R1 — RX XU30 rear strut; ClubLexus variants (334394/334395, 339210/339211, 339244/339245) single source only
- SUS-RX-F2, SUS-RX-R2 — RX 4th/5th gen struts
- SUS-NX-R2 (new) — NX 2nd gen rear shock; candidate RAV4 XA50 rear 3440181 unconfirmed for NX
- SUS-HS-F1 — HS250h front strut; candidate Avensis T250 334815/334816 unconfirmed for HS
- SUS-CT-R1 — CT200h rear shock; no KYB number found in public catalogues
- SUS-HS-R1 — HS250h rear shock
- SUS-GX-F1, SUS-GX-R1, SUS-GX-F2, SUS-GX-R2 — GX470/460 front/rear shocks
- SUS-LX-F1C, SUS-LX-R1C — LX570 (LC200) front/rear shocks
- SUS-LX-F2, SUS-LX-R2 — LX600 (LC300) shocks
- SUS-TX-F1, SUS-TX-R1, SUS-LM-F1, SUS-LM-R1, SUS-LBX-F1, SUS-LBX-R1 — TX/LM/LBX struts (too new / no aftermarket numbers)
- SUS-CA-IS — IS control arm
- SUS-SB-RX — RX sway bar (diameters vary)
- SUS-AHC-LX — LX AHC pump (hydraulic component)
- SUS-KDSS-GX — GX KDSS actuator (hydraulic component)

## Method notes / traps (for the next pass)

- KYB numbers are market-specific: US vs EU catalogues often list different KYB numbers for the
  "same" car (Corolla E150 USDM 339114/339115 vs EUDM 339700/339701; RAV4 XA50 US 3350044/3350045
  vs EU 3350086/3350087). Always check market.
- KYB numbers can repeat across applications — verify per application (339031/339032 = RAV4 XA30
  strut AND a GR86 candidate; 341340 = Tacoma 2nd-gen strut AND a Hiace part).
- TecDoc-style aggregators (Autodoc, Spareto, onlinecarparts) list broad model ranges with noise —
  use their specific purchased-for/compatible-model tables, not the headline range.
- Retailers (PartsGeek, ShockSurplus, JEGS, frsport, 1A Auto, etc.) republish KYB catalogue data —
  two different retailers + an OE interchange number was treated as the 2+ source bar.
- Autodoc UK + auto-doc.ie count as one source family (same company).
- Aurion precedent: Aurion treated as verified via platform identity (AU V6 Camry twin), same as
  engine entries — used for XV40/XV50 arm/strut entries, always with a verify-by-VIN note.
- Matrix is not a vehicle in the cars file — do not add it to fits lists. Paseo, Solara, Highlander,
  Fortuner, BRZ, ES330/ES350 are cross-reference text only where noted, not donorVehicles,
  unless the exact vehicle string exists in the file being edited.
- Do NOT re-flip Sequoia shock reverts without new sources (audit instruction, still standing).
- File header counts are stale/inconsistent — do not trust header comments; recount from the files.
- Counting: files mix `partName:` and `"partName":` styles and `"boltOn":true` with no space.
  Count with a JSON parse (brace-matching scan), never a single grep.
