# Fixes pass — report (2026-12-06)

Ray approved: "Do everything that needs fixed." This pass applied every verified
flagged correction from the specs rollout (pilot + slices 1–10), plus the known
open fixes (Insignia B wheel, Accord wheel donors, LPG/CNG fuel enum, stale DE5
line). Nothing was pushed to GitHub — staged for Ray's approval (3 chunks, see
§7). Local commits: pass 1 `03540c5`, pass 2 `6545f79`.

## 1. Site totals — true recount (array-parse, canonical 36-file set)

**Counting correction found during this pass:** the published totals
(19,540 / 5,635 / 13,474) missed two parts files that don't end in `-parts.js`
(`honda-civic-integra-brakes-suspension.js` 73 entries,
`honda-civic-integra-engines-transmissions.js` 77 entries) and the summary
arithmetic had missed the Avanza/Coaster +3 verified flips. True pre-fixes
totals at `f3bd851` were **19,540 entries / 5,638 verified / 13,471 bolt-on
uncertain / 431 swaps** — verified by two independent methods (vm array-parse
and `partName` grep agree exactly; reconciles exactly with the Dec-4 audit's
19,537 + the +3 Mitsubishi/Pixis/Avanza/Coaster net). The canonical counter
must use all 36 parts files (see LESSONS.md).

| | Entries | Verified | Bolt-on uncertain | Swaps | Vehicles |
|---|---|---|---|---|---|
| Before (f3bd851) | 19,540 | 5,638 | 13,471 | 431 | 1,531 |
| After (this pass) | **19,552** | **5,654** | **13,467** | **431** | 1,531 |
| Delta | +12 | +16 | −4 | 0 | 0 |

Verification: `node --check` passes on all 44 edited data files (+ 2 docs);
before/after
array-parse recounts reconcile per file (see §6); no duplicate partCodes;
Type R wheel entries untouched; no donor added to the FJ Cruiser front rotor.

## 2. What was fixed — headlines (safety-critical first)

### Pass 1 (49 changes)
- **Insignia B wheel — the headline.** `WHL-ALLOY-5X120-INSIGNIA-B` said
  5x120/67.1mm "verified" — it was Insignia A data misapplied to B. Corrected
  to `WHL-ALLOY-5X115-INSIGNIA-B` (5x115/70.3mm/M12x1.5, **uncertain** — GSi
  trim disputed, VIN check owed), new hub `SUS-HUB-F-5X115-INSIGNIA-B`
  (uncertain), A hub narrowed to Insignia A only, Opel/Vauxhall vehicle-file
  mirrors corrected. Sources: Eibach, AvtoReference, wheel-size.com,
  aiwheeltech, Rengas24, SWAG, the file's own brake entry
  `BRK-ROT-F-300-INSIGNIA-B` (5x115), E2XX twin Buick Regal 5x115/70.3.
  Insignia A stays 5x120/67.1mm.
- **Accord/TSX/TL wheels:** 23 entries gained verified donors (92 donor
  strings); wheel entries with donors 4 → 27. `WHL-5X114-C27` and
  `WHL-5X114-KA7` left empty (wrong pattern / bore — see §4).
- **LPG/CNG fuel enum:** D11 + schema gain `lpg`/`cng`; 19 specs rows
  re-tagged (16 cng, 3 lpg, incl. Civic D17A7 `"CNG"` → `"cng"` case fix).
  Bi-fuel rows take the gas their figures are quoted on; notes kept.

### Pass 2 (756 changes, 43 files)
- **Odyssey 2005+ corrected to 5x120/M14x1.5 (USDM)** — 7 wheel renames,
  rotor/pads/caliper renames, hub/spare/lug-nut fits, SWAP entries, vehicle
  lines. **This overturns the slice-1 "do not flip" note:** the confusion was
  JDM RB-series (stays 5x114.3) vs USDM RL3/RL5/RL6 (5x120). All renamed
  entries stay **uncertain** — VIN check before any flip to verified.
  10 sources (Accord worker report). The file already contradicted itself
  (pass 1 used RL3 as a 5x120 donor).
- **MDX 3rd-gen split:** 5x120 entries re-scoped to 2017–20; 2 new uncertain
  5x114.3 entries for 2014–16.
- **Supra A90 wheels 66.5mm/M14x1.25** (was 66.6/M14x1.5); **Celica GT 255mm
  / GT-S 275mm split**; **4Runner N380 new wheel entry 6x139.7/95.1/M14x1.5**
  (no donors — not invented); LC300 bore 95.1mm + 6AT row; TX 500h 400mm,
  LBX AWD 281mm (manufacturer sources).
- **GM brakes:** Vue 2nd-gen front 296mm (was 321mm), DTS front 323mm (JL9) /
  330mm (J55) (was 303mm), Silverado GMT900 HD wheels 8x180/124.1 (was
  8x165.1 for the whole run), F-150 8th-gen 298/280mm, Mark VII 277mm,
  Corsair 308/302, C-Max 278mm, Galaxy 288mm, S650 320/352/390, Alero/Cutlass
  278mm — 13 parts entries flipped to verified.
