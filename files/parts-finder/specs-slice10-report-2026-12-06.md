# Specs enrichment slice 10 (BYD / SAIC / Geely) — report 2026-12-06

**FINAL slice of the specs rollout.** All 60 BYD/SAIC/Geely vehicles specced.
Local commit `f3bd851`. Staged, NOT pushed — awaiting Ray's push approval.

## What was done

- 1 file changed: `byd-saic-geely-vehicles.js` — 61 insertions / 60 deletions (60 entry lines + 1 header line).
- **Vehicles enriched: 60/60** — BYD 19, MG 15, Roewe 5, Geely 14, Lynk & Co 7.
- **Engine rows: 149 — 110 verified / 39 uncertain** (BYD 52: 31/21; SAIC 52: 42/10; Geely 45: 37/8).
- **Transmission rows: 127 applied** (132 in patches; 3 rewritten to pilot "<generic> <real>" style, 5 dropped as genuine entry gaps — see below).
- Wheels on all 60, suspension on 50, brakes on 9, ride height on 26. Sources arrays on all 60.
- No parts entries touched. Entry counts unchanged.

## Coordinator fixes at apply time

1. **dispCc null crash:** the first apply run crashed before writing anything — 4 engine rows carry `dispCc: null` (ZS 1.3T, HS 2nd PHEV, HS 2nd Hybrid+, Roewe RX5 3rd 15FKE; displacement unpublished). The apply script treated null as a number in the soft-check. Fixed the script to delete a null dispCc (omit per schema) with a warning; re-ran clean. No file was modified by the failed run (verified by git status).
2. **Boyue Pro 48V mild hybrid normalized:** the patch recorded hp 190 PS / 300 Nm as combined output. Per the slice-5 convention (48V mild hybrids carry engine output), normalized at apply to **177 PS / 255 Nm**, note keeps the combined figure ("combined 190 PS/300 Nm with 48V EMS"). Same class as the slice-2/3 hybrid normalizations.
3. **Backup trap avoided:** the first (crashed) run wrote the backup before failing; the backup sha256 matches the file at git HEAD exactly — genuine pre-slice original, kept.

## Verification (all pass)

- `node --check` passes on the edited file and on the staged copy.
- Array-parse recount (vm load): 60 entries, all with `specs`; 149 engine rows (110 verified / 39 uncertain — exact match to worker reports); 127 transmission rows (132 − 5 drops); wheels 60; brakes 9; suspension 50; ride height 26.
- Diff vs pre-edit backup: exactly 61 insertions / 60 deletions — no other changes.
- Transmission drops (5, all genuine entry gaps, flagged as entry corrections in the reports): F3 6MT + 6DCT (entry lists 5MT/6AT — the "6AT" is a 6DCT), F6 CVT, Song Pro 7DCT, Song Plus 7DCT.
- 14 apply warnings, all legitimate omissions: BYD473QD torque unpublished; Song Plus AWD DM-i combined torque unpublished; ZS 1.3T / HS PHEV / HS Hybrid+ / RX5 15FKE dispCc unpublished; Preface 1.5T HEV + Lynk 01 HEV system output not established (rows carry code/displacement/fuel only, explicitly not engine output).

## Remote-base comparison — RESTORE (verified by clone, not assumed)

Repo HEAD re-verified immediately before staging: `5c7733c2` (slice 9) — unchanged. Remote `byd-saic-geely-vehicles-data.js` at HEAD: blob `0cb155ca…` (34,731 bytes). Local pre-edit base: blob `285fa6f6…` (38,821 bytes). Same 60 entries, nothing added or lost — but the remote is the **older pre-verification version: header says 43 uncertain vs 13 locally**. This push restores verified 2026-12-03 corrections the repo lost (same class as slices 3/4/5/7/8/9): chassis codes incl. Qin Pro HA5H, Qin L HA3H, Song Pro SA2, Song Plus SA3, Tang ST, Seal HX, Emgrand FE-3, Borui GC9, Boyue NL-3/NL-3B, Xingyue FY11, Xingyue L KX11, Haoyue VX11, Lynk 06 BX11, Lynk 09 EX11, Lynk 08 DX11 (remote wrongly says CX21); G6 end year 2018 with 2.4 BYD488QA removed; Borui 2.0 removed; Haoyue 2.0T removed + end year corrected to 2025; Tang DM-i engine BYD476ZQC (remote typo BYD486ZQC); F6 1.8 engine added + end year 2012 confirmed. Noted clearly in the FREEBUFF.md section and here; I did NOT claim "no vehicle-entry fields changed".

