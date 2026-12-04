# Verification — Toyota/Lexus Body, Interior, Electrical, Cooling, Exhaust (open-list item 2)

**Date:** 2026-12-03
**Scope:** `toyota-cars-parts.js`, `toyota-suvs-parts.js`, `toyota-trucks-vans-parts.js`, `lexus-parts.js` — Body, Interior, Electrical, Cooling, Exhaust entries only, `boltOn: true`, `uncertain: true`.
**Method:** shared OEM part numbers (Toyota/Lexus OE numbers, catalogue cross-references). Flipped to verified ONLY when 2+ independent public sources agree. No dealer EPC access; public sources only. Never invented a fitment or part number.

## Headline numbers (recount-verified from the files, Node parse — not estimates)

| File | Entries before → after | In-scope verified before → after | In-scope uncertain before → after |
|---|---|---|---|
| toyota-cars-parts.js | 452 → 462 | 15 → 21 | 194 → 198 |
| toyota-suvs-parts.js | 2,836 → 2,836 | 0 → 0 | 2,595 → 2,595 |
| toyota-trucks-vans-parts.js | 385 → 428 | 5 → 7 | 184 → 225 |
| lexus-parts.js | 550 → 665 | 0 → 2 | 243 → 356 |
| **Total** | **4,223 → 4,391 (+168)** | **20 → 30 (+10)** | **3,216 → 3,374** |

- **Entries checked:** 3,216 in-scope uncertain bolt-on entries (Body 934, Interior 668, Electrical 665, Cooling 538, Exhaust 411).
- **Flipped to verified:** 10.
- **Split:** 85 entries → 253 entries (net +168). Cars 8 → 18, trucks 27 → 70, Lexus 50 → 165.
- **Corrected:** 3 entries (see below).
- **Note-only corrections (stay uncertain):** 8 entries with conflicting/variant numbers now documented in their notes.
- **Still uncertain:** 3,374 in-scope entries — see "Why so many stay uncertain".

All four files pass `node --check`; `window.*` export lines intact (verified as last lines).

## Flipped to verified (10) — with OE numbers and sources

### Toyota cars (6)
1. **ELEC-COIL-1ZZFE** — Ignition coil, 1ZZ-FE. OE **90919-02240** (supersedes 90919-02239). Sources: Repco Corolla Fielder EPC (02239/02240 for 1ZZ-FE); Febest TCP-001 cross-reference. Note: early vs late coils resolve to the same service part 02240 — verify by VIN.
2. **ELEC-COIL-2ZRFE** — Ignition coil, 2ZR-FE. OE **90919-02252** (superseded by 90919-02258). Sources: Spareto Bremi 20443 (OE 02252/02258); eBay ERA 880334A (02252/02258 for 1ZR/2ZR/3ZR).
3. **ELEC-COIL-1NZFE** — Ignition coil, 1NZ-FE. OE **90919-02240** (supersedes 90919-02234). Sources: Repco Corolla Fielder EPC; Amazon UF316 (02240 for 1.5L Echo/Prius/Yaris/Scion xA/xB); Febest TCP-001.
4. **COOL-WP-1ZZFE** — Water pump, 1ZZ-FE. OE **16100-29415** (Aisin WPT-106) for 1ZZ/3ZZ/4ZZ. Sources: ToyoDIY 2003 Corolla EPC diagram (16100-29415, ZZE122); Febi/Kamoka cross-reference. Note: earlier 16100-29095/29175 cross to the same pump — verify by VIN on pre-2001 cars. (16100-29155 is the NZ-family pump, NOT 1ZZ — caught during research.)
5. **COOL-WP-1NZFE** — Water pump, 1NZ-FE. OE **16100-29155** (supersessions 29156/29157/29205/29206; Aisin WPT-111) for 1NZ/2NZ/1NZ-FXE. Sources: Magneti Marelli / eBay cross-reference; Alibaba 16100-29155 fitment.
6. **COOL-THERM-1ZZFE** — Thermostat, 1ZZ-FE. OE **90916-03046**, 82 °C. Sources: Repco Fielder EPC (03046 for 1ZZ-FE); Spareto MAHLE TX 110 82D; Gates TH39082G1. Note keeps "verify by VIN on Avensis T250".

### Toyota trucks/vans (2)
7. **COIL-2TR-1GR** — Ignition coil, 2TR-FE / 1GR-FE. OE **90919-02248** (Denso 099700-2530; superseded by 90919-02260). Sources: ToyotaPartsDeal 90919-02248 fitment (4Runner/Tacoma/Tundra 1GR/2TR/2UZ); Denso 099700-2530 catalogue (1GR/2TR); UsedToyotaParts coil guide (02248 for Hilux 2TR, Fortuner 2TR/1GR). **Also a correction — see below.**
8. **PUMP-1GR** — Water pump, 1GR-FE. OE **16100-39405 / 16100-39406** (Aisin WPT-802); later 1GR trucks use 16100-39545. Sources: go-parts Tacoma water-pump guide (OEM 09470/09471/39405/39406 for 2006–2016 Tacoma 1GR-FE); Amazon AULINK AW6037 (4Runner 2003–09, FJ 2007–09, Tacoma 2005–15, Tundra 2005–11 4.0L). **Also a correction — see below.**

