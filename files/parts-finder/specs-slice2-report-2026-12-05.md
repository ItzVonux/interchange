# Specs enrichment — slice 2: Toyota/Lexus (2026-12-05)

## What this is
Third run of the specs enrichment Ray approved 2026-12-05 (full spec data on all
1,531 vehicles). Schema is decision D11 (`specs-schema-2026-12-05.md`): one
optional `specs` object per vehicle entry, all existing fields untouched, site
loader needs zero changes. The pilot (16 vehicles) and slice 1 (86 Honda/Acura)
proved the method; this slice finishes Toyota/Lexus — all 214 entries in
`toyota-vehicles.js` now carry specs.

## Slice counts
| Group | Vehicles | Engine rows | Verified | Uncertain |
|---|---|---|---|---|
| Toyota sedans (Corolla/Camry/Aurion/Avalon/Yaris) | 30 | 131 | 54 | 77 |
| Toyota hybrids + sports (Prius/Crown/Celica/Supra/MR2/86/Auris/Avensis) | 29 | 98 | 78 | 20 |
| Toyota small cars + SUVs (Tercel/Starlet/RAV4/Highlander/4Runner) | 23 | 83 | 54 | 29 |
| Toyota trucks + Land Cruiser (LC/Prado/Sequoia/FJ/Tacoma/Tundra/Hilux) | 26 | 96 | 84 | 12 |
| Toyota crossovers + vans (C-HR/Sienna/Previa/Hiace/…) | 26 | 77 | 50 | 27 |
| Toyota JDM + Scion (Scion/Sienta/Noah/Avanza/Pixis/Mark X/…) | 33 | 73 | 52 | 21 |
| Lexus cars (ES/IS/GS/LS/SC/RC/LC/CT/HS/UX/LFA) | 29 | 74 | 55 | 19 |
| Lexus SUVs (NX/RX/GX/LX/TX/LM/LBX) | 18 | 42 | 35 | 7 |
| **Total this slice** | **214** | **674** | **462** | **212** |

- 214/214 Toyota/Lexus vehicle entries now have `specs`.
- Verification: `node --check` passes on `toyota-vehicles.js`; array-parse
  recount 214 entries; every specs engine code appears in its entry's
  `engines` list and every entry engine has a row; every specs transmission
  code matches its entry's list. Entry counts unchanged (214). No parts
  entries touched.
- Research reports: `specs-slice2-toyota-sedans-research.md`,
  `specs-slice2-toyota-hybrid-sport-research.md`,
  `specs-slice2-toyota-small-suv-research.md`,
  `specs-slice2-toyota-truck-lc-research.md`,
  `specs-slice2-toyota-crossover-van-research.md`,
  `specs-slice2-toyota-jdm-scion-research.md`,
  `specs-slice2-lexus-cars-research.md`, `specs-slice2-lexus-suv-research.md`.

## Coordinator decision: hybrid hp convention (normalization applied)
The 8 research workers split on hybrid `hp`: four groups recorded engine-only
hp, three recorded combined system hp. The pilot already set the convention
(`data.js` Civic 11th-gen LFC2 row: hp = 200 system, torque = 315 Nm system),
so all 40 engine-only hybrid rows were normalized to **hp = combined system
output** at apply time, using the system figures in the workers' own notes.
Torque stays system torque where published, else engine torque (stated in the
row note). Two system figures were verified directly by the coordinator:
Prius XW10 NHW11 system 98 hp (Wikipedia XW10 combined-output table +
CarsBase 99 hp corroboration) and Yaris XP210 Hybrid 115/130 system 116/131 PS
(Toyota UK official spec sheet + Wikipedia). One exception kept as-is: Crown
S180 3MZ-FE (no such engine exists in a Crown — row kept at the engine figure,
uncertain, entry correction flagged below).

## Corrections found in the same file (inside specs only — no entry fields changed)
- Tacoma 1st-gen front suspension is coil-over double wishbone, NOT torsion
  bar (torsion bar was the previous Pickup/Hilux).
