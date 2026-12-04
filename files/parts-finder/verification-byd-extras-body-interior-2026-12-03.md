# Verification — BYD/SAIC/Geely + popular extras, Body / Interior / Electrical / Cooling / Exhaust

**Date:** 2026-12-03
**Worker:** open-list item 2 (body/interior/electrical/cooling/exhaust)
**Scope:** `byd-saic-geely-parts.js`, `nissan-parts.js`, `infiniti-parts.js`, `mazda-parts.js`, `subaru-parts.js`, `mitsubishi-parts.js` — Body, Interior, Electrical, Cooling, Exhaust only. No Suspension/Brake/Wheel/Engine/Transmission entries touched.
**Method:** shared OEM part numbers from 2+ independent public sources (parts catalogues, aftermarket fitment listings with OE cross-references, manufacturer/dealer-style fitment data). No dealer EPC access. Flip to verified only on 2+ sources agreeing on the OE number and the vehicle set.

## Counts (recounted from the files with Python, both `partName:` styles / `"boltOn":true` variants — all 6 files use one JSON style and the parse counts match the raw brace-line counts exactly)

| File | In-scope entries before | Uncertain bolt-on before | In-scope entries after | Verified in-scope after | Uncertain bolt-on after |
|---|---|---|---|---|---|
| byd-saic-geely-parts.js | 360 | 360 | 360 | 0 | 360 |
| nissan-parts.js | 157 | 157 | 159 | 2 | 157 |
| infiniti-parts.js | 62 | 62 | 66 | 2 | 64 |
| mazda-parts.js | 172 | 172 | 175 | 3 | 172 |
| subaru-parts.js | 132 | 126 | 135 | 6 (pre-existing) | 129 |
| mitsubishi-parts.js | 92 | 68 | 92 | 24 (pre-existing) | 68 |
| **Total** | **975** | **945** | **987** | **37 (7 new)** | **950** |

- **Entries checked:** 945 uncertain bolt-on entries in scope (all 64 with donor claims reviewed individually; the 881 like-for-like single-vehicle entries reviewed as a class — no cross-vehicle claim, no OE number in the entry, nothing verifiable as interchange).
- **Flipped to verified:** 7 (all new split entries; see below).
- **Split:** 10 entries → 22 entries (net +12 entries: 7 verified + 5 uncertain remainders/starters + 3 Subaru gen-2 entries).
- **Corrected (no flip):** 27 entries.
- **Still uncertain:** 950 in-scope bolt-on entries.

## Flipped to verified (7)

All are splits of lumped engine-family entries into a narrow, OE-proven subset plus an uncertain remainder.

1. **Nissan ELC-VQ35-L-110A — Longitudinal VQ35DE alternator (110A)** — fits 350Z Z33 2003-2006, Pathfinder R50 VQ35DE 2001-2004; donors G35 V35 2003-2006, FX35 S50 2003-2008. OE Nissan **23100-CD010** (supersedes 23100-CD000) / **23100-AM610**, 110A. Sources: DB Electrical 400-48156 manual; Bunnings Trade MTA11014; Amazon PHILTOP 11052N — all three list the same OE numbers for this set.
2. **Infiniti ELC-VQ35-L-110A** — mirror of (1): fits G35 2003-2006, FX35 2003-2008; donors 350Z 2003-2006, Pathfinder R50 2001-2004. Same OE/sources. Alternator only — starter split out as uncertain ELC-VQ35-L-START.
3. **Nissan ELC-VQ35-T-A33 — Transverse VQ35DE alternator (110A, A33/Z50)** — fits Maxima A33 2000-2003, Murano Z50 2003-2007; donors I30/I35 A33 1996-2004. OE Nissan **23100-2Y900**, 110A. Sources: Spareto MEAT & DORIA 5520456; Spareto AS-PL A2008; eBay 13826 — all list OE 23100-2Y900 for Maxima/Murano/I30.
4. **Infiniti ELC-VQ35-T-A33** — mirror of (3): fits I30/I35 A33 1996-2004; donors Maxima A33 2000-2003, Murano Z50 2003-2007. Same OE/sources. Alternator only — starter split out as uncertain ELC-VQ35-T-START.
5. **Mazda ELEC-ALT-TRIB-30 — Alternator, Tribute EP 3.0 V6 2001-2004** — fits Tribute EP; donors Escape CD2 2001-2004 3.0. OE Ford **1L8Z-10346-CB** / **1L8U-10300-CD**, Mazda **AJ03-18-300A/B**, 110A. Sources: DB Electrical 400-14103; Alibaba/Kava listing with the same OE numbers.
6. **Mazda ELEC-START-BS-30 — Starter motor, B-Series UN 3.0 V6** — fits B-Series UN (B3000 to 2008); donors Ranger 3.0 to 2008. OE Ford **3L5Z-11002-AA** / **3L54-11000-AA**, Mazda **1F60-18-400** / **ZZP0-18-400**, Ford PMGR 10-tooth. Sources: Motor City Reman; Maniac Electric Motors — both list the same Ford+Mazda numbers for B3000 1998-2008 + Ranger 3.0 1998-2008.
7. **Mazda COOL-RAD-TRIB-30 — Radiator, Tribute EP 3.0 V6 AT 2001-2007** — fits Tribute EP 2001-2006 3.0 AT; donors Escape 2001-2007 3.0 AT. OE Ford **YL8Z-8005-KB** / **YL8Z-8005-LB**, Mazda **AJ03-15-200**. Sources: Alibaba radiator listing (OE numbers + Escape/Tribute fitment); oemusedautoparts1 OEM radiator (Tribute 2001-2006 3.0 AT + Escape 2001-2007 3.0 AT).

