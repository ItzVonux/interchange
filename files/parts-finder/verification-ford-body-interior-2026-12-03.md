# Ford / Lincoln / Mercury — Body / Interior / Electrical / Cooling / Exhaust verification
**Date:** 2026-12-03 (research into 2026-12-04 UTC)
**Files:** `ford-parts.js`, `lincoln-parts.js`, `mercury-parts.js`
**Scope:** categories Body / Interior / Electrical / Cooling / Exhaust only; bolt-on uncertain entries.
**Method:** shared OEM part numbers (Ford OE numbers, catalogue cross-references). Flip to
verified ONLY when 2+ independent public sources agree. No dealer EPC access; public sources
only. Lumped entries split where variants differ. Nothing invented; unprovable entries stay
`uncertain: true` with a VIN/part-number note.

## Counts (recounted from the files, Python, both `partName:` styles)

| | Before | After | Change |
|---|---|---|---|
| Total entries (3 files) | 2,363 | 2,398 | +35 (splits) |
| Verified, all categories | 463 | 500 | **+37** |
| In-scope bolt-on entries (Body/Interior/Electrical/Cooling/Exhaust) | 1,022 | 1,057 | +35 (splits) |
| In-scope verified | 0 | **37** | +37 |
| In-scope uncertain | 1,022 | 1,020 | −2 |
| Swaps (untouched) | 18 | 18 | 0 |

Why in-scope uncertain only fell by 2 while 37 flipped: splits replaced 23 uncertain entries
with 58 children, of which 27 stay uncertain (+4 net), and 6 non-split entries flipped (−6);
−6 + 4 = −2. The in-scope total grew by the 35 split children.

Per file — Ford: 1,675 → 1,690 entries, verified 288 → 303 (+15), in-scope 707 → 722
(15 verified, 707 uncertain). Lincoln: 366 → 372, verified 84 → 91 (+7), in-scope 168 → 174
(7 verified, 167 uncertain). Mercury: 322 → 336, verified 91 → 106 (+15), in-scope 147 → 161
(15 verified, 146 uncertain).

Per category (in-scope, after): Electrical 29 verified (Ford 12, Lincoln 5, Mercury 12);
Cooling 6 verified (2 per make); Exhaust 2 verified (Ford 1, Mercury 1); Body 0, Interior 0.

Entries checked: all 1,022 in-scope bolt-on uncertain entries (146 vehicle-generations × 7
part types, templated). Entries changed: 23 split into 58, 6 flipped in place, 17 donor
corrections in place, 3 notes-only additions = 49 entries touched in total (26 modified in
place + 23 replaced).

## Flipped to verified — 37

### Panther starter — 6 (2 per make, no split needed)
Shared starter Motorcraft **F3LY-11002-A / F7LZ-11002-BA / F7UZ-11002-AA**, 1.4 kW PMGR,
12-tooth; cross-refs Denso 280-5105, Bosch SR7527X, 6W1Z-11002-AA.
Sources: Motorcity Reman (Used On: Crown Victoria 4.6L 1992–2011, Grand Marquis 4.6L 1992–2011,
Town Car 4.6L 1992–2011); Powermaster 9183 (all three 1992–2003); AEagle AECST105XLX
(all three 1992–2011). Town Car 2nd-gen entry notes the 1990–91 Town Car used the earlier
**F1VU-11000-AA** starter (DB Electrical 410-14032) — verify by VIN for 1990–91.
`ELE-STR-CROWN-VICTORIA-1ST/2ND-GEN-EN53/EN114`, `ELE-STR-GRAND-MARQUIS-1ST/2ND-GEN-EN53/EN114`,
`ELE-STR-TOWN-CAR-2ND/3RD-GEN-FN36/FN145`.

### Panther alternator — 9
- **1995–97 (130A 3G, Lester 7776, OE F6PZ-10346-EARM1 / F6AU-10300-AB):** Crown Victoria +
  Grand Marquis flipped; Town Car flipped as its own 1996–97 band. Sources: Premier Gear
  PG-7776 (GM 95–97, TC 96–97, CV 95–99); TYC 2-07776 (CV 95–99 4.6L, 130A); Go-Parts
  2-07776 (CV 96–97, 130A). Town Car 1995 NOT confirmed — noted on the entries.