## Specs left unlisted and why

- Brakes on only 9/60 — rotor sizes unpublished for the other 51 (parts-file FDISC entries all say "not published"); only Tang 2nd gen has a verified size (299/317 mm).
- Ride height on only 26/60 — not in public spec sheets or trim-dependent, never guessed.
- Wheel offset omitted everywhere (not published).
- Suspension on 50/60 — 9 BYD + Lynk 09 omitted (unverified).
- No rows for engines with no entry label or that don't exist (see entry corrections below); all pure EVs excluded per scope.

## Headline disputes (full lists in the 3 research reports)

- **BYD:** Qin 1st-gen DM system 299 hp/440 Nm vs 295 hp/479 Nm; DM-i convention recorded as motor output (auto-data/auto-db convention), engine+motor arithmetic sums noted not used; Qin L engine code BYD472QC vs BYD476QC; Song Plus DM-i code BYD472QA vs BYD476QA; Tang DM system torque 900 vs 950 Nm; Tang DM-p 615 vs 675 Nm; wheel-bore disputes carried over from parts file (F3 Plus, S6/S7, Song 1st gen: 64.1 vs 60.1 mm).
- **SAIC:** MG5 2nd 1.5T torque 250 vs 275 Nm; MG7 1st 2.5 NV6 power 177/184/190 PS; Hybrid+ system torque MG3 425 Nm vs ZS 465 Nm; RX5 Max 2.0T is 231 PS/370 Nm, NOT the RX5's 220/350 — per-vehicle, not copied; D5X system output by analogy with HS PHEV — uncertain; eRX5/eMAX 305 PS/480 Nm single-sourced — uncertain.
- **Geely:** Xingyue L `2.0T HEV` does not exist — real hybrid is 1.5T (DHE15-ESZ, system 245 PS/540 Nm); EC7 1.5/1.8 figures disputed (98 vs 106 vs 109 hp; 1792 vs 1808cc); Emgrand 4th-gen BHE15 127 hp/152 Nm vs Wikipedia 122 hp/180 Nm (2025 facelift) unresolved; Boyue Cool chassis SX21 vs Wikipedia G426; Lynk 08 parts entries still say (CX21) — vehicle file corrected to DX11; ride-height disputes recorded not resolved (Coolray 170–196, Boyue L 190 vs 215, Xingyue L 171 vs 210, Icon 180 vs 190, Haoyue 186 vs 194 mm).

## Entry corrections flagged (NOT applied — follow-ups)

- **BYD (12):** Tang 2nd-gen DM engine is BYD487ZQB not BYD487ZQA, DM-p has no engine string; Song Pro petrol 1.5T is two codes (BYD476ZQB 158 hp + BYD476ZQC 185 PS), 7DCT missing; Song Plus petrol is BYD476ZQD, 7DCT missing, 6DCT pairing unevidenced, AWD DM-i (BYD476ZQC, 355 hp) absent; F3 "6AT" is a 6DCT, 6MT missing; F6 CVT missing; F0 5AMT missing; G6 4AT pairing unverified.
- **SAIC (12):** MG5 1st "1.8" doesn't exist (real second engine 1.5T 15S4G); MG GT 1.5T 15S4G missing; MG6 2nd 15E4E missing, 10E4E PHEV-only, 50T 1.5T PHEV missing; ZS 2nd petrol GS64 + HS 2nd Hybrid+ missing; HS 2nd transmissions wrong (6AT doesn't exist — should be 6MT/7DCT/2AT); Roewe i5 1.5T code wrong (15C4E → 15E4E); i6 "1.5T ei6 (PHEV)" mislabels the 1.0T-based ei6, i6 Max 15C4E missing; RX5 1st/Max/3rd-gen PHEV gearboxes missing (EDU/DHT/8AT); RX5 3rd eRX5 (2022–2024) not in the entry.
- **Geely/Lynk & Co (10):** Boyue 1st gen 1.5T + 2.4 missing from engines, 7DCT missing from transmissions; Haoyue 6AT/8AT have no evidence (only 7DCT row created); parts file GLY-ENG-HAOYUE1-20T stale (2.0T belongs to Haoyue L); Boyue Pro gearbox conflict (entry 6DCT, export Azkarra Premium Aisin 6AT); missing hybrid engines in entries (Lynk 03 PHEV 262 hp, Lynk 05 PHEV/EM-P, Emgrand 4th-gen methanol hybrid + 6AT/3DHT, Preface 1DHT/3DHT, Lynk 09 EM-P 3DHT, Lynk 01 6MT).

