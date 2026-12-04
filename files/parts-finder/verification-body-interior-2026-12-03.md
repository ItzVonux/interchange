# Open-list item 2 — Body / Interior / Electrical / Cooling / Exhaust verification — COMPLETE 2026-12-03

All 8 make-group workers complete, committed locally, nothing pushed.
Roll-up by the coordinator; every number below was recount-verified from the
local files (line-by-line parse, both `partName:` / `"partName":` styles and
both `boltOn` spacings), not copied from worker claims.

## Result

- **Flipped to verified: +241** (BYD+extras 7, Hyundai 6, Honda 21, Toyota 10,
  Ford 37, Stellantis 23, GM 76, VW 61). Verified per file reconciles exactly:
  sum of per-file verified deltas = 241.
- **Entries: 19,168 → 19,504 (+336)** from splits (Toyota +168, Ford +35,
  Stellantis +65, VW +37, Hyundai/Genesis +15, BYD/extras +12, Honda +4,
  GM 0). Every per-file entry delta is accounted for in the diff.
- **Site totals now: 19,504 entries, 5,593 verified, 13,479 bolt-on uncertain,
  432 swaps** (36 real parts files; 8 legacy loader stubs excluded).
- Baseline before item 2 (commit `ec0663c^`): 19,168 entries, 5,352 verified.
  The item-1 roll-up quoted 19,169 / 5,353 — a 1-count recount-method
  difference (one entry spans lines / a partName string in a non-entry line),
  not a data change.

## Per-slice results

| Group | Commit | Flips | Splits (net entries) | Corrected / noted | Still uncertain (in scope) |
|---|---|---|---|---|---|
| BYD/SAIC/Geely + popular extras | ec0663c | +7 | 10→22 (+12) | 27 corrected | 950 |
| Hyundai / Genesis | a18b0d2 | +6 | 6→16 (see note) | 2 corrected | 181 |
| Honda / Acura | 8714bbf | +21 | 4→8 (+4) | 8 corrected | 1,596 |
| Toyota / Lexus | e2c0ad1 | +10 | 85→253 (+168) | 3 corrected, 8 note-only conflicts | 3,374 |
| Ford / Lincoln / Mercury | 81b921d | +37 | 23→58 (+35) | 17 donor corrections | 1,020 |
| Stellantis | abb05e3 | +23 | 55→119 (+65) | see report | 627 |
| GM (incl. Pontiac/Saturn/Oldsmobile) | d359070 | +76 | none | 149 corrected/noted | 1,084 |
| VW Group | c82003e | +61 | 29 ops (+37) | 97 note/correction-only | 746 |
| **Total** | | **+241** | **+336** | | |

Reports: `verification-{byd-extras,hyundai,honda,toyota,ford,stellantis,gm,vw}-body-interior-2026-12-03.md`.

## What flipped, by category

Almost all flips are Electrical and Cooling — the two categories where a
shared OEM part number proves the fit. Body, Interior and Exhaust barely
moved anywhere: panels/trim are model-specific, exhausts differ by
engine/output/market/wheelbase, and DMEs/infotainment are VIN-coded or
component-protected. That is a correct outcome, not a failure — the
categories were ~0 verified before this pass for a reason.

- VW: Electrical 40, Cooling 29, Body 3, Interior 3, Exhaust 3 (in-scope
  verified 17 → 78 of 824).
- GM: Electrical 39, Cooling 37, Body/Interior/Exhaust 0 (in-scope verified
  0 → 76 of 1,160).
- Ford: Panther starter ×6, alternator ×9, cooling ×6, exhaust ×2;
  Taurus/Sable alternator ×6; Explorer/Mountaineer 4.0 alternator ×8
  (in-scope verified 0 → 37 of 1,057).
- Toyota: coils 90919-02240/02252/02234/02248, water pumps
  16100-29415/29155/39405/39406, thermostats 90916-03046/03075
  (in-scope verified 20 → 30 of 3,374 — the +168 split entries are
  single-vehicle/single-engine now, verifiable later, nothing verified by
  splitting alone).
- Honda: 15 same-entry flips + 6 from splits (in-scope verified 617 → 638).
- Hyundai: Gamma alternator 37300-2B101, coils 27300-2E000 / 27301-3C000,
  HPFP 35320-2G740, thermostats 25500-2B000 / 25500-2E000.
- Stellantis: 3.6 coils 05149168AI/AJ, 5.7 coils 56029129→68238603AA,
  5.7 starter 56044736AC, WK2/WD radiator, ProMaster/Ducato + Doblo K9
  sliding doors, 500X/Renegade infotainment.
- BYD/extras: VQ35DE alternators 23100-CD010 / 23100-2Y900, Tribute 3.0
  alternator 1L8Z-10346-CB / AJ03-18-300, B-Series 3.0 starter
  3L5Z-11002-AA / 1F60-18-400, Tribute 3.0 radiator YL8Z-8005-KB / AJ03-15-200.

## Headline corrections (wrong donors removed / wrong numbers fixed)

- **GM exhaust (33 entries):** pickup↔SUV donors removed — only manifolds/cats
  share across a GMT platform; cat-backs differ by body/wheelbase. Avalanche
  donors emptied (unique midgate-bed cat-back).