- **1998–02 (135A 6G optional, Lester 7795, OE F8AU-10300-AB/AC/AD, F8AZ-10346-AB):** all
  three makes. Sources: TYC 2-07795 (GM 98–02, 135A); PartsGeek APALT458 (CV 99–00,
  GM 99–02); Maniac Electric 6G rotor application (Ford 98–10 / Lincoln 98–11 / Mercury
  98–08). Caveat noted: base 130A unit is a different Lester number — match amperage by VIN.
- **2003–11 (135A 6G, Lester 8315/8472, OE 5W1T-10300-AB / 6W1Z-10346-AA, Motorcraft
  GL-534):** all three makes. Sources: DB Electrical 400-14055 (CV 03, TC 03–05, GM 03);
  PartsGeek APALT587 (GM 05–08, CV 03–08, TC 03–11, 135A); TYC 2-08472 (CV 06–08, 135A 6G).
  Caveat noted: Grand Marquis 2003–05 standard is the 130A 4G unit (TYC 2-08313,
  OE 3W1Z-10V346-AA, Lester 8313) — the 135A 6G bolts on per DB 400-14055; match amperage.

### Panther radiator + fan set — 6
- **2003–05:** all three makes. Radiator shared 1998–2005 (eBay radiator listing CV/TC/GM
  1998–2005; accio cooling radiator listing, same range); fan TYC 621290 fits CV/TC/GM
  2003–05 (plus Marauder 03–04), OE fan **3W1Z-8C607-BD**, Dorman 620-120.
- **2006–11:** all three makes. Radiator Sherman 99461 ("CROWN VICTORIA/GRAND MARQUIS/
  MARAUDER/TOWNCAR 06-11") + eBay aluminium radiator 2006–11 (OE **6W1Z8005AA / 8W7Z8005A**,
  Spectra CU2852); fan Brock kit 06–11 CV/TC/GM + Dorman 620-119 (replaces OE
  **8W1Z8C607C**).