- **Phantom engines/gearboxes removed:** F-150 7.5 V8 + 7.3 diesel, Fox
  Mustang 2.3 Turbo / 3.8 V6, Transit Mk7 "2.0 EcoBoost", MKT "3.5 V6" NA,
  Malibu 5th "3.5 V6", Century 5th "3.8 V6", Cutlass Ciera "3.8 V6", Wagoneer
  WS "3.6 Pentastar", Chrysler 300M 2.7 V6, Fiat Stilo "1.4", Zafira C
  "2.0 Turbo", Vivaro B "2.0 CDTI", Xingyue L "2.0T HEV" (real hybrid is
  1.5T), MG5 1st-gen "1.8", Golf Mk4 "2.0 TDI", Polo Mk2 "1.1", Octavia 4
  "1.6 TDI", Elantra MD "1.8 Hybrid" (it's a 1.6 GDi hybrid), Terracan
  "2.5 CRDi" (it's TCI), and more (full list in the appendix).
- **Wrong codes fixed:** Crown S200 `3GR-FXE` → `2GR-FXE`; Qashqai J11
  "MR16DDT 1.2" → HR12DDT; BT-50 "Y4AT" → P4AT; Starion 4G63/4G54 →
  G63B/G54B; Tang DM `BYD487ZQA` → `BYD487ZQB`; DN8 2.5T G4KP (not G4NN);
  IG 3.5 MPi G6DC (not G6DL); Lynk 08 `(CX21)` → `(DX11)` (32 references);
  Tribute hybrid code A25A-FXS removed (it was a Toyota code — hybrid is a
  Ford/Mazda 2.5 Atkinson, 177 hp system); QX60 L51 gains VQ35DD 295 hp
  (2022–24); Ram 1500 Cummins/V10 + 6MT removed (2500/3500-only, auto-only).
- **Jeep/Ram brakes:** 6 new verified brake entries (S8-026).
- **Stale parts-file entries deleted:** `GLY-ENG-BORUI1-20`,
  `GLY-ENG-HAOYUE1-20T` (engines that don't exist).
- **Header Counts lines** recounted and corrected in the 16 files whose
  counts changed (several were stale by dozens — e.g. hyundai-parts.js said
  455, true count was 467 before this pass).

## 3. Per-group summary (detail in the linked reports)

| Group | Extracted | Patched (items) | Patch changes | Left flagged |
|---|---|---|---|---|
| Pilot + S1–S2 | 45 | 20 (16 READY + 4 Accord-report) | 92 | 25 VERIFY + 4 OPEN |
| S3–S4 (GM/Ford) | 181 | 140 | 252 applied of 264* | 29 NEEDS CHECK + 4 Ray decisions + 5 info-only |
| S5–S6 (VW/Hyundai-Kia) | 214 | 45 YES items | 65 | rest NEEDS VERIFY / single-sourced |
| S7–S8 (extras/Stellantis) | 154 | 107 + 1 partial | 256 | 17 + 21 flagged |
| S9–S10 (Vauxhall/BYD-SAIC-Geely) | 81 | 71 concrete | 91 | 10 verify/decision/info-only |
| Insignia / Accord / fuel (pass 1) | — | — | 49 | see §4 |
| **Total** | **675** | | **805** | |

\* S3–S4 patch had 264 changes; 12 were dropped by coordinator decision (see §5).
Detail files: `.scratch/fixes-extract-*.md` (extraction),
`.scratch/fixes-apply-*-report.md` (per-item patched/flagged lists),
`.scratch/fixes-insignia-report.md`, `.scratch/fixes-accord-wheels-report.md`,
`.scratch/fixes-fuel-enum-report.md`.

## 4. Left flagged — NOT fixed (needs Ray, a VIN check, or more sources)

- **Insignia GSi trim:** 5x115 vs 5x120 disputed (H&R lists GSi as 5x120/67.0;
  Rengas24/ANKUSI/Regal GS say 5x115). Entries stay uncertain; VIN/OEM check owed.
- **Accord 5th-gen V6 (`WHL-5X114-C27`) and CL 3.0 (`WHL-5X114-YA1-V6`):**
  both are 4x114.3, not 5x114.3 — entries left empty; correct the entries
  (new 4x114.3 entries) instead of adding donors. **KA7 bore resolved
  70.1mm** (not 64.1) — entry note needs correcting; `WHL-5X114-UA1`'s
  Legend KA7/KA8 donors now suspect.
- **Odyssey 1st-gen:** USDM 2.2L 4-lug vs JDM Prestige 3.0 V6 5-lug conflict
  unresolved; no 5x120 Odyssey spare entry; no 5x114.3 MDX Gen 3 hub.
- **Impala 9th wheels 5x120 vs 5x115** — unresolved; Sierra GMT800 rear
  brakes (discs 325mm vs drums) unresolved; Escape/Kuga 3rd-gen rear brakes
  (disc 280mm vs drums 254mm on base 2.5) — VIN check required; Transit
  Connect V408 stud M12 vs M14 (2018+) — VIN check.
- **Decisions owed by Ray:** Taurus Police Interceptor 3.7, S650 GTD 5.2,
  F-150 Raptor R 5.2, MKT 2.0 livery engine; Durango HB / Aspen Two-Mode
  Hybrid (hybrid in scope?); EVO rotor entries merge; C3/C4 early/late splits.
- **Open value conflicts (no firm value yet):** Crown S210 front brake 320 vs
  296mm; Previa 1st-gen front rotor 279 vs 271 vs 255mm; Hilux 289 vs 302mm
  front rotor; Tacoma 4th-gen TRD Off-Road 340mm front rotor; CX-8 rear rotor
  325 vs 303mm; Qashqai J10 front rotor 320 vs 296mm; G90 front brakes
  345 vs 360mm / 360 vs 375mm (VIN); Matrix diesel 102 vs 110 hp.
- **Single-sourced / VIN-check items** (~150 across the five fix reports) —
  listed by ID in `.scratch/fixes-apply-*-report.md`. Not forced.
- **Not patched, newly spotted:** Kona SX2 also wrongly listed as a Kona N in
  `INT-SEAT-WHEEL-KONA-N` and `EXH-KONA-N`; Elantra J2 also under Beta II
  codes (same error class as the Tiburon RD split); Corsa C AF13 specs row
  missing though research calls it verified; Grandland 1 Hybrid still lacks
  its e-DCT6 gearbox.

## 5. Decisions made by the coordinator (for the parent to know)

- **Villager V42→V41 partCode renames DROPPED** (S3–S4 patch #225–236).
  The 12 partCodes say V42 while the car is V41, but Dec-3 verification
  deliberately left them as "stable keys" and the slice-3 report itself calls
  the rename cosmetic. partCodes are identifiers the live site may already
  reference — renaming 12 published codes for cosmetics risks breaking saved
  references. partNames already correctly say (V41).
- **Odyssey 5x120 applied, entries kept uncertain** (see §2) — reversal of the
  slice-1 "do not flip" note, justified by 10 sources + the JDM/USDM split
  that explains the earlier dispute. Nothing flipped to verified.
- **S8-012 resolved as the 6-speed AMT** (M40) — the slice-8 report's "M40
  9AT" conflates it with the 948TE 9-speed, never fitted to the ProMaster
  (2017 brochure).
- **S8-052 Z16SE patched as 84 PS** (not the extract's 87 PS) — 87 PS is
  corroborated by neither side; row stays uncertain with the conflict noted.
- **S8-008 NOT patched** — contradicts S8-007 (NV5600 was the Cummins HO
  manual; Cummins was 2500/3500-only, so a 6MT NV5600 in the 1500 BR cannot
  stand). Researcher error suspected; left flagged.
- **S4-P09/P10 (Mondeo Mk3, Thunderbird 11th):** figures added to notes,
  entries kept uncertain — no flip without a second source.
- **S3-V47/V60 (Express/Savana 8.1):** only one named source found despite a
  2+ marking — applied with the single-source caveat in the report.

## 6. Verification performed (coordinator, independent of the workers)

- All 5 fix patches + 3 pass-1 patches applied by script with exact old-text
  verification (756 + 49 changes); any mismatch would have aborted the file —
  zero mismatches on applied files (one parser fix needed mid-run for an
  action-string variant; no file was half-applied).
- `node --check` passes on all 44 edited data files.
- Before/after array-parse recounts per file reconcile exactly with the
  workers' stated deltas (pass-2 table in the staging notes); site totals
  recomputed by two independent methods (vm parse + `partName` grep agree
  exactly: 19,552).
- Remote-base comparison: every staged file's pre-edit base blob
  (`f3bd851`) matches the remote HEAD blob (`97391eae`) exactly — no restores
  needed, no newer remote content. Remote names verified against the live
  directory listing (Honda parts files use short names remotely:
  `accord-data.js`, `kei-data.js`, `pilot-data.js`, `lexus-data.js`,
  `toyota-cars-data.js`, `toyota-suvs-data.js`, `toyota-trucks-vans-data.js`).
- Header Counts lines updated in the 16 files whose counts changed.

## 7. Staging (NOT pushed — awaiting Ray's approval)

Snapshot procedure followed; total staged size 13.7 MB of data files, split
into 3 chunks (each ≤ ~5 MiB) because a 10.6 MB push failed before:

- **Chunk A** `~/workspace/github-push-staging/fixes-pass-chunk-a/` — 4 files
  (toyota-suvs, buick-gmc-cadillac, chevrolet, ford parts) + FREEBUFF.md
  (fixes section appended + DE5 line fixed in place) + this report.
  Manifest: `~/workspace/github-push-staging/fixes-pass-chunk-a-paths.txt`.
- **Chunk B** `~/workspace/github-push-staging/fixes-pass-chunk-b/` — 9 files
  (honda-accord, vw-vehicles, pontiac-saturn-oldsmobile, byd-saic-geely
  parts, hyundai-parts, stellantis-vehicles, toyota-vehicles, lexus-parts,
  gm-vehicles).
  Manifest: `~/workspace/github-push-staging/fixes-pass-chunk-b-paths.txt`.
- **Chunk C** `~/workspace/github-push-staging/fixes-pass-chunk-c/` — 31 files
  (all remaining changed data files).
  Manifest: `~/workspace/github-push-staging/fixes-pass-chunk-c-paths.txt`.

All manifests NUL-delimited with trailing NUL. Suggested push messages:
"Fixes pass chunk A/B/C (2026-12-06): verified corrections from the specs
rollout — Insignia B wheel, Odyssey 5x120, brake/wheel fixes, phantom
engines removed". Push A first (it carries FREEBUFF.md + the report), then
B, then C; verify HEAD after each.

## 8. Schema gaps + follow-ups (parent decisions, not changed here)

- **Fuel enum now has `lpg`/`cng`** (D11 + schema updated, 19 rows re-tagged).
  7 more gas-variant rows need their OWN new specs rows (Ram HD 5.7, Ypsilon
  TwinAir/FIRE, Transit Mk5/Mk6 2.3, Hyryder, Taisor, BYD F3 QD) — flipping
  them would mislabel petrol figures.
- **Flex-fuel/E85:** 30+ specs rows mention flex-fuel/E85 while recorded as
  petrol — same class of gap; the enum may need an `e85`/`flex` decision later.
- **Single-speed gearboxes:** no `type` value exists, so they use
  `type: "automatic"` + `speeds: 1` + `uncertain: true` — schema gap to flag.
- **Dropped specs rows not re-added (slices 3–4):** the patch adds the missing
  entry labels (eCVTs, 6-speeds, etc.) but the specs rows for those
  engines/gearboxes are still missing — a specs follow-up pass is owed
  (re-run the slice apply scripts / add the rows from the research reports).
  Impala 8th LFX/6T70 rows don't exist anywhere.
- **Stale header Counts lines** remain on many files this pass didn't touch
  (e.g. genesis-parts.js says 97, true count is 111) — a repo-wide recount
  pass is owed, same method as §6.
- **Stale FREEBUFF.md DE5 line fixed in this staging** (line ~1193: "DE5 bore
  still uncertain" → resolved 64.1mm, 7 sources, 2026-12-04).
- **LPG/CNG note staleness:** Combo D A14FC row note still says "no cng/lpg
  fuel enum in schema" — now wrong; fix in a later pass.

## Appendix — patched items (generated from the patch JSONs)

The full per-item list (805 changes: file, entry, change) is generated from
the five fix-apply patch JSONs and the three pass-1 patch JSONs below. Sources
per item are in the per-group reports linked in §3.

### Pass 1 — Insignia (7 changes)

| # | File | Entry / item | Change |
|---|---|---|---|
| 1 | opel-vauxhall-parts.js | WHL-ALLOY-5X120-INSIGNIA-B -> WHL-ALLOY-5X115-INSIGNIA-B | replace whole line: `  {"category":"Wheels","partName":"Wheel, 5x115, Insignia B","partCode":"WHL-ALLOY-5X115-I...` |
| 2 | opel-vauxhall-parts.js | SUS-HUB-F-5X120-INSIGNIA (A-only after split) | replace whole line: `  {"category":"Suspension","partName":"Front hub, 5x120, Insignia A","partCode":"SUS-HUB-F...` |
| 3 | opel-vauxhall-parts.js | SUS-HUB-F-5X115-INSIGNIA-B (new entry) | insert new line immediately after line 162 (after the A-only hub) |
| 4 | stellantis-vehicles.js | Opel Insignia 2nd gen (B) — specs.wheels (was mirroring the wrong verified wheel entry) | replace wheels object substring in line 170 |
| 5 | stellantis-vehicles.js | Opel Insignia 2nd gen (B) — sources array (same line) | replace sources substring in line 170 |
| 6 | vauxhall-vehicles.js | Vauxhall Insignia 2nd gen (B) — specs.wheels note (was DISPUTED against the old wheel entry; now resolved to the corrected entry, GSi caveat kept) | replace wheels object substring in line 34 |
| 7 | vauxhall-vehicles.js | Vauxhall Insignia 2nd gen (B) — sources array (same line; hub code now the B split) | replace sources substring in line 34 |


### Pass 1 — Accord wheels (23 changes)

| # | File | Entry / item | Change |
|---|---|---|---|
| 1 | honda-accord-tsx-tl-parts.js | WHL-4X114-CB-CD | replace whole line: `  {"category":"Wheels","partName":"Wheel, steel/alloy 15in - 4x114.3, Accord 4th/5th gen 4...` |
| 2 | honda-accord-tsx-tl-parts.js | WHL-4X114-CG-4CYL | replace whole line: `  {"category":"Wheels","partName":"Wheel, steel/alloy 15in - 4x114.3, Accord 6th gen (NA) ...` |
| 3 | honda-accord-tsx-tl-parts.js | WHL-4X114-JP6 | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 15in - 4x114.3, Accord 6th gen (Japan/Euro...` |
| 4 | honda-accord-tsx-tl-parts.js | WHL-4X114-CC | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 15in - 4x114.3, Vigor / Inspire 1st gen","...` |
| 5 | honda-accord-tsx-tl-parts.js | WHL-4X114-YA1 | replace whole line: `  {"category":"Wheels","partName":"Wheel, steel/alloy 15in - 4x114.3, CL 1st gen 4-cyl","p...` |
| 6 | honda-accord-tsx-tl-parts.js | WHL-5X114-CG-V6 | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 15/16in - 5x114.3, Accord 6th gen (NA) V6"...` |
| 7 | honda-accord-tsx-tl-parts.js | WHL-5X114-CL1-CH1 | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 17in - 5x114.3, Accord 6th gen Euro R / Ty...` |
| 8 | honda-accord-tsx-tl-parts.js | WHL-5X114-CM | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 16/17in - 5x114.3, Accord 7th gen (NA)","p...` |
| 9 | honda-accord-tsx-tl-parts.js | WHL-5X114-CL-TSX | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 17in - 5x114.3, Accord 7th gen (Euro/JDM) ...` |
| 10 | honda-accord-tsx-tl-parts.js | WHL-5X114-CP | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 16/17/18in - 5x114.3, Accord 8th gen (NA)"...` |
| 11 | honda-accord-tsx-tl-parts.js | WHL-5X114-CU-TSX | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 17/18in - 5x114.3, Accord 8th gen (Euro/JD...` |
| 12 | honda-accord-tsx-tl-parts.js | WHL-5X114-CR | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 17/18/19in - 5x114.3, Accord 9th gen","par...` |
| 13 | honda-accord-tsx-tl-parts.js | WHL-5X114-CV | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 17/19in - 5x114.3, Accord 10th gen","partC...` |
| 14 | honda-accord-tsx-tl-parts.js | WHL-5X114-CY | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 17/19in - 5x114.3, Accord 11th gen","partC...` |
| 15 | honda-accord-tsx-tl-parts.js | WHL-5X114-UA4 | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 16/17in - 5x114.3, TL 2nd gen","partCode":...` |
| 16 | honda-accord-tsx-tl-parts.js | WHL-5X114-UA6 | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 17/18in - 5x114.3, TL 3rd gen","partCode":...` |
| 17 | honda-accord-tsx-tl-parts.js | WHL-5X114-UB1 | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 17/18/19in - 5x114.3, TLX 1st gen","partCo...` |
| 18 | honda-accord-tsx-tl-parts.js | WHL-5X114-KA9 | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 16/17in - 5x114.3, RL 1st gen / Legend 3rd...` |
| 19 | honda-accord-tsx-tl-parts.js | WHL-5X120-UA8 | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 17/18/19in - 5x120, TL 4th gen","partCode"...` |
| 20 | honda-accord-tsx-tl-parts.js | WHL-5X120-UB5 | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 18/19in - 5x120, TLX 2nd gen (base/A-Spec)...` |
| 21 | honda-accord-tsx-tl-parts.js | WHL-5X120-UB7-TYPES | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 20x9in - 5x120, TLX Type S","partCode":"WH...` |
| 22 | honda-accord-tsx-tl-parts.js | WHL-5X120-KB1 | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 17/18in - 5x120, RL 2nd gen / Legend 4th g...` |
| 23 | honda-accord-tsx-tl-parts.js | WHL-5X120-RLX | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 18/19in - 5x120, RLX / Legend 5th gen","pa...` |


### Pass 1 — Fuel enum (19 changes)

| # | File | Entry / item | Change |
|---|---|---|---|
| 1 | gm-vehicles.js | Savana 2nd gen LC8 | fuel petrol → cng |
| 2 | honda-vehicles.js | Civic 7th gen D17A7 | fuel CNG → cng |
| 3 | hyundai-vehicles.js | K8 1st gen (GL3) G6DT | fuel petrol → lpg |
| 4 | stellantis-vehicles.js | Mokka 1st gen (A) B14NET | fuel petrol → lpg |
| 5 | stellantis-vehicles.js | Combo 4th gen (D) A14FC | fuel petrol → cng |
| 6 | stellantis-vehicles.js | Multipla 1st gen (186) 182A6 | fuel petrol → cng |
| 7 | vauxhall-vehicles.js | Mokka 1st gen (A) B14NET | fuel petrol → lpg |
| 8 | vauxhall-vehicles.js | Combo 4th gen (D) A14FC | fuel petrol → cng |
| 9 | vw-vehicles.js | Polo 6th gen (Mk6, Typ AW) 1.0 TGI EA211 (DBYA) | fuel petrol → cng |
| 10 | vw-vehicles.js | Caddy 3rd gen (Typ 2K) 2.0 EcoFuel (BSX) | fuel petrol → cng |
| 11 | vw-vehicles.js | Caddy 4th gen (Typ SB) 1.5 TGI (EA211 evo) | fuel petrol → cng |
| 12 | vw-vehicles.js | up! 1st gen (NSF) 1.0 CNG EA211 (CPGA) | fuel petrol → cng |
| 13 | vw-vehicles.js | Octavia 3rd gen CPWA | fuel petrol → cng |
| 14 | vw-vehicles.js | Scala 1st gen DBYA | fuel petrol → cng |
| 15 | vw-vehicles.js | Kamiq 1st gen DBYA | fuel petrol → cng |
| 16 | vw-vehicles.js | Ibiza 5th gen 1.0 TGI | fuel petrol → cng |
| 17 | vw-vehicles.js | Leon 3rd gen 1.4 TGI | fuel petrol → cng |
| 18 | vw-vehicles.js | Leon 4th gen 1.5 TGI | fuel petrol → cng |
| 19 | vw-vehicles.js | Arona 1st gen 1.0 TGI | fuel petrol → cng |


### Pass 2 — Pilot + slices 1–2 (92 changes)

| # | File | Entry / item | Change |
|---|---|---|---|
| 1 | honda-accord-tsx-tl-parts.js | REAR-DRUM-CG (S1-2) | replace whole line: `  {"category":"Brake","partName":"Rear brake drum 220mm - 6th-gen Accord drum cars","partC...` |
| 2 | honda-accord-tsx-tl-parts.js | REAR-ROTOR-KA7-UA1 (S1-4) | replace whole line: `  {"category":"Brake","partName":"Rear brake rotor 282mm - TL 1st gen / Legend KA7-KA8 / I...` |
| 3 | honda-accord-tsx-tl-parts.js | REAR-DRUM-CM (S1-2) | replace whole line: `  {"category":"Brake","partName":"Rear brake drum 220mm - 7th-gen US Accord DX drum cars",...` |
| 4 | honda-accord-tsx-tl-parts.js | FRONT-HUB-4X114-ACCORD note (S1-1) | replace 4-cyl Accords are 4-lug; V6 Accords are 5-lug. substring in line 163 |
| 5 | honda-accord-tsx-tl-parts.js | WHL-5X114-C27 -> WHL-4X114-C27 (S1-1 / Accord-b) | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 15in - 4x114.3, Accord 5th gen V6","partCo...` |
| 6 | honda-accord-tsx-tl-parts.js | WHL-5X114-KA7 bore 70.1mm (Accord-e) | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 16in - 5x114.3, Legend 2nd gen","partCode"...` |
| 7 | honda-accord-tsx-tl-parts.js | WHL-5X120-RLX studs M14x1.5 (Accord-RLX) | replace CORRECTED 2026-12-02: studs are M12x1.5 on 2014-2018 RLX and... substring in line 1156 |
| 8 | honda-accord-tsx-tl-parts.js | WHL-5X120-RLX note fold-in (Accord-RLX) | replace  NOTE 2026-12-06: the M12x1.5 studs for 2014-2018 above are ... substring in line 1156 |
| 9 | honda-accord-tsx-tl-parts.js | WHL-5X114-YA1-V6 -> WHL-4X114-YA1-V6 (Accord-a) | replace whole line: `  {"category":"Wheels","partName":"Wheel, alloy 16in - 4x114.3, CL 1st gen V6","partCode":...` |
| 10 | honda-kei-parts.js | TRN-4AT-ACTY-VAMOS (S1-7) | replace whole line: `  {"category":"Transmission","partName":"4-speed automatic, Acty 3rd gen / Vamos","partCod...` |
| 11 | honda-kei-parts.js | BRK-DISC-FRT-NBOX 230.8mm JF2-JF6 (S1-8) | replace whole line: `  {"category":"Brake","partName":"Front brake discs, N-Box JF2-JF6","partCode":"BRK-DISC-F...` |
| 12 | honda-pilot-mdx-odyssey-parts.js | Header BOLT PATTERN TRAP (Odyssey/MDX) | replace whole line: `//   North American Odysseys 1995-2004 (RA1-RA5, RL1) and MDX Gen 3 2014-2016 are 5x114.3,...` |
| 13 | honda-pilot-mdx-odyssey-parts.js | Header BOLT PATTERN TRAP (MDX split) | replace whole line: `//   Pilot Gen 2 on (2009+), MDX Gen 2 (2007-2013), MDX Gen 3 facelift (2017-2020) and MDX...` |
| 14 | honda-pilot-mdx-odyssey-parts.js | REAR-ROTOR-313-5X114 note (S1-10 ripple) | replace Odyssey RL1 rear rotor is a different size - NOT a donor. substring in line 131 |
| 15 | honda-pilot-mdx-odyssey-parts.js | FRONT-ROTOR-320-5X114 -> FRONT-ROTOR-320-5X120-RL3 (Accord-c) | replace whole line: `  {"category":"Brake","partName":"Front brake rotor 320mm, 5x120 (Odyssey RL3 / RL5 / RL6)...` |
| 16 | honda-pilot-mdx-odyssey-parts.js | REAR-ROTOR-330-5X114 -> REAR-ROTOR-330-5X120-RL5 (Accord-c) | replace whole line: `  {"category":"Brake","partName":"Rear brake rotor 330mm, 5x120 (Odyssey RL5 / RL6)","part...` |
| 17 | honda-pilot-mdx-odyssey-parts.js | FRONT-PADS-320-5X114 -> FRONT-PADS-320-5X120-ODY (Accord-c) | replace whole line: `  {"category":"Brake","partName":"Front brake pads (Odyssey RL3 / RL5 / RL6, 320mm)","part...` |
| 18 | honda-pilot-mdx-odyssey-parts.js | REAR-PADS-330-5X114 -> REAR-PADS-330-5X120-RL5 (Accord-c) | replace whole line: `  {"category":"Brake","partName":"Rear brake pads (Odyssey RL5 / RL6, 330mm)","partCode":"...` |
| 19 | honda-pilot-mdx-odyssey-parts.js | FRONT-CALIPER-320-5X114 -> FRONT-CALIPER-320-5X120-RL5 (Accord-c) | replace whole line: `  {"category":"Brake","partName":"Front brake caliper (Odyssey RL5 / RL6, 320mm)","partCod...` |
| 20 | honda-pilot-mdx-odyssey-parts.js | REAR-ROTOR-334-5X120 note (Accord-c ripple) | replace but the Odyssey is 5x114.3 - do NOT list it as a donor. substring in line 143 |
| 21 | honda-pilot-mdx-odyssey-parts.js | FRONT-ROTOR-320-5X120 note (Accord-c ripple) | replace WARNING: this rotor is 5x120 - it does NOT fit any 5x114.3 O... substring in line 148 |
| 22 | honda-pilot-mdx-odyssey-parts.js | REAR-ROTOR-RL1 313mm (S1-10) | replace whole line: `  {"category":"Brake","partName":"Rear brake rotor 313mm (Odyssey RL1 2002-2004)","partCod...` |
| 23 | honda-pilot-mdx-odyssey-parts.js | REAR-ROTOR-RL3 note (Accord-c) | replace Rear brake rotor, 5x114.3 bolt pattern, 64.1mm centre bore, ... substring in line 177 |
| 24 | honda-pilot-mdx-odyssey-parts.js | FRONT-CALIPER-RL3 note (Accord-c) | replace Caliper and bracket are matched to the 320mm rotor and 5x114... substring in line 180 |
| 25 | honda-pilot-mdx-odyssey-parts.js | SUS-HUB-5X114 fits (Accord-c) | replace "Honda Odyssey 2nd gen RL1 1999-2004 (North America)","Honda... substring in line 221 |
| 26 | honda-pilot-mdx-odyssey-parts.js | SUS-HUB-5X114 note (Accord-c) | replace Fitted to Pilot Gen 1, MDX Gen 1 and ALL North American Odys... substring in line 221 |
| 27 | honda-pilot-mdx-odyssey-parts.js | SUS-HUB-5X120-Y6 fits (S1-3) | replace "Acura MDX 3rd gen YD3/YD4 2014-2020","Honda Passport 3rd ge... substring in line 223 |
| 28 | honda-pilot-mdx-odyssey-parts.js | SUS-HUB-5X120-Y6 note (S1-3) | replace Front wheel hub / bearing assembly, 5x120 bolt pattern, 64.1... substring in line 223 |
| 29 | honda-pilot-mdx-odyssey-parts.js | WHL-16-5X114-RL3 -> WHL-16-5X120-RL3 (Accord-c) | replace whole line: `  {"category":"Wheels","partName":"Alloy wheel 16in, 5x120, 64.1mm bore, M14x1.5 (Odyssey ...` |
| 30 | honda-pilot-mdx-odyssey-parts.js | WHL-17-5X114-RL5 -> WHL-17-5X120-RL5 (Accord-c) | replace whole line: `  {"category":"Wheels","partName":"Alloy wheel 17in, 5x120, 64.1mm bore, M14x1.5 (Odyssey ...` |
| 31 | honda-pilot-mdx-odyssey-parts.js | WHL-18-5X114-RL6 -> WHL-18-5X120-RL6 (Accord-c) | replace whole line: `  {"category":"Wheels","partName":"Alloy wheel 18in, 5x120, 64.1mm bore, M14x1.5 (Odyssey ...` |
| 32 | honda-pilot-mdx-odyssey-parts.js | WHL-19-5X120-MDX3 re-scope 2017-20 (S1-3) | replace whole line: `  {"category":"Wheels","partName":"Alloy wheel 19in, 5x120, 64.1mm bore, M14x1.5 (MDX Gen ...` |
| 33 | honda-pilot-mdx-odyssey-parts.js | WHL-19-5X114-MDX3 new (S1-3) | insert new line immediately after line 677 |
| 34 | honda-pilot-mdx-odyssey-parts.js | WHL-SPARE-5X114 fits (Accord-c) | replace "Honda Odyssey 2nd gen RL1 1999-2004 (North America)","Honda... substring in line 686 |
| 35 | honda-pilot-mdx-odyssey-parts.js | WHL-SPARE-5X114 note (Accord-c) | replace Steel temporary spare wheel, 5x114.3 bolt pattern, 64.1mm ce... substring in line 686 |
| 36 | honda-pilot-mdx-odyssey-parts.js | WHL-SPARE-5X120 fits (S1-3) | replace "Acura MDX 3rd gen YD3/YD4 2014-2020","Acura MDX 4th gen YE1... substring in line 687 |
| 37 | honda-pilot-mdx-odyssey-parts.js | WHL-SPARE-5X120 note (S1-3) | replace Steel temporary spare wheel, 5x120 bolt pattern, 64.1mm cent... substring in line 687 |
| 38 | honda-pilot-mdx-odyssey-parts.js | WHL-LUG-M12 fits (Accord-c/S1-3) | replace "Honda Odyssey 2nd gen RL1 1999-2004 (North America)","Honda... substring in line 688 |
| 39 | honda-pilot-mdx-odyssey-parts.js | WHL-LUG-M12 note (Accord-c/S1-3) | replace Wheel lug nuts, M12x1.5 thread, 5x114.3 cars. Acorn (conical... substring in line 688 |
| 40 | honda-pilot-mdx-odyssey-parts.js | WHL-LUG-M14 fits (Accord-c/S1-3) | replace "Acura MDX 2nd gen YD2 2007-2013","Acura MDX 3rd gen YD3/YD4... substring in line 689 |
| 41 | honda-pilot-mdx-odyssey-parts.js | WHL-LUG-M14 note (Accord-c/S1-3) | replace Wheel lug nuts, M14x1.5 thread, 5x120 cars. Acorn (conical) ... substring in line 689 |
| 42 | honda-pilot-mdx-odyssey-parts.js | WHL-18-5X114-RL5 -> WHL-18-5X120-RL5 (Accord-c) | replace whole line: `  {"category":"Wheels","partName":"Alloy wheel 18in, 5x120, 64.1mm bore, M14x1.5 (Odyssey ...` |
| 43 | honda-pilot-mdx-odyssey-parts.js | WHL-19-5X114-RL6 -> WHL-19-5X120-RL6 (Accord-c) | replace whole line: `  {"category":"Wheels","partName":"Alloy wheel 19in, 5x120, 64.1mm bore, M14x1.5 (Odyssey ...` |
| 44 | honda-pilot-mdx-odyssey-parts.js | WHL-18-5X120-MDX3 re-scope 2017-20 (S1-3) | replace whole line: `  {"category":"Wheels","partName":"Alloy wheel 18in, 5x120, 64.1mm bore, M14x1.5 (MDX Gen ...` |
| 45 | honda-pilot-mdx-odyssey-parts.js | WHL-18-5X114-MDX3 new (S1-3) | insert new line immediately after line 692 |
| 46 | honda-pilot-mdx-odyssey-parts.js | WHL-17-5X114-RL3 -> WHL-17-5X120-RL3 (Accord-c) | replace whole line: `  {"category":"Wheels","partName":"Alloy wheel 17in, 5x120, 64.1mm bore, M14x1.5 (Odyssey ...` |
| 47 | honda-pilot-mdx-odyssey-parts.js | WHL-20-5X120-MDX3 re-scope 2017-20 (S1-3) | replace whole line: `  {"category":"Wheels","partName":"Alloy wheel 20in, 5x120, 64.1mm bore, M14x1.5 (MDX Gen ...` |
| 48 | honda-pilot-mdx-odyssey-parts.js | WHL-STEEL-16-5X114-RL3 -> WHL-STEEL-16-5X120-RL3 (Accord-c) | replace whole line: `  {"category":"Wheels","partName":"Steel wheel 16in, 5x120, 64.1mm bore, M14x1.5 (Odyssey ...` |
| 49 | honda-pilot-mdx-odyssey-parts.js | SWAP-WHL-5X120-ON-5X114 partName (Accord-c) | replace "partName":"SWAP - NOT BOLT-ON: 5x120 wheels onto a 5x114.3 ... substring in line 717 |
| 50 | honda-pilot-mdx-odyssey-parts.js | SWAP-WHL-5X120-ON-5X114 donors (Accord-c) | replace "Honda Odyssey 2nd gen RL1 1999-2004 (North America)","Honda... substring in line 717 |
| 51 | honda-pilot-mdx-odyssey-parts.js | SWAP-WHL-5X114-ON-5X120 fits (Accord-c) | replace "Acura MDX 1st gen YD1 2001-2006","Honda Odyssey 5th gen RL6... substring in line 718 |
| 52 | honda-pilot-mdx-odyssey-parts.js | SWAP-WHL-5X114-ON-5X120 note (Accord-c) | replace Note the Odyssey RL6 is 5x114.3 even in 2026 - its wheels do... substring in line 718 |
| 53 | honda-pilot-mdx-odyssey-parts.js | SWAP-BRK-330-RL3 note (Accord-c) | replace SWAP - NOT BOLT-ON as a single part. The 330mm Pilot Gen 2 /... substring in line 721 |
| 54 | honda-pilot-mdx-odyssey-parts.js | SWAP-BRK-330-RL3 uncertain flag (Accord-c) | replace "boltOn":false,"uncertain":false} substring in line 721 |
| 55 | honda-pilot-mdx-odyssey-parts.js | SWAP-5X120-ON-5X114 partName (Accord-c) | replace "partName":"SWAP - NOT BOLT-ON: 5x120 hubs / brakes onto a 5... substring in line 722 |
| 56 | honda-pilot-mdx-odyssey-parts.js | SWAP-5X120-ON-5X114 donors (Accord-c) | replace "Honda Odyssey 2nd gen RL1 1999-2004 (North America)","Honda... substring in line 722 |
| 57 | honda-pilot-mdx-odyssey-parts.js | SWAP-5X120-ON-5X114 note (Accord-c) | replace 5x120 hubs, rotors and wheels from Pilot Gen 2+, MDX Gen 2+,... substring in line 722 |
| 58 | honda-vehicles.js | Odyssey NA 1st gen wheels note (Accord-h) | replace note: "Per project parts file header (all NA Odysseys 5x114.... substring in line 76 |
| 59 | honda-vehicles.js | Odyssey NA 3rd gen wheels (Accord-c) | replace wheels: {boltPattern: "5x114.3", centreBoreMm: 64.1, stud: "... substring in line 78 |
| 60 | honda-vehicles.js | Odyssey NA 3rd gen brakes note (Accord-c) | replace Front 320mm (FRONT-ROTOR-320-5X114, uncertain:true). Rear ro... substring in line 78 |
| 61 | honda-vehicles.js | Odyssey NA 3rd gen sources (Accord-c) | replace "Project parts file honda-pilot-mdx-odyssey-parts.js (FRONT-... substring in line 78 |
| 62 | honda-vehicles.js | Odyssey NA 4th gen wheels (Accord-c) | replace wheels: {boltPattern: "5x114.3", centreBoreMm: 64.1, stud: "... substring in line 79 |
| 63 | honda-vehicles.js | Odyssey NA 4th gen brakes note (Accord-c) | replace Front 320mm / rear 330mm (FRONT-ROTOR-320-5X114 / REAR-ROTOR... substring in line 79 |
| 64 | honda-vehicles.js | Odyssey NA 4th gen sources (Accord-c) | replace "Project parts file honda-pilot-mdx-odyssey-parts.js (FRONT-... substring in line 79 |
| 65 | honda-vehicles.js | Odyssey NA 5th gen wheels (Accord-c) | replace wheels: {boltPattern: "5x114.3", centreBoreMm: 64.1, stud: "... substring in line 80 |
| 66 | honda-vehicles.js | Odyssey NA 5th gen brakes note (Accord-c) | replace Front 320mm / rear 330mm (FRONT-ROTOR-320-5X114 / REAR-ROTOR... substring in line 80 |
| 67 | honda-vehicles.js | Odyssey NA 5th gen sources (Accord-c) | replace "Project parts file honda-pilot-mdx-odyssey-parts.js (FRONT-... substring in line 80 |
| 68 | honda-vehicles.js | RLX wheels stud M14x1.5 (Accord-RLX) | replace wheels: {boltPattern: "5x120", centreBoreMm: 64.1, stud: "M1... substring in line 118 |
| 69 | honda-vehicles.js | CL 1st gen wheels note (Accord-a) | replace note: "4-cyl (WHL-4X114-YA1, verified). 3.0CL V6 is 5x114.3/... substring in line 120 |
| 70 | honda-vehicles.js | CL 1st gen sources (Accord-a) | replace "Project parts file WHL-4X114-YA1, WHL-5X114-YA1-V6" substring in line 120 |
| 71 | honda-vehicles.js | MDX 3rd gen wheels note (S1-3) | replace Parts-file entries WHL-18/19/20-5X120-MDX3 (uncertain) cover... substring in line 125 |
| 72 | toyota-cars-parts.js | BRK-DISC-275-E120 fits (S2-5) | replace "Toyota Celica 7th gen (T230) 1999-2006" substring in line 146 |
| 73 | toyota-cars-parts.js | BRK-DISC-275-E120 note (S2-5) | replace Like-for-like within the MC-platform family; verify by trim ... substring in line 146 |
| 74 | toyota-cars-parts.js | WHL-AL19-5X112-A90 spec (S2-3) | replace 19in forged alloy wheel, 5x112, 66.6mm bore, M14x1.5 studs (... substring in line 471 |
| 75 | toyota-cars-parts.js | WHL-AL19-5X112-A90 cross-make note (S2-3) | replace same 5x112/66.6mm/M14x1.5 BMW wheel spec on the Z4 G29. substring in line 471 |
| 76 | toyota-cars-parts.js | WHL-AL18-5X112-A90 spec (S2-3) | replace 18in alloy wheel, 5x112, 66.6mm bore, M14x1.5 studs (BMW pat... substring in line 472 |
| 77 | toyota-cars-parts.js | WHL-AL18-5X112-A90 cross-make note (S2-3) | replace same 5x112/66.6mm/M14x1.5 BMW wheel spec on the Z4 G29. substring in line 472 |
| 78 | toyota-vehicles.js | LC300 transmissions list (S2-8) | replace transmissions: ["10AT"] substring in line 102 |
| 79 | toyota-vehicles.js | LC300 transmissions spec row (S2-8) | replace transmissions: [{code: "10AT", note: "Direct Shift 10-speed ... substring in line 102 |
| 80 | toyota-vehicles.js | LC300 wheels note (S2-9) | replace Centre bore 95.1mm per tirewheelguide/Toyota; parts file WHL... substring in line 102 |
| 81 | toyota-vehicles.js | GS 3rd gen engines list (S2-20) | replace engines: ["3GR-FSE", "2GR-FSE", "3UZ-FE", "1UR-FSE"] substring in line 199 |
| 82 | toyota-vehicles.js | GS 3rd gen 2GR-FXE spec row (S2-20) | replace {aspiration: "NA", code: "1UR-FSE", dispCc: 4608, fuel: "pet... substring in line 199 |
| 83 | toyota-suvs-parts.js | WHL-6X139-LC300-17 spec (S2-9) | replace 17in alloy, 6x139.7, 95.2mm bore, M14x1.5 studs. substring in line 230 |
| 84 | toyota-suvs-parts.js | WHL-6X139-LC300-17 note (S2-9) | replace the LC300 centre bore is 95.2mm and the thread is M14x1.5 (a... substring in line 230 |
| 85 | toyota-suvs-parts.js | WHL-6X139-LC300-18 spec (S2-9) | replace 18x7.5J alloy, 6x139.7, 95.2mm bore, M14x1.5 studs, ET60. substring in line 231 |
| 86 | toyota-suvs-parts.js | WHL-6X139-LC300-18 note (S2-9) | replace the LC300 centre bore is 95.2mm and the thread is M14x1.5 (a... substring in line 231 |
| 87 | toyota-suvs-parts.js | WHL-6X139-4RUN-N380 new (S2-10) | insert new line immediately after line 239 |
| 88 | toyota-suvs-parts.js | SWP-5X150-ON-LC300 note (S2-9) | replace the LC300 is 6x139.7 with a 95.2mm centre bore and M14x1.5 s... substring in line 2860 |
| 89 | toyota-trucks-vans-parts.js | WHL-5X114-NOAH note (S2-19) | replace 1st-gen Noah pattern is less well documented - verify before... substring in line 468 |
| 90 | toyota-trucks-vans-parts.js | WHL-5X114-NOAH-R60 new (S2-19) | insert new line immediately after line 468 |
| 91 | lexus-parts.js | BRK-TX-F1 TX500h 400mm (S2-28) | replace TX500h F Sport front 15.7 inch (about 400mm) also unverified... substring in line 214 |
| 92 | lexus-parts.js | BRK-LBX-R1 AWD 281mm (S2-29) | replace AWD (E-Four) rear may be 281mm - verify by VIN. substring in line 222 |


### Pass 2 — Slices 3–4 (264 in patch; 252 applied — changes #225–236, the Villager V42→V41 partCode renames, were dropped by coordinator decision, see §5)

| # | File | Entry / item | Change |
|---|---|---|---|
| 1 | buick-gmc-cadillac-parts.js | BRK-F-DTS-1ST-GEN-G-BODY — front 323/330mm | replace whole line: `  {"category":"Brake","partName":"Front brake discs and pads — Cadillac DTS 1st gen (G-bod...` |
| 2 | buick-gmc-cadillac-parts.js | WHL-SIERRA-2ND-GEN-GMT900-HD — 8x165.1 (2007-10) / 8x180 (2011-13) | replace whole line: `{"category":"Wheels","partName":"Wheels / hubs — 8x165.1 (2007-2010) / 8x180 (2011-2013) /...` |
| 3 | chevrolet-parts.js | WHL-SILVERADO-2ND-GEN-GMT900-HD — 8x165.1 (2007-10) / 8x180 (2011-13) | replace whole line: `{"category":"Wheels","partName":"Wheels / hubs — 8x165.1 (2007-2010) / 8x180 (2011-2013) /...` |
| 4 | ford-parts.js | BRK-R-AEROSTAR-1ST-GEN-TAIL-ONLY — rear drums throughout | replace whole line: `  {"category": "Brake", "partName": "Rear brake set — Aerostar 1st gen — tail only 1990-19...` |
| 5 | ford-parts.js | BRK-F-C-MAX-1ST-GEN-C214 — front 278mm | replace whole line: `  {"category": "Brake", "partName": "Front brake disc and caliper set — C-Max 1st gen (C21...` |
| 6 | ford-parts.js | BRK-F-ESCORT-4TH-GEN-NORTH-AMERICA — front 257mm | replace whole line: `  {"category": "Brake", "partName": "Front brake disc and caliper set — Escort 4th gen — N...` |
| 7 | ford-parts.js | BRK-R-ESCORT-4TH-GEN-NORTH-AMERICA — rear 250mm discs | replace whole line: `  {"category": "Brake", "partName": "Rear brake set — Escort 4th gen — North America 1997-...` |
| 8 | ford-parts.js | BRK-F-F-150-8TH-GEN-TAIL-ONLY — front 298mm | replace whole line: `  {"category": "Brake", "partName": "Front brake disc and caliper set — F-150 8th gen — ta...` |
| 9 | ford-parts.js | BRK-R-F-150-8TH-GEN-TAIL-ONLY — rear drums 280mm | replace whole line: `  {"category": "Brake", "partName": "Rear brake set — F-150 8th gen — tail only 1990-1991"...` |
| 10 | ford-parts.js | BRK-F-GALAXY-1ST-GEN-VX62 — front 288mm | replace whole line: `  {"category": "Brake", "partName": "Front brake disc and caliper set — Galaxy 1st gen (VX...` |
| 11 | ford-parts.js | BRK-F-MONDEO-3RD-GEN-MK3-CD132 — front 300mm | replace whole line: `  {"category": "Brake", "partName": "Front brake disc and caliper set — Mondeo 3rd gen (Mk...` |
| 12 | ford-parts.js | BRK-R-MONDEO-3RD-GEN-MK3-CD132 — rear 280mm | replace whole line: `  {"category": "Brake", "partName": "Rear brake set — Mondeo 3rd gen (Mk3, CD132) 2000-200...` |
| 13 | ford-parts.js | BRK-F-MUSTANG-7TH-GEN-S650 — front 320/352/390mm | replace whole line: `  {"category": "Brake", "partName": "Front brake disc and caliper set — Mustang 7th gen (S...` |
| 14 | ford-parts.js | BRK-R-MUSTANG-7TH-GEN-S650 — rear 355mm (PP/DH) | replace whole line: `  {"category": "Brake", "partName": "Rear brake set — Mustang 7th gen (S650) 2024-2026", "...` |
| 15 | ford-parts.js | BRK-F-THUNDERBIRD-11TH-GEN-DEW98 — front 300mm | replace whole line: `  {"category": "Brake", "partName": "Front brake disc and caliper set — Thunderbird 11th g...` |
| 16 | ford-parts.js | BRK-R-THUNDERBIRD-11TH-GEN-DEW98 — rear 288mm | replace whole line: `  {"category": "Brake", "partName": "Rear brake set — Thunderbird 11th gen (DEW98) 2002-20...` |
| 17 | ford-vehicles.js | Ford Fiesta Mk3 — engines | replace engines array substring in line 17 |
| 18 | ford-vehicles.js | Ford Fiesta Mk3 — notes | replace notes substring in line 17 |
| 19 | ford-vehicles.js | Ford Fiesta Mk3 — transmissions | replace transmissions array substring in line 17 |
| 20 | ford-vehicles.js | Ford Fiesta Mk4 — engines | replace engines array substring in line 18 |
| 21 | ford-vehicles.js | Ford Fiesta Mk5 — engines | replace engines array substring in line 19 |
| 22 | ford-vehicles.js | Ford Fiesta Mk6 — engines | replace engines array substring in line 20 |
| 23 | ford-vehicles.js | Ford Fiesta Mk6 — notes | replace notes substring in line 20 |
| 24 | ford-vehicles.js | Ford Fiesta Mk6 — transmissions | replace transmissions array substring in line 20 |
| 25 | ford-vehicles.js | Ford Fiesta Mk7 — chassisCodes | replace chassisCodes substring in line 21 |
| 26 | ford-vehicles.js | Ford Fiesta Mk7 — engines | replace engines array substring in line 21 |
| 27 | ford-vehicles.js | Ford Fiesta Mk7 — notes | replace notes substring in line 21 |
| 28 | ford-vehicles.js | Ford Fiesta Mk7 — transmissions | replace transmissions array substring in line 21 |
| 29 | ford-vehicles.js | Ford Puma crossover — engines | replace engines array substring in line 25 |
| 30 | ford-vehicles.js | Ford Puma crossover — notes | replace notes substring in line 25 |
| 31 | ford-vehicles.js | Ford Focus Mk4 — engines | replace engines array substring in line 29 |
| 32 | ford-vehicles.js | Ford Focus Mk4 — notes | replace notes substring in line 29 |
| 33 | ford-vehicles.js | Ford Focus Mk4 — transmissions | replace transmissions array substring in line 29 |
| 34 | ford-vehicles.js | Ford Escort NA 3rd gen — engines | replace engines array substring in line 32 |
| 35 | ford-vehicles.js | Ford Mondeo Mk4 — engines | replace engines array substring in line 37 |
| 36 | ford-vehicles.js | Ford Mondeo Mk5 — engines | replace engines array substring in line 38 |
| 37 | ford-vehicles.js | Ford Mondeo Mk5 — notes | replace notes substring in line 38 |
| 38 | ford-vehicles.js | Ford Mondeo Mk5 — transmissions | replace transmissions array substring in line 38 |
| 39 | ford-vehicles.js | Ford Mondeo China — notes | replace notes substring in line 39 |
| 40 | ford-vehicles.js | Ford Mondeo China — transmissions | replace transmissions array substring in line 39 |
| 41 | ford-vehicles.js | Ford Fusion 1st gen — notes | replace notes substring in line 40 |
| 42 | ford-vehicles.js | Ford Fusion 1st gen — transmissions | replace transmissions array substring in line 40 |
| 43 | ford-vehicles.js | Ford Fusion 2nd gen — notes | replace notes substring in line 41 |
| 44 | ford-vehicles.js | Ford Fusion 2nd gen — transmissions | replace transmissions array substring in line 41 |
| 45 | ford-vehicles.js | Ford Mustang 3rd gen — engines | replace engines array substring in line 54 |
| 46 | ford-vehicles.js | Ford Mustang 3rd gen — notes | replace notes substring in line 54 |
| 47 | ford-vehicles.js | Ford Mustang 4th gen — engines | replace engines array substring in line 55 |
| 48 | ford-vehicles.js | Ford Mustang 4th gen — notes + Ford Mustang 4th gen — notes | replace notes substring in line 55 |
| 49 | ford-vehicles.js | Ford Mustang 4th gen — transmissions | replace transmissions array substring in line 55 |
| 50 | ford-vehicles.js | Ford Mustang 6th gen — notes | replace notes substring in line 57 |
| 51 | ford-vehicles.js | Ford Mustang 6th gen — transmissions | replace transmissions array substring in line 57 |
| 52 | ford-vehicles.js | Ford C-Max 2nd gen — engines | replace engines array substring in line 60 |
| 53 | ford-vehicles.js | Ford C-Max 2nd gen — notes + Ford C-Max 2nd gen — notes | replace notes substring in line 60 |
| 54 | ford-vehicles.js | Ford C-Max 2nd gen — transmissions | replace transmissions array substring in line 60 |
| 55 | ford-vehicles.js | Ford S-Max 1st gen — engines | replace engines array substring in line 61 |
| 56 | ford-vehicles.js | Ford S-Max 1st gen — notes | replace notes substring in line 61 |
| 57 | ford-vehicles.js | Ford S-Max 2nd gen — engines | replace engines array substring in line 62 |
| 58 | ford-vehicles.js | Ford S-Max 2nd gen — notes | replace notes substring in line 62 |
| 59 | ford-vehicles.js | Ford S-Max 2nd gen — transmissions | replace transmissions array substring in line 62 |
| 60 | ford-vehicles.js | Ford Galaxy 2nd gen — engines | replace engines array substring in line 64 |
| 61 | ford-vehicles.js | Ford Galaxy 2nd gen — notes | replace notes substring in line 64 |
| 62 | ford-vehicles.js | Ford Galaxy 3rd gen — engines | replace engines array substring in line 65 |
| 63 | ford-vehicles.js | Ford Galaxy 3rd gen — notes | replace notes substring in line 65 |
| 64 | ford-vehicles.js | Ford Galaxy 3rd gen — transmissions | replace transmissions array substring in line 65 |
| 65 | ford-vehicles.js | Ford Escape 1st gen — notes | replace notes substring in line 68 |
| 66 | ford-vehicles.js | Ford Escape 1st gen — transmissions | replace transmissions array substring in line 68 |
| 67 | ford-vehicles.js | Ford Escape/Kuga 2nd gen — engines | replace engines array substring in line 69 |
| 68 | ford-vehicles.js | Ford Escape/Kuga 2nd gen — notes | replace notes substring in line 69 |
| 69 | ford-vehicles.js | Ford Escape/Kuga 2nd gen — transmissions | replace transmissions array substring in line 69 |
| 70 | ford-vehicles.js | Ford Escape/Kuga 4th gen — notes | replace notes substring in line 71 |
| 71 | ford-vehicles.js | Ford Escape/Kuga 4th gen — transmissions | replace transmissions array substring in line 71 |
| 72 | ford-vehicles.js | Ford Edge 1st gen — engines | replace engines array substring in line 72 |
| 73 | ford-vehicles.js | Ford Edge 1st gen — notes | replace notes substring in line 72 |
| 74 | ford-vehicles.js | Ford Expedition 2nd gen — notes | replace notes substring in line 81 |
| 75 | ford-vehicles.js | Ford Ranger 4th gen — engines | replace engines array substring in line 89 |
| 76 | ford-vehicles.js | Ford Ranger 4th gen — notes + Ford Ranger 4th gen — notes | replace notes substring in line 89 |
| 77 | ford-vehicles.js | Ford Ranger 4th gen — transmissions | replace transmissions array substring in line 89 |
| 78 | ford-vehicles.js | Ford Ranger T6 — engines | replace engines array substring in line 90 |
| 79 | ford-vehicles.js | Ford Ranger T6 — notes + Ford Ranger T6 — notes | replace notes substring in line 90 |
| 80 | ford-vehicles.js | Ford Ranger T6 — transmissions | replace transmissions array substring in line 90 |
| 81 | ford-vehicles.js | Ford Maverick — notes | replace notes substring in line 92 |
| 82 | ford-vehicles.js | Ford Maverick — transmissions | replace transmissions array substring in line 92 |
| 83 | ford-vehicles.js | Ford F-150 8th gen — tail only — engines | replace engines array substring in line 93 |
| 84 | ford-vehicles.js | Ford F-150 8th gen — tail only — notes | replace notes substring in line 93 |
| 85 | ford-vehicles.js | Ford F-150 9th gen — engines | replace engines array substring in line 94 |
| 86 | ford-vehicles.js | Ford F-150 9th gen — notes | replace notes substring in line 94 |
| 87 | ford-vehicles.js | Ford F-150 12th gen — notes | replace notes substring in line 97 |
| 88 | ford-vehicles.js | Ford F-150 13th gen — engines | replace engines array substring in line 98 |
| 89 | ford-vehicles.js | Ford F-150 13th gen — notes | replace notes substring in line 98 |
| 90 | ford-vehicles.js | Ford F-150 14th gen — notes | replace notes substring in line 99 |
| 91 | ford-vehicles.js | Ford E-Series 4th gen — engines | replace engines array substring in line 105 |
| 92 | ford-vehicles.js | Ford E-Series 4th gen — notes | replace notes substring in line 105 |
| 93 | ford-vehicles.js | Ford Transit Mk5 — engines | replace engines array substring in line 108 |
| 94 | ford-vehicles.js | Ford Transit Mk5 — notes | replace notes substring in line 108 |
| 95 | ford-vehicles.js | Ford Transit Mk7 — engines | replace engines array substring in line 110 |
| 96 | ford-vehicles.js | Ford Transit Mk7 — notes | replace notes substring in line 110 |
| 97 | ford-vehicles.js | Ford Transit Mk7 — transmissions | replace transmissions array substring in line 110 |
| 98 | ford-vehicles.js | Ford Transit Connect V408 — notes | replace notes substring in line 112 |
| 99 | ford-vehicles.js | Ford Transit Connect V408 — transmissions | replace transmissions array substring in line 112 |
| 100 | ford-vehicles.js | Ford Aerostar — engines | replace engines array substring in line 113 |
| 101 | ford-vehicles.js | Ford Aerostar — notes | replace notes substring in line 113 |
| 102 | ford-vehicles.js | Ford Aerostar — transmissions | replace transmissions array substring in line 113 |
| 103 | ford-vehicles.js | Ford Windstar WIN88 — notes | replace notes substring in line 114 |
| 104 | ford-vehicles.js | Ford Windstar WIN96 — notes | replace notes substring in line 115 |
| 105 | ford-vehicles.js | Ford Freestar — notes | replace notes substring in line 116 |
| 106 | ford-vehicles.js | Lincoln Town Car 2nd gen — engines | replace engines array substring in line 118 |
| 107 | ford-vehicles.js | Lincoln Town Car 2nd gen — notes | replace notes substring in line 118 |
| 108 | ford-vehicles.js | Lincoln Continental 10th gen — notes | replace notes substring in line 121 |
| 109 | ford-vehicles.js | Lincoln Continental 11th gen — engines | replace engines array substring in line 122 |
| 110 | ford-vehicles.js | Lincoln Continental 11th gen — notes | replace notes substring in line 122 |
| 111 | ford-vehicles.js | Lincoln Mark VIII — notes | replace notes substring in line 124 |
| 112 | ford-vehicles.js | Lincoln LS — notes | replace notes substring in line 125 |
| 113 | ford-vehicles.js | Lincoln LS — transmissions | replace transmissions array substring in line 125 |
| 114 | ford-vehicles.js | Lincoln MKZ 1st gen — notes | replace notes substring in line 126 |
| 115 | ford-vehicles.js | Lincoln MKZ 1st gen — transmissions | replace transmissions array substring in line 126 |
| 116 | ford-vehicles.js | Lincoln MKZ 2nd gen — notes | replace notes substring in line 127 |
| 117 | ford-vehicles.js | Lincoln MKZ 2nd gen — transmissions | replace transmissions array substring in line 127 |
| 118 | ford-vehicles.js | Lincoln MKS — notes | replace notes substring in line 128 |
| 119 | ford-vehicles.js | Lincoln MKX/Nautilus CD4 — notes | replace notes substring in line 130 |
| 120 | ford-vehicles.js | Lincoln MKX/Nautilus CD4 — transmissions | replace transmissions array substring in line 130 |
| 121 | ford-vehicles.js | Lincoln Nautilus CDX707 — notes | replace notes substring in line 131 |
| 122 | ford-vehicles.js | Lincoln Nautilus CDX707 — transmissions | replace transmissions array substring in line 131 |
| 123 | ford-vehicles.js | Lincoln Corsair — notes | replace notes substring in line 133 |
| 124 | ford-vehicles.js | Lincoln Corsair — transmissions | replace transmissions array substring in line 133 |
| 125 | ford-vehicles.js | Lincoln Navigator 2nd gen — notes | replace notes substring in line 137 |
| 126 | ford-vehicles.js | Lincoln Navigator 2nd gen — transmissions | replace transmissions array substring in line 137 |
| 127 | ford-vehicles.js | Lincoln Navigator 3rd gen — notes | replace notes substring in line 138 |
| 128 | ford-vehicles.js | Lincoln MKT — engines | replace engines array substring in line 141 |
| 129 | ford-vehicles.js | Lincoln MKT — notes | replace notes substring in line 141 |
| 130 | gm-vehicles.js | Chevrolet Lumina 1st gen — engines | replace engines array substring in line 22 |
| 131 | gm-vehicles.js | Chevrolet Lumina 1st gen — notes | replace notes substring in line 22 |
| 132 | gm-vehicles.js | Chevrolet Monte Carlo 6th gen — engines | replace engines array substring in line 25 |
| 133 | gm-vehicles.js | Chevrolet Monte Carlo 6th gen — notes | replace notes substring in line 25 |
| 134 | gm-vehicles.js | Chevrolet Camaro 4th gen — engines | replace engines array substring in line 30 |
| 135 | gm-vehicles.js | Chevrolet Camaro 4th gen — notes | replace notes substring in line 30 |
| 136 | gm-vehicles.js | Chevrolet Camaro 5th gen — engines | replace engines array substring in line 31 |
| 137 | gm-vehicles.js | Chevrolet Impala 8th gen — engines | replace engines array substring in line 39 |
| 138 | gm-vehicles.js | Chevrolet Impala 8th gen — notes | replace notes substring in line 39 |
| 139 | gm-vehicles.js | Chevrolet Impala 9th gen — engines | replace engines array substring in line 40 |
| 140 | gm-vehicles.js | Chevrolet Impala 9th gen — notes | replace notes substring in line 40 |
| 141 | gm-vehicles.js | Chevrolet Malibu 5th gen — engines | replace engines array substring in line 41 |
| 142 | gm-vehicles.js | Chevrolet Malibu 5th gen — notes + Chevrolet Malibu 5th gen — notes | replace notes substring in line 41 |
| 143 | gm-vehicles.js | Chevrolet Malibu 6th gen — notes | replace notes substring in line 42 |
| 144 | gm-vehicles.js | Chevrolet Malibu 6th gen — transmissions | replace transmissions array substring in line 42 |
| 145 | gm-vehicles.js | Chevrolet Malibu 6th gen — yearEnd | replace yearEnd substring in line 42 |
| 146 | gm-vehicles.js | Chevrolet Malibu 8th gen — engines | replace engines array substring in line 44 |
| 147 | gm-vehicles.js | Chevrolet Malibu 8th gen — notes | replace notes substring in line 44 |
| 148 | gm-vehicles.js | Chevrolet Spark — generation | replace generation substring in line 51 |
| 149 | gm-vehicles.js | Chevrolet Spark — notes | replace notes substring in line 51 |
| 150 | gm-vehicles.js | Chevrolet Colorado 1st gen — engines | replace engines array substring in line 59 |
| 151 | gm-vehicles.js | Chevrolet Colorado 1st gen — notes | replace notes substring in line 59 |
| 152 | gm-vehicles.js | Chevrolet Silverado C/K 4th gen — notes | replace notes substring in line 62 |
| 153 | gm-vehicles.js | Chevrolet Silverado C/K 4th gen — transmissions | replace transmissions array substring in line 62 |
| 154 | gm-vehicles.js | Chevrolet Silverado 1st gen — notes | replace notes substring in line 63 |
| 155 | gm-vehicles.js | Chevrolet Silverado 1st gen — transmissions | replace transmissions array substring in line 63 |
| 156 | gm-vehicles.js | Chevrolet Silverado 2nd gen — notes | replace notes substring in line 64 |
| 157 | gm-vehicles.js | Chevrolet Silverado 2nd gen — transmissions | replace transmissions array substring in line 64 |
| 158 | gm-vehicles.js | Chevrolet Silverado 3rd gen — engines | replace engines array substring in line 65 |
| 159 | gm-vehicles.js | Chevrolet Silverado 3rd gen — notes | replace notes substring in line 65 |
| 160 | gm-vehicles.js | Chevrolet Silverado 4th gen — engines | replace engines array substring in line 66 |
| 161 | gm-vehicles.js | Chevrolet Silverado 4th gen — notes | replace notes substring in line 66 |
| 162 | gm-vehicles.js | Chevrolet Tahoe 3rd gen — engines | replace engines array substring in line 70 |
| 163 | gm-vehicles.js | Chevrolet Tahoe 3rd gen — notes | replace notes substring in line 70 |
| 164 | gm-vehicles.js | Chevrolet Express 1st gen — engines | replace engines array substring in line 94 |
| 165 | gm-vehicles.js | Chevrolet Express 1st gen — notes | replace notes substring in line 94 |
| 166 | gm-vehicles.js | Chevrolet Express 2nd gen — engines | replace engines array substring in line 95 |
| 167 | gm-vehicles.js | Chevrolet Express 2nd gen — notes | replace notes substring in line 95 |
| 168 | gm-vehicles.js | Chevrolet Lumina APV — engines | replace engines array substring in line 96 |
| 169 | gm-vehicles.js | Chevrolet Lumina APV — notes | replace notes substring in line 96 |
| 170 | gm-vehicles.js | Chevrolet Avalanche 2nd gen — notes | replace notes substring in line 101 |
| 171 | gm-vehicles.js | Chevrolet Avalanche 2nd gen — transmissions | replace transmissions array substring in line 101 |
| 172 | gm-vehicles.js | Buick Century 5th gen (A-body) — engines | replace engines array substring in line 103 |
| 173 | gm-vehicles.js | Buick Century 5th gen (A-body) — notes | replace notes substring in line 103 |
| 174 | gm-vehicles.js | Buick Regal 5th gen — notes | replace notes substring in line 107 |
| 175 | gm-vehicles.js | Buick Regal 5th gen — transmissions | replace transmissions array substring in line 107 |
| 176 | gm-vehicles.js | Buick Verano — notes | replace notes substring in line 118 |
| 177 | gm-vehicles.js | Buick Verano — transmissions | replace transmissions array substring in line 118 |
| 178 | gm-vehicles.js | Buick Rendezvous — engines | replace engines array substring in line 126 |
| 179 | gm-vehicles.js | Buick Rendezvous — notes | replace notes substring in line 126 |
| 180 | gm-vehicles.js | Buick Roadmaster — engines | replace engines array substring in line 129 |
| 181 | gm-vehicles.js | Buick Roadmaster — notes | replace notes substring in line 129 |
| 182 | gm-vehicles.js | Buick Envista — notes | replace notes substring in line 132 |
| 183 | gm-vehicles.js | Buick Skylark — engines | replace engines array substring in line 134 |
| 184 | gm-vehicles.js | Buick Skylark — notes | replace notes substring in line 134 |
| 185 | gm-vehicles.js | GMC Canyon 1st gen — engines | replace engines array substring in line 137 |
| 186 | gm-vehicles.js | GMC Canyon 1st gen — notes | replace notes substring in line 137 |
| 187 | gm-vehicles.js | GMC Yukon 1st gen — notes | replace notes substring in line 145 |
| 188 | gm-vehicles.js | GMC Yukon 1st gen — transmissions | replace transmissions array substring in line 145 |
| 189 | gm-vehicles.js | GMC Yukon 3rd gen — engines | replace engines array substring in line 147 |
| 190 | gm-vehicles.js | GMC Yukon 3rd gen — notes | replace notes substring in line 147 |
| 191 | gm-vehicles.js | GMC Terrain 3rd gen — notes | replace notes substring in line 152 |
| 192 | gm-vehicles.js | GMC Terrain 3rd gen — transmissions | replace transmissions array substring in line 152 |
| 193 | gm-vehicles.js | GMC Acadia 1st gen — notes | replace notes substring in line 153 |
| 194 | gm-vehicles.js | GMC Acadia 2nd gen — notes | replace notes substring in line 154 |
| 195 | gm-vehicles.js | GMC Envoy — notes | replace notes substring in line 158 |
| 196 | gm-vehicles.js | GMC Savana 1st gen — engines | replace engines array substring in line 161 |
| 197 | gm-vehicles.js | GMC Savana 1st gen — notes | replace notes substring in line 161 |
| 198 | gm-vehicles.js | GMC Savana 2nd gen — engines | replace engines array substring in line 162 |
| 199 | gm-vehicles.js | GMC Savana 2nd gen — notes | replace notes substring in line 162 |
| 200 | gm-vehicles.js | Cadillac DeVille 8th gen — engines | replace engines array substring in line 165 |
| 201 | gm-vehicles.js | Cadillac DeVille 8th gen — notes | replace notes substring in line 165 |
| 202 | gm-vehicles.js | Cadillac Seville 4th gen — engines | replace engines array substring in line 168 |
| 203 | gm-vehicles.js | Cadillac Seville 4th gen — notes | replace notes substring in line 168 |
| 204 | gm-vehicles.js | Cadillac Eldorado 11th gen — engines | replace engines array substring in line 171 |
| 205 | gm-vehicles.js | Cadillac Eldorado 11th gen — notes | replace notes substring in line 171 |
| 206 | gm-vehicles.js | Cadillac Fleetwood RWD — engines | replace engines array substring in line 173 |
| 207 | gm-vehicles.js | Cadillac Fleetwood RWD — notes | replace notes substring in line 173 |
| 208 | gm-vehicles.js | Cadillac Brougham — notes | replace notes substring in line 174 |
| 209 | gm-vehicles.js | Cadillac Catera — notes | replace notes substring in line 176 |
| 210 | gm-vehicles.js | Cadillac Catera — transmissions | replace transmissions array substring in line 176 |
| 211 | gm-vehicles.js | Cadillac CTS 1st gen — notes | replace notes substring in line 177 |
| 212 | gm-vehicles.js | Cadillac CTS 1st gen — transmissions | replace transmissions array substring in line 177 |
| 213 | gm-vehicles.js | Cadillac STS — notes | replace notes substring in line 184 |
| 214 | gm-vehicles.js | Cadillac Escalade 3rd gen — engines | replace engines array substring in line 196 |
| 215 | gm-vehicles.js | Cadillac Escalade 3rd gen — notes | replace notes substring in line 196 |
| 216 | gm-vehicles.js | Cadillac Escalade 3rd gen — transmissions | replace transmissions array substring in line 196 |
| 217 | gm-vehicles.js | Cadillac Escalade 4th gen — notes | replace notes substring in line 197 |
| 218 | gm-vehicles.js | Cadillac Escalade 4th gen — transmissions | replace transmissions array substring in line 197 |
| 219 | lincoln-parts.js | BRK-F-CORSAIR-1ST-GEN-C2 — front 308mm | replace whole line: `  {"category": "Brake", "partName": "Front brake disc and caliper set — Corsair 1st gen (C...` |
| 220 | lincoln-parts.js | BRK-R-CORSAIR-1ST-GEN-C2 — rear 302mm | replace whole line: `  {"category": "Brake", "partName": "Rear brake set — Corsair 1st gen (C2) 2020-2026", "pa...` |
| 221 | lincoln-parts.js | BRK-F-MARK-VII-1ST-GEN-TAIL-ONLY — front 277mm | replace whole line: `  {"category": "Brake", "partName": "Front brake disc and caliper set — Mark VII 1st gen —...` |
| 222 | lincoln-parts.js | BRK-R-MARK-VII-1ST-GEN-TAIL-ONLY — rear split 289/267mm | replace whole line: `  {"category": "Brake", "partName": "Rear brake set — Mark VII 1st gen — tail only 1990-19...` |
| 223 | mercury-parts.js | BRK-F-TRACER-4TH-GEN-NORTH-AMERICA — front 257mm | replace whole line: `  {"category": "Brake", "partName": "Front brake disc and caliper set — Tracer 4th gen — N...` |
| 224 | mercury-parts.js | BRK-R-TRACER-4TH-GEN-NORTH-AMERICA — rear 250mm discs | replace whole line: `  {"category": "Brake", "partName": "Rear brake set — Tracer 4th gen — North America 1997-...` |
| 225 | mercury-parts.js | BRK-F-VILLAGER-2ND-GEN-V41 — partCode V42 -> V41 + BRK-F-VILLAGER-2ND-GEN-V41 — note cross-reference V42 -> V41 | replace whole line: `  {"category": "Brake", "partName": "Front brake disc and caliper set — Villager 2nd gen (...` |
| 226 | mercury-parts.js | BRK-R-VILLAGER-2ND-GEN-V41 — partCode V42 -> V41 | replace whole line: `  {"category": "Brake", "partName": "Rear brake set — Villager 2nd gen (V41) 1999-2002", "...` |
| 227 | mercury-parts.js | SUS-F-VILLAGER-2ND-GEN-V41 — partCode V42 -> V41 | replace whole line: `  {"category": "Suspension", "partName": "Front strut and spring set — Villager 2nd gen (V...` |
| 228 | mercury-parts.js | SUS-R-VILLAGER-2ND-GEN-V41 — partCode V42 -> V41 | replace whole line: `  {"category": "Suspension", "partName": "Rear suspension set — Villager 2nd gen (V41) 199...` |
| 229 | mercury-parts.js | WHL-VILLAGER-2ND-GEN-V41 — partCode V42 -> V41 | replace whole line: `  {"category": "Wheels", "partName": "Wheel and hub set — 5x114.3 / 66.1mm bore / M12x1.25...` |
| 230 | mercury-parts.js | BOD-F-VILLAGER-2ND-GEN-V41 — partCode V42 -> V41 | replace whole line: `  {"category": "Body", "partName": "Front body set (bumper, grille, bonnet, wings) — Villa...` |
| 231 | mercury-parts.js | BOD-L-VILLAGER-2ND-GEN-V41 — partCode V42 -> V41 | replace whole line: `  {"category": "Body", "partName": "Headlamp and tail lamp set — Villager 2nd gen (V41) 19...` |
| 232 | mercury-parts.js | INT-VILLAGER-2ND-GEN-V41 — partCode V42 -> V41 | replace whole line: `  {"category": "Interior", "partName": "Front seat set and interior trim — Villager 2nd ge...` |
| 233 | mercury-parts.js | ELE-ALT-VILLAGER-2ND-GEN-V41 — partCode V42 -> V41 | replace whole line: `  {"category": "Electrical", "partName": "Alternator — Villager 2nd gen (V41) 1999-2002", ...` |
| 234 | mercury-parts.js | ELE-STR-VILLAGER-2ND-GEN-V41 — partCode V42 -> V41 | replace whole line: `  {"category": "Electrical", "partName": "Starter motor — Villager 2nd gen (V41) 1999-2002...` |
| 235 | mercury-parts.js | COO-VILLAGER-2ND-GEN-V41 — partCode V42 -> V41 | replace whole line: `  {"category": "Cooling", "partName": "Radiator and cooling fan set — Villager 2nd gen (V4...` |
| 236 | mercury-parts.js | EXH-VILLAGER-2ND-GEN-V41 — partCode V42 -> V41 | replace whole line: `  {"category": "Exhaust", "partName": "Exhaust system, manifold-back — Villager 2nd gen (V...` |
| 237 | mercury-vehicles.js | Mercury Mariner 1st gen — notes | replace notes substring in line 27 |
| 238 | mercury-vehicles.js | Mercury Mariner 1st gen — transmissions | replace transmissions array substring in line 27 |
| 239 | mercury-vehicles.js | Mercury Mariner 2nd gen — engines | replace engines array substring in line 28 |
| 240 | mercury-vehicles.js | Mercury Mariner 2nd gen — notes | replace notes substring in line 28 |
| 241 | mercury-vehicles.js | Mercury Mariner 2nd gen — transmissions | replace transmissions array substring in line 28 |
| 242 | mercury-vehicles.js | Mercury Milan — notes | replace notes substring in line 29 |
| 243 | mercury-vehicles.js | Mercury Milan — transmissions | replace transmissions array substring in line 29 |
| 244 | mercury-vehicles.js | Mercury Cougar 7th gen — notes | replace notes substring in line 31 |
| 245 | oldsmobile-vehicles.js | Oldsmobile Cutlass Ciera — engines | replace engines array substring in line 15 |
| 246 | oldsmobile-vehicles.js | Oldsmobile Cutlass Ciera — notes | replace notes substring in line 15 |
| 247 | oldsmobile-vehicles.js | Oldsmobile Silhouette 1st gen — engines | replace engines array substring in line 28 |
| 248 | oldsmobile-vehicles.js | Oldsmobile Silhouette 1st gen — notes | replace notes substring in line 28 |
| 249 | pontiac-saturn-oldsmobile-parts.js | BRK-F-VUE-2ND-GEN-THETA — front 296mm | replace whole line: `  {"category":"Brake","partName":"Front brake discs and pads — Saturn Vue 2nd gen (Theta) ...` |
| 250 | pontiac-saturn-oldsmobile-parts.js | BRK-R-VUE-2ND-GEN-THETA — rear 303mm | replace whole line: `  {"category":"Brake","partName":"Rear brake discs / drums and pads — Saturn Vue 2nd gen (...` |
| 251 | pontiac-saturn-oldsmobile-parts.js | BRK-F-CUTLASS-8TH-GEN — front 278mm | replace whole line: `  {"category":"Brake","partName":"Front brake discs and pads — Oldsmobile Cutlass 8th gen ...` |
| 252 | pontiac-saturn-oldsmobile-parts.js | BRK-R-CUTLASS-8TH-GEN — rear drums 225mm | replace whole line: `  {"category":"Brake","partName":"Rear brake discs / drums and pads — Oldsmobile Cutlass 8...` |
| 253 | pontiac-saturn-oldsmobile-parts.js | BRK-F-ALERO-1ST-GEN — front 278mm | replace whole line: `  {"category":"Brake","partName":"Front brake discs and pads — Oldsmobile Alero 1st gen 19...` |
| 254 | pontiac-saturn-oldsmobile-parts.js | BRK-R-ALERO-1ST-GEN — rear drums 225mm | replace whole line: `  {"category":"Brake","partName":"Rear brake discs / drums and pads — Oldsmobile Alero 1st...` |
| 255 | pontiac-vehicles.js | Pontiac Grand Am 4th gen — notes | replace notes substring in line 17 |
| 256 | pontiac-vehicles.js | Pontiac Grand Am 4th gen — transmissions | replace transmissions array substring in line 17 |
| 257 | pontiac-vehicles.js | Pontiac Grand Prix 5th gen — engines | replace engines array substring in line 19 |
| 258 | pontiac-vehicles.js | Pontiac Grand Prix 5th gen — notes | replace notes substring in line 19 |
| 259 | pontiac-vehicles.js | Pontiac G6 — notes | replace notes substring in line 27 |
| 260 | pontiac-vehicles.js | Pontiac G6 — transmissions | replace transmissions array substring in line 27 |
| 261 | saturn-vehicles.js | Saturn L-Series — notes | replace notes substring in line 19 |
| 262 | saturn-vehicles.js | Saturn L-Series — transmissions | replace transmissions array substring in line 19 |
| 263 | saturn-vehicles.js | Saturn Vue 1st gen — engines | replace engines array substring in line 21 |
| 264 | saturn-vehicles.js | Saturn Vue 1st gen — notes | replace notes substring in line 21 |


### Pass 2 — Slices 5–6 (65 changes)

| # | File | Entry / item | Change |
|---|---|---|---|
| 1 | vw-vehicles.js | Audi A4 3rd gen (B7) — S5-A8 | replace engines array substring in line 81 |
| 2 | vw-vehicles.js | Audi Q3 2nd gen (F3) — S5-B4 | replace engines array substring in line 101 |
| 3 | vw-vehicles.js | Porsche Macan 95B — S5-C1/S5-C2 | replace engines array substring in line 171 |
| 4 | vw-vehicles.js | Porsche 911 991 — S5-C3 | replace engines array substring in line 161 |
| 5 | vw-vehicles.js | Porsche Cayenne 958 — S5-C4 | replace engines array substring in line 169 |
| 6 | vw-vehicles.js | Porsche Panamera 970 — S5-C5 | replace engines array substring in line 172 |
| 7 | vw-vehicles.js | SEAT Leon 3rd gen — S5-D3 | replace engines array substring in line 139 |
| 8 | vw-vehicles.js | SEAT Toledo 4th gen — S5-D7 | replace engines array substring in line 144 |
| 9 | vw-vehicles.js | Cupra Leon 1st gen — S5-D12 | replace transmissions array substring in line 137 |
| 10 | vw-vehicles.js | Cupra Formentor 1st gen — S5-D13 | replace transmissions array substring in line 154 |
| 11 | vw-vehicles.js | Skoda Fabia 1st gen — S5-E1 | replace transmissions array substring in line 112 |
| 12 | vw-vehicles.js | Skoda Octavia 1st gen — S5-E2 | replace transmissions array substring in line 116 |
| 13 | vw-vehicles.js | Skoda Octavia 4th gen — S5-E3 | replace engines array substring in line 119 |
| 14 | vw-vehicles.js | Skoda Octavia 4th gen — S5-E3 | replace transmissions array substring in line 119 |
| 15 | vw-vehicles.js | Skoda Roomster 1st gen — S5-E8 | replace transmissions array substring in line 131 |
| 16 | vw-vehicles.js | Volkswagen Jetta 2nd gen (Mk2) — S5-F1 | replace transmissions array substring in line 28 |
| 17 | vw-vehicles.js | Volkswagen Passat 3rd gen (B3) — S5-F7 | replace transmissions array substring in line 34 |
| 18 | vw-vehicles.js | Volkswagen Passat 3rd gen (B3) — S5-F7 | replace engines array substring in line 34 |
| 19 | vw-vehicles.js | Volkswagen Passat 5th gen (B5) — S5-F9 | replace transmissions array substring in line 36 |
| 20 | vw-vehicles.js | Volkswagen New Beetle — S5-F15 | replace transmissions array substring in line 42 |
| 21 | vw-vehicles.js | Volkswagen Scirocco 2nd gen (Mk2) — S5-F18 | replace engines array substring in line 44 |
| 22 | vw-vehicles.js | Volkswagen Scirocco 2nd gen (Mk2) — S5-F18 (notes) | replace notes substring in line 44 |
| 23 | vw-vehicles.js | Volkswagen Polo 2nd gen (Mk2) — S5-G1 | replace engines array substring in line 16 |
| 24 | vw-vehicles.js | Volkswagen Polo 2nd gen (Mk2) — S5-G1 (notes) | replace notes substring in line 16 |
| 25 | vw-vehicles.js | Volkswagen Golf 4th gen (Mk4) — S5-G6 | replace engines array substring in line 23 |
| 26 | vw-vehicles.js | Volkswagen Touareg 1st gen (7L) — S5-H14 | replace engines array substring in line 49 |
| 27 | audi-parts.js | BRK-DISC-R-330-S4 — S5-P1 | replace partName substring in line 129 |
| 28 | hyundai-vehicles.js | Genesis G70 1st gen (IK) — S6-A1 | replace engines array substring in line 138 |
| 29 | hyundai-vehicles.js | Genesis G70 1st gen (IK) — S6-A1 | replace transmissions array substring in line 138 |
| 30 | hyundai-vehicles.js | Hyundai Sonata 4th gen (EF) — S6-B1 | replace transmissions array substring in line 34 |
| 31 | hyundai-vehicles.js | Hyundai Sonata 5th gen (NF) — S6-B2 | replace transmissions array substring in line 35 |
| 32 | hyundai-vehicles.js | Hyundai Grandeur 3rd gen (XG) — S6-B4 | replace engines array substring in line 40 |
| 33 | hyundai-vehicles.js | Hyundai Sonata 8th gen (DN8) — S6-B6 | replace engines array substring in line 38 |
| 34 | hyundai-vehicles.js | Hyundai Sonata 8th gen (DN8) — S6-B6 | replace transmissions array substring in line 38 |
| 35 | hyundai-vehicles.js | Hyundai Elantra 5th gen (MD) — S6-C4 | replace engines array substring in line 29 |
| 36 | hyundai-vehicles.js | Hyundai Matrix 1st gen (FC) — S6-D1 | replace engines array substring in line 78 |
| 37 | hyundai-vehicles.js | Hyundai Genesis Coupe 1st gen (BK) — S6-D5 | replace platformSharedWith substring in line 76 |
| 38 | hyundai-vehicles.js | Hyundai Creta 1st gen (GS) — S6-E11 | replace engines array substring in line 69 |
| 39 | hyundai-vehicles.js | Hyundai Terracan 1st gen (HP) — S6-E13 | replace engines array substring in line 77 |
| 40 | hyundai-vehicles.js | Kia Optima 3rd gen (TF) — S6-F1 | replace engines array substring in line 104 |
| 41 | hyundai-vehicles.js | Kia Optima 5th gen (DL3) — S6-F3 | replace engines array substring in line 106 |
| 42 | hyundai-vehicles.js | Kia Optima 5th gen (DL3) — S6-F4 | replace transmissions array substring in line 106 |
| 43 | hyundai-vehicles.js | Kia Stinger 1st gen (CK) — S6-F14 | replace notes substring in line 111 |
| 44 | hyundai-vehicles.js | Kia Sportage 5th gen (NQ5) — S6-H4 | replace engines array substring in line 116 |
| 45 | hyundai-vehicles.js | Kia Sportage 5th gen (NQ5) — S6-H4 | replace transmissions array substring in line 116 |
| 46 | hyundai-vehicles.js | Kia Seltos 1st gen (SP2) — S6-H8 | replace engines array substring in line 121 |
| 47 | hyundai-vehicles.js | Kia Seltos 1st gen (SP2) — S6-H8 | replace transmissions array substring in line 121 |
| 48 | hyundai-vehicles.js | Kia Rio Pride (pre-Rio) — S6-G1 | replace transmissions array substring in line 85 |
| 49 | hyundai-parts.js | BETA-1.8-2.0 — S6-P2 (fits) | replace fitsVehicles array substring in line 48 |
| 50 | hyundai-parts.js | BETA-1.8-2.0 — S6-P2 (partName) | replace partName substring in line 48 |
| 51 | hyundai-parts.js | BETA-1.8-2.0 — S6-P2 (notes) | replace notes substring in line 48 |
| 52 | hyundai-parts.js | BRK-FRONT-N-360MM — S6-P3 (fits) | replace fitsVehicles array substring in line 147 |
| 53 | hyundai-parts.js | BRK-FRONT-N-360MM — S6-P3 (partName) | replace partName substring in line 147 |
| 54 | hyundai-parts.js | BRK-FRONT-N-360MM — S6-P3 (notes) | replace notes substring in line 147 |
| 55 | hyundai-parts.js | BRK-REAR-N-360MM — S6-P3 (fits) | replace fitsVehicles array substring in line 311 |
| 56 | hyundai-parts.js | BRK-REAR-N-360MM — S6-P3 (partName) | replace partName substring in line 311 |
| 57 | hyundai-parts.js | BRK-REAR-N-360MM — S6-P3 (notes, SX2 sentence) | replace notes substring in line 311 |
| 58 | hyundai-parts.js | BRK-REAR-N-360MM — S6-P3 (notes, front cross-ref) | replace notes substring in line 311 |
| 59 | genesis-parts.js | GEN-SUS-FRONT-G70 — S6-P5 | replace partName substring in line 76 |
| 60 | genesis-parts.js | GEN-SUS-FRONT-G70 — S6-P5 (notes) | replace notes substring in line 76 |
| 61 | hyundai-parts.js | WHL-4X100-SEPHIA-FB -> WHL-4X100-SEPHIA-FA — S6-P6 (partCode) | replace partCode substring in line 467 |
| 62 | hyundai-parts.js | WHL-4X100-SEPHIA-FB -> WHL-4X100-SEPHIA-FA — S6-P6 (partName) | replace partName substring in line 467 |
| 63 | hyundai-vehicles.js | Kia Sephia 1st gen (FA) — S6-P6 (wheels note) | replace specs.wheels note substring in line 91 |
| 64 | hyundai-vehicles.js | Kia Sephia 1st gen (FA) — S6-P6 (sources) | replace sources substring in line 91 |
| 65 | hyundai-parts.js | BETA-I-1.8-2.0 (new entry) — S6-P2 (apply last: insert shifts later line numbers by +1) | insert new line immediately after line 48 |


### Pass 2 — Slices 7–8 (256 changes)

| # | File | Entry / item | Change |
|---|---|---|---|
| 1 | dodge-chrysler-parts.js | WHL-6X114.3-VIPER | replace fitsVehicles substring in line (add SR I/II) |
| 2 | dodge-chrysler-parts.js | WHL-6X114.3-VIPER — notes | replace notes substring in line (SR I/II extension flagged uncertain) |
| 3 | infiniti-parts.js | TRN-RE4R01A | replace fitsVehicles substring in line (drop Q45 FY33) |
| 4 | infiniti-parts.js | TRN-RE4R01A | replace notes substring in line (Q45 FY33 used RE4R03A) |
| 5 | infiniti-vehicles.js | Infiniti M37 / M56 / Q70 2nd gen (Y51) 2011-2019 — entry engines | replace engines array substring in line 38 |
| 6 | infiniti-vehicles.js | Infiniti M37 / M56 / Q70 2nd gen (Y51) 2011-2019 — specs hybrid row | replace specs engines array substring in line 38 (add row VQ35HR) |
| 7 | infiniti-vehicles.js | Infiniti QX60 2nd gen (L51) 2022-2026 — entry engines | replace engines array substring in line 36 |
| 8 | infiniti-vehicles.js | Infiniti QX60 2nd gen (L51) 2022-2026 — specs VQ35DD row | replace specs engines array substring in line 36 (add row VQ35DD) |
| 9 | infiniti-vehicles.js | Infiniti QX60 2nd gen (L51) 2022-2026 — notes | replace notes substring in line (VQ35DD 2022-2024, KR20DDET from 2025) |
| 10 | infiniti-vehicles.js | Infiniti JX35 / QX60 1st gen (L50) 2013-2020 — entry engines | replace engines array substring in line 35 |
| 11 | infiniti-vehicles.js | Infiniti JX35 / QX60 1st gen (L50) 2013-2020 — entry engines (hybrid) | replace engines array substring in line 35 |
| 12 | infiniti-vehicles.js | Infiniti JX35 / QX60 1st gen (L50) 2013-2020 — specs VQ35DD row | replace specs engines array substring in line 35 (add row VQ35DD) |
| 13 | infiniti-vehicles.js | Infiniti JX35 / QX60 1st gen (L50) 2013-2020 — specs QR25DER row | replace specs engines array substring in line 35 (add row QR25DER) |
| 14 | infiniti-vehicles.js | Infiniti JX35 / QX60 1st gen (L50) 2013-2020 — notes | replace notes substring in line (hybrid is QR25DER, not VQ35DE + motor) |
| 15 | infiniti-vehicles.js | Infiniti JX35 / QX60 1st gen (L50) 2013-2020 — specs VQ35DE note | replace VQ35DE specs note substring in line (omissions now added) |
| 16 | infiniti-vehicles.js | Infiniti FX 2nd gen (S51) 2009-2013 — entry engines | replace engines array substring in line 29 |
| 17 | infiniti-vehicles.js | Infiniti FX 2nd gen (S51) 2009-2013 — specs VQ35HR row | replace specs engines array substring in line 29 (add row VQ35HR) |
| 18 | infiniti-vehicles.js | Infiniti EX35 1st gen (J50) 2008-2013 — entry engines | replace engines array substring in line 24 |
| 19 | infiniti-vehicles.js | Infiniti EX35 1st gen (J50) 2008-2013 — specs VQ37VHR row | replace specs engines array substring in line 24 (add row VQ37VHR) |
| 20 | infiniti-vehicles.js | Infiniti Q50 1st gen (V37) 2014-2024 — entry engines | replace engines array substring in line 21 |
| 21 | infiniti-vehicles.js | Infiniti Q50 1st gen (V37) 2014-2024 — specs hybrid row | replace specs engines array substring in line 21 (add row VQ35HR) |
| 22 | infiniti-vehicles.js | Infiniti Q50 1st gen (V37) 2014-2024 — specs 7G-Tronic row | replace specs transmissions array substring in line 21 (add row 7AT 7G-Tronic) |
| 23 | infiniti-vehicles.js | Infiniti Q50 1st gen (V37) 2014-2024 — notes | replace notes substring in line (hybrid added) |
| 24 | infiniti-vehicles.js | Infiniti G37 1st gen (V36) 2008-2013 — entry transmissions | replace transmissions array substring in line 20 |
| 25 | infiniti-vehicles.js | Infiniti G37 1st gen (V36) 2008-2013 — specs 5AT row | replace specs transmissions array substring in line 20 (add row 5AT RE5R05A) |
| 26 | infiniti-vehicles.js | Infiniti I30 / I35 1st gen (A33) 1996-2004 — entry transmissions | replace transmissions array substring in line 16 |
| 27 | infiniti-vehicles.js | Infiniti I30 / I35 1st gen (A33) 1996-2004 — specs 5MT row | replace specs transmissions array substring in line 16 (add row 5MT) |
| 28 | jeep-ram-parts.js | BRK-DRUM-R-279-DAKOTA | insert 1 new line immediately after line 166 |
| 29 | jeep-ram-parts.js | BRK-ROT-F-289-DAKOTA | insert 1 new line immediately after line 166 |
| 30 | jeep-ram-parts.js | BRK-DRUM-R-330-RAM-HD-BR | insert 1 new line immediately after line 166 |
| 31 | jeep-ram-parts.js | BRK-DRUM-R-279-RAM-BR | insert 1 new line immediately after line 166 |
| 32 | jeep-ram-parts.js | BRK-ROT-R-320-WK | insert 1 new line immediately after line 166 |
| 33 | jeep-ram-parts.js | BRK-ROT-R-305-WJ | insert 1 new line immediately after line 166 |
| 34 | mazda-parts.js | WHEEL-5X114-OLD | replace uncertain flag in line (626 GD split unresolved — see notes) |
| 35 | mazda-parts.js | WHEEL-5X114-OLD | replace notes substring in line (626 GD wheel split recorded) |
| 36 | mazda-vehicles.js | Mazda Millenia TA 1993-2002 — entry transmissions | replace transmissions array substring in line 60 |
| 37 | mazda-vehicles.js | Mazda Millenia TA 1993-2002 — specs 5MT row | replace specs transmissions array substring in line 60 (add row 5MT) |
| 38 | mazda-vehicles.js | Mazda Premacy / Mazda5 3rd gen (CW) 2010-2018 — entry engines | replace engines array substring in line 59 |
| 39 | mazda-vehicles.js | Mazda Premacy / Mazda5 3rd gen (CW) 2010-2018 — notes | replace notes substring in line (CW diesel is the 1.6 Y6, not the 2.0 RF) |
| 40 | mazda-vehicles.js | Mazda Premacy / Mazda5 2nd gen (CR) 2005-2010 — entry engines | replace engines array substring in line 58 |
| 41 | mazda-vehicles.js | Mazda Premacy / Mazda5 2nd gen (CR) 2005-2010 — specs RF row | replace specs engines array substring in line 58 (add row RF) |
| 42 | mazda-vehicles.js | Mazda BT-50 UP/UR 2011-2020 — entry engines | replace engines array substring in line 53 |
| 43 | mazda-vehicles.js | Mazda BT-50 UP/UR 2011-2020 — notes | replace notes substring in line (2.2 is P4AT) |
| 44 | mazda-vehicles.js | Mazda B-Series 4th gen (UN) 1998-2009 — entry engines | replace engines array substring in line 51 |
| 45 | mazda-vehicles.js | Mazda B-Series 4th gen (UN) 1998-2009 — specs Duratec-2.3 row | replace specs engines array substring in line 51 (add row Duratec-2.3) |
| 46 | mazda-vehicles.js | Mazda B-Series 4th gen (UN) 1998-2009 — specs Lima note | replace Lima-2.3 specs note substring in line (Duratec now listed) |
| 47 | mazda-vehicles.js | Mazda B-Series 4th gen (UN) 1998-2009 — notes | replace notes substring in line (Duratec 2.3 year split) |
| 48 | mazda-vehicles.js | Mazda Tribute 2nd gen (CD) 2007-2011 — entry engines | replace engines array substring in line 49 |
| 49 | mazda-vehicles.js | Mazda CX-8 KG 2017-2023 — entry engines | replace engines array substring in line 47 |
| 50 | mazda-vehicles.js | Mazda CX-8 KG 2017-2023 — specs PY-VPTS row | replace specs engines array substring in line 47 (add row PY-VPTS) |
| 51 | mazda-vehicles.js | Mazda CX-8 KG 2017-2023 — notes | replace notes substring in line (2.5T added) |
| 52 | mazda-vehicles.js | Mazda CX-60 KH 2022-2026 — entry engines | replace engines array substring in line 45 |
| 53 | mazda-vehicles.js | Mazda CX-60 KH 2022-2026 — specs PY-VPH row | replace specs engines array substring in line 45 (add row PY-VPH) |
| 54 | mazda-vehicles.js | Mazda CX-7 ER 2006-2012 — entry transmissions | replace transmissions array substring in line 44 |
| 55 | mazda-vehicles.js | Mazda CX-7 ER 2006-2012 — specs 5AT row | replace specs transmissions array substring in line 44 (add row 5AT FS5A-EL) |
| 56 | mazda-vehicles.js | Mazda CX-30 DM 2019-2026 — entry engines | replace engines array substring in line 38 |
| 57 | mazda-vehicles.js | Mazda CX-30 DM 2019-2026 — specs P5 row | replace specs engines array substring in line 38 (remove row P5) |
| 58 | mazda-vehicles.js | Mazda CX-3 DK 2015-2022 — entry engines | replace engines array substring in line 37 |
| 59 | mazda-vehicles.js | Mazda CX-3 DK 2015-2022 — specs S8-DPTS row | replace specs engines array substring in line 37 (add row S8-DPTS) |
| 60 | mazda-vehicles.js | Mazda RX-8 SE3P — notes | replace notes substring in line (brakes resolved 303/323/302) |
| 61 | mazda-vehicles.js | Mazda MX-5 Miata 4th gen (ND) — notes | replace notes substring in line (hub bore resolved 54.1mm) |
| 62 | mazda-vehicles.js | Mazda MX-5 Miata 1st gen (NA) — notes | replace notes substring in line (brakes resolved 235/255) |
| 63 | mitsubishi-parts.js | WHL-4X100-561 | replace fitsVehicles substring in line (add Lancer C58A/C68A + Mirage C50) |
| 64 | mitsubishi-parts.js | WHL-4X100-561 | replace notes substring in line (C58A/C68A + C50 covered) |
| 65 | mitsubishi-parts.js | WHL-4X114-671 | replace fitsVehicles substring in line (add Galant E35A) |
| 66 | mitsubishi-parts.js | WHL-4X114-671 | replace notes substring in line (E35A covered) |
| 67 | mitsubishi-parts.js | 4B12 | replace notes substring in line (PHEV years qualified) |
| 68 | mitsubishi-vehicles.js | Mitsubishi Starion (A18x, tail) 1990 — entry engines | replace engines array substring in line 69 |
| 69 | mitsubishi-vehicles.js | Mitsubishi Starion (A18x, tail) 1990 — entry engines (2.6) | replace engines array substring in line 69 |
| 70 | mitsubishi-vehicles.js | Mitsubishi Raider ND 2006-2009 — notes | replace notes substring in line (hub bore resolved 77.8mm) |
| 71 | mitsubishi-vehicles.js | Mitsubishi Raider ND 2006-2009 — entry uncertain flag | replace entry uncertain flag substring in line (bore dispute resolved) |
| 72 | mitsubishi-vehicles.js | Mitsubishi Raider ND 2006-2009 — specs wheels note | replace wheels note substring in line (entry notes now corrected) |
| 73 | mitsubishi-vehicles.js | Mitsubishi Outlander 4th gen (GM) 2021-2026 — entry transmissions | replace transmissions array substring in line 38 |
| 74 | mitsubishi-vehicles.js | Mitsubishi Outlander 4th gen (GM) 2021-2026 — specs single-speed row | replace specs transmissions array substring in line 38 (add row Single-speed) |
| 75 | mitsubishi-vehicles.js | Mitsubishi Outlander 3rd gen (GF) 2012-2021 — entry engines | replace engines array substring in line 37 |
| 76 | mitsubishi-vehicles.js | Mitsubishi Outlander 3rd gen (GF) 2012-2021 — entry engines (PHEV 2.4) | replace engines array substring in line 37 |
| 77 | mitsubishi-vehicles.js | Mitsubishi Outlander 3rd gen (GF) 2012-2021 — entry transmissions | replace transmissions array substring in line 37 |
| 78 | mitsubishi-vehicles.js | Mitsubishi Outlander 3rd gen (GF) 2012-2021 — specs single-speed row | replace specs transmissions array substring in line 37 (add row Single-speed) |
| 79 | mitsubishi-vehicles.js | Mitsubishi Outlander 3rd gen (GF) 2012-2021 — specs 4B11 note | replace 4B11 specs note substring in line (now listed) |
| 80 | mitsubishi-vehicles.js | Mitsubishi Outlander 3rd gen (GF) 2012-2021 — specs 4B12 note | replace 4B12 specs note substring in line (now listed) |
| 81 | mitsubishi-vehicles.js | Mitsubishi Lancer 7th gen (CY/CZ) 2007-2017 — entry transmissions | replace transmissions array substring in line 21 |
| 82 | mitsubishi-vehicles.js | Mitsubishi Lancer 7th gen (CY/CZ) 2007-2017 — specs TC-SST row | replace specs transmissions array substring in line 21 (add row TC-SST) |
| 83 | nissan-parts.js | WHL-5X1143-CARS | replace fitsVehicles substring in line (add Silvia S15) |
| 84 | nissan-parts.js | SUS-NAV-D23 | replace partName substring in line (rear is 5-link coil, not leaf) |
| 85 | nissan-parts.js | SUS-NAV-D23 | replace notes substring in line (rear suspension corrected) |
| 86 | nissan-parts.js | ENG-GA16DE | replace notes substring in line (B13 110 hp / B14 115 hp split) |
| 87 | nissan-parts.js | SUS-PAT-R50-R (new entry) | insert 1 new line immediately after line 220 |
| 88 | nissan-vehicles.js | Nissan Qashqai 3rd gen (J12) 2021-2026 — entry transmissions | replace transmissions array substring in line 86 |
| 89 | nissan-vehicles.js | Nissan Qashqai 3rd gen (J12) 2021-2026 — specs single-speed row | replace specs transmissions array substring in line 86 (add row Single-speed) |
| 90 | nissan-vehicles.js | Nissan Qashqai 2nd gen (J11) 2014-2020 — entry engines | replace engines array substring in line 85 |
| 91 | nissan-vehicles.js | Nissan Qashqai 1st gen (J10) 2007-2013 — entry transmissions | replace transmissions array substring in line 84 |
| 92 | nissan-vehicles.js | Nissan Qashqai 1st gen (J10) 2007-2013 — specs 6AT row | replace specs transmissions array substring in line 84 (add row 6AT JF613E) |
| 93 | nissan-vehicles.js | Nissan X-Trail 2nd gen (T31) 2007-2013 — entry transmissions | replace transmissions array substring in line 83 |
| 94 | nissan-vehicles.js | Nissan X-Trail 2nd gen (T31) 2007-2013 — specs 6AT row | replace specs transmissions array substring in line 83 (add row 6AT JF613E) |
| 95 | nissan-vehicles.js | Nissan Patrol Y61 1997-2024 — entry transmissions | replace transmissions array substring in line 81 |
| 96 | nissan-vehicles.js | Nissan Patrol Y61 1997-2024 — specs 5AT row | replace specs transmissions array substring in line 81 (add row 5AT RE5R05A) |
| 97 | nissan-vehicles.js | Nissan Quest 2nd gen (V41) 1999-2002 — notes | replace notes substring in line (VG33E 171 hp) |
| 98 | nissan-vehicles.js | Nissan Silvia S15 1999-2002 — wheels note | replace wheels note substring in line (S15 now covered by WHL-5X1143-CARS) |
| 99 | nissan-vehicles.js | Nissan Versa 2nd gen (N17) 2012-2019 — entry engines | replace engines array substring in line 58 |
| 100 | nissan-vehicles.js | Nissan Versa 2nd gen (N17) 2012-2019 — specs MR18DE row | replace specs engines array substring in line 58 (remove row MR18DE) |
| 101 | nissan-vehicles.js | Nissan Versa 1st gen (C11) 2007-2011 — entry engines | replace engines array substring in line 57 |
| 102 | nissan-vehicles.js | Nissan Versa 1st gen (C11) 2007-2011 — entry transmissions | replace transmissions array substring in line 57 |
| 103 | nissan-vehicles.js | Nissan Versa 1st gen (C11) 2007-2011 — specs HR16DE row | replace specs engines array substring in line 57 (add row HR16DE) |
| 104 | nissan-vehicles.js | Nissan Versa 1st gen (C11) 2007-2011 — specs 5MT row | replace specs transmissions array substring in line 57 (add row 5MT) |
| 105 | nissan-vehicles.js | Nissan Versa 1st gen (C11) 2007-2011 — brakes note | replace brakes note substring in line (1.6 engine now listed) |
| 106 | nissan-vehicles.js | Nissan Armada 2nd gen (Y62) 2017-2024 — notes | replace notes substring in line (studs resolved M14x1.5) |
| 107 | nissan-vehicles.js | Nissan Rogue 3rd gen (T33) 2021-2026 — entry engines | replace engines array substring in line 47 |
| 108 | nissan-vehicles.js | Nissan Rogue 3rd gen (T33) 2021-2026 — specs QR25DE row | replace specs engines array substring in line 47 (add row QR25DE) |
| 109 | nissan-vehicles.js | Nissan Pathfinder 4th gen (R52) 2013-2020 — entry engines | replace engines array substring in line 43 |
| 110 | nissan-vehicles.js | Nissan Pathfinder 4th gen (R52) 2013-2020 — specs VQ35DD row | replace specs engines array substring in line 43 (add row VQ35DD) |
| 111 | nissan-vehicles.js | Nissan Pathfinder 3rd gen (R51) 2005-2012 — entry engines | replace engines array substring in line 42 |
| 112 | nissan-vehicles.js | Nissan Pathfinder 3rd gen (R51) 2005-2012 — specs VK56DE row | replace specs engines array substring in line 42 (add row VK56DE) |
| 113 | nissan-vehicles.js | Nissan Titan 2nd gen (A61) 2016-2024 — entry transmissions | replace transmissions array substring in line 39 |
| 114 | nissan-vehicles.js | Nissan Titan 2nd gen (A61) 2016-2024 — specs 9AT row | replace specs transmissions array substring in line 39 (add row 9AT JR913E) |
| 115 | nissan-vehicles.js | Nissan Frontier 2nd gen (D40) 2005-2021 — entry engines | replace engines array substring in line 35 |
| 116 | nissan-vehicles.js | Nissan Frontier 2nd gen (D40) 2005-2021 — entry transmissions | replace transmissions array substring in line 35 |
| 117 | nissan-vehicles.js | Nissan Frontier 2nd gen (D40) 2005-2021 — specs VQ38DD row | replace specs engines array substring in line 35 (add row VQ38DD) |
| 118 | nissan-vehicles.js | Nissan Frontier 2nd gen (D40) 2005-2021 — specs 9AT row | replace specs transmissions array substring in line 35 (add row 9AT JR913E) |
| 119 | nissan-vehicles.js | Nissan Hardbody D21 1990-1997 — notes | replace notes substring in line (hub bore resolved 100.1mm) |
| 120 | nissan-vehicles.js | Nissan Maxima 6th gen (A34) 2004-2008 — entry transmissions | replace transmissions array substring in line 30 |
| 121 | nissan-vehicles.js | Nissan Maxima 6th gen (A34) 2004-2008 — specs 5AT row | replace specs transmissions array substring in line 30 (add row 5AT RE5F22A) |
| 122 | peugeot-citroen-ds-lancia-parts.js | WHL-4X108-206 | replace fitsVehicles/donorVehicles substrings in line (C2 donor -> fits) |
| 123 | peugeot-citroen-ds-lancia-parts.js | WHL-4X108-206 — notes | replace notes substring in line (C2 now a fits vehicle) |
| 124 | stellantis-vehicles.js | Alfa Romeo 159 1st gen (939) 2005-2011 — entry engines | replace engines array substring in line 223 |
| 125 | stellantis-vehicles.js | Alfa Romeo 159 1st gen (939) 2005-2011 — specs 1.7 TBi row | replace specs engines array substring in line 223 (add row 1.7 TBi) |
| 126 | stellantis-vehicles.js | Alfa Romeo 156 1st gen (932) 1997-2007 — entry engines | replace engines array substring in line 222 |
| 127 | stellantis-vehicles.js | Alfa Romeo 156 1st gen (932) 1997-2007 — specs 2.0 JTS row | replace specs engines array substring in line 222 (add row 2.0 JTS) |
| 128 | stellantis-vehicles.js | Alfa Romeo 156 1st gen (932) 1997-2007 — entry transmissions | replace transmissions array substring in line 222 |
| 129 | stellantis-vehicles.js | Alfa Romeo 156 1st gen (932) 1997-2007 — specs 4AT row | replace specs transmissions array substring in line 222 (add row 4AT Q-System) |
| 130 | stellantis-vehicles.js | Fiat Stilo 1st gen (192) 2001-2010 — entry engines | replace engines array substring in line 205 |
| 131 | stellantis-vehicles.js | Opel Frontera 1st gen (A) 1991-1998 — entry engines | replace engines array substring in line 187 |
| 132 | stellantis-vehicles.js | Opel Frontera 1st gen (A) 1991-1998 — specs VM41B row | replace specs engines array substring in line 187 (add row VM41B) |
| 133 | stellantis-vehicles.js | Opel Vivaro 2nd gen (B / X82) 2014-2019 — entry engines | replace engines array substring in line 185 |
| 134 | stellantis-vehicles.js | Opel Combo 4th gen (D) 2011-2018 — entry engines | replace entry engines substring in line (1.4 Turbo -> 1.4 Turbo CNG) |
| 135 | stellantis-vehicles.js | Opel Combo 4th gen (D) 2011-2018 — specs A14FC note | replace A14FC specs note substring in line (fuel is cng now) |
| 136 | stellantis-vehicles.js | Opel Zafira 3rd gen (C / Tourer) 2011-2019 — entry engines | replace engines array substring in line 177 |
| 137 | stellantis-vehicles.js | Opel Vectra 3rd gen (C) 2002-2008 — entry transmissions | replace transmissions array substring in line 168 |
| 138 | stellantis-vehicles.js | Opel Vectra 3rd gen (C) 2002-2008 — specs CVT row | replace specs transmissions array substring in line 168 (add row CVT VT20E) |
| 139 | stellantis-vehicles.js | Opel Vectra 1st gen (A) 1990-1995 — entry transmissions | replace transmissions array substring in line 166 |
| 140 | stellantis-vehicles.js | Opel Vectra 1st gen (A) 1990-1995 — specs 6MT row | replace specs transmissions array substring in line 166 (add row 6MT F28) |
| 141 | stellantis-vehicles.js | Opel Astra 5th gen (K) 2015-2021 — entry transmissions | replace transmissions array substring in line 164 |
| 142 | stellantis-vehicles.js | Opel Astra 5th gen (K) 2015-2021 — specs CVT row | replace specs transmissions array substring in line 164 (add row CVT VT40) |
| 143 | stellantis-vehicles.js | Opel Corsa 5th gen (E) 2014-2019 — notes | replace notes substring in line (OPC is the 1.6 B16LER) |
| 144 | stellantis-vehicles.js | Opel Corsa 5th gen (E) 2014-2019 — entry engines (OPC) | replace engines array substring in line 158 |
| 145 | stellantis-vehicles.js | Opel Corsa 5th gen (E) 2014-2019 — specs B16LER row | replace specs engines array substring in line 158 (add row B16LER) |
| 146 | stellantis-vehicles.js | Opel Corsa 3rd gen (C) 2000-2006 — entry engines | replace engines array substring in line 156 |
| 147 | stellantis-vehicles.js | Opel Corsa 3rd gen (C) 2000-2006 — specs Z16SE row | replace specs engines array substring in line 156 (add row Z16SE) |
| 148 | stellantis-vehicles.js | Opel Corsa 3rd gen (C) 2000-2006 — specs Z16XE row | replace specs engines array substring in line 156 (add row Z16XE) |
| 149 | stellantis-vehicles.js | Citroen C3 Aircross 2nd gen (CC24) 2024-2026 — entry transmissions | replace transmissions array substring in line 149 |
| 150 | stellantis-vehicles.js | Citroen C3 Aircross 2nd gen (CC24) 2024-2026 — specs 6MT row | replace specs transmissions array substring in line 149 (add row 6MT MB6) |
| 151 | stellantis-vehicles.js | Citroen C3 Aircross 2nd gen (CC24) 2024-2026 — specs 6DCT note | replace 6DCT specs note substring in line (6MT now listed) |
| 152 | stellantis-vehicles.js | Citroen C3 4th gen (CC21) 2024-2026 — entry transmissions | replace entry transmissions substring in line (5MT -> 6MT) |
| 153 | stellantis-vehicles.js | Citroen C3 4th gen (CC21) 2024-2026 — specs 6MT row | replace specs transmissions array substring in line 137 (add row 6MT MB6) |
| 154 | stellantis-vehicles.js | Peugeot 5008 1st gen (T87) 2009-2016 — entry engines | replace engines array substring in line 122 |
| 155 | stellantis-vehicles.js | Peugeot 5008 1st gen (T87) 2009-2016 — specs duplicate DW10 row | replace specs engines array substring in line 122 (remove row DW10CTED4, note contains 'no 2.0 petrol was ever fitted') |
| 156 | stellantis-vehicles.js | Peugeot 3008 1st gen (T84) 2009-2016 — entry engines | replace engines array substring in line 119 |
| 157 | stellantis-vehicles.js | Peugeot 3008 1st gen (T84) 2009-2016 — specs duplicate DW10 row | replace specs engines array substring in line 119 (remove row DW10CTED4, note contains 'no 2.0 petrol was ever fitted') |
| 158 | stellantis-vehicles.js | Peugeot 508 1st gen (W2) 2010-2018 — entry engines | replace entry engines substring in line (relabel 2.0 as 2.0 HDi) |
| 159 | stellantis-vehicles.js | Peugeot 508 1st gen (W2) 2010-2018 — specs 2.0 HDi note | replace DW10CTED4 140 PS specs note substring in line (label fixed; RXH now listed) |
| 160 | stellantis-vehicles.js | Peugeot 508 1st gen (W2) 2010-2018 — entry engines (Hybrid4) | replace engines array substring in line 115 |
| 161 | stellantis-vehicles.js | Peugeot 508 1st gen (W2) 2010-2018 — specs Hybrid4 row | replace specs engines array substring in line 115 (add row DW10CTED4) |
| 162 | stellantis-vehicles.js | Peugeot 308 1st gen (T7) 2007-2013 — entry engines | replace engines array substring in line 109 |
| 163 | stellantis-vehicles.js | Peugeot 308 1st gen (T7) 2007-2013 — specs duplicate DW10 row | replace specs engines array substring in line 109 (remove row DW10BTED4, note contains 'no 2.0 petrol was ever fitted') |
| 164 | stellantis-vehicles.js | Peugeot 307 1st gen (T5/T6) 2001-2008 — entry transmissions | replace transmissions array substring in line 108 |
| 165 | stellantis-vehicles.js | Peugeot 307 1st gen (T5/T6) 2001-2008 — specs 6MT row | replace specs transmissions array substring in line 108 (add row 6MT ML6) |
| 166 | stellantis-vehicles.js | Peugeot 208 1st gen (A9) 2012-2019 — entry transmissions | replace transmissions array substring in line 105 |
| 167 | stellantis-vehicles.js | Peugeot 208 1st gen (A9) 2012-2019 — entry transmissions (6ETG) | replace transmissions array substring in line 105 |
| 168 | stellantis-vehicles.js | Peugeot 208 1st gen (A9) 2012-2019 — specs 5ETG row | replace specs transmissions array substring in line 105 (add row 5ETG) |
| 169 | stellantis-vehicles.js | Peugeot 208 1st gen (A9) 2012-2019 — specs 6ETG row | replace specs transmissions array substring in line 105 (add row 6ETG) |
| 170 | stellantis-vehicles.js | Chrysler 200 2nd gen (UF) 2015-2016 — yearEnd | replace yearEnd substring in line 98 |
| 171 | stellantis-vehicles.js | Chrysler 200 2nd gen (UF) 2015-2016 — notes | replace notes substring in line 98 (no 2017 model year) |
| 172 | stellantis-vehicles.js | Chrysler 300M 1st gen (LH) 1999-2004 — entry engines | replace engines array substring in line 96 |
| 173 | stellantis-vehicles.js | Chrysler 300M 1st gen (LH) 1999-2004 — specs 2.7 row | replace specs engines array substring in line 96 (remove row 2.7 V6 (EER)) |
| 174 | stellantis-vehicles.js | Dodge Caliber 1st gen (PM) 2007-2012 — entry transmissions | replace transmissions array substring in line 70 |
| 175 | stellantis-vehicles.js | Dodge Caliber 1st gen (PM) 2007-2012 — specs 6MT row | replace specs transmissions array substring in line 70 (add row 6MT DMT6) |
| 176 | stellantis-vehicles.js | Dodge Caravan / Grand Caravan 4th gen (RS) 2001-2007 — entry transmissions | replace transmissions array substring in line 61 |
| 177 | stellantis-vehicles.js | Dodge Caravan / Grand Caravan 4th gen (RS) 2001-2007 — specs 3AT row | replace specs transmissions array substring in line 61 (add row 3AT A670) |
| 178 | stellantis-vehicles.js | Dodge Durango 3rd gen (WD) 2011-2026 — entry transmissions | replace transmissions array substring in line 59 |
| 179 | stellantis-vehicles.js | Dodge Durango 3rd gen (WD) 2011-2026 — specs 6AT row | replace specs transmissions array substring in line 59 (add row 6AT 65RFE) |
| 180 | stellantis-vehicles.js | Dodge Challenger 1st gen (LC/LA) 2008-2023 — entry transmissions | replace transmissions array substring in line 56 |
| 181 | stellantis-vehicles.js | Dodge Challenger 1st gen (LC/LA) 2008-2023 — specs 4AT row | replace specs transmissions array substring in line 56 (add row 4AT 42RLE) |
| 182 | stellantis-vehicles.js | Ram ProMaster 1st gen (250 / X290) 2014-2026 — entry transmissions | replace transmissions array substring in line 51 |
| 183 | stellantis-vehicles.js | Ram ProMaster 1st gen (250 / X290) 2014-2026 — specs 6AMT row | replace specs transmissions array substring in line 51 (add row 6AMT M40) |
| 184 | stellantis-vehicles.js | Ram Dakota 2nd gen (AN) 1997-2004 — entry engines | replace engines array substring in line 49 |
| 185 | stellantis-vehicles.js | Ram Dakota 2nd gen (AN) 1997-2004 — specs 3.7 note | replace 3.7 PowerTech specs note substring in line (now listed) |
| 186 | stellantis-vehicles.js | Ram Dakota 1st gen (AN) 1990-1996 — entry engines | replace engines array substring in line 48 |
| 187 | stellantis-vehicles.js | Ram Dakota 1st gen (AN) 1990-1996 — specs 2.5 K row | replace specs engines array substring in line 48 (add row 2.5 K I4) |
| 188 | stellantis-vehicles.js | Ram Dakota 1st gen (AN) 1990-1996 — specs 2.5 AMC note | replace 2.5 AMC specs note substring in line (K row now listed) |
| 189 | stellantis-vehicles.js | Ram Dakota 1st gen (AN) 1990-1996 — entry engines (LA V6) | replace engines array substring in line 48 |
| 190 | stellantis-vehicles.js | Ram Dakota 1st gen (AN) 1990-1996 — entry engines (LA V8) | replace engines array substring in line 48 |
| 191 | stellantis-vehicles.js | Ram Dakota 1st gen (AN) 1990-1996 — specs 3.9 LA row | replace specs engines array substring in line 48 (add row 3.9 LA V6) |
| 192 | stellantis-vehicles.js | Ram Dakota 1st gen (AN) 1990-1996 — specs 5.2 LA row | replace specs engines array substring in line 48 (add row 5.2 LA V8) |
| 193 | stellantis-vehicles.js | Ram Dakota 1st gen (AN) 1990-1996 — entry transmissions | replace transmissions array substring in line 48 |
| 194 | stellantis-vehicles.js | Ram Dakota 1st gen (AN) 1990-1996 — specs 3AT row | replace specs transmissions array substring in line 48 (add row 3AT A998) |
| 195 | stellantis-vehicles.js | Ram 2500 / 3500 5th gen (DJ/D2) 2019-2026 — entry transmissions | replace transmissions array substring in line 47 |
| 196 | stellantis-vehicles.js | Ram 2500 / 3500 3rd gen (DR) 2003-2009 — entry transmissions | replace transmissions array substring in line 45 |
| 197 | stellantis-vehicles.js | Ram 2500 / 3500 3rd gen (DR) 2003-2009 — specs 5MT row | replace specs transmissions array substring in line 45 (add row 5MT NV4500) |
| 198 | stellantis-vehicles.js | Ram 1500 4th gen (DS) 2009-2018 — entry transmissions | replace transmissions array substring in line 42 |
| 199 | stellantis-vehicles.js | Ram 1500 3rd gen (DR/DH) 2002-2008 — entry engines | replace engines array substring in line 41 |
| 200 | stellantis-vehicles.js | Ram 1500 3rd gen (DR/DH) 2002-2008 — specs 5.9 Magnum row | replace specs engines array substring in line 41 (add row 5.9 Magnum V8) |
| 201 | stellantis-vehicles.js | Ram 1500 3rd gen (DR/DH) 2002-2008 — entry engines | replace engines array substring in line 41 |
| 202 | stellantis-vehicles.js | Ram 1500 3rd gen (DR/DH) 2002-2008 — specs Cummins rows | replace specs engines array substring in line 41 (remove 3 row(s) 5.9 Cummins diesel) |
| 203 | stellantis-vehicles.js | Ram 1500 3rd gen (DR/DH) 2002-2008 — notes | replace notes substring in line (Cummins was HD-only) |
| 204 | stellantis-vehicles.js | Ram 1500 2nd gen (BR/BE) 1994-2001 — entry engines | replace engines array substring in line 40 |
| 205 | stellantis-vehicles.js | Ram 1500 2nd gen (BR/BE) 1994-2001 — entry engines (V10) | replace engines array substring in line 40 |
| 206 | stellantis-vehicles.js | Ram 1500 2nd gen (BR/BE) 1994-2001 — specs Cummins rows | replace specs engines array substring in line 40 (remove 4 row(s) 5.9 Cummins diesel) |
| 207 | stellantis-vehicles.js | Ram 1500 2nd gen (BR/BE) 1994-2001 — specs V10 rows | replace specs engines array substring in line 40 (remove 2 row(s) 8.0 Magnum V10) |
| 208 | stellantis-vehicles.js | Ram 1500 2nd gen (BR/BE) 1994-2001 — notes | replace notes substring in line (Cummins + V10 were HD-only) |
| 209 | stellantis-vehicles.js | Jeep Wagoneer / Grand Wagoneer 1st gen (WS) 2022-2026 — entry engines | replace engines array substring in line 37 |
| 210 | stellantis-vehicles.js | Jeep Liberty 1st gen (KJ) 2002-2007 — entry engines | replace engines array substring in line 34 |
| 211 | stellantis-vehicles.js | Jeep Liberty 1st gen (KJ) 2002-2007 — specs 2.5 CRD row | replace specs engines array substring in line 34 (add row 2.5 CRD diesel) |
| 212 | stellantis-vehicles.js | Jeep Patriot 1st gen (MK) 2007-2017 — entry transmissions | replace transmissions array substring in line 33 |
| 213 | stellantis-vehicles.js | Jeep Patriot 1st gen (MK) 2007-2017 — specs 6AT row | replace specs transmissions array substring in line 33 (add row 6AT 6F24) |
| 214 | stellantis-vehicles.js | Jeep Renegade 1st gen (BU) 2014-2026 — entry engines | replace engines array substring in line 32 |
| 215 | stellantis-vehicles.js | Jeep Renegade 1st gen (BU) 2014-2026 — entry engines (e-Hybrid) | replace engines array substring in line 32 |
| 216 | stellantis-vehicles.js | Jeep Renegade 1st gen (BU) 2014-2026 — entry transmissions | replace transmissions array substring in line 32 |
| 217 | stellantis-vehicles.js | Jeep Renegade 1st gen (BU) 2014-2026 — specs 1.6 E.torQ row | replace specs engines array substring in line 32 (add row 1.6 E.torQ) |
| 218 | stellantis-vehicles.js | Jeep Renegade 1st gen (BU) 2014-2026 — specs 1.5 e-Hybrid row | replace specs engines array substring in line 32 (add row 1.5 e-Hybrid) |
| 219 | stellantis-vehicles.js | Jeep Renegade 1st gen (BU) 2014-2026 — specs 7DCT row | replace specs transmissions array substring in line 32 (add row 7DCT C725) |
| 220 | stellantis-vehicles.js | Jeep Compass 2nd gen (MP) 2017-2026 — entry transmissions | replace transmissions array substring in line 31 |
| 221 | stellantis-vehicles.js | Jeep Compass 2nd gen (MP) 2017-2026 — specs 7DCT row | replace specs transmissions array substring in line 31 (add row 7DCT C725) |
| 222 | stellantis-vehicles.js | Jeep Compass 1st gen (MK) 2007-2017 — entry transmissions | replace transmissions array substring in line 30 |
| 223 | stellantis-vehicles.js | Jeep Compass 1st gen (MK) 2007-2017 — specs 6AT row | replace specs transmissions array substring in line 30 (add row 6AT 6F24) |
| 224 | stellantis-vehicles.js | Jeep Grand Cherokee 5th gen (WL) 2021-2026 — entry engines | replace engines array substring in line 29 |
| 225 | stellantis-vehicles.js | Jeep Grand Cherokee 5th gen (WL) 2021-2026 — specs 2.0 Hurricane note | replace 2.0 Hurricane specs note substring in line (now listed) |
| 226 | stellantis-vehicles.js | Jeep Grand Cherokee 4th gen (WK2) 2011-2021 — entry transmissions | replace transmissions array substring in line 28 |
| 227 | stellantis-vehicles.js | Jeep Grand Cherokee 4th gen (WK2) 2011-2021 — specs 6AT row | replace specs transmissions array substring in line 28 (add row 6AT 65RFE) |
| 228 | subaru-parts.js | BRK-ROT-R-286 | replace fitsVehicles substring in line (drop Forester SJ — SJ rear is 274mm) |
| 229 | subaru-parts.js | BRK-ROT-F-277 | replace fitsVehicles substring in line (add Forester SF 2.5) |
| 230 | subaru-parts.js | BRK-ROT-F-277 | replace notes substring in line (SF 2.5 is 277mm) |
| 231 | subaru-parts.js | BRK-ROT-R-274 (new entry) | insert 1 new line immediately after line 116 |
| 232 | subaru-vehicles.js | Subaru SVX CX 1991-1996 — notes | replace notes substring in line (hub bore resolved 57.1mm) |
| 233 | subaru-vehicles.js | Subaru Baja BT 2002-2006 — entry engines | replace engines array substring in line 54 |
| 234 | subaru-vehicles.js | Subaru Baja BT 2002-2006 — specs EJ255 note | replace EJ255 specs note substring in line (label corrected) |
| 235 | subaru-vehicles.js | Subaru Crosstrek GU 2023-2026 — trims | replace trims substring in line (add Hybrid trim) |
| 236 | subaru-vehicles.js | Subaru Crosstrek GU 2023-2026 — notes | replace notes substring in line (Hybrid trim from 2026) |
| 237 | subaru-vehicles.js | Subaru Crosstrek GU 2023-2026 — specs FB25 hybrid note | replace FB25 hybrid specs note substring in line (Hybrid trim now listed) |
| 238 | subaru-vehicles.js | Subaru Outback BP 2004-2009 — entry engines | replace engines array substring in line 37 |
| 239 | subaru-vehicles.js | Subaru Outback BP 2004-2009 — specs EJ255 note | replace EJ255 specs note substring in line (now listed) |
| 240 | subaru-vehicles.js | Subaru Outback BP 2004-2009 — entry transmissions | replace transmissions array substring in line 37 |
| 241 | subaru-vehicles.js | Subaru Outback BP 2004-2009 — specs 4AT row | replace specs transmissions array substring in line 37 (add row 4AT 4EAT) |
| 242 | subaru-vehicles.js | Subaru Legacy BL/BP 2003-2009 — entry engines | replace engines array substring in line 31 |
| 243 | subaru-vehicles.js | Subaru Legacy BL/BP 2003-2009 — notes | replace notes substring in line (EJ20X/EJ20Y) |
| 244 | subaru-vehicles.js | Subaru Legacy BL/BP 2003-2009 — specs EJ20 note | replace EJ20 specs note substring in line (EJ20X/EJ20Y row) |
| 245 | subaru-vehicles.js | Subaru Legacy BL/BP 2003-2009 — specs EJ20X/EJ20Y row | replace specs EJ20T row substring in line (code EJ20X/EJ20Y) |
| 246 | subaru-vehicles.js | Subaru Legacy BE/BH 1998-2004 — entry engines | replace engines array substring in line 30 |
| 247 | subaru-vehicles.js | Subaru Legacy BE/BH 1998-2004 — specs EJ20T row | replace specs engines array substring in line 30 (add row EJ20T) |
| 248 | subaru-vehicles.js | Subaru Legacy BE/BH 1998-2004 — specs EJ20 note | replace EJ20 specs note substring in line (turbo now has its own row) |
| 249 | subaru-vehicles.js | Subaru Legacy BD/BG 1994-1999 — entry engines | replace engines array substring in line 29 |
| 250 | subaru-vehicles.js | Subaru Legacy BD/BG 1994-1999 — specs EJ20T row | replace specs engines array substring in line 29 (add row EJ20T) |
| 251 | subaru-vehicles.js | Subaru Legacy BD/BG 1994-1999 — specs EJ20 note | replace EJ20 specs note substring in line (turbo now has its own row) |
| 252 | subaru-vehicles.js | Subaru Legacy BC/BF 1989-1994 — entry engines | replace engines array substring in line 28 |
| 253 | subaru-vehicles.js | Subaru Legacy BC/BF 1989-1994 — specs EJ20T row | replace specs engines array substring in line 28 (add row EJ20T) |
| 254 | subaru-vehicles.js | Subaru Legacy BC/BF 1989-1994 — specs EJ20 note | replace EJ20 specs note substring in line (turbo now has its own row) |
| 255 | subaru-vehicles.js | Subaru Impreza GU 2023-2026 — entry engines | replace engines array substring in line 18 |
| 256 | subaru-vehicles.js | Subaru Impreza GU 2023-2026 — specs FB25 row | replace specs engines array substring in line 18 (add row FB25) |


### Pass 2 — Slices 9–10 (91 changes)

| # | File | Entry / item | Change |
|---|---|---|---|
| 1 | vauxhall-vehicles.js | Vauxhall Corsa 3rd gen (C) — S9-S4 | replace transmissions array substring in line 20 |
| 2 | vauxhall-vehicles.js | Vauxhall Corsa 4th gen (D) — S9-S5 | replace engines array substring in line 21 |
| 3 | vauxhall-vehicles.js | Vauxhall Corsa 5th gen (E) — S9-S7b | replace engines array substring in line 22 |
| 4 | vauxhall-vehicles.js | Vauxhall Corsa 5th gen (E) — S9-S7a | replace notes substring in line 22 |
| 5 | vauxhall-vehicles.js | Vauxhall Corsa 6th gen (F) — S9-S9 | replace transmissions array substring in line 23 |
| 6 | vauxhall-vehicles.js | Vauxhall Astra 2nd gen (G) — S9-M6 | replace notes substring in line 25 |
| 7 | vauxhall-vehicles.js | Vauxhall Astra 3rd gen (H) — S9-M6 | replace notes substring in line 26 |
| 8 | vauxhall-vehicles.js | Vauxhall Astra 4th gen (J) — S9-M6 | replace notes substring in line 27 |
| 9 | vauxhall-vehicles.js | Vauxhall Astra 5th gen (K) — S9-M2 | replace transmissions array substring in line 28 |
| 10 | vauxhall-vehicles.js | Vauxhall Astra 6th gen (L) — S9-M3 | replace transmissions array substring in line 29 |
| 11 | vauxhall-vehicles.js | Vauxhall Cavalier 1st gen (A) — S9-M4 | replace transmissions array substring in line 30 |
| 12 | vauxhall-vehicles.js | Vauxhall Vectra 3rd gen (C) — S9-M5 | replace transmissions array substring in line 32 |
| 13 | vauxhall-vehicles.js | Vauxhall Vectra 3rd gen (C) — S9-M6 | replace notes substring in line 32 |
| 14 | vauxhall-vehicles.js | Vauxhall Mokka 2nd gen (B) — S9-U9 | replace transmissions array substring in line 36 |
| 15 | vauxhall-vehicles.js | Vauxhall Grandland 1st gen (A18 / P1UO) — S9-U7 (Hybrid only) | replace engines array substring in line 37 |
| 16 | vauxhall-vehicles.js | Vauxhall Grandland 2nd gen (OV64) — S9-U8 | replace transmissions array substring in line 38 |
| 17 | vauxhall-vehicles.js | Vauxhall Zafira 3rd gen (C / Tourer) — S9-U2 | replace engines array substring in line 41 |
| 18 | vauxhall-vehicles.js | Vauxhall Meriva 1st gen (A) — S9-U6a | replace engines array substring in line 42 |
| 19 | vauxhall-vehicles.js | Vauxhall Meriva 1st gen (A) — S9-U6b | replace transmissions array substring in line 42 |
| 20 | vauxhall-vehicles.js | Vauxhall Combo 2nd gen (B) — S9-U10a | replace engines array substring in line 44 |
| 21 | vauxhall-vehicles.js | Vauxhall Combo 4th gen (D) — S9-U13 | replace engines array substring in line 46 |
| 22 | vauxhall-vehicles.js | Vauxhall Vivaro 2nd gen (B / X82) — S9-U3 | replace engines array substring in line 49 |
| 23 | vauxhall-vehicles.js | Vauxhall Frontera 1st gen (A) — S9-U5 | replace transmissions array substring in line 51 |
| 24 | byd-saic-geely-vehicles.js | BYD F3 1st gen — S10-B2 | replace transmissions array substring in line 20 |
| 25 | byd-saic-geely-vehicles.js | BYD F6 1st gen — S10-B3 | replace transmissions array substring in line 22 |
| 26 | byd-saic-geely-vehicles.js | BYD S6 1st gen — S10-B11 | replace engine label substring in line 26 |
| 27 | byd-saic-geely-vehicles.js | BYD Qin Pro / Qin Plus 2nd gen — S10-B12 (Qin Plus DM-i code) | replace engine label substring in line 29 |
| 28 | byd-saic-geely-vehicles.js | BYD Song Pro 1st gen — S10-B7a | replace engine label substring in line 32 |
| 29 | byd-saic-geely-vehicles.js | BYD Song Pro 1st gen — S10-B7b | replace transmissions array substring in line 32 |
| 30 | byd-saic-geely-vehicles.js | BYD Song Plus / Seal U 1st gen — S10-B8a+d | replace engines array substring in line 33 |
| 31 | byd-saic-geely-vehicles.js | BYD Song Plus / Seal U 1st gen — S10-B8b | replace transmissions array substring in line 33 |
| 32 | byd-saic-geely-vehicles.js | BYD Tang 2nd gen — S10-B9a | replace engine label substring in line 35 |
| 33 | byd-saic-geely-vehicles.js | BYD Han 1st gen — S10-B12 (DM-i/DM-p codes) | replace engines array substring in line 36 |
| 34 | byd-saic-geely-vehicles.js | BYD Seal DM-i 1st gen — S10-B12 (DM-i codes) | replace engines array substring in line 37 |
| 35 | byd-saic-geely-vehicles.js | MG MG5 1st gen — S10-C1a | replace engines array substring in line 41 |
| 36 | byd-saic-geely-vehicles.js | MG MG5 1st gen — S10-C1b | replace transmissions array substring in line 41 |
| 37 | byd-saic-geely-vehicles.js | MG MG5 1st gen — S10-C1c | replace notes substring in line 41 |
| 38 | byd-saic-geely-vehicles.js | MG MG6 2nd gen — S10-C3a+b+c | replace engines array substring in line 44 |
| 39 | byd-saic-geely-vehicles.js | MG MG6 2nd gen — S10-C3d | replace transmissions array substring in line 44 |
| 40 | byd-saic-geely-vehicles.js | MG MG6 2nd gen — S10-C3 note | replace notes substring in line 44 |
| 41 | byd-saic-geely-vehicles.js | MG MG GT 1st gen (Ruixing) — S10-C2a | replace engines array substring in line 47 |
| 42 | byd-saic-geely-vehicles.js | MG MG GT 1st gen (Ruixing) — S10-C2b | replace transmissions array substring in line 47 |
| 43 | byd-saic-geely-vehicles.js | MG MG ZS 2nd gen — S10-C4a | replace engines array substring in line 49 |
| 44 | byd-saic-geely-vehicles.js | MG MG ZS 2nd gen — S10-C4b | replace transmissions array substring in line 49 |
| 45 | byd-saic-geely-vehicles.js | MG MG HS 2nd gen — S10-C5a | replace engines array substring in line 52 |
| 46 | byd-saic-geely-vehicles.js | MG MG HS 2nd gen — S10-C5b | replace transmissions array substring in line 52 |
| 47 | byd-saic-geely-vehicles.js | MG MG HS 2nd gen — S10-C5 note | replace notes substring in line 52 |
| 48 | byd-saic-geely-vehicles.js | Roewe RX5 3rd gen (AS33) — S10-C10b | replace engines array substring in line 57 |
| 49 | byd-saic-geely-vehicles.js | Roewe RX5 3rd gen (AS33) — S10-C10a | replace transmissions array substring in line 57 |
| 50 | byd-saic-geely-vehicles.js | Roewe i5 1st gen — S10-C6 | replace engine label substring in line 58 |
| 51 | byd-saic-geely-vehicles.js | Roewe i6 / i6 Max 1st gen — S10-C7a+b | replace engines array substring in line 59 |
| 52 | byd-saic-geely-vehicles.js | Roewe i6 / i6 Max 1st gen — S10-C7c | replace transmissions array substring in line 59 |
| 53 | byd-saic-geely-vehicles.js | Geely Boyue / Atlas 1st gen — S10-G2a | replace engines array substring in line 65 |
| 54 | byd-saic-geely-vehicles.js | Geely Boyue / Atlas 1st gen — S10-G2b | replace transmissions array substring in line 65 |
| 55 | byd-saic-geely-vehicles.js | Lynk & Co 03 1st gen (CS11) — S10-G8 | replace engines array substring in line 78 |
| 56 | byd-saic-geely-vehicles.js | Lynk & Co 05 1st gen (DCY11) — S10-G9 | replace engines array substring in line 79 |
| 57 | byd-saic-geely-vehicles.js | Lynk & Co 09 1st gen — S10-G10 | replace transmissions array substring in line 81 |
| 58 | byd-saic-geely-parts.js | GLY-ENG-BORUI1-20 — S10-G6 | delete whole line |
| 59 | byd-saic-geely-parts.js | GLY-ENG-HAOYUE1-20T — S10-G7a | delete whole line |
| 60 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 156 |
| 61 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 812 |
| 62 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 813 |
| 63 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 854 |
| 64 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 855 |
| 65 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 868 |
| 66 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 869 |
| 67 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 882 |
| 68 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 883 |
| 69 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 925 |
| 70 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 926 |
| 71 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 939 |
| 72 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 940 |
| 73 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 954 |
| 74 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 955 |
| 75 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 968 |
| 76 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 969 |
| 77 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 994 |
| 78 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 995 |
| 79 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 996 |
| 80 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 997 |
| 81 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 998 |
| 82 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 999 |
| 83 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 1000 |
| 84 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 1001 |
| 85 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 1002 |
| 86 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 1003 |
| 87 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 1004 |
| 88 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 1005 |
| 89 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 1006 |
| 90 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 1007 |
| 91 | byd-saic-geely-parts.js | Lynk & Co 08 vehicle string CX21 -> DX11 — S10-G12 | replace vehicle-name substring in line 1008 |
