# Suspension Verification — BYD/SAIC/Geely + Popular Extras (Nissan, Infiniti, Mazda, Subaru, Mitsubishi)

**Date:** 2026-12-03
**Scope:** every suspension entry with `boltOn: true, uncertain: true` in the six files below.
**Standard:** flip to verified only when 2+ independent public sources agree on a shared part number (KYB / MOOG / OE catalogue numbers, fitment guides, OEM listings, forums with part numbers). No dealer EPC; public sources only. Nothing invented.

## Files

- `byd-saic-geely-parts.js`
- `nissan-parts.js`
- `infiniti-parts.js`
- `mazda-parts.js`
- `subaru-parts.js`
- `mitsubishi-parts.js`

## Headline numbers (recount-verified from the files, Python JSON parse)

| File | Suspension entries before → after | Bolt-on uncertain before → after | Bolt-on verified before → after | Flipped |
|---|---|---|---|---|
| BYD/SAIC/Geely | 121 → 121 | 117 → 117 | 4 → 4 | 0 |
| Nissan | 44 → 54 | 44 → 44 | 0 → 10 | 10 |
| Infiniti | 16 → 19 | 16 → 11 | 0 → 8 | 8 |
| Mazda | 37 → 43 | 36 → 39 | 0 → 3 | 3 |
| Subaru | 31 → 51 | 28 → 46 | 2 → 4 | 2 |
| Mitsubishi | 25 → 35 | 20 → 29 | 5 → 6 | 1 |
| **Total** | **274 → 323** | **261 → 286** | **11 → 35** | **24** |

- **Entries checked:** 261 bolt-on uncertain suspension entries (the full in-scope set).
- **Flipped to verified:** 24 (see list below).
- **Split:** 34 lumped multi-generation entries replaced by 83 per-generation entries (+49 net entries).
- **Note-only corrections (no flip):** 4 entries.
- **Still uncertain:** 286. The count rose from 261 because splits created 69 new uncertain per-generation entries while only 24 entries flipped; 217 original uncertain entries were neither flipped nor split (4 of those got a note-only correction). This is a correct outcome — the splits make the uncertainty honest per generation instead of hiding it in a lump.
- **Out of scope, untouched:** 2 suspension entries are `boltOn: false` (swaps): `SWAP-AIRRIDE` (Mazda air suspension) and `SWAP-STISUSP-ONTO-IMP` (STI suspension onto base Impreza).
- `node --check` passes on all six files. No non-suspension entries changed (diff touches Suspension category only). No duplicate partCodes.

## Flipped to verified (24)

### Nissan (10)
| Entry | Shared part | Donor |
|---|---|---|
| SUS-350-Z33-0305 (new, split from SUS-350-Z33) | KYB 341366/341367 front struts + 344455 rear shocks | 2003–2006 G35 coupe |
| SUS-370-Z34 | KYB 340091/340092 front struts | G37 / Q60 (V36) |
| SUS-PAT-R50 (new, split from SUS-PAT-WD21R50) | KYB 335016 + 335032/335033 front struts | QX4 (R50) |
| SUS-PAT-R52 (new, split from SUS-PAT-R52R53) | KYB 339348/339347 front struts | QX60 L50 / JX35 |
| SUS-PAT-R53 (new, split from SUS-PAT-R52R53) | KYB 3340297/3340296 front struts | QX60 L51 |
| SUS-MAX-A32 (new, split from SUS-MAX-J30A32) | KYB 334150/334151 front struts | I30 (1996–1999) |
| SUS-MAX-A33 (new, split from SUS-MAX-A33A34) | KYB 334265/334266 (2000–01) + 334365/334366 (2002–03) | I30/I35 |
| SUS-ARM-WA60 (new, split from SUS-ARM-WA60Y62) | KYB 341600 front strut | QX56 JA60 / Titan A60 |
| SUS-ARM-Y62 (new, split from SUS-ARM-WA60Y62) | KYB 3410101 front strut | QX80 Z62 |
| SUS-TIT-A60A61 | KYB 341600 front strut | Armada WA60 / QX56 JA60 |