- **GM body/interior (46 entries):** platform-sibling donors removed — Camaro
  6th↔ATS/CTS, Impala 9th↔LaCrosse 2nd/XTS (trio emptied),
  Malibu↔Regal/LaCrosse, Cruze↔Equinox, SRX↔Equinox/Terrain, XT4/Envision↔
  Equinox/Terrain, CTS↔SRX, SSR↔TrailBlazer, Monte Carlo↔Lumina/Grand Prix.
- **VW:** RNS510 is NOT an Audi part (A3 8P used RNS-E 8P0035192); 1.8T MAF OE
  is 06A906461L, not bare 06A906461 (that's the 1.9 TDI MAF); window
  regulators are door/model-specific, NOT platform-shared (14 Skoda platform
  blocks); 3.0 TDI evo water pump is 059121016 (supersedes 059121008).
- **Ford:** Continental 10th gen is NOT a Taurus/Sable alternator donor;
  Explorer 5th gen NOT a Ranger 4th-gen donor; Explorer 4th gen NOT a
  Flex/MKT donor; Town Car NOT a manifold-back exhaust donor for CV/GM 2003–11.
- **Toyota:** COIL-2TR-1GR "NOT interchangeable" was wrong; PUMP-1GR Tacoma
  3rd gen removed; INT-SEAT-3RD-HL-XU70 Grand Highlander removed.
- **Honda:** 9th-gen Si / ILX 2.4 K24Z7 alternator is 31100-RX0-A01, not
  31100-RAA-A01; distributor 30100-P28-A01 → 30100-P08-006; exhaust gasket
  18115-PNA-003 → 18115-PNB-003; J-series water pump split
  19200-P8A-A01 vs 19200-RDV-J01; P73-A01 / P2P-A01 ECU narrowing.
- **Stellantis:** 5.7 Hemi has 8 coils / 16 plugs, not 16 coils; 308 T9 ↔ C4 B7
  platform mismatch (EMP2 vs PF2) — C4 B7 removed from 8 entries (still on 5
  Brake/Suspension/Wheel entries, flagged, out of scope); Grandland OV64 is
  STLA Medium not EMP2; 124 Spider is a Mazda ND twin; ProMaster front end
  differs from Ducato.
- **BYD/extras:** M37/M56 mix-up — M56 VK56VD was in VQ37VHR sets and vice
  versa, fixed in 7 entries (same string also sits in Engine/Transmission/
  Wheels entries, flagged for those workers); wrong donors removed incl.
  Armada from Infiniti fascia sets, 86/GR86 from BRZ bumper, Talon/Stealth
  from Eclipse/3000GT lights.
- **Hyundai:** GEN-BODY-DOOR-G80 DH removed; duplicate headlight entry deleted.

## Reconciliation notes (coordinator)

- Verified +241 reconciles exactly with the sum of per-file verified deltas.
  Entries +336 reconciles exactly with the sum of per-file entry deltas.
- **Hyundai narrative slip (not a data error):** the worker's report says
  split 6→16 (+10) with one duplicate deleted, but its own commit grows the
  two files by +15 entries (hyundai +12, genesis +3). Flips (+6) and totals
  are right; the entry-count description undercounts by 6. Same class of slip
  as the Stellantis 1-entry narrative discrepancy noted in its report.
- **GM caveats carried over:** T1XX pickup exhaust ops applied manually after
  the applier skipped them; batch-3 Delta notes calling starter 6947
  single-source are now stale (it is 2-source confirmed: A-Premium + MOCA).
- **VW open questions:** Golf Mk8 blower 5Q0 vs 5WA, 03L121011 supersession
  claim, Porsche expansion-tank split — in the VW report.
- **Honda:** Accord thermostat COOL-THERM-K24 left uncertain (PNA-003
  confirmed only for 2002–2006 K-series cars); RDV-J01/P8A water-pump
  families also cover Pilot/MDX/Odyssey entries — same split needed there in
  a later pass. Type R wheel entries untouched (verified in the Honda diff).
- All 8 workers were told to preserve the `window.NAME` export lines; GM and
  VW confirmed them intact (VW: zero window-line changes in the diff).
  `node --check` passes on every changed file.

## Still uncertain in these categories

Thousands remain — mostly Body/Interior (model-specific panels/trim, no
shared part number exists to check) and Exhaust/Cooling variants split by
engine/gearbox/AC/market. Per-slice remainders: Toyota 3,374, Honda 1,596,
GM 1,084, VW 746, Ford 1,020, Stellantis 627, BYD/extras 950, Hyundai 181.
356 of VW's 746 have zero donors — that is item 8's job (donor coverage),
not this pass. A further pass here would need per-engine/per-trim splits
first (notably Skoda's 301 generic per-platform lumps and VW radiators);
diminishing returns — the shared-part-number method has largely done what
it can in these categories.

## Push

Staged in `~/workspace/github-push-staging/body-interior-verification/`
(29 changed data files + 8 per-make reports + this roll-up + FREEBUFF.md
re-read from current repo HEAD). NOT pushed — needs Ray's approval.
ORDERING: window-export-fix push first, then suspension-verification (its
FREEBUFF.md re-based onto the new HEAD), then this one (its FREEBUFF.md
re-based onto whatever HEAD exists at push time). The data files already
contain the suspension work and the export lines, so there is no data
conflict — only the FREEBUFF.md section to re-base.
