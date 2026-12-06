# Specs enrichment slice 8 — Stellantis (2026-12-06)

## What was done

All **219 Stellantis vehicles** now carry `specs` objects (schema D11, hybrid hp = combined system output, pilot convention). Local commit `8ce0c45` — 1 file, 220 insertions / 219 deletions (219 changed entry lines + 1 header line).

- `stellantis-vehicles.js` — 219 vehicles (Jeep 20, Ram 13, Dodge 24, Chrysler 21, Peugeot 28, Citroën 22, Opel 38, Fiat 26, Alfa Romeo 12, DS 6, Lancia 6, Maserati 3)

No parts entries touched. Entry counts unchanged.

**Fields added:** 974 engine rows (749 verified / 225 uncertain), 541 transmission rows applied (557 in patches; 519 rewritten to the pilot "<generic> <real>" style, 12 rescued as alias rows, 16 dropped as genuine entry gaps), wheels on all 219, suspension on all 219, brakes on 165, ride height on 34. Sources arrays on all 219.

Per-group counts (engine rows / transmission rows applied): Jeep/Ram 182/127, Dodge/Chrysler 130/89, Peugeot/DS/Lancia 182/98, Citroën 96/51, Opel 197/96, Fiat/Alfa/Maserati 187/96.

## Verification (all passed)

- `node --check` passes on the edited file and on the staged copy.
- Deterministic array-parse recount (vm load of the file): 219 entries, all with `specs`; 974 engine rows (225 uncertain — exact match to worker reports: 23+22+22+29+15+114); 541 transmission rows (155 uncertain); wheels 219; suspension 219; brakes 165; ride height 34; sources 219.
- Diff vs pre-edit backup: exactly 220 insertions / 219 deletions — no other changes. Backup sha256 == file at git HEAD before applying.
- Hybrid rows: 45 total; 33 carry "System" in the note (full hybrids/PHEVs, combined system output); the other 12 are 48V mild hybrids recorded at engine output with a "mild hybrid" note (slice-5 precedent). 7 engine rows have no torqueNm — all PHEV system rows where no single system torque figure is published.
- Spot checks: Wrangler YJ 2.5 AMC 121/130 hp rows; 3.6 Pentastar per-vehicle tunes (Challenger 305 / Charger+300 292 / Durango 290 / Pacifica 287 hp); TRX 702 hp.

## Coordinator fixes at apply time

1. **Alias rescues (12 transmission rows):** the first apply run dropped 28 rows. 12 were gearboxes the entry lists under a different name, not missing gearboxes: Citroën ETG piloted manuals (C551A, ETG5 ×2 → "5ETG …"), Opel Easytronic (F13/F17 MTA ×7 → "5Easytronic …"), Alfa 166 ZF 5HP19 (→ "5Sportronic 5HP19"), Chrysler Pacifica Si-EVT (→ "eCVT Si-EVT (eFlite)"). Patch codes rewritten to the pilot "<entry label> <real code>" form, file restored from backup (verified == git HEAD), re-ran clean. Drops fell 28 → 16.
2. **Mild-hybrid warnings (12):** apply script warns that 48V mild-hybrid rows lack "System" in the note — expected; the slice-5 convention is engine output + "mild hybrid" note, and all 12 notes say exactly that. No action.
3. **Missing-torque warnings (7):** PHEV system rows (Compass/Renegade 4xe, Pacifica Hybrid, Tonale PHEV, Astra L EB2LTEDH2) omit torqueNm — no single system torque figure is published. Rows keep hp + note. No action.

## Transmission rows dropped (16, all genuine entry gaps — flagged as entry corrections)

- Jeep XJ: 30RH 3AT (entry lists 5MT/4AT) · WK2: 65RFE 6AT (entry lists 5AT/8AT) · Compass MK: 6F24 6AT · Compass MP: C725 7DCT · Renegade BU: C725 7DCT · Patriot MK: 6F24 6AT
- Ram 1500 BR: NV5600 6MT · Ram 2500/3500 DR: NV4500 5MT · Dakota AN: A998 3AT · ProMaster: M40 9AT (entry lists 6AT only)
- Challenger LC: 42RLE 4AT · Durango WD: 65RFE 6AT · Caravan RS: A670 3AT · Caliber PM: DMT6 6DCT
- Peugeot 307 T5: ML6 6MT · Citroën C3 CC21: MB6 6MT (entry lists 5MT/6DCT)