### Infiniti (8)
| Entry | Shared part | Donor |
|---|---|---|
| SUS-G35-CPE (new, split from SUS-G35) | KYB 341366/341367 + 344455 | 2003–2005 350Z (coupe only) |
| SUS-G37-Q60V36 | KYB 340091/340092 front struts | 370Z Z34 |
| SUS-I30I35 | KYB 334150/334151 (A32 era) + 334265/334266 + 334365/334366 (A33 era) | Maxima A32/A33 |
| SUS-QX4 | KYB 335016 + 335032/335033 front struts | Pathfinder R50 |
| SUS-QX56-JA60 | KYB 341600 front strut | Armada WA60 / Titan A60 |
| SUS-QX80-Z62 (new, split from SUS-QX80-Z62Z63) | KYB 3410101 front strut | Armada Y62 |
| SUS-QX60-L50 (new, split from SUS-QX60-L50L51) | KYB 339348/339347 front struts | Pathfinder R52 |
| SUS-QX60-L51 (new, split from SUS-QX60-L50L51) | KYB 3340297/3340296 front struts | Pathfinder R53 |

### Mazda (3)
| Entry | Shared part | Donor |
|---|---|---|
| SUS-STRUT-TRIB | KYB 235912/235913 + Strut-Plus SR4105/SR4106 | Ford Escape / Mercury Mariner |
| SUS-LEAF-BS-9804 (new, split from SUS-LEAF-BS) | Belltech 5980 / Beattie 43-781 (OE E3TZ5560G) rear leaf | Ford Ranger |
| SUS-SHOCK-NC | KYB Gas-a-Just 551117 front shock (single-model, ZS precedent) | — (no cross-model donor confirmed) |

### Subaru (2)
| Entry | Shared part | Coverage |
|---|---|---|
| SUS-BALLJOINT | MOOG K9513 / Mevotech MK9513 / Delphi TC959 / OEM 20206AJ000 front lower ball joint | Impreza 1993–2016, Forester 1998–2018, Legacy 1990–2019, Outback 2000–2019, WRX/STI, Crosstrek, Baja, Saab 9-2X |
| SUS-TIEROD | MOOG ES3712 / OEM 34141AA041/34141AA042 front outer tie rod end | Impreza 1993–2016, Forester 1998–2019, Legacy 1993–2014, Outback 2000–2014, WRX/STI, Baja, Crosstrek, Saab 9-2X |

### Mitsubishi (1)
| Entry | Shared part | Donor |
|---|---|---|
| SUS-OUT-GF-F (new, split from SUS-OUT-F) | KYB 3350036/3350037 front struts | Eclipse Cross GK (2018–2024) |

### BYD/SAIC/Geely (0)
No flips. See "Still uncertain" below.

## Headline corrections (with part numbers)