- Hilux Vigo front suspension is coil, not torsion bar (Thai spec sheets).
- No vehicle-entry corrections were applied in this slice — all entry gaps
  below are flagged as follow-ups.

## Disputes found (headline; full lists in the research reports)
- **LX 600 is 6x139.7, NOT 5x120** — the task brief's parenthetical was wrong;
  parts file `WHL-6X139-LX2` (verified) is correct. Patch uses 6x139.7/95.1.
- **4Runner 6th gen changed the hub:** still 6x139.7, but bore 106.1→95.1mm,
  studs M12x1.5→M14x1.5 — 5th-gen wheels do NOT fit.
- **Grand Highlander is 5x120/M14x1.5, Highlander XU70 is 5x114.3/M12x1.5** —
  re-confirmed; GH offset disputed (ET30/35/40/45), omitted.
- **GR Supra A90 wheel spec — parts file contradicts itself:** 66.5mm/M14x1.25
  (brief + FMB Wheels + verified brake entries) vs `WHL-AL18/19-5X112-A90`
  66.6mm/M14x1.5. Specs record 66.5/M14x1.25; the two wheel entries need
  correcting (see follow-ups).
- **86/GR86 stud:** Subaru-built car uses M12x1.25; parts file says M12x1.5.
  Specs record M12x1.25, flagged uncertain; `WHL-AL17-5X100-ZN6` needs
  correcting.
- **Crown S180 entry lists engines that don't exist** — 3MZ-FE is the
  Harrier/RX400h hybrid V6; no Crown S180 fitment anywhere, and no hybrid
  S180 ever existed, so the entry's e-CVT is also suspect. Row kept with
  `uncertain: true`; entry likely needs 3MZ-FE + e-CVT removed.
- **Crown S200 `3GR-FXE` is a typo for 2GR-FXE** — no such engine exists;
  figures are the Crown Hybrid GWS204's (296 PS / 368 Nm, system 345 PS).
- **Rear drums 295mm vs 254mm:** catalogues + Toyota spec-sheet field
  (11.6 in) all say 295mm for Tacoma 1st–3rd / Tundra 1st / Hilux 5th–8th;
  the 254mm aggregator figure is likely a misread. 295mm used.
- **1FZ-FE post-1998 output:** 225 vs 221 vs 235–245 hp — LC70 + LC100 rows
  uncertain. **3F-E torque:** 289 vs 298 vs 303 Nm — uncertain.
- **LC200 JDM vs US tunes:** 2UZ-FE 284 hp/441 Nm vs 271 hp; 1UR-FE 314
  hp/451 Nm vs 310 hp/443 Nm — both uncertain.
- **LBX clearance 170mm** (Lexus official) vs 220mm (aggregators) —
  manufacturer figure taken. **LBX AWD rear brakes resolved at 281mm** via
  Lexus UK spec sheet.
- **ES250 1st-gen wheels are 5x100/54.1, not 5x114.3** — Mishimoto spacer
  listings are wrong for 1990–91.
- **SC400 1996–97 torque:** 366 Nm @4500 (3 sources) vs Wikipedia SC table
  370 Nm @4800 — Wikipedia's Nm is wrong arithmetic (270 lb-ft = 366 Nm).
- **LS430 3UZ-FE torque:** Wikipedia 407 Nm vs Lexus spec sheet 434 Nm —
  patch uses 434 Nm (407 is the LS400 VVT-i figure).
- **Previa 1st-gen front rotor three-way conflict** (279 vs 271 vs 255mm) —
  unresolved; needs a part-number check.
- **TX front brakes 338 vs 340mm still disputed; but** the 2025 Toyota
  Canada spec sheet confirms TX 500h F Sport fronts are **400mm** — closes a
  parts-file "unverified" note.
- Ride height is the thinnest field again: present for only ~half the slice
  (sources conflict or are trim-dependent for most generations).

