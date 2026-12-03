# Honda full verification pass — 2026-12-03

Scope: Honda parts beyond safety-critical (Engine, Transmission, Cooling, Exhaust, Body, Interior, Electrical) PLUS the Honda safety-critical pass 2 that was never done (brakes / suspension / wheels leftovers). Method: flip to verified ONLY on 2+ independent public sources agreeing (parts catalogues, fitment guides, OEM listings, forums with part numbers). OEM part number + sources added to each flipped entry's notes. Nothing invented. No dealer EPC access. No commit, no push.

Hard rule honoured: WHEEL-FK8TR-20, WHEEL-FL5TR-19, WHEEL-DE5TS-19 in `honda-civic-integra-remaining-parts.js` are byte-identical — `git diff` for that file contains zero occurrences of those codes (only the 3 del Sol donor lines changed). All 4 edited files pass `node --check`. Only these files were edited: `honda-civic-integra-engines-transmissions.js`, `honda-civic-integra-brakes-suspension.js`, `honda-accord-tsx-tl-parts.js`, `honda-civic-integra-remaining-parts.js`. (Other modified files in the working tree — `.project/TASKS.md`, `honda-17-removed-vauxhall-extras-2026-12-03.md`, vehicle files — belong to other workers; not touched.)

## Before / after counts (counted in Node by loading the arrays; verified = boltOn true AND uncertain false)

| File | Entries | Verified | Uncertain | Other* |
|---|---|---|---|---|
| honda-civic-integra-engines-transmissions.js | 76 → **77** | 49 → **52** | 22 → **20** | 5 → 5 |
| honda-civic-integra-brakes-suspension.js | 57 → **62** | 37 → **45** | 15 → **12** | 5 → 5 |
| honda-civic-integra-remaining-parts.js | 572 → 572 | 181 → 181 | 347 → 347 | 44 → 44 |
| honda-accord-tsx-tl-parts.js | 1,156 → **1,160** | 384 → **389** | 737 → **736** | 35 → 35 |
| honda-pilot-mdx-odyssey-parts.js | 661 → 661 | 216 → 216 | 417 → 417 | 28 → 28 |
| honda-crv-hrv-element-parts.js | 421 → 421 | 102 → 102 | 302 → 302 | 17 → 17 |
| honda-fit-jazz-parts.js | 212 → 212 | 16 → 16 | 186 → 186 | 10 → 10 |
| honda-s2000-nsx-parts.js | 89 → 89 | 23 → 23 | 60 → 60 | 6 → 6 |
| honda-kei-parts.js | 90 → 90 | 7 → 7 | 78 → 78 | 5 → 5 |
| **TOTAL** | **3,334 → 3,344 (+10)** | **1,015 → 1,031 (+16)** | **2,164 → 2,158 (−6)** | 155 → 155 |

\* "Other" = boltOn:false swap entries (correctly not verified, not uncertain).

## Flipped to verified (16)

### Engines / transmissions (3)
1. **D16Y8-OBD2A** (new) — D16Y8 1996–1998, OBD2a. Honda-Tech 92-00 swap wiring guide + Honda-Tech D16Y8 OBD2a-vs-OBD2b thread: the distributor is the only major difference; OBD2a/OBD2b ECU connectors and harnesses are NOT interchangeable.
2. **D16Y8-OBD2B** (new) — D16Y8 1999–2000, OBD2b. Same sources.
3. **B18C1** — also a correction (below): GS-R is Y80 throughout 1994–2001.

