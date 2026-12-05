# Specs enrichment — slice 1: Honda/Acura remainder (2026-12-05)

## What this is
Second run of the specs enrichment Ray approved 2026-12-05 (full spec data on all
1,531 vehicles). Schema is decision D11 (`specs-schema-2026-12-05.md`): one
optional `specs` object per vehicle entry, all existing fields untouched, site
loader needs zero changes. The pilot (16 vehicles) proved the method; this slice
finishes Honda/Acura — all 98 entries in `data.js` now carry specs.

## Slice counts
| Group | Vehicles | Engine rows | Verified | Uncertain |
|---|---|---|---|---|
| Accord/Prelude/CR-X/City | 16 | 100 | 83 | 17 |
| CR-V/HR-V/Element/Pilot/Passport/Ridgeline | 19 | 50 | 35 | 15 |
| Odyssey/Fit/NSX/S2000 | 19 | 45 | 35 | 10 |
| Acura sedans + SUVs | 23 | 54 | 51 | 3 |
| Kei (N-Box/Mobilio/WR-V/Acty) | 9 | 16 | 12 | 4 |
| **Total this slice** | **86** | **265** | **216** | **49** |

- 98/98 Honda/Acura vehicle entries now have `specs` (12 pilot + 86 this slice).
- 342 engine rows total in the file (265 new + 77 pilot).
- Verification: `node --check` passes on `honda-vehicles.js`; array-parse recount
  98 entries; every specs engine code appears in its entry's `engines` list (or
  notes/chassis); every specs transmission code matches its entry's list.
  Entry counts unchanged (98). No Type R wheel entries touched.
- Research reports: `specs-slice1-accord-city-research.md`,
  `specs-slice1-suv-truck-research.md`, `specs-slice1-odyssey-fit-nsx-research.md`,
  `specs-slice1-acura-research.md`, `specs-slice1-kei-research.md`.

## Gap closures folded in (from the pilot's follow-up list)
- **Rear drum 230mm** — `BRK-R-ION-1ST-GEN`, `BRK-R-COBALT-1ST-GEN`,
  `BRK-R-G5-1ST-GEN-DELTA` all closed and flipped to verified (Power Stop /
  AC Delco 17795B / CMX 8-9749 drum listings agree, 230.0mm / 9.06 in; the
  270mm rear discs for the SS/Sport/GT/Red Line variants now verified by 2+
  sources each). "Diameter not confirmed" wording fixed in the three front
  entries too. Local commit `5dc189b`.
- **Brembo SS Turbo split** — Cobalt SS Turbo front 315mm / rear 292mm verified
  (Detroit Axle kit, GM 2008 press release, 2009 window sticker) and split out
  as a note split; the 296/270 figures are now explicitly non-Brembo SS/Sport
  only. HHR SS front 315mm verified; **HHR SS Brembo rear stays UNLISTED**
  (no source — 292mm NOT assumed). No new entries; entry totals unchanged
  (chevrolet 1099, pontiac-saturn-oldsmobile 639).

## Corrections found in the same files
- **Acty transmissions corrected** (SUVHUB grade tables + Wikipedia): 3rd gen
  gains the truck 3AT (`5MT, 3AT, 4AT`); 4th gen 4AT → 3AT (no 4AT grade
  exists for HA8/HA9 — the 4AT belongs to the Vamos van).

## Disputes found (headline; full lists in the research reports)
- NA Odyssey 2005+ stays **5x114.3** (project parts entries + catalogues beat the
  5x120 aggregator claims) — do not flip.
- Pilot Gen 4 front suspension is **MacPherson strut**, not double wishbone
  (Honda's own 2023 spec sheet + Monroney labels).
- **MDX 3rd gen bolt pattern splits** — 2014–16 is 5x114.3, 2017–20 is 5x120
  (parts-file WHL-18/19/20-5X120-MDX3 entries are wrong for 2014–16 — see
  follow-ups, not fixed here).
- WR-V DG4 (Japan) bolt pattern is **5x114.3/64.1**, not the 4x100 aggregators
  list (NiBK RN1218V disc is 5-hole/114.3; BR-V DG3 sibling agrees).
- J35A9 rating split (Pilot AWD 244 hp vs Ridgeline 247 hp, same code) —
  recorded per-vehicle. L15B is three different tunes under one code.
- Legend KA7 centre bore still open (64.1 vs 70.1; Brembo evidence leans 70.1,
  flagged uncertain). NC1 NSX rear suspension + ride height unresolved.
- Ride height is the thinnest field: present for only ~half the slice (sources
  conflict or are trim-dependent for most generations).

## Follow-ups flagged (not done — for the parent to route)
1. **MDX 3rd gen parts-file correction:** WHL-18/19/20-5X120-MDX3 wrong for
   2014–16 (5x114.3) — needs new 5x114.3 entries.
2. **5th-gen Accord V6 wheels are 4x114.3** (parts-file "V6 Accords are 5-lug"
   note is wrong for the 5th gen — applies from the 6th gen).
3. **Rear drum 220mm for CG/CM/CB/CD Accords** (PowerStop + PartsGeek agree;
   parts file has no diameter).
4. **NiBK RN1350V resolves the parts-file doubt on BRK-DISC-FRT-NBOX** (230.8mm
   front disc confirmed JF2–JF6); 1st-gen brakes stay uncertain (214mm
   alternate exists).
5. **TRN-4AT-ACTY-VAMOS parts-file entry is wrong for 4th-gen Acty** (the 4AT
   belongs to the Vamos van) — needs a parts-file pass.
6. **Legend rear rotor 282mm** now confirmed by catalogues — no parts-file
   entry exists; one can be added.
7. Prototype plate already consumes the new `specs` fields (done 2026-12-05) —
   the new slice data will show up on the next prototype data refresh.

## Rollout plan — remaining 1,429 vehicles
Next: Toyota/Lexus (214), then GM remainder (250), Ford family (147), VW Group
(159), Hyundai Motor Group (130), popular extras (234), Stellantis (219),
Vauxhall (38), BYD/SAIC/Geely (60). Roughly 40–90 vehicles per run.

## Files in this push
- `files/parts-finder/data.js` (Honda/Acura vehicles — 86 entries specced,
  Acty transmission corrections)
- `files/parts-finder/chevrolet-parts.js` (rear drum 230mm + Brembo split)
- `files/parts-finder/pontiac-saturn-oldsmobile-parts.js` (rear drum 230mm)
- `files/parts-finder/FREEBUFF.md` (new section below)
- `files/parts-finder/specs-slice1-report-2026-12-05.md` (this report)