## Specs left unlisted and why

- Brakes on 54/219 entries (no verified size — worst: Fiat/Alfa/Maserati 19, Opel 14, Citroën 12, Dodge/Chrysler 9). Ride height on only 34/219 (not in public spec sheets or trim-dependent — never guessed). Wheel offset omitted almost everywhere (trim-dependent).
- 7 engine rows have no torqueNm (PHEV system rows, see above). No engine row lacks hp.
- Nothing was invented; unlisted stays unlisted.

## Headline disputes (full lists in the 6 research reports)

- **Jeep/Ram:** ZJ 5.2 220 vs 225 hp; WK 6.1 SRT8 420 vs 425 hp; WJ 4.7 HO 265 vs 260 hp; JK 2.8 CRD 177 PS vs Wikipedia's 160 hp; KK 2.8 CRD torque 409–460 Nm range; Ram HD 6.4 2025+ 405 hp single-sourced; KL 2.2 facelift displacement 2174 vs 2184cc. TRX 702 hp confirmed (2027 TRX 777 hp is out of scope). Six new brake sizes found (WJ rear 305, WK rear 320, Ram BR/HD rear drums, Dakota 1st-gen front 289, Dakota 2nd-gen rear drum 279) live only in the patch — consider adding to jeep-ram-parts.js.
- **Dodge/Chrysler:** LX 2.7 178 vs 190 hp; DN 5.9 245 vs 250 hp; HB 4.7 230 vs 235 hp; Viper SR I torque 450 vs 465 lb-ft; LH 3.3 torque 181 vs 203 lb-ft; Concorde 2nd-gen 3.5 234 vs 253 hp; 300 LD VM diesel 239–241 hp. 3.6 Pentastar tunes span 283–305 hp across cars (per-vehicle rows).
- **Peugeot/DS/Lancia:** DS 4 B75 wheel PCD 4x108 vs 5x108 (facelift change); HYbrid4 combined torque 500 vs 450 Nm; 2.7 HDi torque 440 vs 330 Nm (owner's manual says 440); Ypsilon L21 Hybrid 100 vs 110 PS; DS 7 "1.6 PureTech" and "1.6 PHEV" both map to EP6FADTX (225 PS petrol vs 225 PS System hybrid) — correct per-label mapping, must not be de-duplicated by code.
- **Citroën:** Xantia 2.1 TD torque 235 vs 250 vs 255 Nm; C5 Aircross PureTech 180 torque 250 vs 300 Nm (300 rejected); DV4 1.4 HDi 68/160 vs 70/150; C5 1st 2.2 HDi 133 vs 136 hp. Hydropneumatic suspension recorded as such for Xantia and both C5 gens.
- **Opel:** Z18XE 170 vs 165 Nm; Z20LET 192 vs 200 PS; Frontera B 6VD1 195 Nm rejected as typo (used 290); Grandland 1 1.6T 180 vs 165 PS; EB2LTEDH2 vs EB2LTDH2 code spelling split. Gearbox codes are the weak point (47/96 transmission rows uncertain — single-sourced catalogue codes, flagged "verify by VIN").
- **Fiat/Alfa/Maserati:** Giulia/Stelvio 2.0 torque 330 vs 336 / 400 vs 408 Nm; Levante Trofeo V8 580 PS (EU) vs 590 hp SAE (NA); Tonale 2.0 Turbo 256 hp vs 260/272 PS by market; Tonale PHEV 280 PS (EU) vs 285 hp (NA); Maserati wheels 5x114.3/67.1 single-sourced. Gearbox codes weakest area (52/96 uncertain).

## Entry/part corrections flagged, NOT applied (see per-group reports for the full lists)

- **Jeep/Ram (21):** WS Wagoneer lists "3.6 Pentastar V6" — never offered; WL missing 2.0 Hurricane I6 (324 hp, 2026); Ram 1500 BR/DR list Cummins + V10 that were 2500/3500-only; DS 1500 and HD 5th-gen wrongly list 6MT (auto-only); missing: Dakota 2nd-gen 3.7 (2004), DR 1500 5.9 Magnum (2002–03), KJ 2.5 CRD, Compass MP 7-speed DCT, ProMaster diesel AMT, MK 6-speed auto, Renegade 1.6 E.torQ + 1.5 e-Hybrid; Dakota 1st-gen engine year splits.
- **Dodge/Chrysler (12):** 300M lists a 2.7 V6 — no factory 2.7 300M exists; missing gearboxes Durango WD 65RFE, Challenger 42RLE, Caliber DMT6, Caravan RS A670; 2009 Durango/Aspen Two-Mode Hybrid (399 hp System) exists but no hybrid engine listed; 200 UF yearEnd 2017 wrong (production ended Dec 2016); parts-file gaps: no wheel entry for Nitro or Pacifica CS; WHL-6X114.3-VIPER covers ZB/VX only, not SR I/II.
- **Peugeot/DS/Lancia:** 308 T7 / 3008 T84 / 5008 T87 / 508 W2 label "2.0" is the 2.0 HDi diesel, not a 2.0 petrol; 508 W2 RXH Hybrid4 has no engine label; 208 A9 ETG5/ETG6 AMT missing from transmissions; Partner B9's two 1.6 petrol labels are two different engines; 206 "1.4" splits TU3JP 75 + ET3J4 90 PS; Ypsilon LPG/CNG variants have no engine labels.
- **Citroën (10):** C3 4th gen transmissions say 5MT but PureTech 100 is 6MT; C3 Aircross 2nd gen lists only 6DCT but a 6MT exists; Berlingo B9 "2.0 HDi" — no 2.0 HDi found for B9 at all, likely a wrong label; C3 2nd and C4 2nd "1.4"/"1.6" labels span two engine families.
- **Opel (11):** Corsa C omits the 1.6; Corsa E note wrongly says OPC is "1.4 turbo (207 hp)" — it's the 1.6 B16LER; Zafira C lists a "2.0 Turbo" that never existed; Vivaro B lists "2.0 CDTI" — only the 1.6 R9M; Frontera A omits the 2.5 TDS; Vectra A omits F28 6MT; Vectra C omits CVT VT20E; Astra K omits 1.4T 145 CVT; Combo D "1.4 Turbo" is the CNG bi-fuel A14FC.
- **Fiat/Alfa/Maserati:** Stilo has a bogus "1.4" engine label (no such engine); Doblo 263 "1.6" petrol unconfirmed in the EU range; Alfa 156 missing "2.0 JTS" and Q-System "4AT"; Alfa 159 missing "1.7 TBi".

## Schema follow-ups (parent's call, D11 not changed here)

- Fuel enum has no LPG/CNG value — recorded as petrol with notes in this slice: Ram HD 5.7 CNG bi-fuel, Ypsilon 1.4 LPG / 1.2 LPG EcoChic / 0.9 TwinAir CNG, Multipla 1.6 BiPower CNG, Mokka A 1.4 LPG, Combo D 1.4 CNG. Same gap as slices 5 (CNG) and 6 (LPG). Recommend adding "lpg" and "cng" to the fuel enum.

## Files

- Consolidated report: specs-slice8-report-2026-12-06.md (this file)
- Per-group research reports: specs-slice8-jeep-ram-research.md, specs-slice8-dodge-chrysler-research.md, specs-slice8-peugeot-ds-lancia-research.md, specs-slice8-citroen-research.md, specs-slice8-opel-research.md, specs-slice8-fiat-alfa-maserati-research.md
- Apply script: .scratch/apply-specs-slice8.py (with the unquoted-keys + code-in-label fixes from slice 7); patch JSONs in .scratch/specs-slice8-*.json; backups in .scratch/backup/*.bak-specs-slice8 (match git HEAD).
- .project/TASKS.md appended with the slice-8 entry only (other tracks' uncommitted edits untouched).

## Next

Remaining rollout: 98 vehicles — Vauxhall (38) next, then BYD/SAIC/Geely (60). Vehicles specced after this slice: 1,433/1,531. Site totals unchanged by this push: 19,540 entries / 5,635 verified / 1,531 vehicles (no parts entries added or removed).
