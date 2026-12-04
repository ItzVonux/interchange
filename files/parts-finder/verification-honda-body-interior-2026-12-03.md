# Honda Body / Interior / Electrical / Cooling / Exhaust verification — 2026-12-03

Open-list item 2. Worker: subagent session `2a869aff-ba89-492f-a545-5188fefd6d6f`.
Files touched (only these three):
- `honda-civic-integra-remaining-parts.js`
- `honda-accord-tsx-tl-parts.js`
- `honda-crv-hrv-element-parts.js`

## Counts (recounted from the files, same line-by-line JSON parse as the baseline)

| File | Target bolt-on uncertain, before | After | Verified in target categories, before → after |
|---|---|---|---|
| Civic/Integra remaining | 341 | 327 | 131 → 145 |
| Accord/TSX/TL | 623 | 621 | 276 → 280 |
| Pilot/MDX/Odyssey | 273 | 273 | 153 → 153 (untouched) |
| CR-V/HR-V/Element | 176 | 175 | 55 → 58 |
| Fit/Jazz | 120 | 120 | 0 → 0 (untouched) |
| S2000/NSX | 31 | 31 | 1 → 1 (untouched) |
| Kei | 49 | 49 | 1 → 1 (untouched) |
| **Total** | **1,613** | **1,596** | **617 → 638** |

- **Entries checked:** all 1,613 bolt-on + uncertain entries in the five target
  categories were counted and triaged. 70 of them carry a real Honda OE-style part
  number — those were individually web-researched against public parts catalogues,
  aftermarket cross-reference listings, swap guides and dealer parts pages.
- **Flipped to verified (same entry): 15** — 14 in the Civic/Integra file, 1 in the
  Accord file (exhaust manifold gasket).
- **Verified via splits (new entries): 6** — the four lumped entries below were split
  into 8 entries; 6 of the new entries are verified, 2 stay uncertain.
- **Total newly verified entries: 21.**
- **Splits: 4** (8 entries out, 2 of them still uncertain).
- **Corrections: 8** (7 corrected and flipped, 1 corrected and left uncertain).
- **Still uncertain: 1,596.** The 1,543 non-OE-number entries were not individually
  web-checkable (no part number to cross-reference) and stay uncertain, as expected.
  Of the 70 OE-number entries, 49 stay uncertain — see "Left uncertain" below.

## Flipped to verified (15)

