# Specs enrichment — slice 3 report (2026-12-05)

## What this slice did

All **250 remaining General Motors vehicles** now carry `specs` objects — every GM
vehicle not already specced in the pilot (Saturn Ion 1st gen, Cobalt 1st gen, G5,
HHR are pilot, untouched here). Files: `gm-vehicles.js` (179), `pontiac-vehicles.js`
(22), `saturn-vehicles.js` (11), `oldsmobile-vehicles.js` (16), `mercury-vehicles.js`
(22). Local commit **`9534304`** (5 files, 255 insertions / 250 deletions = 250
changed lines + 5 header lines). **Not pushed** — staged separately, awaiting Ray's
approval.

Schema is decision D11 (`specs-schema-2026-12-05.md`). Hybrid hp = combined system
output (pilot convention). No parts entries touched. Entry counts unchanged.

## Totals (this slice's 250 vehicles; files hold 254 entries incl. the 4 pilot ones)

| | This slice | Whole GM files (254 entries) |
|---|---|---|
| Engine rows | **954** (780 verified / 174 uncertain) | 978 (801 verified / 177 uncertain) |
| Transmission rows (patch) | 531 (481 verified / 50 uncertain) | — |
| Transmission rows (applied) | **511** (20 dropped, see below) | 524 (incl. 13 pilot rows) |
| Vehicles with wheels specs | 250 | 254 |
| Vehicles with brakes specs | — | 230 (24 brake objects notes-only or absent — see "left unlisted") |
| Vehicles with suspension specs | 250 | 254 |
| Vehicles with ride height | — | 34 |

Per-group engine rows (verified / uncertain): Chevy 90s cars 126 (108/18);
Chevy modern cars + pickups 100 (94/6); Chevy SUVs + vans 127 (114/13); Buick 89
(83/6); GMC 181 (125/56); Cadillac 103 (97/6); Pontiac + Saturn 126 (92/34);
Oldsmobile + Mercury 102 (67/35).

## How it was built

Eight research workers in parallel, one per group (patch JSON + research report
each, research only, no file edits), then a coordinator apply run:
`~/workspace/car-parts-interchange/.scratch/apply-specs-slice3.py`. Patches in
`.scratch/specs-slice3-*.json`; per-group reports `specs-slice3-*-research.md`
(2,634 lines total). Backups of the pre-slice files:
`.scratch/backup/*.bak-specs-slice3`.

### Transmission-code fix (the one real defect found at apply time)

Workers used REAL gearbox codes (`4T60-E`, `4R70W`, `AXOD-E`…) while the vehicle
entries list GENERIC labels (`4AT`, `5MT`, `CVT`). The first apply run dropped
486 of 531 transmission rows. Fixed per the pilot convention (Ion: `4AT GM
4T45-E`): a real code is rewritten to `"<generic> <real>"` (e.g. `4AT 4T60-E`)
whenever the generic label exists in the entry's list — **479 rows rewritten**,
data preserved. Only **20 rows dropped**, all genuine entry gaps (gearbox the
entry omits — listed below, flagged in the per-group reports as entry
corrections). One alias added: Cadillac ELR `Voltec 4ET50` → entry label
`Voltec eCVT` (same drive unit, different name).

### Hybrid normalization (coordinator fix, same class as slice 2)

Tahoe GMT900 Two-Mode rows recorded ENGINE hp (332). Normalized to system output
**379 hp** (LFA + LZ1) with the note rewritten to state engine-alone 332 hp /
367 lb-ft. All other hybrid rows already carried system hp and were verified
against the case-insensitive "system" note check (Volt 149, Malibu 164/182,
Silverado/Sierra/Yukon/Escalade 379, Regal/LaCrosse eAssist 182/194, ELR 207/233,
Vue/Aura Green Line 172/164).

### Generation-label fixes (patch data, not files)

Three Chevy 90s patch entries used the wrong generation strings and didn't match
the files: Caprice `3rd gen` → `3rd gen (B-body)`, Caprice `4th gen` → `4th gen
(B-body)`, Chevy Van `3rd gen` → `G-series (3rd gen)`. Fixed in the patch JSON
before applying.

### Apply-script trap found and fixed

The apply script copied the backup BEFORE validating, so a failed re-run
clobbered the good backup with the already-applied file. Recovered the originals
from local git HEAD (`git checkout HEAD -- <files>`, which was the pre-slice
state), then fixed the script to only write a backup if none exists yet.
Recorded here so the next slice doesn't repeat it.