### Civic / Integra brakes & suspension (8)
4. **REAR-DRUM-180-EG** (new) — 180mm drum, OEM 42610-SB2-010, DuraGo BD3507. Honda TSB 92-031 (June 1994) + DuraGo + PartsGeek Pronto BD3507. Fits 1992–1994 EG DX/CX hatch, DX/LX sedan, del Sol S.
5. **REAR-DRUM-200-EG-EK** (new) — 200mm drum, OEM 42610-SR3-000, DuraGo BD3569. Honda DreamShop (1995 Civic sedan, 1996 Civic coupe) + RIDEX/Delphi/Bosch/TRW + BSG/Autodoc. Fits 1995 EG DX/LX/EX, 1996–2000 EK drum cars, Acura EL.
6. **FRONT-HUB-4X100-38MM** (new) — 38mm bearing, OEM 44600-S04-980. Karcepts KWH01 + Insane Shafts/Hybrid Racing IS-SPL-01 + IPGparts. 240mm-rotor EG/EK cars.
7. **FRONT-HUB-4X100-43MM** (new) — 43mm bearing, OEM 44600-S04-A00. Karcepts KWH02 + Insane Shafts IS-SPL-02 + IPGparts/Real Street. ALL 1994–2001 Integras + EG/EK EX/Si (262mm rotors).
8. **FRONT-HUB-4X100-42MM-DA** (new) — 42mm bearing, OEM 44600-SF1-980. Karcepts KWH04 (all USDM 1990–1993 Integras) + eBay hub/bearing listing (OEM 44600-SF1-980 / 44600-SK7-000, 42mm bore). DA is a THIRD hub size — see corrections.
9. **FRONT-STRUT-EP3** (new) — KYB Excel-G 341351/341352. AutoZone + MotionAutoPerformance + Sixity + FR Sport. EP3 Si + EM/ES 2001–2005 (same bare strut; springs differ by trim).
10. **FRONT-STRUT-DC5** (new) — KYB Excel-G 331601/331602 (2002–2004 RSX). AutoZone + cdubtech + Dynotech + O'Reilly. Different part from the EP3 strut.
11. **REAR-STRUT-DC5** (new) — KYB Excel-G 341376 (2002–2004 RSX rear). AutoPartsPrime + Sixity + Jegs + O'Reilly + AutoZone + PartsGeek + Redline360.

### Accord / TSX / TL (5)
12. **FRONT-ROTOR-293-CY-15T** (new) — 293mm, CY1 1.5T LX/EX/SE. TRQ 293mm kits for LX/EX + 1A Auto 293mm kit + Go-Parts (base gas cars use the smaller rotor).
13. **FRONT-HUB-5X120-TL-RL-TLX** — bore resolved 64.1mm (see corrections). RLX unanimous (PG Wheels, Element Wheels, boltpatternhq, tirewheelguide); TLX 2nd gen unanimous (Element, PG, thedriveradviser, tirewheelguide, Manchester Alloys); TL 4th gen / RL 2nd gen in Mishimoto 5x120/64.1mm spacer applications.
14. **FRONT-ROTOR-282-KA9-9698** (new) — 282mm, Centric 121.40026. R1 Concepts WGSH1-59037 + SP Performance T19-2824/F19-2824 + EBC GD946 + TRQ BKA10587/BKA12136 + A-Premium APBRR318 + Go-Parts. RL 1996–1998 (+ Legend KA9 same car).
15. **REAR-ROTOR-282-KA9-9698** (new) — 282mm rear, OEM 42510-SP0-000, Centric 120.40027. TRQ BKA11822/BKA11858 (282mm front AND rear, 1996–1998 RL) + Centric/OEM listing.
16. **FRONT-STRUT-CR-24** (new) — KYB Strut-Plus SR4777/SR4778, 2013–2017 Accord 2.4L + 2014–2015/2017 Hybrid. PartsGeek + Jegs + JDMuscleUSA + ModInJapan.

## Splits (9 splits, +10 entries)

| Old entry | New entries | Why |
|---|---|---|
| D16Y8 | D16Y8-OBD2A + D16Y8-OBD2B | OBD2a/b distributors + ECU connectors differ; crossing is not bolt-on |
| REAR-DRUM-EG-EK | REAR-DRUM-180-EG + REAR-DRUM-200-EG-EK | 180mm (1992–94 EG) vs 200mm (1995 EG, all EK) — different parts |
| FRONT-HUB-4X100 | FRONT-HUB-4X100-38MM + -43MM + -42MM-DA | THREE hub sizes, not two — DA is 42mm (see corrections) |
| FRONT-STRUT-EP3-DC5 | FRONT-STRUT-EP3 + FRONT-STRUT-DC5 | Different KYB numbers (341351/2 vs 331601/2); RSX struts need RSX tie rod ends on EP3 |
| REAR-STRUT-EP3-DC5 | REAR-STRUT-EP3 (uncertain) + REAR-STRUT-DC5 (verified) | KYB 341376 is RSX-only per KYB catalogue; EP3 rear number unconfirmed |
| FRONT-ROTOR-293-CY | FRONT-ROTOR-293-CY-15T (verified) + FRONT-ROTOR-312-CY-HYBRID (uncertain) | 1.5T = 293mm; Hybrid = 312mm claimed but conflicted (see disputes) |
| FRONT-ROTOR-282-KA9 | …-9698 (verified) + …-9904 (uncertain) | Centric 121.40026 (1996–98) vs 121.40049 (1999–2004); diameter unconfirmed for later years |
| REAR-ROTOR-282-KA9 | …-9698 (verified) + …-9904 (uncertain) | Centric 120.40027/OEM 42510-SP0-000 (1996–98) vs 120.40054 (2002–04 only) |
| FRONT-STRUT-CR | FRONT-STRUT-CR-24 (verified) + FRONT-STRUT-CR-V6 (uncertain) | KYB SR4777/78 covers 2.4L + Hybrid only; V6 assembly unconfirmed |

