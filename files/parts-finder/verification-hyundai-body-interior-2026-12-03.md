# Verification — Hyundai Motor Group: Body / Interior / Electrical / Cooling / Exhaust

Date: 2026-12-03 · Open-list item 2 · Worker: body/interior/electrical/cooling/exhaust
Files: `hyundai-parts.js`, `genesis-parts.js` (no other files touched)

## Headline numbers (recounted from the files, not estimates)

| | Hyundai/Kia | Genesis | Total |
|---|---|---|---|
| Entries checked (Body/Interior/Electrical/Cooling/Exhaust, bolt-on + uncertain) | 132 | 40 | **172** |
| Flipped to verified | 6 | 0 | **6** |
| Entries corrected (narrowed / fixed) | 6 parents narrowed + 1 duplicate deleted | 1 corrected | **8** |
| Entries split (lumped → per-model/per-part) | 3 parents → 10 entries | 3 parents → 6 entries | **6 parents → 16 entries** |
| Still uncertain in the 5 categories | 138 | 43 | **181** |
| Entries in the 5 categories after this pass | 144 | 43 | 187 |

File totals: `hyundai-parts.js` 455 → **467** entries; `genesis-parts.js` 108 → **111** entries.
`node --check` passes on both files; `window.HYUNDAI_PARTS` / `window.GENESIS_PARTS`
export lines are intact as the last lines. No duplicate `partCode`s. No
Suspension, Brake, Wheel, Engine or Transmission entry was touched — the diff
contains only the 172 checked entries plus the 22 new entries derived from them.

## Flipped to verified (6) — all new split entries with a shared OE part number

Every flip rests on 2+ independent public sources agreeing on the OE number
and the fitment list. Sources are named in each entry's notes.

1. **ELEC-ALT-GAMMA-37300-2B101** — Alternator, Gamma 1.6 petrol, 90A.
   OE 37300-2B101. 11 vehicles: Accent RB, Elantra HD/MD, Veloster FS, i20 PB,
   i30 FD, Ceed ED, Forte LD/TD, Rio JB, Soul AM.
   Sources: Spareto VALEO 616126 (OE 37300-2B101; fits Accent 2010-, Elantra
   2006-2016, Veloster 2011-2017, i20 2008-2015, i30 2007-2012, Ceed 2006-2018,
   Cerato 2004-2013, Rio 2005-2011, Soul 2009-2014) + Elart VALEO 616126 (same
   OE and model list) + Saikan 37300-2B101 listing (90A, same ranges).
   Conservative scope: Ceed JD, Soul PS, i30 GD and Rio UB excluded — their
   1.6 GDi alternator is the 37300-2B700 family, not 2B101.
2. **ELEC-COIL-NU-27300-2E000** — Ignition coil, Nu 1.8/2.0 petrol, 2-pin.
   OE 27300-2E000 (= 27301-2E000, aftermarket UF651). 5 vehicles: Elantra MD,
   i30 GD, Tucson TL, Forte YD, Soul PS.
   Sources: NPAUTO UF651 + A-Premium UF651 + Walmart WVKVII UF651 — all agree
   on OE 27300-2E000 and the same fitment (Elantra 2011-2016 1.8/2.0, Elantra GT
   2013-2020 2.0, Tucson 2014-2020 2.0, Forte 2014-2016 1.8/2.0, Soul 2012-2019
   2.0). Elantra AD excluded: its 2.0 uses the 3-pin coil 27300-2E601 (UF816).
3. **ELEC-COIL-LAMBDA-27301-3C000** — Ignition coil, Lambda 3.3/3.5/3.8 V6
   (and early Theta 2.4 in Sonata NF / Optima MG / Carens UN).
   OE 27301-3C000 (= 27301-3C010, UF546). 10 vehicles: Sonata NF, Grandeur
   TG/HG, Santa Fe CM/DM, Veracruz EN, Optima MG, Sorento XM, Amanti GH,
   Carens UN.
   Sources: NPAUTO UF546 + New-Era catalogue MIC-X3026 + NGK U5087 (OE
   27301-3C000) — all agree on the OE number and overlapping fitment.
   Lambda II GDi cars from 2015+ (Santa Fe TM, Palisade, Telluride, K8)
   excluded — different coils.