## Split (10 entries → 22)

- Nissan ELC-VQ35-T → verified A33/Z50 alternator + uncertain later-generations remainder (Altima L31-L33, Maxima A34-A36, Murano Z51/Z52, Quest, Pathfinder R52, JX35/QX60 — alternators differ by generation).
- Nissan ELC-VQ35-L → verified 110A alternator + uncertain VQ35HR/M35/M45 remainder (2007-08 350Z/G35, M35 = 23100-EG010 150A, M45 = VK45DE).
- Infiniti ELC-VQ35-L → verified alternator + uncertain starter + uncertain VQ35HR/M35/M45 remainder.
- Infiniti ELC-VQ35-T → verified alternator + uncertain starter + uncertain later-generations remainder.
- Mazda ELEC-ALT-TRIB / ELEC-START-BS / COOL-RAD-TRIB → verified 3.0 V6 subsets + uncertain remainders for other engines/years.
- Subaru BODY-HL-BRZ / BODY-TL-BRZ / BODY-BUMP-F-BRZ → gen-1 ZC6 and gen-2 ZD8 entries (gen-2 parts are a different design, not interchangeable with gen 1). All still uncertain — see below.

## Corrected (27 entries, still uncertain unless noted)

### Wrong engine in the set — M37/M56 mix-up (Nissan/Infiniti Y51 label)
The shared vehicle string "Infiniti M37 / M56 / Q70 2nd gen (Y51)" was used in both VQ37VHR and VK56 sets. M37 is VQ37VHR; M56 is VK56VD. Fixed in all in-scope entries:
- **VQ37VHR sets — M56 removed:** Nissan ELC-VQ37 (donors), Infiniti ELC-VQ37, COO-VQ37, EXH-VQ37 (fits now "M37 / Q70 3.7").
- **VK56 sets — M37 removed:** Infiniti ELC-VK56, COO-VK56, EXH-VK56 (fits now "M56 / Q70 5.6").
- Note: the same "M37 / M56 / Q70" string also appears in Engine/Transmission/Wheels entries (ENG-VQ37VHR, ENG-VK56VD, TRN-RE7R01A, WHL-5X1143-CARS) — **out of scope for this pass, not touched**; the Engine/Transmission workers should fix those the same way.

### Wrong donors — front-end sets that are brand-specific, not interchangeable
- **Infiniti BDY-QX56-JA60, BDY-QX80-Z62, BDY-QX80-Z63** — Armada donors removed. QX80 has an Infiniti-specific front fascia and LED headlights vs the Armada (CarGurus + Unhaggle comparisons: QX80 LED projector vs Armada halogen/complex-surface units, different grilles/bumpers). Z63: 2025 QX80 stacked-headlight front end is distinct from Armada Y63 (CarGurus 2025 comparison).
- **Infiniti BDY-QX60-L50, BDY-QX60-L51** — Pathfinder donors removed. QX60 has an Infiniti-specific origami grille, piano-key LED headlights and front bumper (autoevolution + Atlantic Infiniti comparisons).
- **Subaru BODY-BUMP-F-BRZ** — 86/GR86 donors removed; the entry's own note already said the 86 bumper is a different shape and NOT a confirmed bolt-on.
- **Mitsubishi BDY-ECL2G-HL / -TL / -FB** — Eagle Talon donors removed; the entries' own notes said Talon lights/bumper differ in shape.
- **Mitsubishi BDY-3000GT-HL / -FB** — Dodge Stealth donors removed; the entries' own notes said Stealth headlight covers/bumper differ in shape.
- **Infiniti BDY-I30I35, BDY-QX4** — donors kept (same Cefiro/R50 platform) but notes corrected: bumper cover and grille are brand-specific, do not cross the set as a whole; headlight housings not confirmed by part number.

