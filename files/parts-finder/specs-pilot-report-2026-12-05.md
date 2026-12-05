# Specs enrichment — pilot report (2026-12-05)

## What this is
Ray approved (2026-12-05) adding full spec data to ALL 1,531 vehicles so the
adaptive spec plate can show real numbers for every system: engine hp/torque/
displacement, transmission, suspension/ride height, wheels, brakes. This is the
PILOT: 16 vehicles, schema defined, method proven. The remaining ~1,515 vehicles
follow make by make (plan below).

## Schema
One new optional field per vehicle entry — `specs` — defined in
`specs-schema-2026-12-05.md`. All existing fields untouched, so the site loader
needs zero changes. Per-engine `{code, dispCc, hp, hpUnit, torqueNm, fuel,
aspiration}`, transmissions `{code, type, speeds}`, suspension `{front, rear,
rideHeightMm}`, wheels `{boltPattern, centreBoreMm, stud, offsetMm}`, brakes
`{frontRotorMm, rearRotorMm/rearDrumMm}`, per-value `uncertain` flags, and a
`sources` label list. Nothing invented: unverifiable specs are omitted
("Not listed in the data").

**Prototype note:** the current prototype plate does NOT read the new `specs`
field yet — it still reads chassis/engines/years + regex from part names/notes.
A follow-up prototype edit is needed to consume `specs`. Adding the field
cannot break the plate or the live loader (unknown fields are ignored).

## Pilot counts
| Slice | Vehicles | Engine rows | Verified | Uncertain | Torque/hp unlisted |
|---|---|---|---|---|---|
| Delta (Ion, Cobalt, G5, HHR) | 4 | 24 | ~all | 3 (LE8 hp, L61 07–08 torque, HHR rear drum) | 0 |
| Honda (Civic 4th–11th, Integra 2nd–5th) | 12 | 77 | 57 | 8 | 12 torque, 1 hp (D17A7) |
| **Total** | **16** | **101** | — | **11** | **13** |

- Wheels verified for all 16 (from the project's own verified parts entries).
- Brakes verified for all 16 except 3 gaps (EF rear drum 180 vs 200mm, EM/ES rear
  drum diameter, FD2/FN2 Type R rotors).
- Suspension verified for all 16 (7th-gen Civic + DC5 rear type single-sourced,
  flagged uncertain).
- Ride height verified only where sources agree: Cobalt 137mm, G5 136mm, HHR
  160mm, Civic 4th/5th/6th gen 150mm, 9th-gen hatch 150mm (single source).
  Ion ride height UNLISTED (sources conflict); 7th/8th/10th/11th gen Civic +
  all Integras unlisted.
- Local commits: `98c79e6` (Delta), `66b8766` (Honda). `node --check` passes;
  entry counts unchanged (12 / 181 / 23 / 98). Diffs reviewed: only the 16
  entry lines + 4 header lines changed.
- Research reports: `specs-pilot-delta-research.md`, `specs-pilot-honda-research.md`.

## Disputes found (pilot)
- GM dealer build-data feed overstates base front rotors by ~15mm (Cobalt 272mm,
  HHR 296mm claims) — catalogues + part-number fitment prove the project audit
  values (256mm / 276mm) right.
- Brembo SS Turbo brakes are 315/292mm — the parts files' 5-lug figures
  (296/270) don't cover Brembo cars; needs a parts-file split (not done here).
- Centre bore 57.1 vs 56.6mm (Delta 4-lug) — kept at the project's verified 57.1.
- HHR 2009+ 2.4 is LE9, not LAT (LAT is the hybrid); HHR 2.2 is LE8 (149 hp
  disputed vs 155 hp).
- Same engine code, different ratings per car (Ion L61 140 hp vs Cobalt 145–148
  hp) — specs are per-vehicle, never copied across cars.
- FK8 K20C1 is a market split (EU/JP 320 PS vs US 310 PS); Wikipedia's 315 hp
  matches neither.
- K20C8 360 hp claim on one Wikipedia line rejected; 320 hp used (Acura official).
- DE5 bore: parts file `WHEEL-DE5TS-19` still says 70.1mm; project-verified
  64.1mm. Stale entry — NOT corrected here (Ray's D8: leave Type R wheel
  entries as-is). Needs Ray's call.

## Follow-ups flagged (not done in this run)
1. Rear drum 230mm now verified for Ion/Cobalt/G5 — closes the "diameter not
   confirmed" gap in BRK-R-ION-1ST-GEN, BRK-R-COBALT-1ST-GEN,
   BRK-R-G5-1ST-GEN-DELTA (parts-file note updates; possible verified flips).
2. Brembo SS Turbo 315/292mm parts-file split (Cobalt SS Turbo, HHR SS).
3. FD2/FN2 Type R rotor sizes, EM/ES rear drum diameter, ride heights for
   7th/8th/10th/11th gen Civic + Integras — Honda's own spec sheets would settle.
4. Prototype edit to consume the new `specs` fields.

## Rollout plan — remaining 1,515 vehicles
Order by documentation quality + engine-family reuse (shared engines amortise:
research one K20A/2GR-FE once, reuse across models). Roughly 40–90 vehicles
per run; ~10–14 runs total. Wheels/brakes mostly come from already-verified
parts entries — the heavy research is engines/transmissions/suspension/ride
height.

| Order | Slice | Vehicles | Notes |
|---|---|---|---|
| 1 | Honda/Acura remainder | 86 | Accord/TSX/TL, CR-V/HR-V/Element, Pilot/MDX/Odyssey, Fit/Jazz, S2000/NSX, kei. K/L-series started. |
| 2 | Toyota/Lexus | 214 | Biggest file. Split cars / SUVs-trucks / Lexus+MPVs. 1ZZ/2ZR/2GR/1GR families shared widely. |
| 3 | GM remainder | 250 | Chevrolet/Buick/GMC/Cadillac 177 + Pontiac/Saturn/Mercury/Oldsmobile extras 61 (Mercury 22, Olds 16, Pontiac 22, Saturn 11). Ecotec/LS families shared. |
| 4 | Ford family | 147 | Ford/Lincoln 125 + Mercury 22. EcoBoost/Duratec/Coyote families. |
| 5 | VW Group | 159 | VW/Audi/Skoda/SEAT/Cupra/Porsche. EA888/EA211/TSI families shared; Porsche separate. |
| 6 | Hyundai Motor Group | 130 | Hyundai/Kia/Genesis. Theta/Gamma/Smartstream families. |
| 7 | Popular extras | 234 | Nissan 72 + Infiniti 25 + Mazda 50 + Subaru 43 + Mitsubishi 44. |
| 8 | Stellantis | 219 | 12 brands, many obscure EU models — thinnest documentation of the big groups. |
| 9 | Vauxhall | 38 | Opel clones — specs copy from Opel/Stellantis work, cheap. |
| 10 | BYD/SAIC/Geely | 60 | Last — thinnest documentation, 43 uncertain chassis codes. |

## Files in this push
- `files/parts-finder/data.js` (Honda/Acura vehicles — 12 entries specced)
- `files/parts-finder/saturn-vehicles-data.js` (Ion specced)
- `files/parts-finder/gm-vehicles-data.js` (Cobalt + HHR specced)
- `files/parts-finder/pontiac-vehicles-data.js` (G5 specced)
- `files/parts-finder/FREEBUFF.md` (new section below)
- `files/parts-finder/specs-pilot-report-2026-12-05.md` (this report)
