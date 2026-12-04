# Section 10 — Final checks: donor coverage (2026-12-03)

Open-list item 8. Worker: subagent (depth 2), reporting to the parent orchestrator.
Work in `~/workspace/car-parts-interchange/`. No push to GitHub; local commit only.

## Method

- **Counting:** parsed every parts file's JS array with Node `vm` eval (not grep —
  files mix `partName:` / `"partName":` and `"boltOn":true` styles). Verified =
  `boltOn:true` AND `uncertain:false`. Zero-donor = `donorVehicles` empty or
  missing. 36 real parts files counted; the 8 legacy 11-entry loader stubs
  (`audi/porsche/skoda-seat-cupra/vw -parts-loader.js`, `lexus.js`,
  `toyota-cars.js`, `toyota-suvs.js`, `toyota-trucks-vans.js`) excluded, as in
  every previous count.
- **Donor standard (same as item 7):** a donor is added only on 2+ independent
  public sources agreeing — a shared OEM/supplier part number cited on both
  sides, or two independent sources confirming the same fitment. Never guessed,
  never invented. No dealer EPC; public sources only. Direct bolt-on only.
- **Edit rule:** `donorVehicles` + `notes` append only. No change to
  `fitsVehicles`, part names, part codes, categories, `boltOn`, or
  `uncertain` flags. Nothing was flipped to verified in this pass. Every
  edited file verified with `node --check` plus a field-level diff against a
  pre-edit backup (only `donorVehicles`/`notes` changed; notes are pure
  appends). All donor additions are tagged `[§10 2026-12-03]` in the notes.
- **Forbidden entries untouched:** `WHEEL-FK8TR-20`, `WHEEL-FL5TR-19`,
  `WHEEL-DE5TS-19` in `honda-civic-integra-remaining-parts.js` (Ray's
  decision D8). That file was not edited at all.

## Site totals (recount-verified, not copied)

| | Entries | Verified | Bolt-on uncertain | Swaps | Zero-donor | Zero-donor verified |
|---|---:|---:|---:|---:|---:|---:|
| Before (start of this item) | 19,522 | 5,603 | 13,487 | 432 | 12,988 | 2,810 |
| After (all three sweeps) | 19,522 | 5,603 | 13,487 | 432 | 12,843 | 2,665 |
| Change | 0 | 0 | 0 | 0 | **−145** | **−145** |

Single-fit + zero-donor ("true dead ends"): 9,003 → 8,869 (verified 1,639 → 1,505).
All 145 touched entries were verified; no entry/flag counts changed anywhere.

### Baseline discrepancy — please note

The parent's stated baseline for this item was 19,521 entries / 5,602 verified.
A fresh deterministic recount from the parsed arrays says **19,522 / 5,603
(+1 / +1)**. No missing or non-boolean fields were found in any file, and
duplicate `partCode`s across files are expected precedent (same engine code in
several files, e.g. 2GR-FE). The +1 cannot be attributed to any single entry;
the recount reconciles exactly before and after the edits, so the report uses
the recount's figures throughout.

### Stale baseline note — VW

The task brief said "~499 VW entries had zero donors". Fresh recount: VW has
**114 zero-donor entries (25 verified)**. The VW full-verification report's
"499 single-model parts" figure is superseded by the fresh count.

## Zero-donor counts before → after, per file