1. **Pathfinder R50 / QX4 are NOT torsion-bar cars.** The old entries said front torsion bars. The R50 is MacPherson struts — KYB 335016 + 335032/335033. Torsion bars were the WD21 only. (SUS-PAT-WD21R50 split; SUS-QX4 flipped + partName corrected.)
2. **G35 sedan is NOT a 350Z donor.** The 2007–2008 G35 sedan is V36, not V35 — its struts are the KYB 340091/340092 family shared with the G37, not the 350Z's 341366/341367. Split into SUS-G35-CPE (verified, coupe only) and SUS-G35-SDN (uncertain).
3. **Tribute EP and CD share the same front strut.** The old note claimed the generations differ; KYB lists one part (235912/235913) for all 2001–2011 Tributes. (SUS-STRUT-TRIB flipped.)
4. **MX-5 NA and NB shocks are different parts, not interchangeable.** NA front shock KYB 341143 vs NB KYB 341253. The old "interchange in most cases" claim is removed. (SUS-SHOCK-NA / SUS-SHOCK-NB, note-only.)
5. **Patrol Y61 rear is coil, not leaf.** The old lumped entry said leaf springs for both Y60 and Y61. Y60 = leaf rear; Y61 = coil rear. (SUS-PTR-Y60Y61 split.)
6. **Eclipse Cross shares its front strut with the Outlander GF, NOT the Outlander Sport.** KYB 3350036/3350037 = Eclipse Cross ↔ Outlander GF. The Outlander Sport (GA) front strut is KYB Strut-Plus SR4635/SR4636, Outlander Sport only. The old SUS-ASX-F claim is corrected, entry stays uncertain.
7. **MG ZS rear shock: KYB 343417 is the classic MGF (1995–2002), not the ZS11.** AUTODOC's "MG ZS" page is the old Rover-based car. ZS11 rear-shock OE numbers conflict (10242400 vs 10825265). (MG-SUS-MGZS1-RSHOCK, note-only, stays uncertain.)
8. **350Z DE vs HR struts are different parts.** 2003–2005 (DE) = KYB 341366/341367; 2006–2008 (HR) is a different part, no G35 cross confirmed. (SUS-350-Z33 split.)
9. **Pathfinder R52 vs R53, Armada WA60 vs Y62, QX60 L50 vs L51, Maxima A32 vs A33, Maxima A33 vs A34 — all different struts, do not cross.** Each lumped entry was split and the verified halves carry their own KYB numbers (see flip table).

## Splits (34 original entries → 83 per-generation entries)

- **Nissan (9 → 19):** SUS-350-Z33 → 0305 + 0608; SUS-PAT-WD21R50 → WD21 + R50; SUS-PAT-R52R53 → R52 + R53; SUS-MAX-J30A32 → J30 + A32; SUS-MAX-A33A34 → A33 + A34; SUS-ARM-WA60Y62 → WA60 + Y62; SUS-QUE-V40V41V42 → V40V41 + V42; SUS-GTR-R32R34 → R32 + R33 + R34; SUS-PTR-Y60Y61 → Y60 + Y61.
- **Infiniti (3 → 6):** SUS-G35 → CPE + SDN; SUS-QX80-Z62Z63 → Z62 + Z63; SUS-QX60-L50L51 → L50 + L51.
- **Mazda (4 → 10):** SUS-LEAF-BS → 9804 + 0509; SUS-STRUT-PICKUP → BS-UN + BT50-J97M + BT50-UP + BT50-TF; SUS-LEAF-BT50 → UP + TF; SUS-STRUT-CX5 → KE + KF.
- **Subaru (11 → 31):** SUS-STRUT-F-GC-GD → GC + GD; SUS-STRUT-F-GH-GK → GH + GJ + GK; SUS-STRUT-F-WRX → WRXGD + WRXGH; SUS-STRUT-F-VA-VB → VA + VB; SUS-STRUT-F-STI → STIGD + STIGR + STIVA; SUS-STRUT-R-GC-GD → R-GC + R-GD; SUS-STRUT-F-LEG → LEGBL + LEGBM + OUTBP + OUTBR; SUS-STRUT-F-LEG2 → LEGBN + LEGBW + OUTBS + OUTBT; SUS-STRUT-F-FOR → FORSF + FORSG + FORSH + FORSJ; SUS-STRUT-F-FORSK → SK + SL; SUS-STRUT-F-XTR → XTRGP + XTRGT + XTRGU. All 31 resulting entries stay uncertain (split because the notes said variants differ).
- **Mitsubishi (7 → 17):** SUS-ECL34-F → 3G + 4G; SUS-OUT-F → CW-F + GF-F; SUS-OUT-R → CW-R + GF-R; SUS-TRI-LEAF → K60 + KAKB + KJKL + LCMV; SUS-MONS-F → K80 + KH + QE; SUS-MIR-F → CJ + A00; SUS-OUT-SWAY → CW + GF.

## Note-only corrections (4, no flip)

