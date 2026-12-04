# VW Group Suspension Verification — 2026-12-03

Scope: every suspension entry that was bolt-on but uncertain (`boltOn: true`, `uncertain: true`) in the four Volkswagen Group parts files only: `vw-parts.js`, `audi-parts.js`, `skoda-seat-cupra-parts.js`, `porsche-parts.js`. Suspension only — no brake, wheel, engine or transmission entries touched. Method: flip to verified only when 2+ independent public sources agree (parts catalogues, fitment guides, OEM listings, forums with part numbers). OEM part numbers and sources added to each flipped entry's notes. No dealer EPC access; public sources only.

## Counts (recounted from the files with a JSON parser, not grep)

| File | Total entries | Suspension | Verified bolt-on susp. | Uncertain bolt-on susp. |
|---|---|---|---|---|
| | **before → after** | **before → after** | **before → after** | **before → after** |
| vw-parts.js | 417 → 417 | 52 → 52 | 25 → **31** | 26 → **20** |
| audi-parts.js | 401 → 402 | 47 → 48 | 33 → **34** | 13 → **13** |
| skoda-seat-cupra-parts.js | 666 → 666 | 64 → 64 | 6 → **12** | 58 → **52** |
| porsche-parts.js | 330 → 341 | 31 → 42 | 11 → **18** | 20 → **24** |
| **Total** | **1,814 → 1,826** | **194 → 206** | **75 → 95** | **117 → 109** |

- **Checked:** all 117 uncertain bolt-on suspension entries.
- **Flipped to verified:** 20 entries.
- **Corrected:** 13 entries (wrong part numbers, wrong donors/fits, wrong "assembly" claims — see below).
- **Split:** 8 lumped entries → 20 entries (+12 net entries, all splits stay uncertain unless listed under flips).
- **Still uncertain:** 109 bolt-on suspension entries (see list at the end).
- `node --check` passes on all four files. No duplicate part codes introduced (the 6 pre-existing cross-file duplicates are engine/transmission codes, untouched).

## Flipped to verified (20)

### VW (6)
- **STRUT-PQ34-FRONT** — front strut damper, PQ34. OE 1J0 413 031 family (1J0413031AB/AC/AE/BH/CH/DQ/DR); KYB 334812 / 9410019. Sources: Spareto KYB 334812 + 9410019 fit lists; Irish Auto Parts KYB 334812.
- **SHOCK-MQB-REAR** — rear shock, MQB multi-link. OE 5Q0 513 049 family (5Q0513049CC/CD/CQ/CR/DE/DF, 5QM513049/P); Bilstein B4 19-230542. Sources: Spareto + onlinecarparts 19-230542 fit lists; Darkside Developments (multi-link vs torsion-beam split); AUTODOC (Octavia NX / Leon KL); seatcupra.net VIN check (Leon FR 5Q0513049DC).
- **TOPMOUNT-PQ34** — front top mount + bearing. OE 1J0 412 331 C; bearing 1J0 412 249. Sources: Meyle 100 412 0019/S fit list; Powerflex PFF85-431; N Auto Express.
- **TOPMOUNT-PQ35** — front top mount + bearing. OE 1K0 412 331 B; bearing 6N0 412 249 C. Sources: 034Motorsport 034-601-2000; Febi 22502 kit.
- **AIR-TOUAREG-CR-REAR** — rear air spring, Touareg CR. OE 4M0 616 001 / 4M0 616 002. Sources: Rebuild Master Tech; EveryChina air-spring listing. (See headline correction.)
- **AIR-COMP-TOUAREG-CR** — air-suspension compressor. OE 4M0 616 005 E/F/G/H/J (WABCO 4154064010/4154069012; Arnott P-3880). Sources: Arnott P-3880 via onlinecarparts + AUTODOC; Aerosus.

### Audi (1)
- **SUS-BALLJ-B8** — front lower ball joints, MLB B8. Ball joint OE 8K0 407 689 G; arms 8K0 407 693 E / 694 E. M12 joints to 2 Nov 2009, M14 from 3 Nov 2009. Sources: 034Motorsport Density Line kit; JHM S-Series kit.