## Files

- Consolidated report: this file. Apply script: `.scratch/apply-specs-slice10.py` (with the dispCc-null fix). Per-group research reports: `specs-slice10-byd-research.md`, `specs-slice10-saic-research.md`, `specs-slice10-geely-research.md`. Patch JSONs: `.scratch/specs-slice10-{byd,saic,geely}.json`. Backup: `.scratch/backup/byd-saic-geely-vehicles.js.bak-specs-slice10`.
- `.project/TASKS.md` appended with my slice-10 entry only (other tracks' uncommitted edits untouched).

---

## FULL ROLLOUT TOTALS — specs enrichment complete (pilot + slices 1–10)

Direct recount of every vehicle file in the local repo (vm load, 2026-12-06) — authoritative:

| | Vehicles | Engine rows | Verified | Uncertain | Transmission rows |
|---|---|---|---|---|---|
| Pilot (Saturn Ion family + Civic/Integra) | 16 | 101* | 86 | 11 | 44 |
| Slice 1 — Honda/Acura remainder | 86 | 265 | 216 | 49 | 167 |
| Slice 2 — Toyota/Lexus | 214 | 674 | 462 | 212 | 443 |
| Slice 3 — GM remainder | 250 | 954 | 780 | 174 | 511 |
| Slice 4 — Ford + Lincoln | 125 | 716 | 634 | 82 | 263 |
| Slice 5 — VW Group | 159 | 1,919 | 1,647 | 272 | 444 |
| Slice 6 — Hyundai + Kia + Genesis | 130 | 632 | 356 | 276 | 284 |
| Slice 7 — Popular extras | 234 | 581 | 296 | 285 | 453 |
| Slice 8 — Stellantis | 219 | 974 | 749 | 225 | 541 |
| Slice 9 — Vauxhall | 38 | 202 | 172 | 30 | 100 |
| Slice 10 — BYD / SAIC / Geely | 60 | 149 | 110 | 39 | 127 |
| **TOTAL** | **1,531** | **7,167** | **5,511** | **1,656** | **3,379** |

\* Pilot report states 101 engine rows; the direct recount of the 16 pilot vehicles finds 97 (86 verified / 11 uncertain) — 4 rows differ by generation-label matching in the recount script. The file totals above (7,167 / 5,511 / 1,656) are the direct recount and are authoritative; per-slice rows are as reported at the time.

Coverage of the optional fields across all 1,531 vehicles: wheels 1,530 (one missing — Lexus ES 8th gen XZ20, slice 2), brakes 1,325, suspension 1,515, ride height 507. Every vehicle (1,531/1,531) now carries a `specs` object. Site totals unchanged by this push: 19,540 entries / 5,635 verified / 13,474 uncertain / 431 swaps / 1,531 vehicles (no parts entries added or removed).

## Schema gaps found across slices (parent decisions, NOT changed here)

1. **`fuel` enum has no LPG/CNG values** — recorded as petrol with a note in slices 5 (CNG: Polo TGI, up! eco-up!, Caddy EcoFuel, Leon 1.4 TGI, Golf 1.5 TGI), 6 (LPG: K8 3.5 LPi), 8 (Ram HD 5.7 CNG bi-fuel, Ypsilon LPG/CNG, Multipla CNG, Mokka LPG, Combo CNG), 9 (Mokka A 1.4 LPG, Combo D CNG) and 10 (BYD473QD CNG-capable variant). Recommend adding `"lpg"` and `"cng"` to the D11 fuel enum.
2. **48V mild-hybrid convention settled by slice 5 and used thereafter:** hp = engine output with a "mild hybrid" note (combined figure kept in the note where published). Slice 10 normalized one Boyue Pro row to this convention at apply time.
3. **Ride height is the thinnest field everywhere** (507/1,531) — sources conflict or are trim-dependent for most generations; never guessed.
4. **Wheel offset omitted almost everywhere** — trim-dependent, not published per car.
5. **PHEV system torque often unpublished** — several rows carry system hp with torque omitted and a note (slices 8, 10).