| File | Entries | Verified | Uncertain | Swaps | Zero-donor | Zero-donor verified |
|---|---:|---:|---:|---:|---:|---:|
| audi-parts.js | 407 | 196 | 191 | 20 | 222 → 222 | 85 → 85 |
| buick-gmc-cadillac-parts.js | 1,221 | 463 | 754 | 4 | 127 → 127 | 28 → 28 |
| byd-saic-geely-parts.js | 955 | 74 | 875 | 6 | 836 → 836 | 24 → 24 |
| chevrolet-parts.js | 1,099 | 523 | 572 | 4 | 187 → 187 | 67 → 67 |
| dodge-chrysler-parts.js | 296 | 124 | 163 | 9 | 208 → 208 | 73 → 73 |
| fiat-alfa-maserati-parts.js | 255 | 115 | 132 | 8 | 159 → 159 | 58 → 58 |
| ford-parts.js | 1,690 | 303 | 1,379 | 8 | 683 → 683 | 59 → 59 |
| **genesis-parts.js** | 111 | 41 | 65 | 5 | **106 → 89** | **40 → 23** |
| honda-accord-tsx-tl-parts.js | 1,168 | 404 | 729 | 35 | 1,107 → 1,107 | 397 → 397 |
| honda-civic-integra-brakes-suspension.js | 72 | 55 | 12 | 5 | 68 → 68 | 52 → 52 |
| honda-civic-integra-engines-transmissions.js | 77 | 52 | 19 | 6 | 72 → 72 | 47 → 47 |
| honda-civic-integra-remaining-parts.js | 572 | 195 | 332 | 45 | 492 → 492 | 154 → 154 |
| honda-crv-hrv-element-parts.js | 426 | 115 | 294 | 17 | 392 → 392 | 96 → 96 |
| honda-fit-jazz-parts.js | 216 | 16 | 190 | 10 | 212 → 212 | 16 → 16 |
| honda-kei-parts.js | 90 | 7 | 78 | 5 | 90 → 90 | 7 → 7 |
| honda-pilot-mdx-odyssey-parts.js | 662 | 223 | 411 | 28 | 604 → 604 | 205 → 205 |
| honda-s2000-nsx-parts.js | 89 | 23 | 60 | 6 | 73 → 73 | 19 → 19 |
| **hyundai-parts.js** | 467 | 208 | 247 | 12 | **457 → 341** | **208 → 92** |
| infiniti-parts.js | 159 | 48 | 103 | 8 | 79 → 79 | 17 → 17 |
| jeep-ram-parts.js | 341 | 147 | 184 | 10 | 229 → 229 | 74 → 74 |
| **lexus-parts.js** | 665 | 221 | 426 | 18 | **639 → 632** | **201 → 194** |
| lincoln-parts.js | 372 | 91 | 276 | 5 | 109 → 109 | 6 → 6 |
| mazda-parts.js | 368 | 47 | 309 | 12 | 317 → 317 | 29 → 29 |
| mercury-parts.js | 353 | 115 | 233 | 5 | 78 → 78 | 2 → 2 |
| mitsubishi-parts.js | 271 | 102 | 159 | 10 | 184 → 184 | 43 → 43 |
| nissan-parts.js | 396 | 113 | 273 | 10 | 319 → 319 | 77 → 77 |
| opel-vauxhall-parts.js | 284 | 101 | 175 | 8 | 233 → 233 | 74 → 74 |
| peugeot-citroen-ds-lancia-parts.js | 278 | 100 | 170 | 8 | 192 → 192 | 42 → 42 |
| pontiac-saturn-oldsmobile-parts.js | 639 | 260 | 375 | 4 | 109 → 109 | 34 → 34 |
| porsche-parts.js | 350 | 117 | 223 | 10 | 320 → 320 | 94 → 94 |
| skoda-seat-cupra-parts.js | 666 | 211 | 445 | 10 | 80 → 80 | 3 → 3 |
| subaru-parts.js | 341 | 63 | 266 | 12 | 285 → 285 | 26 → 26 |
| **toyota-cars-parts.js** | 462 | 211 | 234 | 17 | **401 → 396** | **169 → 164** |
| toyota-suvs-parts.js | 2,836 | 190 | 2,621 | 25 | 2,777 → 2,777 | 137 → 137 |
| toyota-trucks-vans-parts.js | 428 | 122 | 291 | 15 | 428 → 428 | 122 → 122 |
| vw-parts.js | 440 | 207 | 221 | 12 | 114 → 114 | 25 → 25 |
| **TOTAL** | **19,522** | **5,603** | **13,487** | **432** | **12,988 → 12,843** | **2,810 → 2,665** |