### Skoda / SEAT / Cupra (6)
- **SUS-FRTSTRUT-PQ24** — front strut damper, PQ24. OE 6Q0 413 031 family; KYB 334835 / 324702. Sources: Spareto + AUTODOC KYB 334835/324702; Bilstein 22-105813.
- **SUS-FRTSTRUT-PQ34** — front strut damper, PQ34. OE 1J0 413 031 family; KYB 334812 / 9410019. Sources: same as VW STRUT-PQ34-FRONT.
- **SUS-FRTSTRUT-PQ35** — front strut damper, PQ35. OE 1K0 413 031 AH; KYB 334834. Sources: Spareto KYB 334834; JapanParts MM-00492.
- **SUS-FRTSTRUT-MQB** — front strut damper, MQB. OE 5Q0 413 031 family; Bilstein B4 22-230539. Sources: Monroe 742117SP; Meyle 126 623 0019; goCORE GCH540050.
- **SUS-FRTSTRUT-MQBEVO** — front strut damper, MQB Evo. OE 5Q0 413 031 family. Sources: goCORE GCH540050; KONI 8745-1388; Monroe 742117SP.
- **SUS-CTRLARM-PQ46** — front lower control arms. OE 3C0 407 151 A/B/E/G. Sources: Lemförder 34647 01 via Spareto; Vaico V10-3248.

### Porsche (7)
- **ARM-R-997-987** — rear toe arms (996/997/986/987). OE 99633104506 / 99733104504. Sources: RSS #312 Toe Steer Kit; Tarett 996TLNK. (See headline correction — only toe arms, not all rear arms.)
- **SUSP-GT3-991** — 991 GT3 front suspension (MacPherson strut). Verified as MacPherson vs 992 double-wishbone — the two do NOT interchange. Sources: Porsche 992 GT3 RS press kit (newsroom.porsche.com); Paul Tan 2021-02-16; Carscoops.
- **SUSP-GT3-992** — 992 GT3 front suspension (double-wishbone). Same sources as above.
- **STR-F-MACAN-Q5** — front struts, Macan non-PASM. OE 95B413031D/E; Bilstein B4 19-243160. Sources: Design911; Springrates/ShockSurplus. No Q5 cross-fitment — Macan strut is Porsche-specific.
- **AIR-CAY9YA-FRONT** — front air strut, Cayenne 9YA. OE 4M0 616 039 AD. Sources: sibearings; SENP (same shared 4M0 strut as Touareg CR / Q7 4M).
- **AIR-CAY9YA-REAR** — rear air spring, Cayenne 9YA. OE 4M0 616 001 / 4M0 616 002. Sources: EveryChina; Rebuild Master Tech. (See headline correction.)
- **STR-R-991** — rear struts, 991 non-PASM. OE 99133305105; Bilstein B4 24-219952. Sources: ECS Tuning; FVD Brombacher.

## Headline corrections (wrong part numbers / wrong claims fixed)

1. **MLB Evo rear air spring is NOT 4M0616019/6020AD.** The pass-2 guess was wrong. On Touareg CR / Cayenne 9YA / Q7 4M the rear is a separate air spring + damper, not a combined strut — correct OE is **4M0 616 001 (left) / 4M0 616 002 (right)**. Fixed in `AIR-TOUAREG-CR-REAR` (renamed "Rear air spring") and the new `AIR-CAY9YA-REAR`.
2. **Macan front strut OE 95B413031F is the PASM damper, not the standard one.** 95B413031F = Bilstein DampTronic 23-245891. The non-PASM damper is **OE 95B413031D/E, Bilstein B4 19-243160**. Fixed in `STR-F-MACAN-Q5` (renamed "Front struts / dampers (Macan, non-PASM)"). No Q5 cross-fitment — confirmed Porsche-specific.
3. **997/987 rear arms do NOT all interchange.** The rear thrust/tension arms differ (Tarett 996.010 for 996/997 vs 987.010 for 986/987; ERP splits them too). Only the rear **toe** arms are shared (OE 99633104506 / 99733104504). `ARM-R-997-987` renamed "Rear toe arms (996/997/986/987)" and verified as toe arms only; 996 + 986 added to fits.
4. **991 and 981 rear struts are NOT the same part.** 991 = OE 99133305105 (Bilstein B4 24-219952); 981 = OE 98133304111/14 (Bilstein 22-231123, single source). `STR-R-991-981` split into `STR-R-991` (verified) and `STR-R-981` (uncertain).
5. **"Front strut assembly" entries verified as damper only.** The assembly (strut + spring + top mount) is not one interchangeable part — springs and top mounts are weight/trim-specific. `STRUT-PQ34-FRONT` and all five Skoda `SUS-FRTSTRUT-*` entries renamed to "Front strut damper" and verified for the damper unit only.
6. **MQB rear shock: Passat B8, Tiguan AD1 and T-Roc do NOT use the 5Q0 513 049 shock.** Removed from `SHOCK-MQB-REAR`; Leon KL, Octavia NX and A3 8Y added. Torsion-beam cars use a different shock (Bilstein 19-232157) — noted in the entry.
7. **Superb 3T uses the PQ35 control arm, not the PQ46 arm.** Removed from `SUS-CTRLARM-PQ46`; added to the already-verified `SUS-CTRLARM-PQ35` (OE 1K0407151BB/BE).
8. **Polo 6R is a PQ25 car, not PQ24.** Removed as donor from `SUS-FRTSTRUT-PQ24` (see `SUS-FRTSTRUT-PQ25`, still uncertain).
9. **MQB Evo strut narrowed.** Superb 3Y, Kodiaq PS7 and Terramar removed from `SUS-FRTSTRUT-MQBEVO` fits; Tiguan CT1, Q3 FJ and Passat B9 removed as donors — none appear in the cited fit lists for the 5Q0 413 031 family. Cupra Ateca removed from `SUS-FRTSTRUT-MQB` for the same reason. All noted as verify-by-VIN.
10. **TT top mounts confirmed.** TT 8N added as donor to `TOPMOUNT-PQ34` (OE 1J0412331C); TT 8J added to `TOPMOUNT-PQ35` (OE 1K0412331B). Conversely TT 8N removed as a donor from `STRUT-PQ34-FRONT` (TT uses the 8N0 413 031 damper family); Toledo 1M added.
11. **Audi B8 ball joints: M12 to 2 Nov 2009, M14 from 3 Nov 2009 — they do not interchange.** The M14 joint is the upgrade for early cars. The 4G0407689C number in the pass-2 note is a C7 part per Audizine (single source) — kept as a VIN-check note, not verified.