## Verification (all passed)

- `node --check` on all 5 edited files: **pass**.
- Deterministic array-parse recount: **254/254 entries have `specs`**; engine
  rows 978 (801 verified / 177 uncertain); transmission rows 524; wheels 254;
  brakes 230; suspension 254; ride height 34.
- Per-file reconciliation against worker reports: engine rows added match exactly
  (gm 726, pontiac 95, saturn 31, olds 45, mercury 57 = 954); transmission rows
  added 511 = 531 patch rows − 20 drops; drops per file gm 12 / pontiac 2 /
  saturn 1 / olds 0 / mercury 5.
- Diff: exactly 250 changed lines + 5 header lines (255 insertions / 250
  deletions). Entry counts unchanged in every file.
- Spot checks: Tahoe LFA/LZ1 now 379 hp system; ELR transmission `Voltec eCVT`;
  Volt LUU 149 hp system, transmission `Voltec eCVT`.

## Headline disputes and findings (per group — full detail in the research reports)

- **Chevy 90s**: Impala 9th wheels 5x120 vs 5x115 dispute; Malibu 5th "3.5 V6"
  never fitted; Camaro 5th missing LSA ZL1; 11 entry corrections flagged.
- **Chevy modern + trucks**: Volt system hp per pilot convention; Silverado HD
  8x180/124.1 for 2011–13 (parts file says 8x165.1 for the whole run); 8 entry /
  part corrections flagged.
- **Chevy SUVs + vans**: Tahoe GMT900 4.8 is LY2 not LY5; 8.1 L18 re-rate 340→320
  hp in 2004; 8 entry corrections flagged.
- **Buick**: Century 6th LG8 resolved 175 hp; LaCrosse eAssist code LUK; PS-vs-hp
  traps corrected; 15 entry corrections flagged.
- **GMC**: Syclone/Typhoon torque 350 vs 360 lb-ft; Sierra GMT800 rear brakes
  disc-vs-drum conflict with parts file; 13 entry corrections flagged.
- **Cadillac**: DTS front rotor — parts file says 303mm, GM factory spec says
  323mm (JL9) / 330mm (J55), likely a fitment error inherited from kit listings;
  LD8 1994 = 270 hp confirmed; 12 entry corrections flagged.
- **Pontiac + Saturn**: Vue 2nd-gen front brakes — parts file says F321, but
  AutoShack, EBC, the eBay 296/303 kit and the 2008 dealer sheet all say **296mm**
  (likely mixed up with the 2010+ Equinox) — parts-file correction flagged;
  Outlook centre bore unresolved (ANKUSI 78.1 vs Lambda siblings 74.5, wheels
  uncertain); Bonneville 10th brakes split 278 vs 303mm; G6 front brakes possible
  278 vs 296mm trim split; GTO LS2 torque 400 vs 395 lb-ft; Torrent is 5x115 not
  6x115; Vue is 5x115/70.3 not 5x114.3/67.1; Quad 4 is 2260cc not 2297cc; HO Quad
  4 code is LG0 not "LD2 HO"; LG0 1994 = 170 hp (Wiki says 175 — disputed).
- **Oldsmobile + Mercury**: Milan Hybrid is **191 hp system, NOT 155 hp** (the
  brief's figure was the 2.3 Mariner Hybrid only; Mariner Hybrid 2nd gen is 177
  hp); Mountaineer 3rd-gen wheel bore conflict inside the parts file (70.5mm vs
  63.4mm); Cutlass Ciera lists a "3.8 V6" it never had; 11 entry corrections
  flagged.

## Transmission rows dropped (20 — genuine entry gaps, all flagged as entry corrections)

Silverado GMT400 TH400 (3-speed auto, entry 5MT/4AT only); Silverado GMT800
Allison 1000 5-speed (2001–05; entry has 6AT but no 5AT); Silverado GMT900 2ML70
(Two-Mode hybrid); Avalanche 2nd 4L60-E (2007–08; entry 6AT only); Regal 5th F40
6MT; LaCrosse 3rd 6T40; Verano F40 6MT; Yukon GMT400 NV3500 5MT; Terrain 3rd CVT
(2025; entry 8AT only); Catera 4L30-E (entry says 5AT — the car is 4AT); ELR —
kept via alias, not dropped; Escalade GMT900 2ML70; Escalade K2XX 6L80 (2015;
entry 8AT/10AT only); Grand Am 4th 3T40 (3-speed); G6 F40 6MT; L-Series AF33
(5AT, V6); Mariner 1st eCVT; Mariner 2nd CD4E + eCVT (entry 6AT only); Milan 5AT
(FNR5) + eCVT.