### Lexus (2)
9. **ELE-COIL-MZ** — Ignition coil, 1MZ-FE / 3MZ-FE. OE **90919-02234** (DENSO DIC-0131). Sources: BestOBD2Picks Avalon guide (02234 for 2000–2004 3.0L 1MZ-FE; DENSO DIC-0131 1999–2005 1MZ); 1MZ-FE coil listings (RX300/ES300).
10. **CLG-TH-JZ → split, 2JZ/1UZ part verified** — Thermostat, 2JZ-GE / 1UZ-FE. OE **90916-03075**, 82 °C. Sources: Spareto EPS 1.880.399S (OE 03075; Lexus LS 1989–97, IS, ES, RX); Amazon JRSHOME 03075 fitment (LS400 1990–97, GS300 1993–2005, IS300 2001–05, SC300/400). The 3UZ-FE cars were split out as new uncertain entry **CLG-TH-JZ-3UZ** (SC UZZ40, LS UCF30) — 03075 NOT confirmed for 3UZ-FE. Celsior UCF20 donor stays on the verified entry only.

## Corrections (3)

1. **COIL-2TR-1GR** (trucks) — the entry note said "2TR and 1GR coils are NOT interchangeable". **Wrong.** OE 90919-02248 is the same coil for both engines (see sources above). Note rewritten; entry flipped to verified.
2. **PUMP-1GR** (trucks) — "Toyota Tacoma 3rd gen N240/N300-N330 2015–2023" **removed from fits**. The 3rd-gen Tacoma never had the 1GR-FE (2GR-FKS instead). Entry flipped to verified for the remaining fits.
3. **INT-SEAT-3RD-HL-XU70** (SUVs) — Grand Highlander **removed from donorVehicles**. The note says its third row is a different size, so it should never have been listed as a donor. Entry stays uncertain; note corrected. This is the only change in `toyota-suvs-parts.js`.

## Splits (85 → 253 entries)

Contradictory lumped entries — entries whose own notes asserted variants differ / do NOT interchange, while listing multiple vehicles in one entry — were split so each entry is one vehicle (or one engine family). New partCodes are original + chassis/gen tag (e.g. `CLG-RAD-JZ-JCE10G1`, `ELE-ALT-JZ-2JZ`); partNames gained a " — <vehicle>" suffix; notes carry "[Split from <code> 2026-12-03: …]".

- **Cars (8 → 18):** BDY-BUMP-F-E150, BDY-BUMP-F-XV10, BDY-BUMP-F-XP150-V, BDY-BUMP-F-ZN6 (ZN6 + FR-S together / ZN8 separate), ELEC-HVBAT-XW30 (XW30 NiMH / XW30 Plug-in Li-ion separate), COOL-RAD-S180 (per Crown/Mark X generation), COOL-RAD-XW20 (XW20 / XW30 + Prime), EXH-MAN-2GRFE (bank 1 / bank 2).
- **Trucks/vans (27 → 70):** HEADLIGHT-RH-HILUX-78, TAILLIGHT-HILUX-78, TAILGATE-HILUX-DC, MIRROR-RH-HILUX-78, HANDLE-EXT-TRUCK, HEADLIGHT-TACOMA-23, TAILLIGHT-TUNDRA-23, TAILGATE-TUNDRA-23, TAILLIGHT-HIACE, TAILLIGHT-SIENNA-34, TAILLIGHT-NOAH-34, HEADLIGHT-AVANZA-3G, TAILLIGHT-AVANZA-23, MIRROR-RH-MPV, MIRROR-RH-NOAH, WIPER-ARM-TRUCK, ROOFRAIL-MPV, STEERING-WHEEL-TRUCK, STEERING-WHEEL-MPV, BELT-FRONT-RH-TRUCK, KNOB-MT-TRUCK, MIRROR-INT-TRUCK, VISOR-DRIVER-TUNDRA, REGULATOR-SLIDING-MPV, LOCKACT-RH-TRUCK, ALT-KD (split per vehicle — note asserts NOT interchangeable across models), THERMO-DIESEL-KDGD (KD fits / GD fits; Hiace H200 correctly appears in both — it spans both engine eras).
- **Lexus (50 → 165):** BDY-ES-HL1; interiors INT-ES-ST1, INT-IS-ST1, INT-GS-ST1, INT-LS-ST1, INT-RX-ST1, INT-NX-ST1, INT-GX-ST1, INT-SHIFT1, INT-PEDAL1, INT-ES-SB1, INT-RX-SB1, INT-CT-ST1, INT-NX-SB1, INT-TX-ST1, INT-ES-DB2; electrical ELE-NAV-RX, ELE-AMP-LS, ELE-BAL1, ELE-ALT-JZ (2JZ / 1UZ / 3UZ), ELE-ALT-UR (1UR / 2UR / 3UR), ELE-ALT-TRK (1FZ / 2UZ), ELE-COIL-JZ (2JZ / 1UZ); cooling CLG-RAD-JZ, CLG-RAD-MZ, CLG-RAD-GR, CLG-RAD-UR, CLG-RAD-TRK, CLG-RAD-TRK2, CLG-RAD-SMALL, CLG-FAN-ES, CLG-FAN-RX, CLG-AC-ES, CLG-AC-RX, CLG-WP-JZ (2JZ / 1UZ / 3UZ), CLG-TH-JZ (verified 2JZ/1UZ / uncertain 3UZ), CLG-TH-GR, CLG-TH-MZ, CLG-WP-MZ, CLG-ACC-GR, CLG-IC-TURBO (8AR / T24A); exhaust EXH-MUF-ES, EXH-MUF-IS, EXH-MUF-GS, EXH-MUF-LS, EXH-MUF-RX, EXH-MUF-NX, EXH-MUF-TRK, EXH-MID-IS, EXH-MID-RX, EXH-MUF-SC, EXH-MUF-SMALL, EXH-MUF-TX, EXH-MAN-UR (1UR / 2UR / 3UR).