## Splits (8 originals → 20 entries)

| Original | New entries | Status |
|---|---|---|
| SUS-RACK-B8 | SUS-RACK-B8-HYD (hydraulic, pre-facelift) + SUS-RACK-B8-ELEC (electromechanical, facelift) | Both uncertain — hydraulic 8T1422066C/B/A by PR code; electric 8K1423055E/BK. Q5 8R stays hydraulic (facelift Q5 steering type disputed between sources). |
| AIR-CAY9YA | AIR-CAY9YA-FRONT + AIR-CAY9YA-REAR | Both verified (see flips). |
| STR-R-991-981 | STR-R-991 + STR-R-981 | 991 verified; 981 uncertain (Bilstein-to-OE link single-source). |
| PASM-991 | PASM-991 (991 only) + PASM-981 (981 only) | Both uncertain — front DampTronic differs (991: 23-219984; 981: 23-276710); 991 rear numbers disagree between sources (26-219974 vs 26-219998). |
| HUB-F-911-5X130 | HUB-F-911-964-993 + HUB-F-911-996-997 + HUB-F-911-991-992 | All uncertain — hub/bearing differs by generation group; entries list the shared 5x130 wheel interface only. |
| HUB-F-BOX-5X130 | HUB-F-BOX-986-987 + HUB-F-BOX-981-982 | All uncertain — same reason. |
| HUB-R-CAY-5X130 | HUB-R-CAY-955-957 + HUB-R-CAY-958 + HUB-R-CAY-9YA | All uncertain — same reason. |
| PDCC-CAY-PAN | PDCC-CAY-958 + PDCC-CAY-9YA + PDCC-PAN-970 + PDCC-PAN-971 | All uncertain — PDCC bars are model- and generation-specific. |

## Still uncertain (109) and why

### VW (20)
- **Generic lumped sets / whole-axle entries — no single part number:** SUSP-REAR-MQB, SUSP-REAR-PQ35, TORSION-BEAM, DCC-MQB, ARB-MQB-FRONT, ARB-MQB-REAR, SUBFRAME-MQB, SUBFRAME-PQ35 (subframes differ by engine/drivetrain).
- **Springs colour-coded by weight class — need a PR-code split:** SPRING-MQB-FRONT, SPRING-PQ35-FRONT, SPRING-REAR.
- **No cross-fitment found / single-model parts:** SUSP-TRANSPORTER-T4, SUSP-REAR-TRANSPORTER-T4, SUSP-AMAROK-2H, SUSP-AMAROK-NF, LEAF-AMAROK-2H, LEAF-AMAROK-NF.
- **Lumps several platforms:** SUSP-POLO-PQ25 (6N/9N/6R), SUSP-POLO-MQBA0, SUSP-UP-NSF.

### Audi (13)
- **Generic / PR-specific:** SUS-SPRING-R-8V, SUS-ARB-F-8V, SUS-ARB-R-8V, SUS-ARB-F-B8, SUS-MAG-RIDE, SUS-SUBF-R-8V, SUS-SUBF-F-B8, SUS-SPRING-R-B8, SUS-SHAFT-F-8V, SUS-SHAFT-F-B8, SUS-SPRING-R-Q7.
- **Split, awaiting part-number confirmation:** SUS-RACK-B8-HYD, SUS-RACK-B8-ELEC (Q5 facelift steering type disputed between sources).