## Corrections (wrong → right, not flips)

1. **B18C1 transmission: Y80, not Y80/S80.** GS-R is Y80 (no LSD) throughout 1994–2001 — CivicForums B-series specs, Honda-Tech torque specs, Sport Compact Car swap guide, motor-car.net B18 table all agree. S80 is the Type R (B18C5, LSD) and LS code. The "Y80 vs S80 year split" never existed.
2. **DA Integra front hub is 42mm — a third size.** The old FRONT-HUB-4X100 note said two sizes (38mm / 43mm). Karcepts KWH04 covers ALL USDM 1990–1993 Integras with a 42mm I.D. bearing; eBay hub/bearing listing gives OEM 44600-SF1-980 / 44600-SK7-000, 42mm bore. The split is now three entries.
3. **del Sol is NOT an EG front-clip donor (3 entries corrected, no flip).** HOOD-EG-HATCH-COUPE, FENDER-EG-HATCH-COUPE and HEADLIGHT-EG all listed del Sol as a donor. It is not bolt-on: an EG front end on a del Sol needs the EG radiator support plus fender cutting/welding at the door edge and hood trimming (HondaSwap del Sol conversion thread; Facebook A4H-TECH thread — multiple builders confirm it is custom work). del Sol removed from donorVehicles on all three; entries stay uncertain (hatch/coupe sameness still rests on Honda-Tech consensus alone).
4. **R20A suffix: R20A1, not R20A5.** R20A1 (150 hp, 10.5:1) is the ILX 2.0 code in auto-data.net, UltimateSpecs, FitMyBuild, EngineGoogle and autofiles' R20A1 page. R20A5 (153 hp, 10.6:1) is the CR-V/Stream-market R20 variant, mis-listed for ILX by some catalogues (autofiles ILX year pages list both). Entry stays uncertain — the R18 5MT/5AT-to-R20-block question is still open.
5. **TL / RLX / TLX 5x120 bore dispute RESOLVED: 64.1mm.** See flip 13. The 70.1mm figure is the rotor-hat centre hole, not the wheel bore — confirmed by R1 Concepts / EBC KA9 rotor listings (70.1mm centre hole on a 5x114.3 car whose hub bore is 64.1mm). FRONT-HUB-5X120-TL-RL-TLX flipped to verified.
6. **DE5 bore note updated, still disputed.** 64.1mm in PG Wheels, Manchester Alloys, LFI Wheels, Atomic Wheels, avtoreference (5 sources) vs 70.1mm in Element Wheels (1 source, likely the wheel-size.com feed). Weight of evidence leans 64.1mm, but the conflict keeps FRONT-HUB-5X120-TR uncertain. Type R wheel entries untouched per D8.
7. **Accord Suspension 42/58 uncertain — partially addressed.** FRONT-STRUT-CR split and the 2.4L/Hybrid half verified (KYB SR4777/78). The remaining Accord suspension entries (CB/CD, JP/EU 6G, CM/CL9/UA6, CP/CU2, UA8/UA9, KB, CV, CY, UB5/UB7, KA7/KA9) were checked against the same KYB-catalogue method and could not be flipped: no single aftermarket assembly number covers each lumped entry (trim/body splits, spring-rate differences, or no confirmed number). They stay uncertain with their existing warnings intact.

## Disputes left open (do not resolve by picking a side)