## Donors added — summary

| Sweep | Files | Entries touched | Donor strings |
|---|---|---:|---:|
| A — Hyundai/Kia wheels (+ Stinger mirrors) | hyundai-parts.js | 116 | 419 |
| B — Genesis G70 ↔ Kia Stinger | genesis-parts.js | 17 | 50 |
| C — Lexus ES ↔ Toyota Camry brakes | lexus-parts.js (7) + toyota-cars-parts.js (5) | 12 | 17 |
| **Total** | **4 files** | **145** | **486** |

## Sweep A — Hyundai/Kia wheels (hyundai-parts.js: 116 entries, 419 donor strings)

The Hyundai file covers Hyundai + Kia (336 entries have Kia in `fitsVehicles`)
but only 10 entries had any donors at all, and **all 208 verified entries were
zero-donor** — the worst verified dead-end cluster on the site. 112 verified
wheel entries got donors, in three spec groups:

- 5x114.3 / 67.1mm bore / M12x1.5 — 74 entries
- 4x100 / 54.1mm bore / M12x1.5 — 24 entries
- 4x114.3 / 67.1mm bore / M12x1.5 — 14 entries

Donor rule: same-nameplate other generations in the same spec group, plus
same-generation platform-mate twins. Every entry's note cites the platform
relationship, the sources, and the offset/brake-clearance caveat (pattern /
bore / thread alone do not guarantee clearance).

Twin pairs used (each confirmed by Wikipedia + a second source):

| Pair | Platform / generation |
|---|---|
| Sonata ↔ Optima | Y4/EF, N1 LF/JF, N3 DN8/DL3; MG 2nd gen shares Sonata NF engines |
| Santa Fe ↔ Sorento | CM/XM, DM/UM, TM/MQ4, N3 |
| Tucson ↔ Sportage | JM/JE, LM/SL, TL/QL, NX4/NQ5, N3 |
| Elantra ↔ Forte/Cerato | J3 XD/LD, J4 HD/TD, J5 MD/YD, K2 AD/BD, K3 CN7/CL4 |
| Accent ↔ Rio | LC/DC, MC/JB, RB/UB, HC/YB, BN7/BL7; PB platform |
| i30 ↔ Ceed | J4 FD/ED, J5 GD/JD, K2 PD/CD |
| i10 ↔ Picanto | SA/PA, BA/IA, K1/AC3/JA |
| Grandeur ↔ Cadenza | VG = HG-lengthened TG; HG ↔ VG Y6; IG ↔ YG N1; GN7 ↔ K8 GL3 N3 |
| Amanti/Opirus ↔ Grandeur XG | modified XG platform |
| Trajet FO ↔ Grandeur XG | Wikipedia Grandeur "Related" |
| Veracruz EN ↔ Santa Fe CM | stretched CM; 2011 Veracruz = Sorento platform |
| Palisade LX2 ↔ Telluride ON | same platform / engine / transmission / brakes — MotorTrend: "identical brakes, rotors 13.4 in front, 12.0 in rear" |
| Seltos SP2 ↔ Kona OS + Soul SK3 | B-SUV platform, Wikipedia Seltos infobox |
| Kona SX2 ↔ Niro SG2 | K3, Wikipedia Niro |
| Niro DE ↔ Ioniq AE | same platform + 1.6 G4LE drivetrain, Go-Parts guide |
| Creta SU2 ↔ Carens KY | K2, Wikipedia K platforms |
| Venue QX ↔ Stonic YB | K2-P2, Wikipedia K platforms |
| Tiburon RD ↔ Elantra J2; Tiburon GK ↔ Elantra XD + Matrix FC + Cerato LD | Wikipedia Tiburon |
| Matrix/Lavita FC ↔ Elantra XD | Wikipedia Lavita |
| Getz TB ↔ Accent LC | LC platform, Wikipedia small platforms |