4. **ELEC-HPFP-THETA-35320-2G740** — High-pressure fuel pump, Theta II GDi
   2.0T/2.4. OE 35320-2G740 (supersedes 2G700/2G720/2G730). 6 vehicles:
   Sonata YF, Santa Fe DM, Tucson LM, Optima TF, Sorento XM, Sportage SL.
   Sources: Kia TSB PS356 (Oct 2014 — 35320-2G740 is the pump for 2014 Sorento
   2.4 GDi built after 26 Jul 2013) + VEVOR/Best Buy fitment + kemsoracing
   guide. Note in the entry: pre-23-Jul-2013 cars originally used 2G730 (black
   feed tube); the 2G740 (grey tube) needs clip 31336-3Z000. Later Theta II
   GDi cars (2015+) use 35320-2GGA0 instead.
5. **COOL-THERMOSTAT-GAMMA-25500-2B000** — Thermostat, Gamma 1.4/1.6 petrol.
   OE 25500-2B000. 19 vehicles: Accent RB/HC, Elantra MD/AD, i20 PB/GB,
   i30 GD/PD, i40 VF, Kona OS, Creta GS, Rio UB/YB, Forte YD/BD, Ceed JD/CD,
   Soul PS/SK3.
   Sources: AISIN THYK-803 (Hyundai 2011-2021, Kia 2011-2023, OE 25500-2B000)
   + aftermarket listings (25500-2B000 for 2012-2021 Elantra/Accent/Rio/Soul
   1.6L). Smartstream-era 1.6 cars (Venue, Creta SU2, Seltos 1.6T, Stonic)
   deliberately not included.
6. **COOL-THERMOSTAT-NU-THETA-25500-2E000** — Thermostat, Nu 2.0 / Theta II
   2.4 petrol, 88°C. OE 25500-2E000 (cross-ref 25500-26100). 12 vehicles:
   Elantra MD/AD, Sonata LF, Tucson TL, i40 VF, Optima TF/JF, Sportage SL/QL,
   Carens RP, Forte BD, Soul SK3.
   Sources: Spareto CALORSTAT TH7354.88J (OE 25500-2E000; Elantra 2010-2020,
   Sonata 2014-2019, Tucson 2015-2020, i40 2011-2019, Optima 2012-2019,
   Sportage 2010-2022, Carens 2013-, Cerato 2018-, Soul 2019-) + AISIN
   THYK-804 (Hyundai 2011-2021, Kia 2012-2019, OE 25500-2E000) + REXWELL.

The six parent entries were narrowed to remove the verified vehicles (remaining
fits: ELEC-ALT-GAMMA-NU 22, ELEC-COIL-GAMMA-NU 21, ELEC-COIL-THETA-LAMBDA 18,
ELEC-HPFP-GDI 12, COOL-THERMOSTAT-GAMMA-NU 5, COOL-THERMOSTAT-THETA 10) and
each carries a note pointing at its verified split.

## Corrected

- **GEN-BODY-DOOR-G80**: the DH (2nd gen) was listed in fitsVehicles although
  the entry's own note says DH and RG3 doors do not interchange. DH removed;
  entry is RG3-only now.
- **BODY-HEADLIGHT-SMALL-SUV2** deleted — exact duplicate subset of
  BODY-HEADLIGHT-SMALL-SUV (Kona/Seltos/Soul headlights, same vehicles).

## Split (lumped entries where the variants are different parts, still uncertain)

- **BODY-HEADLIGHT-STINGER-VELOSTER** → BODY-HEADLIGHT-VELOSTER (FS/JS) +
  BODY-HEADLIGHT-STINGER (CK).