## Follow-ups flagged (not done — for the parent to route)
### Vehicle-entry corrections owed
1. Crown S180: remove 3MZ-FE + e-CVT from the entry.
2. Crown S200: `3GR-FXE` → `2GR-FXE` (typo).
3. LC300: entry needs a 6AT row (GRJ300 1GR-FE uses AC60F 6-speed auto).
4. NX 2nd gen: missing CVT (NX 200). GX 2nd gen: missing 5AT (GX 400 China).
5. RX 4th gen: entry note wrongly says 8AT covers the 450h.
6. LM 350h: E-Four listed as A25B-FXS in catalogues; entry has only A25A-FXS.
7. Noah 1st: CVT replaced 4AT Aug 2004 (entry lists 4AT only). Veloz:
   Indonesian manual existed until Feb 2026 (entry lists CVT only).
   Mark X 1st: 4WD GRX125 has a 5AT (entry lists 6AT only).
8. Agya/Wigo 2nd: the 1.2L is the **WA-VE**, not 3NR-VE (entry error).
9. GS 3rd gen: lacks 2GR-FXE (GS450h). ES 7th gen: lacks 6AR-FSE (early
   ES200) and K120 CVT (ES200). LS 5th gen: lacks 8GR-FKS (HK LS350).
   ES 2nd gen: lacks the 5MT.
10. Hyryder K15B 4AT — Wikipedia pairs it with a 4AT but the entry lists
    5MT/6AT/CVT only. Previa 3rd-gen 2006–10 4AT similarly absent from the
    entry list. RAV4 XA30 Multidrive S CVT and Vios AC100 5MT exist in some
    markets but aren't in the entries' transmission lists.
### Parts-file corrections / gaps
11. A90 wheel entries `WHL-AL18/19-5X112-A90` (66.6mm/M14x1.5) vs verified
    66.5mm/M14x1.25. `WHL-AL17-5X100-ZN6` (86 stud M12x1.5 vs M12x1.25).
12. Celica T230 front brakes: GT 255mm vs GT-S 275mm split.
13. 4Runner N380 needs a new wheel entry (6x139.7/95.1/M14x1.5); existing
    6x139.7 entries are all 106.1/M12x1.5 and don't fit.
14. Grand Highlander brake entries missing from parts files; Glanza/Vios
    brake diameters need a catalogue pass; RAV4 XA10 rear drum diameter not
    established; Hiace H300 rotor diameters missing; Sequoia 3rd / Tundra
    3rd rear rotor diameters unconfirmed.
15. Crown Signia rotor diameters unverified (do NOT assume Highlander
    340mm). S210 front brake 320mm in parts file is unverified, may be
    296mm. XW60 ~282mm brakes single-sourced. Tacoma 4th gen TRD Off-Road
    340mm front rotor single-sourced.
16. Noah 1st-gen wheels now confirmed 5x114.3/60.1/ET50 — no verified parts
    entry exists for gen 1; a parts-file follow-up could add one.
17. LC300 bore: parts file says 95.2mm, sources say 95.1mm.
18. Hilux 289 vs 302mm front rotor needs a VIN check; Travo brake
    diameters need a catalogue/VIN check; S200 rear 310mm VIN check;
    ST205 rear diameter open; Auris/Avensis rear discs open.

## Rollout plan — remaining 1,215 vehicles
Next: GM remainder (250), then Ford family (147), VW Group (159), Hyundai
Motor Group (130), popular extras (234), Stellantis (219), Vauxhall (38),
BYD/SAIC/Geely (60). Roughly 40–90 vehicles per run; Toyota/Lexus was the
largest single slice at 214.

## Files in this push
- `files/parts-finder/toyota-vehicles-data.js` (Toyota/Lexus vehicles — all
  214 entries specced)
- `files/parts-finder/FREEBUFF.md` (new section below)
- `files/parts-finder/specs-slice2-report-2026-12-05.md` (this report)