### Panther exhaust, manifold-back — 2
**2003–11 Crown Victoria + Grand Marquis only.** BRExhaust 106-0618 direct-fit kit
("designed to fit the 2003–2011 Ford Crown Victoria 4.6L & 2003–2011 Mercury Grand Marquis
4.6L", interchanges OE 3W7Z-5230-BA etc.); efcmediait CVPI exhaust page ("a crown victoria
exhaust of the same year will fit on a grand marquis of the same year"). Town Car donor
removed — see Corrections.

### Taurus / Sable alternator — 6
Split by engine/year; Continental donor removed (see Corrections).
- **3.0L OHV 2000–01 (105A, OE YF1Z-10346-FA / YF1U-10300-FA):** Taurus + Sable. Sources: DB
  Electrical 400-14053 (Taurus + Sable 00–01 OHV); TYC 2-08263 (00–01 Taurus/Sable OHV,
  YF1Z-10V346-FA).
- **3.0L OHV 2002–06 Taurus / 2002–05 Sable (110A, OE 3F1Z-10346-AB / 2F1Z-10346-DA):**
  Sources: DB Electrical 400-14059 (Taurus 02–06, Sable 02–05 OHV); TYC 2-08268
  (02–06 Taurus/Sable OHV, 3F1Z-10346-AB).
- **3.0L Duratec DOHC 2002–05 (130A, OE 2F1Z-10346-BA / 2F1U-10300-BA/BB):** Taurus + Sable.
  Sources: DB Electrical 400-14063 (Taurus/Sable DOHC 02–05); OEG Parts listing (Taurus VIN S
  + Sable VIN S 2002–2005, 2F1Z-10346-BA).

### Explorer / Mountaineer alternator — 8
Split by engine/year; Aviator removed from the 4.6 entries (see Corrections).
- **4.0L SOHC, Explorer 2nd gen 1997–2001 / Mountaineer 1st gen 1998–2001 (OE 1L2Z-10346-AB,
  Lester 7787):** Sources: TYC 2-07787 (Explorer 97–03 4.0L); WAI 102240 (Explorer 4.0
  1997–2002 + Mountaineer 4.0 1998–2004, incl. 1L2Z-10346-AB).
- **4.0L SOHC 2002–03, Explorer 3rd gen / Mountaineer 2nd gen (OE 1L2Z-10346-AB):** same two
  sources.
- **4.0L SOHC 2004–05, Explorer 3rd gen / Mountaineer 2nd gen (OE 6L2Z-10346-BA):** Sources:
  TYC 2-08519 (Explorer 04–08 4.0L); PartsGeek APALT607 (Explorer 04–08 + Mountaineer 04–08
  4.0L, 130A).
- **4.0L SOHC 2006–08, Explorer 4th gen / Mountaineer 3rd gen (OE 6L2Z-10346-BA):** same two
  sources.

## Split — 23 entries → 58

| Family | Was | Now |
|---|---|---|
| Panther alternator, CV/GM 1st gen | 1 each (1992–97) | 1992–94 (unc) / 1995–97 (verified) |
| Panther alternator, TC 2nd gen | 1 (1990–97) | 1990–95 (unc) / 1996–97 (verified) |
| Panther alternator, CV/GM/TC 2nd gen | 1 each (1998–2011) | 1998–02 (verified) / 2003–11 (verified) |
| Panther cooling, CV/GM/TC 2nd gen | 1 each (1998–2011) | 1998–02 (unc) / 2003–05 (verified) / 2006–11 (verified) |
| Panther exhaust, CV/GM 1st gen | 1 each (1992–97) | 1992–94 (unc) / 1995–97 (unc) |
| Panther exhaust, TC 2nd gen | 1 (1990–97) | 1990–94 (unc) / 1995–97 (unc) |
| Panther exhaust, CV/GM/TC 2nd gen | 1 each (1998–2011) | 1998–02 (unc) / 2003–11 (CV+GM verified, TC unc, donors out) |
| Taurus/Sable alternator, D186 | 1 each (2000–07 / 2000–05) | OHV 00–01 (verified) / OHV 02–06/05 (verified) / DOHC 00–01 (unc) / DOHC 02–05 (verified) |
| Explorer alternator, UN105 | 1 (1995–2001) | 4.0 OHV 95–00 (unc) / 4.0 SOHC 97–01 (verified) / 5.0 96–01 (unc) |
| Mountaineer alternator, UN105 | 1 (1997–2001) | 4.0 SOHC 98–01 (verified) / 5.0 97–01 (unc) — no OHV entry: Mountaineer never offered the 4.0 OHV |
| Explorer/Mountaineer alternator, U152 | 1 each (2002–05) | 4.0 02–03 (verified) / 4.0 04–05 (verified) / 4.6 2V 02–05 (unc) |
| Explorer/Mountaineer alternator, U251 | 1 each (2006–10) | 4.0 06–08 (verified) / 4.0 09–10 (unc) / 4.6 3V 06–10 (unc) |

New split entries use suffixed partCodes (e.g. `ELE-ALT-CROWN-VICTORIA-2ND-GEN-EN114-1998-2002`,
`ELE-ALT-TAURUS-4TH-GEN-D186-OHV-2002-2006`) and year/engine-banded fitsVehicles and
donorVehicles strings, following the existing brake-split precedent. No duplicate partCodes;
all split children's donor strings match an existing fitsVehicles string in the three files.

## Corrected — donor removals (17 entries changed in place, plus removals inside splits)

1. **Lincoln Continental 10th gen (FN9) is NOT a Taurus/Sable alternator donor — 4 entries**
   (`ELE-ALT-TAURUS-2ND/3RD-GEN-DN5`, `ELE-ALT-SABLE-2ND/3RD-GEN-DN5`; also removed from the
   four Taurus/Sable D186 split children). The Continental alternator is the 4.6L DOHC unit
   **OE F80Z-10346-CA** (TYC 2-07773: "95-02 LN CNTAL / 03-04 LN AVTOR 4.6L V8"), versus the
   Taurus/Sable 3.0L units (YF1Z / 2F1Z / 3F1Z family). Continental 9th gen (3.8L) donor left
   in place on the 1st/2nd-gen entries — not proven either way, noted on the entries.
   The same wrong-donor concern likely applies to the Taurus/Sable starter/radiator/exhaust
   entries, but proof is only solid for the alternator, so those were left unchanged.
2. **Explorer 5th gen (U502) is NOT a Ranger 4th-gen donor — 4 entries**
   (`COO-`, `ELE-ALT-`, `ELE-STR-`, `EXH-RANGER-4TH-GEN-NORTH-AMERICA`). No shared engine
   (Ranger 4th: 2.3/2.5/3.0/4.0; Explorer 5th: 2.0/2.3 EcoBoost, 3.5 V6/EcoBoost) and
   different platforms. Note added to the alternator entry: the Ranger 4.0 SOHC alternator is
   **OE 1L5Z-10346-BA** (TYC 2-08258), not the Explorer 4.0 unit **1L2Z-10346-AB**
   (TYC 2-07787) — the remaining Explorer 2nd/3rd/4th-gen donors are unverified, verify by
   part number. (The two Ranger Suspension entries still list Explorer 5th gen — out of
   scope for this pass, not touched.)
3. **Explorer 4th gen (U251) is NOT a Flex / MKT donor — 8 entries**
   (`COO-`, `ELE-ALT-`, `ELE-STR-`, `EXH-FLEX-1ST-GEN-D4` and `...-MKT-1ST-GEN-D4`). The U251
   never had the 3.5L Cyclone (4.0 V6 / 4.6 V8 only); Flex/MKT 3.5L alternator is
   **OE 8G1Z-10346-A** versus the Explorer 4.0 alternator **6L2Z-10346-BA** (TYC 2-08519).
   Different engines and platforms (D4 vs U251). Taurus 5th/6th gen, Explorer 5th gen and
   Flex↔MKT donors kept (3.5L shared).
4. **Aviator 4.6 DOHC alternator donors wrong — 3 entries.** Aviator 1st-gen alternator entry
   lost its Explorer 3rd-gen + Mountaineer 2nd-gen donors (like-for-like only now); the
   Explorer/Mountaineer U152 4.6 2V split entries lost Aviator as a donor. The Aviator 4.6
   DOHC alternator is **OE F80Z-10346-CA** (TYC 2-07773 lists it for Continental 1995–2002
   and Aviator 2003–04 only). The same TYC listing shows the F80Z unit is shared with the
   Continental 10th gen, but that is a single source — NOT added as a donor.
5. **Town Car is NOT a manifold-back exhaust donor for Crown Victoria / Grand Marquis — 1 entry
   corrected in place, 2 more via split.** Town Car 3rd-gen 2003–11 exhaust entry lost its
   CV/GM donors (like-for-like only); CV/GM 2003–11 exhaust entries lost Town Car. The Town
   Car has its own kit (**BRExhaust 106-0841**, 2003–2011, per the BRExhaust June 2024
   catalogue) and a longer wheelbase; the CV/GM kit is BRExhaust 106-0618. The efcmediait
   CVPI exhaust page states the same ("a crown victoria exhaust of the same year will fit on
   a grand marquis of the same year. but a crown victoria exhaust components will not fit on
   a towncar or vice versa").

## Still uncertain — and why

- **Body (292) + Interior (146) = 438 entries:** no donors at all (like-for-like only) — no
  interchange claim exists to verify. Flipping them would be meaningless (same conclusion as
  the Ford full-verification report). Stay uncertain.
- **Panther alternator 1992–94 (CV/GM) and 1990–95 (TC):** 95A vs 130A listings conflict
  (Motorcity Reman: 95A, OE F1VU-10300-BB); Town Car 1995 unconfirmed in any source.
- **Panther cooling 1998–02 (3 entries):** radiator core shared 1998–2005, but the fan
  connector changed 04/08/2000 (Ford TSB 03-2-6); fan OE 1W7Z-8C607-AA is the late-2000–02
  unit; SSM 15893 fan resistor 2W7Z-9A819-AA covers 2000–02. The lumped fan set cannot be
  verified as one part.
- **Panther cooling 1st gen (3 entries):** single source only (oemusedautoparts 1995–97 Town
  Car radiator fitting CV/GM 95–97) — noted on the entries, not verified.
- **Panther exhaust 1998–02 (3 entries): DISPUTED.** BRExhaust 106-0637 is titled
  "DIRECT-FIT EXHAUST SYSTEM - 98-02 CROWN VICTORIA/TOWN CAR/GRAND MARQUIS 4.6L", directly
  contradicting the efcmediait CVPI page (Town Car exhaust does not fit CV/GM). Per project
  rule (L4), conflicting sources are recorded, not resolved by vote.
- **Panther exhaust 1st gen (6 entries):** CV↔GM same-year interchange per efcmediait, but
  the Town Car donor is disputed by the same source and no Town Car-specific kit number was
  sourced for 1992–97.
- **Panther exhaust Town Car 2003–11 (1 entry):** like-for-like only after the donor removal;
  its own kit (BRExhaust 106-0841) was not cross-checked against a second source.
- **Taurus/Sable alternator Duratec DOHC 2000–01 (2 entries):** single source only
  (RAREELECTRICAL 7780HA-Z8, OE YF1Z-10346-E).
- **Taurus/Sable alternator, all other generations (1st/2nd/3rd/5th/6th gen):** no second
  source found for the shared part numbers (5th gen 3.5L: PHILTOP 11273N lists Sable 08–09
  in the 3.5L family, but a second source for the shared 8G1Z-10346-A number was not
  established for Taurus/Sable specifically).
- **Explorer/Mountaineer alternator — remaining bands:** 4.0 OHV (Explorer only; OE
  F6UZ-10346-VA / TYC 2-07750, Explorer-only listings, no Mountaineer cross); 5.0 V8 (WAI
  102240 regulator application + one weak OE listing F77Z-10346-AB — not enough); 4.6 2V
  (U152) and 4.6 3V (U251) (no OE number sourced); 4.0 2009–10 (sources for 6L2Z-10346-BA
  confirm 2004–08 only; same engine continued, likely carries over — verify by part number).
- **Aviator 1st-gen alternator:** like-for-like only after the donor correction; the
  Continental 10th-gen share (F80Z-10346-CA, TYC 2-07773) is a single source.
- **Everything else in Electrical / Cooling / Exhaust not listed above** — Escape/Mariner
  (3.0 alternator: Escape 2001–04 is 1L8Z-10346-CB/DA, 110A; Mariner 2005–07 is
  5L8Z-10346-KA / 6L8T-10300-AB, 130A — the file's Escape entry lumps both bands and its
  Mariner donor does not cover 2001–04), Fusion/Milan/MKZ (3.0 alternator 6E5Z-10346-BA:
  TYC 2-11173 + Go-Parts guide are Fusion-only, no Milan/MKZ cross found; 2.5L unit
  8S4Z-10346-A single source), Edge/MKX/Flex/MKT/Taurus 3.5L alternator (8G1Z-10346-A:
  PHILTOP 11273N + accio supplier listings agree on the number and vehicle set, but both
  are marketplace listings and the 3.5/3.7 boundaries are unresolved — not flipped),
  Focus/C-Max/Kuga, F-150/Expedition (entries lump many engines; a flip needs engine
  scoping), Ranger 5th/6th gen, Tracer/EU Escort (different engines, OE numbers not
  sourced), and all remaining body/interior/electrical/cooling/exhaust entries: lumped by
  engine, single-sourced, or no part number found. All stay `uncertain: true`.

## Validation
- `node --check` passes on all three files. `window.FORD_PARTS` / `window.LINCOLN_PARTS` /
  `window.MERCURY_PARTS` export blocks intact as the last lines.
- No duplicate partCodes. Header comments byte-identical. Only the 49 intended entries
  changed (26 modified in place + 23 replaced by 58 split children); every other entry
  byte-identical to before.
- All split children's donor strings match an existing fitsVehicles string in the three files.
- No Suspension, Brake, Wheel, Engine or Transmission entries touched. Marauder untouched
  (no parts entries). Sable 3.8 V6 engine entry not added (separate worker).

## Sources (all public)
Motorcity Reman (motorcityreman.com); Powermaster 9183; AEagle AECST105XLX; DB Electrical
(400-14053/400-14055/400-14059/400-14063/410-14032); TYC alternator catalogue
(wordwideparts.com, TYC-Alt-and-St2.pdf: 2-07776/2-07787/2-07795/2-08263/2-08268/2-08472/
2-08519); Premier Gear PG-7776; Go-Parts alternator guides (2-07768/2-07776); PartsGeek
(APALT458/APALT587/APALT607); WAI 102240; OEG Parts (Taurus/Sable VIN S); RAREELECTRICAL
7780HA-Z8; Maniac Electric 6G rotor page; BRExhaust kits 106-0618/106-0637/106-0841 and June
2024 catalogue; efcmediait.com CVPI exhaust page; Sherman Parts 99461; TYC 621290 fan
assembly; Dorman 620-119/620-120; Brock fan kit; cvpi.club (TSB 03-2-6, SSM 15893); PHILTOP
11273N; accio.com supplier listings; eBay Panther radiator listings.