- **11th-gen Accord Hybrid front rotor, 293 vs 312mm.** Trim split identified (1.5T = 293mm verified; Hybrid claimed 312mm by SP Performance 19-0096, 1A Auto BKA51846, Dash4, Go-Parts) BUT TRQ/1A Auto also list 293mm kits (BKA30091) for the same 2023–2024 Hybrid Sport/EX-L/Sport-L trims, and PartsGeek lists a 293mm set for 2023 Hybrids. Both sizes catalogued for the same trims — verify by VIN / OEM part number. (45251-TVA-A00 is the 10th-gen 1.5T rotor, not the 11th-gen part.)
- **DE5 (Integra Type S) hub bore, 64.1 vs 70.1mm.** 5 sources vs 1 (Element Wheels). Verify by VIN.
- **KA9 1999–2004 rotors.** Front Centric 121.40049 and rear Centric 120.40054 exist, but diameter (282mm?) unconfirmed from a second source; rear 1999–2001 not confirmed at all.
- **9th-gen Accord V6 front strut.** No V6-specific assembly number confirmed; KYB SR4777/78 is 2.4L/Hybrid only.
- **EP3 rear strut KYB number.** KYB 341376 is RSX-only; no EP3 rear number found in public sources.
- **Pilot Gen 1 / MDX Gen 1 / Odyssey RL1 FRONT pads.** Still conflicted: EBC lists one D793 pad for all three, NiBK catalogues different numbers per model (MDX PN2389, Odyssey PN8805, Pilot PN8485). The TRQ D914 pad found in this pass covers Pilot only in visible fitment. Left uncertain. (Rear D865 pads were already verified in pass 2.)
- **CR-V Gen 2 / Element struts & calipers.** Same-platform claims ("verify part number") not resolved: the KYB evidence found covers the shared front strut MOUNT (SM5403, CR-V/Element/RSX/Civic), not the strut assemblies or calipers themselves. Left uncertain.
- **K20C2 10th→11th gen, L15B7 10th vs 11th gen, L15BA→L15B7.** Correctly flagged as different engines by generation/tune; cross-generation drop-in stays uncertain.
- **CVT codes (M3WC, LL-CVT/M-CVT), SPWM code reuse (FN2 vs DE5), L15 6MT code (SPFM vs E5PM), S9EM vs SY1M.** EPC-only questions; no public-source resolution found. Left uncertain.
- **Front struts FA (8th-gen) / FB (9th-gen) / CV / CY / UB5 / UB7.** Lumped entries with documented trim/body splits (FA: KYB 339255/6 vs 339036 vs 339206/7; FB: ILX tuning difference; CV/CY/UB: spring-rate splits). No single verified assembly; left uncertain.

## Still uncertain (2,158 entries)

The bulk of the remaining uncertainty is unchanged and expected: Body / Interior / Electrical / Cooling / Exhaust like-for-like entries (mostly single-vehicle fitment with no donor claim and no OEM number in public sources), Fit/Jazz (186), Kei (78), S2000/NSX (60), CR-V/HR-V/Element (302), Pilot/MDX/Odyssey (417) and Accord (736, mostly Body 585 + Interior 161). The 44 uncertain-with-donor claims in the remaining-parts file and 50 in the Accord file were reviewed; the only ones resolvable in this pass were the del Sol corrections above (they were wrong, not merely unproven). Everything else needs OEM part numbers or EPC access that public sources do not provide — verify by VIN/part number remains the correct label.

## Reconciliation note (vehicle-spec pass, commit 5b1d5b3)

Checked: the parts string "Integra 2nd gen DA 1989-1993 XSi (JDM)" is correct and unchanged — the 2nd-gen Integra was introduced in Japan in April 1989 (XSi 3-door on sale 20 April 1989, 4-door 12 May 1989; B16A, 160 PS), production 1989–1993 (Wikipedia; JDMBUYSELL B16A guide; ontecojp 1989.4 XSi record). The vehicle file's 1990–93 reflects North American model years; the JDM production-year descriptor in the parts file is accurate, so no change was made.

## Files changed (no commit, no push)

- `honda-civic-integra-engines-transmissions.js` — D16Y8 split, B18C1 corrected + verified, R20A suffix corrected.
- `honda-civic-integra-brakes-suspension.js` — drum split, hub 3-way split, EP3/DC5 strut splits, DE5 hub note.
- `honda-accord-tsx-tl-parts.js` — CY rotor split, TL/RLX/TLX hub verified, KA9 rotor splits, CR strut split.
- `honda-civic-integra-remaining-parts.js` — del Sol donor removed from 3 Body entries.
