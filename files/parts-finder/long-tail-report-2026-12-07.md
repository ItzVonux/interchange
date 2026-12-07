# Long-tail fixes pass — report 2026-12-07

Overnight pass run 2026-12-06 evening → 2026-12-07 early morning, at Ray's request
("deal with the long tail, usual rules apply"). Queue: the ~150 single-sourced /
VIN-check items left flagged by the fixes pass (`fixes-report-2026-12-06.md` §4),
plus the named items (flex-fuel/E85 enum gap, s3–s4 dropped specs rows, Kona N /
Elantra J2 items, Accord C27 / YA1-V6 entries, KA7 bore note, open value conflicts,
Insignia GSi dispute, stale headers).

**Nothing was pushed to GitHub.** Everything below is local commits + staging in
`~/workspace/github-push-staging/long-tail-chunk-{a,b,c}/`, awaiting Ray's push
approval in the morning. Do not message Ray — this report is the handoff.

## 1. Summary

- **984 patch changes applied** (7 worker patches + 11 coordinator changes) across
  44 data files, plus **19 header Counts fixes**. All verified before applying:
  every change's `old` text matched exactly-once; `node --check` passes on every
  touched JS file; before/after array-parse recounts reconcile exactly.
- **Totals:** 19,552 → **19,563 entries** (+11); 5,654 → **5,672 verified** (+18);
  13,467 → **13,460 bolt-on uncertain** (−7); swaps 431 (unchanged); vehicles
  1,531 (unchanged); engine rows 7,188 → **7,332** (+144); transmission rows
  3,418 → **3,606** (+188). Fuel census now includes `e85`: 42 rows.
- **Ray's 4 engine decisions — all added** (Taurus PI 3.7, Mustang GTD 5.2, F-150
  Raptor R 5.2, MKT 2.0 Town Car), each verified against 2+ public sources.
- **Flex-fuel/E85 gap — closed.** New `e85` fuel enum (D11 + schema); 42 rows
  re-tagged (25 fuel-worker re-tags + 2 Regal/Verano LEA + Express/Savana LMF
  splits + others via worker patches).
- **Insignia GSi — stays disputed, recorded.** 5x120/67.0 vs 5x115/70.2, both sides
  2+ sources; notes rewritten to state the dispute. Do not flip without a VIN /
  OEM part-number check.
- **~70 items left open** (listed in §7), each with the reason — all single-sourced,
  code-unconfirmed, or genuinely disputed. None of them needs a Ray decision;
  the only judgment call is the Durango hybrid figure (385 hp chosen, 399 hp
  recorded — one-value change if Ray prefers 399).

## 2. Method & verification (coordinator, independent of the workers)

- 7 subagent workers, one per area/file family, each producing a patch JSON +
  report in `.scratch/` and never editing repo files directly. Actual file edits
  were serialised through `.scratch/apply-long-tail.py` (per-change failure
  handling, backups on first touch).
- Every patch verified with `--verify-only` alone first, then all 8 patches
  (7 workers + coordinator) verified together — 984/984 clean. Three cross-patch
  conflicts were found in the combined verify and resolved by the coordinator
  (see §3).
- `node --check` on every touched JS file after applying: all pass.
- Recount by parsing arrays with node vm (never line counts): per-file deltas
  reconcile exactly with the workers' stated deltas (§9).
- Remote-base comparison: every staged file's pre-pass base blob
  (`20f5930`, the local HEAD before this pass) is byte-identical (git blob SHA)
  to the remote HEAD blob (`b62c7733`, fixes-pass chunk C) — no newer remote
  content, nothing to restore, no clobber risk. Remote HEAD checked live via
  the GitHub connector: still `b62c7733`, no commits since the fixes pass.
- Repo filename mapping verified against the live repo directory listing
  (`files/parts-finder/`): local `*-parts.js` → repo `*-parts-data.js`,
  `*-vehicles.js` → `*-vehicles-data.js`, except the Honda short names
  (`honda-vehicles.js` → `data.js`, `honda-accord-tsx-tl-parts.js` →
  `accord-data.js`, `honda-pilot-mdx-odyssey-parts.js` → `pilot-data.js`,
  `honda-kei-parts.js` → `kei-data.js`, `lexus-parts.js` → `lexus-data.js`,
  `toyota-*-parts.js` → `toyota-*-data.js`).