### Skoda / SEAT / Cupra (52)
- **Template entries (FRTSTRUT/RR/CTRLARM/ARB/DCC/RRSHOCK) for A2, A03, PREVW, PQ25, PQ26, MQBA0, B5, PQ46, SHARAN, plus RR/ARB/DCC/RRSHOCK for PQ24/PQ34/PQ35/MQB/MQBEVO:** SUS-FRTSTRUT-A2, SUS-RR-A2, SUS-CTRLARM-A2, SUS-ARB-A2, SUS-FRTSTRUT-A03, SUS-RR-A03, SUS-CTRLARM-A03, SUS-ARB-A03, SUS-FRTSTRUT-PREVW, SUS-RR-PREVW, SUS-CTRLARM-PREVW, SUS-ARB-PREVW, SUS-RR-PQ24, SUS-CTRLARM-PQ24, SUS-ARB-PQ24, SUS-FRTSTRUT-PQ25, SUS-RR-PQ25, SUS-CTRLARM-PQ25, SUS-ARB-PQ25, SUS-FRTSTRUT-PQ26, SUS-RR-PQ26, SUS-CTRLARM-PQ26, SUS-ARB-PQ26, SUS-FRTSTRUT-MQBA0, SUS-RR-MQBA0, SUS-CTRLARM-MQBA0, SUS-ARB-MQBA0, SUS-RR-PQ34, SUS-ARB-PQ34, SUS-RR-PQ35, SUS-ARB-PQ35, SUS-FRTSTRUT-B5, SUS-RR-B5, SUS-ARB-B5, SUS-RRSHOCK-B5, SUS-FRTSTRUT-PQ46, SUS-RR-PQ46, SUS-ARB-PQ46, SUS-RRSHOCK-PQ46, SUS-RR-MQB, SUS-ARB-MQB, SUS-DCC-MQB, SUS-RRSHOCK-MQB, SUS-RR-MQBEVO, SUS-ARB-MQBEVO, SUS-DCC-MQBEVO, SUS-RRSHOCK-MQBEVO, SUS-FRTSTRUT-SHARAN, SUS-RR-SHARAN, SUS-CTRLARM-SHARAN, SUS-ARB-SHARAN, SUS-RRSHOCK-SHARAN.
- Why: these are whole-assembly or whole-system entries (strut + spring + top mount, or a full rear axle) with no single shared part number, or PR/trim-specific parts. The MQB rear shock (Bilstein 19-230542) does NOT cover Superb 3V / Kodiaq / Karoq / Ateca / Tarraco per the Monroe 376194SP fit list, so SUS-RRSHOCK-MQB/MQBEVO were not flipped either. Each needs the same damper-only treatment applied above, per platform, with its own OE numbers.

### Porsche (24)
- **Split, awaiting hub part numbers:** HUB-F-911-964-993, HUB-F-911-996-997, HUB-F-911-991-992, HUB-F-BOX-986-987, HUB-F-BOX-981-982, HUB-R-CAY-955-957, HUB-R-CAY-958, HUB-R-CAY-9YA.
- **Split, awaiting PDCC bar part numbers:** PDCC-CAY-958, PDCC-CAY-9YA, PDCC-PAN-970, PDCC-PAN-971.
- **Split, awaiting damper numbers:** PASM-991, PASM-981, PASM-997 (no 997 DampTronic numbers found), STR-R-981.
- **Springs colour-coded / PR-specific:** SPR-F-996, SPR-CAY955.
- **Anti-roll bars (diameter/trim-specific):** ARB-F-996-986, ARB-F-997-987.
- **Air suspension, single-model or unconfirmed:** AIR-PAN970, AIR-PAN971, AIR-MACAN.
- **No Bilstein B4 OE replacement found:** STR-F-992 (only coilover kits found).

## Notes for the next pass
- The Skoda template entries are the biggest remaining block (52). The proven pattern from this pass is: rename to damper-only, verify the damper OE family per platform (KYB/Bilstein fit lists), leave springs/top mounts out.
- Springs everywhere need a PR-code split (colour codes by weight class) before any spring entry can be verified.
- Macan/Q5 suspension sharing remains unproven — no entry claims it.
- 992 GT3 double-wishbone vs 991 GT3 MacPherson confirmed again; the two do NOT interchange.
- File header count comments (e.g. vw-parts.js "407 entries") are stale from earlier passes and were left untouched — they do not match current file contents.