- **INT-N-MODELS** → INT-SEAT-WHEEL-ELANTRA-N, -I30-N, -VELOSTER-N, -KONA-N
  (one per N model; the four N cars do not share seats or steering wheels).
- **EXH-N-MODELS** → EXH-ELANTRA-N, EXH-I30-N, EXH-VELOSTER-N, EXH-KONA-N.
- **GEN-BODY-HEADLIGHT-GV** → GEN-BODY-HEADLIGHT-GV70 + -GV80 (notes already
  said the two headlights are different parts).
- **GEN-BODY-BUMPER-FRONT-GV** → GEN-BODY-BUMPER-FRONT-GV70 + -GV80.
- **GEN-BODY-TAILGATE-GV** → GEN-BODY-TAILGATE-GV70 + -GV80.

## Still uncertain — and why

181 entries in the five categories remain `uncertain: true`. Every one was
read and checked; the checked ones carry a "Checked 2026-12-03" line in their
notes (158 entries; the other 14 carry split/correction notes instead).
Reasons, by group:

- **Body / Interior (all of them)**: body panels, lights, bumpers, doors,
  seats, dashboards, steering wheels and clusters are generation-specific —
  no shared OEM part number exists across the generations lumped in each
  entry, and the entries' own notes already say so. Nothing here could be
  flipped without per-generation part numbers, which need VIN-level catalogue
  work. The lumped entries are family placeholders, not interchange claims.
- **Electrical**: alternators, starters, ECUs, window regulators, fuel pumps
  and harnesses vary by engine, trim, gearbox and start-stop fitment; a
  single OE number per lumped entry does not exist. Starters were
  investigated and **not** verified: 36100-2B102 vs 36100-2B110 conflict
  between Go-Parts' own guides for the same 1.6 Gamma application, and ISG
  cars use a different starter.
- **Cooling**: water pumps were investigated and **not** verified — Gamma has
  two pump heights (OE 25100-2B000 vs 25100-2B700/2B710, 56 mm variant) and
  aftermarket cross-references conflate them, so no single OE claim is safe.
  Radiators are chassis-specific (manual vs auto, diesel vs petrol, tow
  pack); the Palisade/Telluride radiator has no shared OE number in public
  sources — Go-Parts explicitly warns the two differ by trim/tow pack.
- **Exhaust**: manifolds, downpipes/cats, DPFs and mufflers differ by engine,
  emissions standard and body style; no shared OE number could be established
  for any lumped list.

## Negative findings worth keeping

- Gamma water pump: two heights exist — do not merge 25100-2B000 and
  25100-2B700/2B710.
- Gamma starter: 36100-2B102 vs 36100-2B110 unresolved; ISG vs non-ISG
  starters differ.
- Palisade/Telluride radiator: platform-shared but no common OE number
  found; tow-pack variants differ.
- Thermostat 25500-2E000 does **not** cover the Accent MC (2005-2010) that
  one catalogue lists — the Gamma thermostat is 25500-2B000; the Accent
  listing looks like a catalogue error, so Accent was excluded from the
  verified 2E000 entry.
- Ignition coil 27300-2E000 (UF651) is 2-pin only; 2016+ Nu 2.0 cars use the
  3-pin 27300-2E601 (UF816) — Elantra AD excluded from the verified entry.

## Left for later work

- Per-generation Body/Interior part numbers (headlights, bumpers, mirrors,
  seats) — needs VIN-level catalogue lookups, one generation at a time.
- Genesis Electrical/Cooling/Exhaust: no Genesis-specific OE numbers were
  verified this pass (Lambda coil 27301-3C000 also fits Genesis BH/DH 3.8 —
  see ELEC-COIL-LAMBDA-27301-3C000 — but there is no Genesis coil entry to
  attach it to).
- Water pump, starter, diesel alternator/starter, Palisade/Telluride
  radiator: revisit when a second independent source resolves the
  conflicts above.