- FREEBUFF.md was **not** touched. `.project/STATE.md` has uncommitted edits
  from another track — left alone. The `honda-17-removed-...md` diff is a
  2026-12-03 delivery note, also not mine — left alone.

## 3. Coordinator fixes (done by me, outside the worker patches)

### 3.1 Specs-array elision holes — found and fixed first (commit `43f1066`)

Row deletions in the fixes pass had left **27 undefined engine slots** written
as `[, {...},, {...}]` — real holes in the arrays, invisible to a `,,` grep
(because the pattern is `,,` with spaces). Files: Mazda CX-30 (5), Ram 1500
BR/BE (6), Ram 1500 DR/DH (4), Chrysler 300M (1), Peugeot 308 T7 (4), 3008 T84
(4), 5008 T87 (3). Engine rows 7,215 → 7,188 real rows; holes 0.
**Lesson (added to LESSONS.md):** row deletions can leave elision holes in
specs arrays; the counter's hole report is the detector — run it after any
deletion pass.

### 3.2 Cross-patch conflicts (found in the combined verify, resolved before applying)

1. **Savana LMF split** — the fuel worker had already re-tagged the Savana LMF
   row to `e85` (fuel #65); my split patch's `old` still said `petrol`. Fixed
   the old to the post-fuel text; split rows keep `e85`. The twin Express LMF
   rows (GM/Ford #31, written as `petrol`) were re-tagged to `e85` too
   (coordinator #909/#910) for consistency.
2. **Creta SU2 engines list** — fuel #71 added "2.0 Flex", Hyundai #77 added
   "1.5 T-GDi" to the same list. Hyundai #77's old updated to the post-fuel
   text; new keeps both labels.
3. **Elantra HD engines list** — fuel #66 and Hyundai #7 both added the 1.6 LPi
   Hybrid label. Fuel #66 dropped as a duplicate (Hyundai's "1.6 LPi Hybrid"
   casing matches the specs row it also added).

### 3.3 Coordinator review flags from the workers — all resolved

- **Ram 1500 BR NV4500 + 47RE rows deleted** (`stellantis-vehicles.js:40`).
  Dodge NV4500 = Ram 2500/3500 Cummins/V10 only (multiple application lists);
  47RE = 2500/3500 diesel/V10 only per the ATSG A618 chart (1500 autos are
  42RE/46RE). The 2500/3500 BR entry already carries both rows. Note recorded
  in the entry.
- **Legacy BE/BH 5AT row deleted** (`subaru-vehicles.js:30`). The 5EAT was
  released in 2003 and first used on Legacy/Outback in 2005 (Wikipedia List of
  Subaru transmissions; gearboxinsider: 2000–2004 = 4EAT only). Consistent
  with the S7-065 BH Outback removal. Entry transmissions list + specs row
  removed; note recorded.
- **Corsa A THM125 dispute — extras worker wins.** Vauxhall worker claimed the
  THM125 was a continental Opel Corsa A option; extras worker said no automatic
  existed at all. My own check: Wikipedia Corsa A infobox lists 4/5-speed
  manual only; THM125 application lists cover T-body cars, not the Corsa A
  (S83); only one weak source (a bumper site) claims a 3-speed auto. The 4AT
  row stays deleted; the Vauxhall patch note records the THM125 claim as
  unconfirmed.
- **Savana LMF split mirrored from the Express fix** — same van/engine/years,
  same sources (Express #31): 2008–09 301 hp (uncertain) + 2010–14 310 hp
  (verified). The Savana row was already coded LMF; only the year/figure split
  was missing.
- **Regal/Verano LEA re-tagged to `e85`** — the GM/Ford worker verified E85
  capability (GM Authority, Wikipedia, Vaz, CarHop) but didn't re-tag because
  it thought no enum existed; the fuel worker's D11 enum covers it.

## 4. What each worker resolved

Full per-item before/after + sources live in the worker reports
(`.scratch/long-tail-*-report.md`). Headlines below.

### 4.1 Fuel / E85 + gas rows — 73 changes (74 built, 1 dropped as duplicate)

- **Enum decision: `e85`** (not `flex`), matching the `lpg`/`cng` pattern.
  D11 + `specs-schema-2026-12-05.md` updated (commit `d2c22b3`).
- 25 rows re-tagged (24 → `e85`, 1 → `cng`: BYD F3 BYD473QD confirmed a
  dedicated CNG code); 23 new rows (13 e85, 5 lpg, 5 cng).
- Notable: Silverado GMT900 LMG row added uncertain (315 vs 320 hp conflict);
  HHR LE8 corrected 149→155 hp; Hyryder CNG note corrected (99 hp/136 Nm are
  petrol figures; CNG is 86.6 bhp/121.5 Nm); Strada 182A6 "106 PS Brazil flex"
  is false; Transit Mk6 CNG row added.
- 15 items left open (§7).

### 4.2 Honda / Toyota / Lexus — 93 changes, 38 items resolved

- Crown S210 = **296mm** (renamed `BRK-DISC-296-S210`, S220 excluded); Previa
  1st-gen **279mm** main run + 255mm 1991 rear-drum variant only (271mm
  unsupported); Hilux **289mm (LN108/LN110) / 302mm (LN105)** split + new
  `FRONT-DISC-HILUX-56-302`; Tacoma TRD 340mm already verified (stale vehicle
  note corrected); KA7/KA8 donors removed from `WHL-5X114-UA1` (70.1mm bore vs
  64.1mm hub); UA8/UA9 removed from `WHL-LUGNUT-M12` (M14x1.5 confirmed);
  Odyssey 1st-gen 4x114.3 claim **rejected** (all 5x114.3, no market split);
  `SWAP-BRK-330-RL3` verified as a bolt-on upgrade; 5 new entries; 2 phantom
  rows deleted (3MZ-FE Crown S180, 3GR-FXE Crown S200 — real hybrid engine is
  2GR-FSE). C27/YA1-V6 4x114.3 renames + KA7 bore were already applied in the
  fixes pass — confirmed, skipped.
- 4 left open (§7).

### 4.3 Popular extras + Stellantis — 95 changes, 34 items resolved

- S8-008 closed (no such fitment — NV5600 is 2500/3500-only).
- **S8-032 Durango/Aspen Two-Mode Hybrid added at 385 hp** (Chrysler-official;
  390/399 hp variants recorded in the note, kept uncertain — petrol hybrid in
  scope per D3 + Pacifica PHEV precedent). **Coordinator note:** 385 hp is a
  judgment call; if Ray prefers 399 hp it is a one-value change in the two
  new engine rows.
- CX-8 rear = 325mm; Qashqai J10 = 296/320 split. Two extract premises were
  wrong and corrected: KK Liberty is **5x114.3 not 5x127**; ND Dakota is
  **5x139.7 not 6x114.3**. S8-062: Corsa A 4AT row deleted outright (no
  automatic at all).
- Left open: S8-051 leftovers (C3/C5 Aircross brakes, Xantia 2.0). G90 brakes
  were flagged cross-area here but resolved by the Hyundai worker (§4.6).
  Ram/Legacy flags resolved by the coordinator (§3.3).

### 4.4 Vauxhall + BYD/SAIC/Geely — 127 changes, 43 items resolved

- 26 verified flips (each 2+ sources). All five BYD DM-code disputes resolved
  to verified. Astra H VXR brakes: 2 new verified parts entries (321mm front /
  278mm rear).
- **Insignia GSi STILL DISPUTED — do not flip**: 5x120/67.0 (H&R,
  buickforums, owners) vs 5x115/70.2 (Rengas24, ANKUSI), both sides 2+
  sources; notes rewritten to state the dispute. Insignia A bore 67.1mm
  confirmed (70.3 = B bore mix-up).
- 10 left open (§7). Decided, no change: Astra L "1.6 PHEV" (keep one label),
  Combo B "1.6" (keep).
- Observed, not patched: dangling `BRK-ROT-F-308-ASTRA-GH` reference; missing
  e-DCT7 row (Astra L); missing EB2LTEDH2 engine row (Grandland 1); RX5
  3rd-gen + Lynk 01 transmission-row gaps; Lynk 08 CX21 stale note;
  donor-list re-derivation job not done after the bore corrections.

### 4.5 GM / Ford — 122 changes, 29 queue items + dropped rows + fuel flags

- GM: LaCrosse LY7 years, Century split (verified), LaCrosse LTG/LSY + LHN
  (verified), Enclave MF8 (verified), Chevy Van Vortec rows, Impala 9th-gen
  wheels (5x120 stands; wrong LaCrosse/XTS donors removed, donorVehicles now
  empty), Astro/Safari 4MT removed, Sonoma GT (verified), Aura LE9 added
  (uncertain), Silhouette LA1 180 hp (verified), GMT800 rear brakes year split
  (discs 1999–2004 / drums 2005–06; both parts entries + both vehicle objects
  now uncertain), G6 296mm all trims, Bonneville 278/303/323 front + 281 rear,
  Mountaineer 70.5mm bore (note fixed), K-body rear split (DeVille 9th +
  Seville 5th → 298mm verified; 8th/4th → 281mm, stay uncertain).
- Ford: Escort F3A **overturned** — it's the 4-speed F-4EAT (Parkers +
  Wikipedia + Oregon Performance); Ka C510, C-Max Durashift CVT, Galaxy
  MTX-75, Bronco 4.9 (1992 only), EcoSport 1.5 EcoBoost **confirmed phantom
  — label removed**, Ranger 6R80 + Raptor 10R60, B-Max rear **drums** 229mm
  (verified), Escape 3rd-gen rear discs 280mm all trims (254mm drum claim
  rejected), Transit 270mm (provisional only, stays uncertain), Transit
  Connect stud split M12→M14 at 2019, Mondeo 300/280 + Thunderbird 300/288
  (both flipped to verified).
- Dropped rows: all 20 slice-3 + 32 of 36 slice-4 re-added (the other 4: F3A
  ×2 rejected, Escape2 eCVT + Galaxy3 6F35 have no label). Impala 8th-gen
  LFX/6T70 created from research (verified). LaCrosse 6T40: **decided ADD**
  — MotorTrend confirms eAssist = 6T40 GEN3, so the 6AT label was added as an
  entry correction.
- Fuel-worker flags: Express LMG → **LMF confirmed** (split into LMF 2008–09
  301 hp uncertain + LMF 2010–14 310 hp verified; LM7 extended to 2003–07);
  Regal/Verano LEA **is E85-capable** — re-tagged to `e85` by the coordinator
  (§3.3).
- Left open (§7). Savana LMF split done by the coordinator (§3.3).

### 4.6 Hyundai / Kia / Genesis — 234 changes, 58 queue items + 4 spotted

- A3 (G6DV for G90 RS4 and GV80, verified), A5 (VI front 345mm, HI front
  375mm — both resolved; G90 brakes done), B3 (LX 2.5 V6 + 5MT, 5AT removed),
  B11 (missing "3.5 V6" label added), E5 (6MT only), K8 LPi code G6DT → L6DC,
  G6 (DC diesel **removed**), H14 (T8D 1793cc published), S6-P1 (Matrix is
  **both** 102 hp and 110 hp), S6-P7 (**GK is 5x114.3 — the earlier "never
  went 5-lug" verification was wrong**; entry renamed to
  WHL-5X114.3-TIBURON-GK, 4x114.3 donors cleared), Kona N seat/exhaust SX2 →
  OS, J2 moved Beta II → Beta I, Kona OS added to front N-360 only, all 8
  stale-note cleanups + Seltos G4FJ extra. Dropped slice-6 rows: confirmed 0,
  nothing to re-add.
- 12 left open (§7). Observed gaps, not patched: Seltos 1.6 CRDi row missing,
  G70 6MT row missing, NF 4AT/6MT rows missing, GEN-LAMBDA-3.5T G6DS question.

### 4.7 VW Group — 229 changes

- Vehicle flags 1A–1I: all resolved except the resolved-NOs below. 38 new
  engine rows, 53 new/re-added transmission rows (all 42 dropped rows
  accounted for, incl. the 2 labels the fixes pass hadn't actually added —
  Cupra Leon 6DSG, New Beetle 6AT). 15 engine rows flipped to verified.
- Parts: P2 (A5 B10 wheel entry added), P3 (Panamera 972 350/330 entry added,
  vehicle row verified), P4 (Cupra Ateca 340/310 entry added), P5 (Passat B8
  340 note cleaned — was already verified, note contradicted itself), P8 (RS5
  365mm entry added), P9 (Superb/Kodiaq RS 340mm entry added), P10 (A8 D3 385
  / D4 380 verified, bore corrected 57.1 → 68mm), P7 (verified as written —
  split is PR-code based, no change).
- Stale-note cleanups: A4 B7 ×4, Q3 F3 CZDA, Leon 3rd 1.0 TSI, Toledo 4th
  1.0 TSI, Passat B3 1.9 D, Macan EA837/EA839, 911 991 GT3.
- Corrections the extract/JSON got wrong: BBJ torque 300→290 Nm, Q7 e-tron
  387→373 PS, B14 BNG 204→BKN 204 PS, Rapid CHZB 175→160 Nm, Polo Mk3 1.9 SDI
  code AEY→AEF/AGD/ASX, Q7 4L manual 0A3→08D, Golf Mk7 8-spd 09G→AWF8F35,
  Octavia 1st 5AT 01V→09A, P10 disc bore 57.1→68mm.
- Resolved NO (no change): F11 Passat B7 5MT (B6 carryover), G2 1.9 TD AAZ
  for Polo (Cordoba conflation), H9 1.4 TSI 150 for Tiguan CT1 (belongs to
  AD1 Tiguan L, already covered).
- Left open (§7).

## 5. Ray's 4 engine adds — all done (GM/Ford worker, verified 2+ sources each)

| Vehicle | Engine added | Notes |
|---|---|---|
| Taurus 6th gen D3 2010–2019 | 3.7 V6 Police Interceptor, 305 hp, 2013–19, fleet-only | Entry already noted the fleet variant; engine list omitted it |
| Mustang 7th gen S650 2024–2026 | GTD 5.2 supercharged Predator, ~815 hp | GTD added to trims too (was note-only); no 5.2 was specced anywhere |
| F-150 14th gen P702 2021–2026 | Raptor R 5.2 supercharged V8, 720 hp / 640 lb-ft, 2023+ | No "Raptor R" trim added (trims already has "Raptor") |
| Lincoln MKT 1st gen D4 2010–2019 | 2.0 EcoBoost Town Car livery, 237 hp / 250 lb-ft, 2013–16, FWD, special-order fleet | Entry already has the "Town Car (livery)" trim |

All four added to both the `engines` array and `specs.engines`, verified
against 2+ public sources each, and included in the totals above.

## 6. Fuel enum — `e85` added (D11)

D11 + `specs-schema-2026-12-05.md`: `e85` joins `petrol/diesel/hybrid/cng/lpg`.
42 engine rows now carry `e85` (was 0). Rows re-tagged only where flex-fuel
capability is verified (2+ sources) or the engine code is a known flex code
(LMG/LMF/L59/L20/LEA/LE8/LE9/3UR-FBE/2ZR-FBE etc.). False positives excluded
and recorded in the fuel report §7: SAIC TGI/VTGI (petrol-turbo branding),
Geely methanol-hybrid, Ford Flex (model name), VarioFlex/FlexDoors/Transflex/
StopFlex, Opel/Vauxhall ecoFLEX, Honda LEA (a 1.5L hybrid code, not GM's
flex 2.4). Open recommendation from the fuel worker: add a warning line to
the schema doc that SAIC TGI/VTGI is petrol-turbo branding, not a fuel —
not added (task said touch no other part of the docs).

## 7. Items left open (with reason)

### Fuel (15)
1. Chevrolet Express LMG/LMF — resolved by GM/Ford worker (§4.5). (Was open
   in the fuel report; closed since.)
2. Silverado GMT900 LC9 flex-fuel variant — no separate row; near-duplicate
   of LMG.
3. Strada E-torQ flex engines (1.6/1.8) — real flex engines, no specs rows;
   future slice.
4. Creta Brazil flex engines (1.6 Gamma, 1.0 turbo) — no rows; future slice.
5. BYD F3 4G15S / DA4G18 factory CNG versions — potential split rows, future.
6. Tahoe/Suburban GMT900 + Avalanche LMG torque year-split (340 vs 335
   lb-ft, 2010–14) — flagged, not changed.
7. Savana L20/LMF figure discrepancies (280 vs 285 hp) — rows already
   uncertain; left as-is. (LMF split itself done by coordinator, §3.3.)
8. F-150/Expedition 5.4 E85 figures — E85 rating (320 hp) in the F-150 note
   only; Expedition has no separately published E85 figure.
9. Mondeo Flexifuel torque conflict (190 vs 185 Nm) — row added uncertain.
10. Yukon/Sierra 2007–09 E85-specific ratings not separately confirmed.
11. Elantra LPI Hybrid transmissions — entry lacks the hybrid's CVT (the
    Hyundai worker added the CVT specs row for the Elantra HD entry in §4.6;
    check whether this flag is now closed).
12. Schema SAIC-TGI warning — recommendation only (§6).

### Honda / Toyota (4)
1. Accord V6 wheel 15x6 ET55 — evidence points against; needs a VIN check.
2. Odyssey spare 5x120 — rim width/offset unlisted.
3. Crown S220 front rotor — no verified figure.
4. Auris E18 277 vs 295mm — VIN check (295mm has 5 catalogue sources, 277mm
   has 5 fitment lists; split by trim/year unresolved).

### Extras / Stellantis (2)
1. S8-051: C3 Aircross + C5 Aircross front rotor sizes (likely 283mm / 304mm
   shared with 2008 P24 / 308 P5 — verify via Brembo/TRW). Note: there is NO
   C5 Aircross vehicle entry — one would be needed before a parts fitment can
   point at it.
2. S8-051: Xantia 2.0 — 266mm vs 283mm unresolved.

### Vauxhall / BSG (10)
1. BYD F3 Plus/Surui bore 64.1 vs 60.1 — no direct source.
2. BYD Qin L thread — no source at all.
3. Roewe RX5 Max bore 66.6 — single source only.
4. Roewe RX5 3rd-gen bore 57.1 vs 66.6 — single direct source.
5. Song Plus DM-i 5.0 engine code 476QC — no direct source (same system in
   Qin L/Seal 07/Song Pro is 472QC).
6. Insignia GSi 5x115 vs 5x120 — both sides 2+ sources; stays disputed.
7. MG5 2nd-gen brakes 280 vs 300mm — 280mm has 3 sources, 300mm looks like
   EV conflation but not positively disproven.
8. MG ZS bore 56.1 vs 57.1 — genuine split.
9. MG GS bore 57.1 vs 56.1 — genuine split.
10. MG HS 1st-gen bore changeover year (2020 vs 2022) — fuzzy.

### GM / Ford (9)
1. Astro/Safari T-5 1990 availability — genuine source conflict.
2. Vandura manuals — thin/conflicting evidence.
3. GMT800 rear drum diameter 297mm — unsourced.
4. Transit 270mm — provisional only.
5. K-body 1994–96 / 1992–96 281mm — unsourced.
6. Escape2 eCVT + Galaxy3 6F35 dropped rows — no labels to re-add.
7. S-Max/Galaxy HF35 rows note the 2.5 Hybrid engine isn't in those entries.
8. GTD DCT + Taurus PI 6F55 transmissions — not added (out of scope).
9. Savana LMF split — done by coordinator (§3.3). (Was open in the GM/Ford
   report; closed since.)

### Hyundai / Kia / Genesis (12)
GV80 2.5T rear brakes; G90 LZ brakes; LX 2.4 dispute; DM 8AT; MX5 "2.0
T-GDi" (likely extract error) + PHEV output; Brazil 1.6 T-GDi; TF 2.0 CRDi
(belongs to MG era); DL3 China engines (out of scope); K3 BL7 codes G4LE/G4NA
(VIN needed); Amanti early Delta LPi (gearbox/output conflict); UM 3.5 MPi
output; Kona N rear disc part number.

### VW Group (~19)
Taos 6MT (unattributed to any variant); Q3 F3 09S code; Q7 4L 08D pairing;
e-tron engine codes; Q2 8AT code; A7 1.8 TFSI code; RS3 Performance Edition
code conflict; Golf Mk7 1.8 TSI codes; T-Roc 5MT code; Cordoba 09G; Cupra
Leon/Formentor DQ400e; Fabia/Toledo 02M; A3 8P 09G; Octavia 4th 8AT; Touran
1.8T figures. Open disputes recorded: AAZ 140 vs 150 Nm; Panamera 350 vs
361mm; RS5 rear 330 vs 324mm; Golf Mk5 1.9 SDI (unflagged observation).

### Observed, not patched (future work)
- Donor lists NOT re-derived after the bore corrections (Vauxhall worker) —
  a separate job.
- Vauxhall worker §G: dangling `BRK-ROT-F-308-ASTRA-GH` reference; missing
  e-DCT7 row (Astra L); missing EB2LTEDH2 row (Grandland 1); Meriva A Z16LET
  row missing; RX5 3rd-gen + Lynk 01 transmission-row gaps; Lynk 08 CX21
  stale note.
- Hyundai worker: Seltos 1.6 CRDi row, G70 6MT row, NF 4AT/6MT rows missing;
  GEN-LAMBDA-3.5T G6DS question.
- Fuel worker: schema SAIC-TGI warning (§6).

## 8. Header Counts sweep

19 header fixes applied (commit folded into the vehicle/parts commits). The
sweep compared every `// Counts:` line against the array-parse counter and
fixed the numbers where they disagreed — several were stale since long before
this pass (e.g. `genesis-parts.js` said 97 entries, true count 111;
`toyota-cars-parts.js` said 423 entries / 90 verified, true 463 / 212;
`porsche-parts.js` 323 / 83 → 351 / 118; `skoda-seat-cupra-parts.js`
verified 113 → 213; `infiniti-parts.js` 144 / 5 → 159 / 48). Vehicle-file
"uncertain" counts were also stale (Ford 28 → 8, Stellantis 22 → 1, Mercury
5 → 0, Saturn 2 → 0, Vauxhall 2 → 0, GM/Hyundai/Pontiac 1 → 0) — the
fixes pass had flipped vehicle-level uncertain flags without updating the
headers. Genesis category breakdown also corrected (Engine 15, Brake 29,
Body 15, Wheels 10 — sums to 111). Every fixed header carries
"(Recounted 2026-12-07, long-tail pass.)". Files whose headers already
matched were left untouched; files not touched by this pass were not swept
(per the brief).

## 9. Totals before / after

| | Before (2026-12-06 evening) | After | Δ |
|---|---|---|---|
| Parts entries (36 files) | 19,552 | 19,563 | +11 |
| Verified bolt-on | 5,654 | 5,672 | +18 |
| Bolt-on uncertain | 13,467 | 13,460 | −7 |
| Swaps (not bolt-on) | 431 | 431 | 0 |
| Vehicles | 1,531 | 1,531 | 0 |
| Engine rows | 7,188 | 7,332 | +144 |
| Transmission rows | 3,418 | 3,606 | +188 |
| Fuel: petrol / hybrid / diesel | 5,156 / 408 / 1,605 | 5,200 / 419 / 1,630 | +44 / +11 / +25 |
| Fuel: cng / lpg / e85 | 16 / 3 / 0 | 26 / 15 / 42 | +10 / +12 / +42 |

Check: verified + uncertain + swaps = entries (5,672 + 13,460 + 431 = 19,563 ✓).
Engine-row fuel census sums to 7,332 ✓.

Per-file parts deltas (only files whose counts changed):

| File | Entries | Verified | Uncertain |
|---|---|---|---|
| audi-parts.js | 408 → 410 | 197 → 201 | 191 → 189 |
| buick-gmc-cadillac-parts.js | 1221 | 463 → 464 | 754 → 753 |
| chevrolet-parts.js | 1099 | 525 → 524 | 570 → 571 |
| ford-parts.js | 1690 | 309 → 314 | 1373 → 1368 |
| honda-accord-tsx-tl-parts.js | 1168 → 1170 | 406 → 408 | 727 |
| honda-kei-parts.js | 90 → 91 | 8 | 77 → 78 |
| honda-pilot-mdx-odyssey-parts.js | 664 → 665 | 224 | 412 → 413 |
| mitsubishi-parts.js | 271 → 270 | 105 | 156 → 155 |
| nissan-parts.js | 397 | 113 → 114 | 274 → 273 |
| opel-vauxhall-parts.js | 285 → 287 | 100 → 102 | 177 |
| porsche-parts.js | 350 → 351 | 117 → 118 | 223 |
| skoda-seat-cupra-parts.js | 666 → 668 | 211 → 213 | 445 |
| toyota-trucks-vans-parts.js | 434 → 435 | 129 → 130 | 290 |

(Chevrolet verified −1: one row flipped verified → uncertain by the GM/Ford
brakes split. Mitsubishi −1 entry: a phantom row removed by the extras
worker. `honda-pilot-mdx-odyssey` uncertain swaps 1 → 0: SWAP-BRK-330-RL3
verified as a bolt-on upgrade.)

## 10. Local commits (DO NOT push — Ray approves)

| Commit | Contents |
|---|---|
| `43f1066` | Long-tail pass: fix specs-array elision holes (27 undefined engine slots) |
| `d2c22b3` | Long-tail pass: add e85 fuel enum (D11) + schema |
| `db7a259` | Long-tail pass: vehicle spec fixes + Ray's 4 engine adds (17 files) |
| `c6b95e5` | Long-tail pass: parts fixes + verified flips (27 files) |
| This report | Committed after the data commits (SHA in the coordinator's handoff to the parent agent) |

Local repo: `~/workspace/car-parts-interchange/`, branch `master`, user
Muse / muse@local. Uncommitted changes remaining in the working tree are NOT
mine: `.project/STATE.md` (another track) and
`honda-17-removed-vauxhall-extras-2026-12-03.md` (2026-12-03 delivery note) —
both left alone.

## 11. Staging (NOT pushed — awaiting Ray's approval)

Staged into `~/workspace/github-push-staging/long-tail-chunk-{a,b,c}/`
(repo paths `files/parts-finder/<name>`, full new file versions), each chunk
≤ ~5 MiB (a 10.6 MB push failed before — keep chunks small). Manifests are
NUL-delimited repo-path files with a trailing NUL next to each chunk dir.

- **Chunk A** `long-tail-chunk-a/` — 14 data files + this report, 4.49 MiB
  data. Manifest: `long-tail-chunk-a-paths.txt`.
- **Chunk B** `long-tail-chunk-b/` — 15 data files, 4.52 MiB. Manifest:
  `long-tail-chunk-b-paths.txt`.
- **Chunk C** `long-tail-chunk-c/` — 15 data files, 4.51 MiB. Manifest:
  `long-tail-chunk-c-paths.txt`.

Total staged: 44 data files + this report (~13.5 MiB). Staged files verified
byte-identical (sha256) to the local commits. `.project/DECISIONS.md` and
`specs-schema-2026-12-05.md` are committed locally but NOT staged — they are
project documentation, not site data (no earlier staging included them either).
FREEBUFF.md was not touched and is not staged; the Freebuff data refresh will
need sending once more after this push so the site picks up the new data.

## 12. Worker reports (full item-level detail)

- `.scratch/long-tail-fuel-report.md` (178 lines)
- `.scratch/long-tail-honda-toyota-report.md` (517 lines)
- `.scratch/long-tail-extras-stellantis-report.md` (273 lines)
- `.scratch/long-tail-vauxhall-bsg-report.md` (398 lines)
- `.scratch/long-tail-gm-ford-report.md` (563 lines)
- `.scratch/long-tail-hyundai-report.md` (1,180 lines)
- `.scratch/long-tail-vw-report.md` (316 lines)

Patch JSONs: `.scratch/long-tail-{fuel,honda-toyota,extras-stellantis,
vauxhall-bsg,gm-ford,coordinator,hyundai,vw,headers}.json`. Counter outputs:
`.scratch/long-tail-count-before.txt` / `-after.txt` (HEAD-base vs post-pass).