B-segment platform map from Wikipedia "Hyundai-Kia small automobile
platforms": LC (Accent LC, Getz TB), JB (Accent MC, Rio JB), PB (Accent RB,
Rio UB, i20 PB), GB (i20 GB, Rio YB), K2/KP2 (i20 BC3, Accent HC, Stonic YB,
Rio YB, Kona OS, Venue QX, Carens KY, Seltos SP2i, Creta SU2), K3 (Accent
BN7, Rio BL7/K3).

Wheel-spec sources: Go-Parts Hyundai & Kia wheel fitment guides + Element
Wheels (5x114.3/67.1mm/M12x1.5 house spec; Sonata 1995–2005 4x114.3/67.1,
2006+ 5x114.3/67.1); the file's own verified wheel entries establish each
side's spec.

The other 4 of the 116 Hyundai entries are the Kia Stinger brake/wheel
mirrors for Sweep B (see below).

## Sweep B — Genesis G70 ↔ Kia Stinger (genesis-parts.js: 17 entries, 50 donor strings; hyundai-parts.js: 5 mirror entries)

G70 and Stinger share the platform, the 2.0T/3.3T (later 2.5T) engine lineup,
the 8-speed automatic and the Brembo brakes (MotorTrend 2019 G70 vs 2018
Stinger; MotorBiscuit; MotorTrend 2024 G70 — G70 adopted the Stinger's 2.5T).

| Entry (genesis-parts.js) | Donor | Shared part / evidence |
|---|---|---|
| GEN-LAMBDA-3.3T (G6DP) | Kia Stinger 1st gen (CK) 2017-2023 | Stinger GT engine |
| GEN-THETA-2.0T (G4KL) | Kia Stinger (CK) | Stinger 2.0T engine 2017–2021 (replaced by 2.5T in 2022) |
| GEN-SMART-2.5T (G4KR) | Kia Stinger (CK) | Stinger 2.5T engine 2022–2023 |
| GEN-BRK-FRONT-G70 (Brembo 350mm) | Kia Stinger (CK) | Brembo 09.D027.11 fits G70 2019–2022 + Stinger 2018–2023; OEM 51712-J5500; EBC RK7795/GD7795; StingerForum TSB summary |
| GEN-BRK-REAR-G70 (Brembo 340mm) | Kia Stinger (CK) | R1 Concepts CEC.21021.43 kit + eBay 10-piece kit (350/340) list G70 3.3T + Stinger GT |
| GEN-BRK-FRONT-G70-20T (320mm) | Kia Stinger (CK) | EBC S20K2234 RK7793 fits G70 2.0T 2019+ + Stinger 2.0T 2017–2021; DFC 3002-21002 |
| GEN-BRK-REAR-G70-20T (314mm) | Kia Stinger (CK) | EBC S20K2234 RK7796 fits G70 2.0T 2019+ + Stinger 2.0T 2017–2021; DFC 2814-21023 |
| Genesis wheels (10 entries) | same-stud Genesis mates | M12 group: G70 IK + G80 BH/DH/RG3 cross-listed; M14 group: G90 LZ/VI/HI/RS4 + GV70 JK1 + GV80 JX1 cross-listed; G70 also takes Stinger CK |

Mirror entries in hyundai-parts.js (Stinger side): BRK-FRONT-STINGER-GT,
BRK-REAR-STINGER-GT, BRK-FRONT-STINGER-20T, BRK-REAR-STINGER-20T (donor:
Genesis G70 IK, same part numbers as above) and WHL-5X114.3-STINGER-CK
(donor: Genesis G70 IK, same 5x114.3/67.1mm/M12x1.5 spec).

## Sweep C — Lexus ES ↔ Toyota Camry brakes (lexus-parts.js: 7 entries, 9 donor strings; toyota-cars-parts.js: 5 entries, 8 donor strings)

All 12 entries are verified rotor entries. Camry XV10–XV70 and ES XV10–XZ10
are the same K-platform cars; the rotor families below are shared across the
badge. Donor strings use the other file's exact `fitsVehicles` strings.

| Pair (Lexus ↔ Toyota) | Size | Shared part number(s) / sources |
|---|---|---|
| BRK-ES-F1 ↔ BRK-DISC-275-XV10 | 275mm front | **Brembo 09.A386.11** — fits Lexus ES300 1992-2001 + Toyota Camry 1992-2006 + Avalon (Vivid Racing; also cited in the Camry entry's own note). Detroit Axle / eBay front kits list 1997-2001 ES300 + 1997-2001 Camry together at 10.83 in (275mm). |
| BRK-ES-F2 ↔ BRK-DISC-296-XV30 | 296mm front | **Raybestos 96820** — fits 1999-2006 Camry + Lexus ES330 front (parts catalogue, FlipHTML5). 296mm front rotor fits Lexus ES350 2007-2018 + Toyota Camry 2007-2017 (drivparts BD126407E; TRQ BKA11318 / BKA17727 kits). |
| BRK-ES-F3 ↔ BRK-DISC-296-XV50 | 296mm front | **TRQ BKA17727** front+rear kit (296mm front) fits 2013-2018 Lexus ES350 + 2012-2017 Toyota Camry (Amazon/TRQ); drivparts BD126407E 296mm front fits ES350 2007-2018 + Camry 2007-2017; Wagner ZD1293 fits ES300h/ES350 2007-2018 + Camry 2007-2017. |
| BRK-ES-F3B ↔ BRK-DISC-305-XV70 | 305mm front | **TRQ BRA72719** — cited by BOTH entries in-file (305mm; Camry 2018-2019 + Avalon 2019-2022 per the Camry entry, ES350 2019-2024 per the ES entry). Also Power Stop KOE8348 305.1mm front per the ES entry. |
| BRK-ES-R2B ↔ BRK-RDISC-281-XV30 | 281mm rear | **TRQ BKA17727** kit (280mm rear) fits 2012-2017 Camry + 2013-2018 ES350; **EBC GD7412 / S12KR1308** 11.1 in rear rotor fits Lexus ES350 + Toyota Camry + Avalon; **A-Premium APBRPR245** is the same part number for 2007-2011 Camry + 2007-2012 ES350. |
| BRK-ES-R3 ↔ BRK-RDISC-281-XV30 | 281mm rear | Same three sources as R2B (281mm rear family, ES XV60/XZ10 ↔ Camry XV50). |
| BRK-ES-R1-ROTOR (one-sided) | 269mm rear | **NiBK RN1486** (269mm rear, cross-ref OEM 42431-06020) fits Lexus ES300 MCV20 1996-2001 + Toyota Camry SXV10/SXV20/MCV10/MCV20 1991-2002 (NiBK catalogue); Auto Barn Brembo rear rotor fits ES300 1992-94/1997-01 + Camry 1992-01. Donor added Lexus-side only — no Camry XV20 rear-rotor entry exists in toyota-cars-parts.js to mirror into. |

## Rejections (checked, refused — with reasons)

### Sweep C (Lexus ES / Toyota Camry)

- **BRK-ES-R2 (269mm rear, ES XV30) — no donor added.** No Camry XV30
  rear-rotor entry exists in toyota-cars-parts.js. The Camry 281mm rear entry
  (BRK-RDISC-281-XV30) does NOT fit the XV30 rear: XV30 rear disc is 269mm
  (Brembo 08.A108.11 fits Camry 2002-2006 + ES300/330; Detroit Axle kit for
  2002-2006 Camry is 296mm front / 269mm rear). Left zero-donor rather than
  attach a wrong donor.
- **ES caliper entries (BRK-ES-F1-CAL, BRK-ES-R1-CAL, BRK-ES-R1) — not
  touched.** Uncertain entries; caliper interchange is explicitly unconfirmed
  in their notes.
- **Camry BRK-DISC-328-XV70 (TRD/V6, 328mm) — no donor added.** No ES
  mirror exists (no ES uses a 328mm front rotor).
- **Camry BRK-CAL-2P-XV40, BRK-MC-XV30, BRK-BOOST-XV50 — not touched.**
  Uncertain entries; donor rule requires verified entries or provable
  uncertain ones, and no shared part number was established.

### Sweeps A/B (Hyundai/Kia/Genesis)

- **Stinger suspension — not added.** Uncertain entries; MotorTrend notes the
  G70 lacks the Stinger's stiff dampers, so the suspension is not a straight
  swap.
- **Stinger headlight — not added.** Uncertain entry, body part, different
  part.
- **GEN-LAMBDA-3.8-GDI — no donor.** No 3.8 GDi donor in-file; the Hyundai
  file's Lambda entries are uncertain and cover Sonata/Grandeur/Santa Fe,
  not Genesis Coupe BK 3.8.
- **GEN-LAMBDA-3.5T — no donor.** No Stinger 3.5T exists.
- **GEN-TAU-4.6 / 5.0 — no donor.** K900 is not in the vehicle list.
- **GEN-DIESEL-2.2-SMART D4HF — no donor.** Hyundai file has D4HB and D4HE,
  different codes — D4HE is the FWD application, D4HF is RWD/longitudinal,
  NOT bolt-on.
- **G80/G90/GV70/GV80 non-G70 brakes — no donor.** No shared part number
  found; GV70 Sport 360mm vs G80 RG3 3.5T 360mm not proven to be the same
  part.
- **Sorento BL vs Sportage JA wheels — not added.** 95.1mm vs 95.3mm bore —
  0.2mm difference means NOT interchangeable; correctly left separate.
- **Veloster platform-mates — same-nameplate donors only.** FS/J5 vs PB
  platform ambiguity unresolved.
- **Wheel singletons with no donor:** 6x139.7 Terracan HP, 5x139.7 Sorento BL,
  6x114.3 Mohave HM, Genesis Coupe BK, Sephia FA/NOCC (Mazda-based), Rio DC
  (1st gen, no twin), Carens RS + Clarus GC (platform unverified /
  Mazda-based). Rio Pride 4x114.3/59.6mm is an uncertain entry, left alone.

## Open question flagged, NOT fixed in this pass

**BRK-RDISC-281-XV30 (toyota-cars-parts.js) lists Camry XV30 at 281mm rear,
but the XV30 rear disc is 269mm** (Brembo 08.A108.11, 269mm, fits Camry
2002-2006 + ES300/330; Detroit Axle 2002-2006 Camry kit is 296mm front /
269mm rear). The ES donors added to this entry pair with its XV40/XV50
fitments only — that caveat is now written into the entry's notes. The XV30
fitment itself was NOT changed: donor-only rule, and changing `fitsVehicles`
belongs to a verification pass. Needs a pass-2 check; if confirmed, the XV30
fitment should be split out into its own 269mm rear entry with ES XV30
(BRK-ES-R2) as its donor.

## §10 verdict — PARTIAL (not earned in full)

| §10 check | Earned? | Reason |
|---|---|---|
| Recount zero-donor entries per file from current files | **Yes** | Full 36-file table above, recount-verified before and after. |
| Verified entries with zero donors hunted first | **Yes, for the clusters swept** | Hyundai/Kia wheels (116 entries, all verified zero-donor cleared), Genesis/Stinger (17+5), Lexus ES/Camry brakes (12). 145 verified dead ends cleared in total. |
| Every entry that can have a genuine donor has one | **No** | 12,843 entries still have zero donors (2,665 of them verified). The bulk are legitimately donor-less (model-specific body/interior/electrical parts) or unresearched — but they have not each been checked, so the claim cannot be made. |
| Entries with no genuine donor anywhere explicitly recorded | **No** | No per-entry "no donor exists" record was created — that would mean touching ~12,843 entries' notes, out of scope for this sweep. This report's rejections and the remaining-clusters table below are the record for what was checked. |
| Donor additions meet the 2-source / shared-part-number standard | **Yes** | Every addition in Sweeps A–C cites a shared part number or 2+ independent sources in the entry's notes. |

### Biggest remaining verified zero-donor clusters (per file, after this pass)

| File | Verified zero-donor remaining | Nature |
|---|---|---|
| honda-accord-tsx-tl-parts.js | 397 | Mostly Accord body/interior — largely model-specific, few genuine donors expected |
| honda-pilot-mdx-odyssey-parts.js | 205 | Body/interior, mostly model-specific |
| lexus-parts.js | 194 | Brakes mostly cleared now; remainder is body/interior/electrical + engines |
| toyota-cars-parts.js | 164 | Engines (cross-file Lexus/Toyota engine donors are the next provable cluster) |
| honda-civic-integra-remaining-parts.js | 154 | Mixed body/interior/electrical |
| toyota-suvs-parts.js | 137 | Mostly body/interior (2,621 uncertain in this file) |
| toyota-trucks-vans-parts.js | 122 | Whole file has zero donors — body/interior/engines, unresearched |
| honda-crv-hrv-element-parts.js | 96 | Mixed |
| porsche-parts.js | 94 | Brakes (62) + body; some Audi/VW platform sharing may be provable |
| hyundai-parts.js | 92 | Wheels now cleared; remainder is brakes/suspension/body |
| audi-parts.js | 85 | Mixed; VW-group platform sharing may be provable |
| nissan-parts.js | 77 | Alliance sharing (Renault/Mitsubishi) partially done in item 7 |
| jeep-ram-parts.js | 74 | Mixed |
| opel-vauxhall-parts.js | 74 | GM platform sharing may be provable |
| dodge-chrysler-parts.js | 73 | Mixed |

## Follow-ups (not done in this pass)

- Hyundai/Kia **brake** donors (Sonata↔Optima etc.) — needs per-pair
  catalogue verification, same method as Sweep C.
- Toyota/Lexus **engine** cross-file donors (2AR-FE Camry↔RAV4, 2GR-FE,
  1GR-FE etc.) — messy, short-name files; needs care.
- Toyota SUVs file (2,777 zero-donor, mostly body/interior) and Toyota
  trucks-vans file (428/428 zero-donor) — largely model-specific, but the
  engine/brake slices are worth a pass.
- Honda Accord / Pilot body panels — mostly model-specific; low yield.
- VW remaining 25 verified zero-donor (e.g. R36 345mm brake vs Audi S4 B8
  345mm — unverified; T4 wheel vs Passat B5 — unverified).
- BRK-RDISC-281-XV30 XV30-fitment correction (see open question above).
- Open-list leftovers from earlier items: 63 missing chassis codes + 2026
  Outback code; Marauder parts slice; Sable 3.8 V6 entry + LaCrosse note
  check; suspension ~2,000+ uncertain everywhere; body/interior/electrical
  mostly unverified; Honda leftovers (DE5 bore, 11th-gen Accord rotor).

## Files changed (this item)

- `hyundai-parts.js` — 116 entries, 419 donor strings (Sweeps A + B mirrors)
- `genesis-parts.js` — 17 entries, 50 donor strings (Sweep B)
- `lexus-parts.js` — 7 entries, 9 donor strings (Sweep C)
- `toyota-cars-parts.js` — 5 entries, 8 donor strings (Sweep C)
- `section-10-final-checks-2026-12-03.md` — this report

Verification: `node --check` passes on all four edited files; field-level
diff vs pre-edit backups confirms only `donorVehicles` + `notes` changed on
the 145 touched entries; entry/verified/uncertain/swap counts reconcile
exactly per file and site-wide (19,522 / 5,603 / 13,487 / 432 before and
after). No push made; local commit only.