### Civic/Integra file (14)
| Part | OE number | Sources (2+ agreeing) |
|---|---|---|
| Alternator — K20A2/K20A3 (RSX/EP3 Si) | 31100-PRB-003 | ProStreet K20 swap guide (PRB-003 / PRB-013); Spareto/Delcoribo cross-ref (PNC-004 / PND-004 / RJJ-004 family) |
| Alternator — K24 (corrected) | 31100-RAA-A01 | ProStreet / go-parts / eBay / Spareto (13980N family: 03–07 Accord 2.4, 06–11 Civic 2.0L, 07–11 CR-V 2.4, 03–11 Element, 04–08 TSX, 06–08 CSX 2.0L) |
| Starter — K24 (corrected) | 31200-RAA-A61 | Amazon/A-Premium 17960N (fits Accord 2.4 06–12, Civic 2.0L 06–11, CR-V 2.4 07–11, Element 07–11, TSX 2.4 06–14, CSX 2.0L 06–08); ProStreet K20 guide; go-parts Element guide |
| Starter — K20Z3 Si / CSX Type-S | 31200-RRA-A51 | MotorCityReman + eBay OEM + Hybrid Racing (Si) and Amazon/A-Premium 17960N cross-ref (CSX 2006–2008) — second source for the CSX donor |
| Starter — D16/D17 automatic, 1.2 kW | 31200-P2E-A51 | DB Electrical 410-54115 (Civic 1.6L 98–00 A/T, Acura EL 98–01, 1.2 kW, 9T); Elecdura (P2E-A51 / PLM-A51, SM442-08) |
| Distributor — D16Z6, TD-42U (code corrected) | 30100-P08-006 | go-parts distributor guide (TD-42U = 93–95 del Sol Si/EX + Civic D16Z6); Alibaba/accio TD-42U listings |
| ECU — P2P, D16Y8 OBD2 manual (fits narrowed) | 37820-P2P-A01 | CARB 1996 certification doc (1996 Civic EX / del Sol Si, manual); Mintt PCM listings (1996/1997 Civic 1.6L) |
| ECU — P73, B18C5 Type R (fits narrowed) | 37820-P73-A01 | HA Motorsports (P73 = 1997–1998 Integra Type R); Honda-Tech (P73 ECUs are OBD2 only, Type R) |
| Radiator — EK D-series half-size, 28 mm | 19010-P07-024 | Koyo HH080292 (28 mm SOHC MT, 92–00 Civic / 93–97 del Sol); DWVO OE cross-ref; PartsGeek (Acura EL 97–00) |
| Radiator — 7th-gen Civic D17 | 19010-PLC-901 | DWVO/Amazon OE numbers (PMM-A52, PLM-A01, PLM-A51, PMM-A51, 01–05 Civic + EL 1.7L); 1A Auto; Kinga (ES7/ES8) |
| Thermostat — R18A1/R18Z1 | 19301-RNA-315 | Spareto EPS 1.880.493 (OE 19301-RNA-315; Civic 87–16, Accord 08–15, CR-V 06–18); motorsandpump / thebatterytips (RNA-315 / PAA-306 family) |
| Water pump — K20A2/A3/Z1 (EP3/DC5) | 19200-PRB-A01 | yoyopart (RSX 02–06); nemigaparts / Quinton Hazell QCP3599 (AISIN WPH-909 = PRB-A01; EP3 Type R 01–05); eBay OEM (K20A2 RSX) |
| Radiator cap, 1.1 bar | 19045-PAA-A01 | eBay OEM compatibility (1,612 vehicles incl. 98–05 Civic, 94–05 Accord, 00–05 S2000, 03–08 Pilot, 98–07 Odyssey); Repco (07 Civic, 10 CR-V, 06 Fit) |
| Steering wheel — EG / Integra DC (donors corrected) | — (shared spline, NRG SRK-110H) | NRG SRK-110H application guide (92–95 Civic, all del Sol, 94–98 Integra); Rawrkee; TrailBuilt MOMO/NRG listing (94–01 Integra / 92–95 Civic) |

### Accord file (1)
| Part | OE number | Sources |
|---|---|---|
| Exhaust manifold gasket — K24 (code + fits corrected) | 18115-PNB-003 | Fel-Pro MS96474 application list (04–08 TSX, 06–11 CSX, 02–06 RSX, 03–07 Accord 2.4, 02–09 CR-V 2.4, 03–11 Element); eBay OEM 18115-PNB-003 listing |

## Splits (4 lumped entries → 8 entries; 6 verified, 2 uncertain)

1. **Accord water pump K24** (`COOL-WP-K24`) → `COOL-WP-K24A` (**verified**,
   19200-RAA-A01; YLB / HEDLOK WPH-054 / accio tie RAA-A01 to Accord 2.4 /
   CR-V 2.4 / Element K24A) + `COOL-WP-K24Z` (**uncertain**, K24Z/K24W pump
   differs from K24A, OE number not verified by two sources).
2. **Accord water pump J-series** (`COOL-WP-J30-J32-J35`) → `COOL-WP-J30-J32`
   (**verified**, 19200-P8A-A01/-A02/-A03; Spareto SKF VKPC 93613 + yoyopart +
   Gates TCKWP286 kit) + `COOL-WP-J35-RDV` (**verified**, 19200-RDV-J01;
   VANJING + Autoround TKH002/TCKWP329 kits + Aisin kit). TLX 1st-gen 3.5 was
   deliberately excluded from the RDV-J01 entry — not confirmed for this pump.