## Engine rows kept but flagged (entry omits the engine — slice-2 Crown precedent)

Express 2nd gen L18 (8.1L) and LWN (2.8 Duramax); Savana 2nd gen LWN (2.8
Duramax). All three kept with `uncertain: true` and the note "Not in vehicle
entry — flagged as entry correction." (The L8T 6.6 gas rows for Express/Savana
were also kept — dispCc matches the "6.6 Duramax" label coincidentally; the
entry omits the gas 6.6, flagged in the Chevy SUVs + vans report.)

## Specs left unlisted and why

- **4 engine rows have no hp/torque** (kept, `uncertain: true`, note explains):
  Camaro 4th LT1 SLP tune (torque not published for the SLP tune); Safari 1st LN8
  (2.5, 1990 only — torque unverified) and L35 (4.3 V6 high-output, ConsumerGuide
  only); Vibe 1st 1ZZ-FE AWD (torque unverified — omitted).
- **Brakes**: 24 of 254 entries have no brakes object at all (diameters
  unconfirmed — e.g. Bonneville 8th gen, L-Series, Outlook) rather than an
  invented figure; a few more carry notes-only brake objects. Brake
  verified/uncertain split is in the per-group reports (e.g. Pontiac + Saturn:
  10 verified / 23 uncertain).
- **Ride height**: only 34 of 254 entries carry it — published ride heights for
  most GM cars of this era are not in public spec sheets; left absent rather
  than guessed. Only one ride height in the Pontiac + Saturn group (Astra 160mm,
  uncertain).
- **Wheels**: 254/254 carry wheels objects, but bore/offset are flagged uncertain
  wherever sources conflict (e.g. Outlook bore 78.1 vs 74.5; Mountaineer 70.5 vs
  63.4 inside the parts file).
- **Suspension**: 254/254 carry suspension objects; 20 of 33 Pontiac + Saturn
  entries are uncertain on suspension (trim-level splits in the sources).

## Entry corrections flagged, NOT applied (vehicle entries + parts files)

Consolidated from all eight group reports — these need their own verification
pass and Ray's call; none were changed in this slice:

- **Vehicle entries**: Grand Prix 5th missing 1990 Turbo LG5; G6 missing F40 6MT;
  L-Series missing AF33 5AT (V6); Vue 1st missing 2007 Green Line; Aura LE9
  flex-fuel possible omission; Grand Am 4th missing 3T40 3AT; Camaro 5th missing
  LSA ZL1; Malibu 5th "3.5 V6" never fitted; Avalanche 2nd 2007–08 4AT (entry
  6AT only); Escalade K2XX 2015 6L80 (entry 8AT/10AT only); Catera is 4AT not
  5AT; Terrain 3rd CVT (2025); Mariner/Milan hybrid eCVT + 5AT omissions;
  Express/Savana 2nd missing 2.8 Duramax + 6.6 gas L8T + 8.1; Tahoe GMT900 4.8
  is LY2 not LY5; Cutlass Ciera "3.8 V6" never fitted.
- **Parts files**: Vue 2nd front brakes F321 vs 296mm (see above); Silverado HD
  2011–13 wheel pattern 8x180/124.1 vs 8x165.1 in the parts file; Sierra GMT800
  rear brakes disc-vs-drum conflict; DTS front rotor 303 vs 323/330mm; G6 and
  Bonneville 10th brake splits; Mountaineer 3rd wheel bore 70.5 vs 63.4 inside
  the parts file; TRN-VIBE-2ND-GEN and TRN-VUE-1ST-GEN already uncertain.

## Staging

Staged in `~/workspace/github-push-staging/specs-slice3/` — see the sync record
there. Repo HEAD re-verified before staging; FREEBUFF.md re-read from current
HEAD and the slice-3 section appended (pure append). Remote paths verified
against the live directory listing at HEAD (`*-vehicles-data.js` names). Do NOT
push without Ray's approval.

## Next

Slice 4: Ford family (147 vehicles). Rollout order after that: VW Group 159,
Hyundai Motor Group 130, popular extras 234, Stellantis 219, Vauxhall 38,
BYD/SAIC/Geely 60 (last).