### Wrong years
- **Nissan COO-VQ35-L, EXH-VQ35-L; Infiniti COO-VQ35-L, EXH-VQ35-L** — Pathfinder R50 fits corrected 1996-2004 → **2001-2004**: R50 was VG33E 1996-2000, VQ35DE only from 2001. (Also corrected inside the new verified ELC-VQ35-L-110A entries.)

### Notes strengthened (leads recorded, not verified)
- Nissan/Infiniti ELC-VK56: early VK56DE alternator lead OE **23100-8S100** (130A, Armada 2004-2006 / QX56 2004-2009) — one source only, not verified; VD alternators (23100-1LA1A family) differ.
- Nissan/Infiniti ELC-VQ37: VQ37VHR alternator lead OE **23100-JK01A** (150A) — single clean source only, not verified; some listings also attach it to the VQ35HR FX35 2009-2011.
- Mitsubishi CLG-4G63T-WP: DSM 4G63 water-pump OE **MD326059 / MD129355** covers Eclipse 1991-1992 / Galant VR-4 only — Evo IV-IX pumps are a different part; do not cross DSM and Evo.
- Mitsubishi ELC-4G63T-COIL / CLG-4G63T-TH: DSM and Evo coils/thermostats not confirmed shared.
- Subaru BODY-HL-BRZ (gen 1): aftermarket assemblies list one housing fitting FR-S 2013-2016, 86 ZN6 2012-2020, BRZ ZC6 2013-2020 (AlphaRex LUXX, VLAND), but OEM housings carry different Subaru vs Toyota part numbers and DRL/indicator internals differ by year/market — no shared OE number established, so **not verified**.

## Still uncertain — 950 entries, and why

- **BYD/SAIC/Geely — all 360.** Template-generated: 6 identical part types per vehicle (headlight, bumper, seat, ECU, radiator, silencer), single-vehicle fits, no donors, no OE numbers anywhere. English-language OE sources are effectively absent; one supplier catalogue (Trustar) lists BYD F3 headlights as F3-4121100/F3-4121200 and L3 headlights as L3-4121010/L3-4121020 — different numbers, i.e. evidence *against* F3/L3 headlight sharing, from a single wholesale source, so nothing was changed in the file. Correct outcome: all stay uncertain.
- **Nissan/Infiniti radiators, exhaust manifolds, KR20/VR30/VR35 sets, VK56 sets, VQ37 sets** — lumped across generations/engines with no second clean OE source; DE vs VD, VQ35DE vs VQ35HR/VQ37 splits are unproven at part-number level. The verified alternator splits prove the pattern: the lumped entries were wrong as single entries, and the same generation-splitting is still needed for radiators/manifolds.
- **Mazda Tribute bumper/dash/seats, B-Series bumper/seats** — same-car twins, but bumper covers, grilles, headlight housings and trim are badge-specific (ToolSource Ford/Mazda twins guide); no OE numbers established. Left uncertain.
- **Subaru BRZ/86 headlights/taillights** — physically interchangeable per aftermarket fitment, but Subaru and Toyota use different OE numbering so there is no *shared* OE number to verify against; left uncertain with the evidence recorded in the notes.
- **Mitsubishi 4G63T coil/water pump/thermostat, 6G7 alternator/water pump/manifold** — lumped across DSM + Evo (4G63T) and across 1990-2021 V6 cars (6G7); variants differ, no second clean OE source.
- **All remaining like-for-like single-vehicle entries** (headlights, bumpers, seats, ECUs, radiators, silencers with no donor claim) — nothing to verify as interchange; they stay uncertain with their VIN/part-number notes, as the project convention requires.

## Verification
- `node --check` passes on all 6 files (including the untouched BYD file).
- `window.*` export line is the last line of every edited file (checked).
- Recounts done in Python from the files (parse counts match raw entry-line counts: 955/394/155/365/338/271).
- No partCode duplicates; no entries removed; only the partCodes listed above changed; no Suspension/Brake/Wheel/Engine/Transmission entries touched; no files outside the assigned list touched.
- Local commit: see coordinator report (commit hash in the handoff message, not in this file).

## Open items for other workers / follow-ups
- Same "M37 / M56 / Q70" string in Engine/Transmission/Wheels entries (Nissan ENG-VQ37VHR, ENG-VK56VD, TRN-RE7R01A; Infiniti ENG-VQ37VHR, ENG-VK56VD, TRN-RE7R01A) needs the same M37/M56 split — out of scope here.
- Radiator/manifold generation splits for Nissan/Infiniti VQ35/VQ37/VK56 sets are the natural next pass; OE leads recorded in the entry notes (23100-8S100, 23100-JK01A).
- BYD F3 vs L3 headlight numbers differ per Trustar (F3-4121100 vs L3-4121010) — if a second source confirms, the F3/G3/L3 platform-sharing notes could be hardened; not enough for a file change now.