- SUS-SHOCK-NA / SUS-SHOCK-NB — NA vs NB shocks are different KYB parts (341143 vs 341253); "interchange" claim removed.
- SUS-ASX-F — Eclipse Cross strut is the Outlander GF part, not Outlander Sport.
- MG-SUS-MGZS1-RSHOCK — KYB 343417 is MGF, not ZS11; OE numbers conflict.

## Still uncertain — and why (286 entries)

- **BYD/SAIC/Geely (117):** no flips. No shared suspension part numbers found in English public sources for BYD, Geely or Lynk & Co entries. MG GS 1.5T struts (SAIC 10342813/10342814) remain single-source (carchinaparts only). RX5/GS rear shock (SAIC OE 10331161) still has no confirmed cross-model donor. MG ZS11 rear shock OE numbers conflict. Chinese-brand part numbers are thin in English sources — staying uncertain is the correct outcome.
- **Nissan (44):** mostly single-model strut/shock/spring entries with no confirmed donor, plus the split-off uncertain halves (350Z HR, Maxima J30/A34, Quest, GT-R R32/R33/R34, Patrol Y60/Y61). Rear shocks for the 370Z/G37 are not part-number-confirmed (front struts are verified; rear caveat is in the notes).
- **Infiniti (11):** G35 sedan V36 (340091/340092 family unconfirmed for the 2007 sedan specifically), QX80 Z63 (new platform), plus single-model entries.
- **Mazda (39):** B-Series 2005–2009 leaf, BT-50 per-generation struts/leaves, CX-5 KE/KF struts, MX-5 NA/NB shocks, RX-8 and most other single-model entries — no shared part numbers found.
- **Subaru (46):** all 31 split per-generation strut entries (no shared strut part numbers found across generations) plus the remaining single-model suspension entries. Ball joints and tie rod ends verified; struts/shocks/springs not.
- **Mitsubishi (29):** per-generation splits (Eclipse 3G/4G, Outlander CW, Triton leaves, Montero Sport, Mirage, sway bars) plus single-model entries. Only the Outlander GF ↔ Eclipse Cross front strut flipped; the Outlander Sport ↔ Eclipse Cross claim was disproved (see correction 6).

## Sources used (2+ per flip)

KYB catalogue / Excel-G fitment listings (via Summit Racing, JEGS, 1aauto, buyautoparts, go-parts, partshawk, finditparts, AutoBarn, Elite Performance, shocksurplus, wheelflip, am-autoparts, frsport, A-Premium, partspass, completestruts, z1offroad, jdmuscleusa, carparts.com, AutoZone, O'Reilly, modbargains, beachsideautoparts, B-Parts, epecperformance, daringracing, raptorracing.ca, peterscarparts.com, pcp-distribution.com, vividracing, modinjapan, importparts.co.za, throwdownperformance, speedzone, blackopsautoworks, ShockWarehouse, straightboostperformance, beattiespring.com, throtl, hotcarparts, maxima.org forum), MOOG (moog-suspension-parts.com), Mevotech bulletin MXF-21-101-01-01-E, Delphi TC959, A-Premium, Detroit Axle, turbotechperformance, madnessautoworks, geekstopbrakes, Monroe 81594 cross-reference.

## Method notes

- Bundled front+rear entries were flipped on front-strut/shock evidence (the entry's headline claim) with an explicit note that the rear still needs a VIN/part-number check. Entries were not split into front/rear.
- Single-model entries were flipped only where a specific part number was confirmed with 2+ sources (ZS precedent from the BYD pass).
- The 1996–1999 Pathfinder/QX4 front-right KYB number (335017) was not directly confirmed by a source snippet — not asserted; the flip cites 335016 + the 335032/335033 pair and the mypartsguy/tpsmotorsports fitment listing.
- The 370Z/G37 rear shock number is unconfirmed (one source lists KYB 349089 for G37 AWD rear) — those entries flip on front-strut evidence only, with the rear caveat in the notes.
- KYB 340093 is a Fiat Freemont / Dodge Journey rear shock, NOT a 370Z/G37 part — not used.