3. **CR-V thermostat K24** (`COOL-THERMO-K24`) → `COOL-THERMO-K24A`
   (**verified**, 19301-PNA-003; SecosAutoparts + WLGRT CR-V II RD7 +
   thebatterytips) + `COOL-THERMO-K24Z` (**verified**, 19301-RAF-004; Hybrid
   Racing genuine Honda + eBay housing listing).
4. **CR-V water pump K24** (`COOL-WPUMP-K24`) → `COOL-WPUMP-K24A`
   (**verified**, 19200-RAA-A01; YLB / HEDLOK / accio) + `COOL-WPUMP-K24Z`
   (**uncertain**, K24Z pump differs, OE number not verified).

## Headline corrections (wrong as written)

1. **31100-RAA-A01 alternator** — the entry claimed CSX + 9th-gen Civic Si (K24Z7)
   + ILX 2.4. Wrong for the K24Z7 cars: their alternator is **31100-RX0-A01**
   (Denso 104210-1530, 120 A; DB Electrical 400-52444, Amazon 11604; Civic 2.4L
   2012–2015 / CR-V 2.4 2012–2014 / ILX 2013–2015). Fits corrected to CSX
   2006–2008 + Civic Si 8th-gen 2006–2011 (K20Z3), then verified.
2. **31200-RAA-A61 starter** — same error, same correction. The 9th-gen K24Z7
   starter number was not established in this pass — do not assume RAA-A61 fits.
3. **30100-P28-A01 distributor** — the number is wrong. TD-42U is
   **30100-P08-006**; P28 is the ECU code. Part code corrected, then verified.
4. **18115-PNA-003 manifold gasket** — does not exist as a gasket; PNA-003 is the
   thermostat number. The gasket is **18115-PNB-003** (supersedes 18115-PRB-A01).
   Also: 8th/9th-gen K24Z/K24W engines have the exhaust manifold integrated into
   the head — no separate manifold-to-head gasket exists (Fel-Pro MS96474 stops
   at 2007 Accord / 2008 TSX; Repco 2016 Accord note). 8th/9th-gen fits removed.
5. **Water-pump split (P8A vs RDV-J01)** — the lumped J30/J32/J35 entry hid two
   different pumps: **19200-P8A-A01** (1998–2003 era) and **19200-RDV-J01**
   (2003–2017 era). Split and both verified.
6. **19301-PNA-003 thermostat donors** — the Accord thermostat entry listed
   8th/9th-gen cars as donors. They use **19301-RAF-004** (K24Z, per Hybrid
   Racing), not PNA-003. Donors removed; entry stays uncertain (see below).
7. **37820-P73-A01 ECU** — was claimed for USDM + JDM ITR 1997–2001. P73-A01 is
   the USDM OBD2a manual ECU only; JDM uses J-suffix ECUs, 2000–2001 USDM is
   OBD2b with a different suffix. Narrowed to 1997–1998 USDM ITR, then verified.
8. **37820-P2P-A01 ECU** — was claimed for 1996–2000 EX + EL. A01 is the
   1996–1998 OBD2a suffix; 1999–2000 OBD2b cars and the EL use different
   suffixes. Narrowed to 1996–1998 EX + 1996–1997 del Sol Si, then verified.
9. **EG/DC steering wheel donors** — the donor list included the 1990–1993 DA
   Integra, which uses a different hub (NRG SRK-190H, not SRK-110H). Donors
   narrowed to DC 1994–2001, then verified.

## Corrected but left uncertain (1)

- **Accord thermostat `COOL-THERM-K24`** — 8th/9th-gen donors removed (see
  correction 6 above). The remaining 7th-gen fits (Accord CM K24A4/A8, Euro
  CL7/CL9, TSX CL9) stay **uncertain**: 19301-PNA-003 is confirmed for 2002–2006
  K-series cars (RSX/EP3/CR-V K24A1) but no source found ties it explicitly to
  the Accord CM/TSX CL9. One listing suggests **19301-R40-A01** for Accord CM5
  K24A4/A8 and CP2 K24Z3 — single source, not used. Needs one more targeted
  check or a VIN/part-number confirmation.