Engine-family parts (alternator/starter/coil/thermostat/water-pump/manifold/intercooler) were split **per engine, not per vehicle** — they are engine-defined, and vehicle strings often span multiple engines (e.g. IS GSE20 spans 2GR/3GR/4GR). Where no clean engine mapping existed the entry was left lumped with its verify warning (Lexus: ELE-ALT-GR, ELE-STR-GR, ELE-BAT1, ELE-BAT-HYB, CLG-TH-GR, CLG-TH-MZ, CLG-WP-MZ, CLG-ACC-GR, ELE-ALT-MZ).

**Note for the coordinator:** the net +168 entries is from these splits. Every split entry stays `uncertain: true` (except the one verified CLG-TH-JZ part) — the split makes each entry single-vehicle so it *can* be verified later, it does not verify anything by itself.

## Note-only corrections — left uncertain, conflicts documented (8)

- **ELEC-COIL-2GRFE** (cars) — 90919-02252 claimed for 2GR-FE by some sellers, but ZR-family catalogues (Spareto Bremi 20443, ERA 880334A) list it for ZR engines only. NOT verified for 2GR-FE.
- **COIL-2GR** (trucks) — same 2GR coil conflict as above.
- **ELEC-MAF-1ZZFE** (cars) — sources conflict: 22204-22010 vs 22204-0D010/0D030 for 1ZZ-FE.
- **ELEC-MAF-2GRFE** (cars) — 22204-0F030 for 2GR-FE per Repco Blade, conflicts with other listings.
- **ELEC-ALT-1NZFE** (cars) — multiple amperages (70/80/90A; 27060-21030 80A for XP10, 27060-21140 later). Candidates noted.
- **COOL-WP-2GRFE** (cars) — pump varies by year (early 16100-39465/39466; 2017–19 Highlander 2GR-FKS 16100-39616).
- **THERMO-2TR / THERMO-1GR** (trucks) — 90916-03075 listed for Hilux/Tacoma/4Runner in aftermarket catalogues but NOT confirmed engine-specifically.
- 2JZ water-pump numbers (16100-49845/49846 vs 16100-49875/49876) and 1UZ/3UZ pump numbers (16100-50010/59275; 16100-59275/59276) — unclear supersessions; noted as verify-by-VIN on the split CLG-WP-JZ entries, left uncertain.

## Still uncertain — and why (3,374 in-scope entries)

- **~3,093 are model-specific, single-fit entries** (per-model body panels, interiors, lights, mirrors, seats, trim). They have no donorVehicles and no cross-model claim to verify — a shared OE number can only be established one part number at a time, and there is no public catalogue that lists per-model body/interior OE numbers at this scale. They stay `uncertain: true` with the existing verify-by-VIN/part-number notes. This is the correct outcome, not a gap in effort.
- **Engine-family parts with conflicting or variant numbers** (alternators/starters generally: amperage/plug varies by year/trim; 2GR-FE coils/pumps/thermostats; MAF sensors; 2JZ/1UZ/3UZ water pumps) — documented in notes, left uncertain.
- **Suspension, Brake, Wheel, Engine, Transmission entries were not touched** (out of scope for this pass).

## Files changed

- `toyota-cars-parts.js` (452 → 462 entries)
- `toyota-suvs-parts.js` (2,836 entries, donor fix only)
- `toyota-trucks-vans-parts.js` (385 → 428 entries)
- `lexus-parts.js` (550 → 665 entries)
- Header pass lines added after line 2 in each edited file with the fresh totals.
- This report: `verification-toyota-body-interior-2026-12-03.md`

## Open items (not resolved by this pass)

- 2GR-FE water-pump / thermostat / coil OE numbers remain unresolved (candidates noted in file notes as verify-by-VIN).
- 2JZ/1UZ/3UZ water-pump supersessions unresolved.
- The ~3,374 remaining in-scope uncertain entries are mostly single-model parts; verifying them needs per-part OE-number research, one at a time.