## Left uncertain (no 2-source confirmation found)

- All 1,543 non-OE-number uncertain entries — no part number to cross-reference;
  they stay uncertain, as expected for these categories.
- OE-number entries that could not be verified, including: alternators
  31100-PLM-A01 (D17) and the R18Z1 alternator (candidate 31100-R1A-A01 came
  from a single weak wholesaler listing — not used); starters 31200-5BA-A02
  (10th-gen); ECUs 37820-P07-A01, 37820-P2E-A01 (Mintt lists it for 1996/1997
  Civic 1.6L only; the entry spans the OBD2a/OBD2b split), 37820-P61-A01,
  37820-P72-A01 (P72 = 1996–1999 GS-R per HA Motorsports; 2000–2001 suffix
  unconfirmed), 37820-PRB-A01, 37820-PND-A01, 37820-P75-A01; coils
  30520-5R0-013 (incl. unverified FK8 claim), 30520-59B-023; O2 sensors
  36532-P2E-A01, 36531-P06-A12; MAP 37830-P28-A01, 37830-5AA-A02; IACV
  36450-P28-A01; VTEC solenoids 15810-P28-A01, 15810-P72-A01; ECT 37870-P28-A01,
  37870-PJ7-003; radiators 19010-RNA-A01, 19010-5BA-A01; water pump
  19200-66V-A01 (FL5/DE5); condensers 80110-S01-A01, 80110-S10-003,
  80110-SNA-A01, 80110-TR0-A01; A/C compressors 38810-P06-A04, 38800-PLM-A11;
  heater core 79110-S5D-A02; fan switch 37760-P00-003; exhaust hangers
  18215-671-000, 18215-SEA-J01, 18215-TR0-A21; flex-joint spring 18230-SV4-000;
  headlight 33150-TR0-A01 / 33100-TR0-A01; bumpers 71101-SH3-000,
  04711-TR3-A90ZZ, 04711-TR3-A50ZZ, 04711-TS8-A90ZZ, 71101-TS8-A50ZZ; Spoon
  mufflers 18030-EG6/EG9/DB8/EP3/DC5 (single-source Spoon listings); D17
  manifold-cat 18160-PLM-A00/A50 (EL donor unverified); K20Z3 manifold donut
  gasket 18229-PCX-003; thermostats THERM-D17 and the K24Z7 water pump
  (no OE number established).
- EK steering-wheel donors (DC5/EP3 Type R wheels plug-and-play on EK): only
  aftermarket boss-kit/Mugen pages found, no direct confirmation of the OEM
  plug-and-play claim with SRS. Left uncertain.
- Cross-file note: the RDV-J01 / P8A water-pump families also cover
  Pilot/MDX/Odyssey cars in `honda-pilot-mdx-odyssey-parts.js` — those entries
  were NOT edited or verified in this pass; they need the same split treatment.

## Rules honoured

- Only Body/Interior/Electrical/Cooling/Exhaust entries touched; no Suspension,
  Brake, Wheel, Engine or Transmission entry changed.
- `WHEEL-FK8TR-20`, `WHEEL-FL5TR-19`, `WHEEL-DE5TS-19` untouched (Ray's
  decision D8) — verified still `uncertain: true` in the file after the edits.
- `window.*` export lines are the last lines of all three edited files.
- `node --check` passes on all three edited files; all entries parse as JSON
  (0 bad lines); per-file entry formatting style preserved (spaced keys in the
  Civic file, compact keys in the Accord/CR-V files).
- No part number or fitment invented: every flip rests on 2+ independent public
  sources named in the entry notes; everything unprovable stays uncertain with a
  VIN/part-number note.
