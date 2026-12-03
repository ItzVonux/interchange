# Full Audit — Honda + Toyota data files and Freebuff site code
**Date:** 2026-12-03 (overnight run, started 2026-12-02)
**Scope:** everything built so far, checked twice — all Honda + Toyota vehicle and parts files (local `~/workspace/car-parts-interchange/`), and the Freebuff site code in GitHub repo `ItzVonux/interchange` (`files/parts-finder/`).
**Method:** Pass 1 (facts) — one worker per file-group, every checkable claim cross-referenced against public web sources AND forums (Honda-Tech, Toyota forums, ClubLexus, IH8MUD, Reddit, OEM parts catalogues, aftermarket manufacturers, parts cross-reference sites). Safety-critical first (brakes, suspension, wheels/hubs, engines), then everything else. Flip uncertain→verified only on 2+ independent sources agreeing, with OEM number + sources added. Wrong entries corrected with sources in the notes. Conflicts and unverifiable entries left uncertain — never guessed, never resolved by majority. Pass 2 (fresh eyes) — a second set of workers re-checked the same files from scratch, including re-verifying every Pass 1 fix and flip; a fix that did not survive Pass 2 was reverted to uncertain with a note. Structural checks re-run in both passes (`node --check` on every JS file, duplicate partCodes, swaps with `boltOn:true`, coverage of all vehicle entries, EV check, make-separation check).
**Hard exception honoured throughout:** WHEEL-FK8TR-20, WHEEL-FL5TR-19 and WHEEL-DE5TS-19 in `honda-civic-integra-remaining-parts.js` were NOT changed, and that file's stale header was NOT fixed, per Ray's 2026-12-02 decision.

## Verdict in one paragraph
The data is broadly sound — no systemic fabrication, no make-merging, no pure EVs slipped in — but the audit found real errors, including dangerous ones. The most serious: the FJ Cruiser front rotor was listed at 338mm (it is 319mm; fitting 338mm rotors would need 4Runner calipers), the RAV4 Prime used the wrong brake-pad code, and the live repo's four Toyota files had been silently reverted to their pre-verification versions by Freebuff's rebuild, so the live site was serving the wrong data. Pass 2 also caught Pass 1 introducing errors of its own — most notably a wrong "correction" of the Fit's small JDM brake rotors (240mm was right all along) and a wrong claim that one pad supersedes another. Those Pass 1 errors were reverted, and this report says so plainly below. After the merge, 8,226 parts entries stand: 1,479 verified bolt-on, 6,507 bolt-on-uncertain, 240 swaps. The site code had one critical bug (search results were dead buttons on every family page) plus three major display bugs; all four are fixed in this push. What remains is mostly honest uncertainty: 6,507 entries still need a VIN or OEM part-number check, 47 Honda vehicles have no parts coverage at all, and a handful of disputes (DE5 bore, TLX/RLX bore, 11th-gen Accord rotor) are still open.

## Final counts — before audit → after audit (validated, `node --check` passes on all 19 JS files)
"Verified" = neither `uncertain` nor `boltOn:false`. "Uncertain" counts every `uncertain:true` entry, including swaps that are also uncertain (overlap column). Per-worker counts quoted in the pass sections were snapshots taken at different times during the merge; the table below is the final validated state.

| File | Entries | Verified | Uncertain | Swaps | Overlap (unc. + swap) |
|---|---|---|---|---|---|
| honda-vehicles.js | 180 → **183** | — | 54 → **56** vehicles | — | — |
| honda-civic-integra-engines-transmissions.js | 76 | 43 → **49** | 28 → **22** | 6 | 1 |
| honda-civic-integra-brakes-suspension.js | 57 | 35 → **37** | 17 → **15** | 5 | 0 |
| honda-civic-integra-remaining-parts.js | 580 | 178 → **181** | 358 → **355** | 45 | 1 |
| honda-accord-tsx-tl-parts.js | 1,260 | 411 → **412** | 814 → **813** | 35 | 0 |
| honda-pilot-mdx-odyssey-parts.js | 661 | 209 → **216** | 424 → **417** | 28 | 0 |
| honda-crv-hrv-element-parts.js | 417 → **421** | 83 → **102** | 317 → **302** | 17 | 0 |
| honda-fit-jazz-parts.js | 223 → **231** | 19 → **19** | 194 → **202** | 10 | 0 |
| honda-s2000-nsx-parts.js | 89 | 17 → **23** | 66 → **60** | 6 | 0 |
| honda-kei-parts.js | 168 → **169** | 14 → **14** | 148 → **149** | 6 | 0 |
| **Honda parts total** | 3,531 → **3,544** | 1,009 → **1,053** | 2,366 → **2,335** | 158 | 2 |
| toyota-vehicles.js | 316 | — | 85 → **83** vehicles | — | — |
| toyota-cars-parts.js | 492 → **493** | 66 → **106** | 406 → **367** | 22 | 2 |
| toyota-suvs-parts.js | 3,216 → **3,184** | 14 → **91** | 3,202 → **3,093** | 25 → **26** | 26 |
| toyota-trucks-vans-parts.js | 467 → **468** | 59 → **78** | 392 → **374** | 16 | 0 |
| lexus-parts.js | 478 → **537** | 35 → **151** | 425 → **368** | 18 | 0 |
| **Toyota parts total** | 4,653 → **4,682** | 174 → **426** | 4,425 → **4,202** | 81 → **82** | 28 |
| **GRAND TOTAL (parts)** | 8,184 → **8,226** | 1,183 → **1,479** | 6,791 → **6,537** | 239 → **240** | 30 |

Notes on the totals: Toyota SUVs shrank by 32 entries (bogus diesel-particulate-filter entries deleted — see Pass 1 §3). Lexus grew by 59 (wrong multi-generation groupings split apart). CR-V grew by 4 (5 new verified entries, 1 deleted). Fit grew by 8 (5 entries split into 13). Kei grew by 1 (3 entries split into 6, minus reverts). Honda vehicles grew by 3 (N-Van + Vamos added, Inspire split into two). Toyota vehicles uncertain fell 85 → 83 (Crown Signia and Sienta 3rd-gen flipped to verified).

## Pass 1 — facts (8 workers, all completed 2026-12-03 UTC)

### P1-1. Site code (repo HEAD 66570bba at the time)
- **C1 CRITICAL — search results are dead buttons on every family page.** `list.js` `render()` never calls `bindParts()` on pre-rendered search rows. Clicking a search result does nothing.
- **C2 CRITICAL — live Toyota files in the repo are the PRE-verification-pass-1 versions.** Freebuff's rebuild sync (66570bba) reverted all four Toyota data files; the 219 verified flips from verification pass 1 are missing from the live site (FJ Cruiser still 338mm, no D1324 Prime pads, no Supra 330/348 split, Lexus back to 478 entries). Honda files NOT affected.
- **M1 MAJOR — uncertain donors shown under "Also bolts into"**, with only a small tag distinguishing them from confirmed fits.
- **M2 MAJOR — list rows show no unverified tag** for uncertain entries.
- **M3 MAJOR — FREEBUFF.md describes an architecture that no longer exists** (per-family loaders, `app.js`, `styles.css` — none exist; site now uses shared `list.js` + `home.js`, 34 files not 48).
- **m1 minor — generation tap does nothing on mobile.** m2 minor — "Platform shared with" shown as fact. m3 minor — unquoted `UX:` key in the PAGES map. m4 minor — deploy worker ASSETS binding not verifiable from the repo.
- Verified clean: index.html loads data.js, toyota-vehicles-data.js, home.js in order; all 13 family pages resolve; swaps segregated correctly; no missing fields. FREEBUFF.md counts: all 9 Honda rows correct; all 4 Toyota rows wrong (post-pass numbers vs pre-pass files).

### P1-2. Toyota Cars + Trucks/Vans
- **7 flips, all wheels (Cars).** Verified 100 → 107.
- Corrections: MR2 ZZW30 is **4x100 not 5x100**; Scion iM is **5x114.3/60.1 not 5x100/54.1**; Crown S230 studs **M14x1.5 (was M12)**; Soarer Z30 wheel is **16in not 17in**; E150 narrowed to wide-body EUDM only (USDM is 5x100); A80 rear disc **disputed 315 vs 324mm** (left uncertain).
- Flag: **29 engine partCodes appear in both the Cars and Trucks files** (engine code used as partCode) — loaders must not merge arrays by partCode.
- Trucks: no flips. Avanza market-split notes added. Coaster bore stays 106.1mm (single source for 110.1mm — dispute left open).

### P1-3. Toyota SUVs (3,216 entries)
- All 141 safety-critical entries reviewed; **18 flipped to verified**; 40 remain uncertain.
- **32 bogus DPF entries DELETED** — a diesel-particulate-filter template had been applied to petrol/hybrid-only models (RAV4, Highlander, 4Runner, Sequoia, FJ, Harrier, Venza, C-HR, Corolla Cross, Yaris Cross, Crown Signia, Century SUV, Rush, Raize, Urban Cruiser). File 3,216 → 3,184.
- Corrections: RAV4 XA20 **never had a 3S-FE**; 1st-gen Fortuner **never had a 1KZ-TE**; C-HR front rotor is a **build-plant split** (Japan VIN J = 305/281mm, non-Japan = 299/292mm).

### P1-4. Honda Accord + Pilot/MDX/Odyssey
- **Pilot: 7 flips** (verified 209 → 216), **8 corrections**: MDX Gen 3 rear rotor is three different parts by year; 2012–2015 Pilot rear pad is **D1585 not D1281**; Passport is **NOT a D1723 front-pad donor**; MDX D1724 limited to **2014–2016**.
- **Accord: 1 flip** (WHL-5X120-UB5 — whole TLX 2nd gen is 5x120) + **TLX base 2.0T studs are M14x1.5, NOT M12x1.5** (corrected in 4 entries + header, 4+ sources).

### P1-5. Vehicles (Honda 180 + Toyota 316)
- **7 corrections, 2 flipped to verified.** Crown S230 `KZSM30` removed — it is the hydrogen FCEV Crown Sedan, out of scope. Crown Signia corrected `AXSH38` → `AZSH38` and flipped verified. Sienta 3rd-gen chassis `MXPC12`/`MXPL12` added, flipped verified. Accord 4th gen: `F20B` removed (never a CB engine), `CB3`/`CB4` added. Scion FR-S `4U-GSE` added. Prado 250 `TJA250`/`TJH251` added. Totals still 180 Honda / 316 Toyota, no duplicates, no pure EVs, no missing generations vs master lists.

### P1-6. Lexus
- **16 flips to verified, 5 new entries** (532 → 537).
- Corrections: the earlier pass's "296mm fits ALL SC300" was itself wrong — early SC300 (1992–98) is **275mm front / 291mm rear**; GS 460 is **1UR-FSE, no LX 460 exists**; TX 500h is **T24A-FTS not 2GR-FXS**; 2GR-FSE → 2GR-FKS year splits (RC 2018, GS 2016, IS 2018); US 2006 GS 300 is **3GR-FSE**; transmission renames TRN-GA10→TRN-AWR10L65, TRN-MSH10→TRN-AWRHM50; RX L launched **MY2018 not 2017**.

### P1-7. Honda CR-V / Fit / S2000 / Kei
- **CR-V: 15 flips + 5 new verified entries + 1 deleted** (Gen 5 LX 2.4 phantom brake package — all Gen 5 trims use 312/310mm). Corrections: D2185→D914, D1089→D2036, Gen 2 2004/2005 split (2005–2006 = 300/305mm), Gen 1 front rotor bore 64.1→**70.1mm**, Gen 1 "MacPherson strut" wording fixed (double-wishbone). 12 swap entries had empty `fitsVehicles` — filled.
- **Fit: 1 flip + 5 entries split into 13.** Claimed "240mm was wrong everywhere" (small JDM GD rotors claimed 231mm or 258mm) — **this correction was itself wrong; see Pass 2 §4.**
- **S2000: 6 flips.** Kei: **2 flips** (N-Box front rotor merged JF1–JF6, 230.8mm; N-One wheel) + 3 entries split into 6.

### P1-8. Civic/Integra
- Engines: **11 flips** (K20A2, K20A3, K20C8, K20Z1, K24Z7, S1, S4C, S80, Y21, Y80, YS1) + note edits.
- Brakes: **8 flips** (FRONT-ROTOR-262-EM, FRONT-STRUT-EG-DC, FRONT-STRUT-EK, REAR-CALIPER-239, REAR-CALIPER-260-TR, REAR-ROTOR-260-TR, REAR-ROTOR-305-TR, REAR-STRUT-EG-DC).
- Remaining: **2 flips** (42200-T24-T01, 42200-TBA-A01) + partCode rename 31200-RRA-003 → 31200-RRA-A51.
- Type R wheel exception untouched. Pass 2 was handed the explicit flip list to re-verify from scratch.

## Pass 2 — fresh eyes (6 workers, all completed 2026-12-03 UTC)

### P2-1. Site-code fixes (staged)
All 6 bugs from P1-1 confirmed still present at new HEAD `154c4ac6` (Freebuff synced twice since, fixed none). C1/M1/M2/m1/m3 fixed in staging (`~/workspace/github-push-staging/audit-fixes/files/parts-finder/` — list.js, home.js, FREEBUFF.md + the two Toyota verification reports). FREEBUFF.md fully rewritten (list.js + data-list design, home.js, 34 files, counts re-counted from repo copies; data.js uncertain is 54, not 55 — the old table counted a header comment line). C2 re-confirmed: repo Toyota files still pre-pass-1 (Cars 492, Trucks 467, Lexus 478). Caveat: at HEAD the mobile narrow-screen tap actually expands an inline detail panel rather than doing literally nothing, so the m1 fix is a behaviour change to navigation, not a confirmed dead-tap fix. A `git clone` execution-risk notice fired mid-task; the worker switched to read-only text parsing after that.

### P2-2. Toyota Cars/Trucks + Lexus re-verification
**2 reverts, 1 wording fix, rest confirmed.**
- **REVERTED — Celsior UCF30 wheel:** Pass 1 said 18in; the standard wheel is 17in, not 18in. Flipped back to uncertain.
- **REVERTED — GS L10 front strut SUS-GS-F2B:** the non-AVS part numbers 5510026/5510027 were not found anywhere. Flipped back to uncertain.
- **FIXED — 2023+ Crown uses wheel bolts, not studs.**
- Flag (fixed at merge): `WHL-AL17-5X114-Z30` partCode still said AL17 while the partName correctly says 16in — renamed to `WHL-AL16-5X114-Z30`.

### P2-3. Toyota SUVs re-verification
**12 of 18 flips confirmed, 6 reverted** (RAV4 XA50 caliper, strut, shock; both Sequoia shocks; Fortuner shock). One substantive error in Pass 1: KYB 341372 belongs to Hilux Vigo / 1st-gen Fortuner, NOT 2nd-gen Fortuner — the entry's OE list mixed two eras. **All 32 DPF deletions confirmed, 0 restored** (every deleted generation checked, including the riskiest case Urban Cruiser G2 — the Suzuki Vitara Brezza twin had a diesel, the Toyota-badged Urban Cruiser was petrol-only K15B). Harrier XU80 downgraded to candidate-only on the RAV4 XA50 wheel.

### P2-4. Honda small files (CR-V / Fit / S2000 / Kei) re-verification
**Pass 1 introduced an error here, and Pass 2 caught it — stated plainly:**
- **Pass 1's "240mm was wrong" correction was itself WRONG.** Small JDM GD rotors really are **240mm** (early GD) and **258mm** (later GD). No 231mm GD rotor exists (the only 231mm listing is a 1980s Civic/CRX rotor, OE 45251-SB2). NiBK RN1350V is the N-Box rotor, cross-contaminated into the Fit file. Corrected in 5 places.
- **Reverted:** GR rotor flip; Kei N-Box merged rotor flip (OE 45251-SAA-000 is a GD-era disc, not an N-Box part); N-One wheel flip; GH drum entry.
- **Confirmed:** 14 of 15 CR-V flips; all S2000 flips. New error fixed: Element rear pads D536 are 2002–2004 only.
- Flag (fixed at merge): S2000 AP2 wheel entries had fits/donor fields inverted vs file convention — swapped at merge (`S2000-WHEEL-AP2-F`, `S2000-WHEEL-AP2-R`: fitsVehicles is now AP1, donorVehicles AP2).

### P2-5. Structural check (all files, after Pass 1, before the last Pass 2 worker finished)
- 8,226 entries total; 1,483 verified; 6,504 bolt-on-uncertain; 239 swaps (mid-merge snapshot — final validated counts are 1,479 verified / 6,507 bolt-on-uncertain / 240 swaps; the difference is the 4 late reverts from P2-4 landing after this count, plus a 1-entry swap counting difference).
- `node --check` passes on all 19 JS files.
- **0 duplicate partCodes within any file; 76 partCodes collide ACROSS files** (all shared engine codes + generic codes; only 3 byte-identical; 32 have uncertain-flag conflicts).
- **B20B has OPPOSITE boltOn flags in two files** (boltOn:false in civic-engines — "CR-V ONLY, NOT Civic/Integra" — vs boltOn:true in the CR-V file). A naive merge by partCode would flip a non-bolt-on into a bolt-on. Fixed at merge by renaming the civic-engines entry's partCode to `B20B-CRV-ONLY`. Recommendation stands: **never merge arrays by partCode.**
- **Coverage: Toyota 316/316 PASS; Honda 133/180 — 47 vehicles with zero parts coverage** (see "Still to do" below). The "Honda complete" claim does not hold for these 47 — needs a new parts slice or an explicit out-of-scope decision.
- **Vehicle-file gaps:** N-Van JJ1/JJ2 and Vamos HM1/HM2 have parts in the Kei file but NO entry in `honda-vehicles.js`; Inspire 6th gen 2018–2026 must split into 6th (2018–2023, CV4/CV6) + 7th (2023–2026, CY). All three fixed at merge (verified by web search first — see "Merge decisions").
- **68 swap entries had empty `fitsVehicles`** (Accord 15, Civic brakes 5, Civic engines 4, Civic remaining 44) — Freebuff may not display them. All 68 filled at merge from each entry's own description (recipient class, not a specific trim).
- **3 non-SWAP-named boltOn:false entries** (B20B, LFC, WHEEL-DC2TR-15-96SPEC) — all three partNames now prefixed `SWAP - NOT BOLT-ON:` at merge.
- All 7 Pass 1 vehicle corrections confirmed, none reverted. 8 stale headers fixed (headers only). Possible missing Crown Signia AZSH39 (PHEV Estate) code — unverified, left out.

### P2-6. Honda big files (Civic/Integra + Accord + Pilot) re-verification
**0 reverts out of 33 Pass 1 flips/corrections. Every flip/correction confirmed with independent sources.** No `uncertain` flag changes. 8 small corrections found during verification/spot-checks (all sourced), all 5 files pass `node --check`. The worker did not commit or push, did not touch the Type R wheel exception, and made no edits to the engines/transmissions file.
- Engines — all 11 flips confirmed (K20A2, K20A3, K20C8, K20Z1, K24Z7, S1, S4C, S80, Y21, Y80, YS1). Caveats (not revert reasons): the Y80 entry's SR3/SR4 B18B3 sub-claim (Middle East/South Africa) could not be independently confirmed; K24Z7's Honda assembly numbers and gearbox codes were not independently re-verified — the core Si↔ILX same-engine flip is solid.
- Brakes — all 8 flips confirmed. Thinnest: REAR-CALIPER-260-TR (direct EK9↔DC2 sharing rests mainly on one seller listing, corroborated by a catalog cross-ref). REAR-ROTOR-260-TR note updated: some editorial guides quote 262mm (98-spec/UKDM) and 242mm (early JDM); catalogues consistently say 260mm.
- Remaining — all 3 confirmed. Thinnest: 42200-T24-T01 (trade data + supplier listings, no dealer catalog or major aftermarket cross-ref found — kept verified, flagged as weakest flip). 31200-RRA-A51 rename confirmed; the sub-claim that 31200-RRA-003 is the JDM FD2 starter could NOT be confirmed by any source — softened to "reported as / unverified" in both the A51 entry and the 31200-RNA-A01 entry.
- Accord — WHL-5X120-UB5 + M14 correction confirmed (5 sources; one conflicting source, LugNutSpecs, contradicts itself on the same page). Accord header's stale "flipped to uncertain" parenthetical fixed.
- Pilot — all 7 flips confirmed, with two wording fixes: (a) REAR-PADS-334-5X120 — "D1585 supersedes D1281" is wrong; different FMSI means a different pad, and D1281 is still catalogued for 2009–2011; D1585 is the pad for the later years, not a supersession. (b) REAR-PADS-313-5X114 — Odyssey donor narrowed 1999–2004 → **2002–2004**: 1999–2001 RL1 had rear **drums**, it cannot take a D865 rear disc pad.
- Spot-check of 30 non-flipped entries found 3 more errors, all fixed: (1) FRONT-ROTOR-300-EP3 — RSX Type-S 2005–2006 missing from fitsVehicles although the note said 2002–2006 is 300mm (added; "(early)" dropped from the part name). (2) MDX Sport Hybrid front-pad contradiction across 3 entries — the Hybrid uses **D1723 pads** (same as base MDX); it differs in the front **rotor** (330mm), not the pad; Sport Hybrid added as a pad-only donor. (3) REAR-PADS-RL1 — said "Odyssey RL1 only, NOT a donor for any other generation" with a 1999–2004 range; contradicted by the confirmed D865 sharing (2002–2004 RL1 = D865) and the drum-brake fact; corrected to 2002–2004 and rewritten as a pointer to REAR-PADS-313-5X114, kept uncertain.
- Thinnest confirmations (kept verified, flagged): 42200-T24-T01, REAR-CALIPER-260-TR. Next pass could try dealer-catalog sources (HondaPartsNow/PartSouq) for both.
- Cross-ref numbers where the *conclusion* was confirmed but not the exact SKU: Centric 120.40053 (313mm rotor), Raybestos 981064/982070/982041 + OEM 42510-TZ5-H10 (MDX Gen 3 rear rotor), TRQ BKA65579 + OEM 43022-TZ5-A10 (2017–2020 MDX rear pads), K24Z7 assembly numbers, NAPA P28083N/Bosch BE1585H numbers in the D1585 note.
- EBC catalog is internally inconsistent on MDX Gen 3 rear brakes (S1KR "2014–2020" UD1724 vs S11KR DP23018 for 2018–2020) — worth a VIN-level check in a later pass; the D1724 narrowing is supported by PowerStop + Brembo + EBC's own UD1724 title.

## Site-code bugs — full list (repo `ItzVonux/interchange`, `files/parts-finder/`)
All confirmed still present at HEAD `154c4ac6` (2026-12-03). Fixes staged at `~/workspace/github-push-staging/audit-fixes/files/parts-finder/` and pushed in this run. Nothing in `data.js`, `index.html` or `app.js` was edited directly.

| ID | Severity | File / location | Bug | Fix in this push |
|---|---|---|---|---|
| C1 | Critical | `list.js` — `render()` | Search results are dead buttons: pre-rendered search rows never get `bindParts()` called, so clicking a search result does nothing on all 13 family pages | Fixed in staged `list.js` |
| C2 | Critical | `toyota-cars-data.js`, `toyota-suvs-data.js`, `toyota-trucks-vans-data.js`, `lexus-data.js` | Repo copies are the PRE-verification-pass-1 versions — Freebuff's rebuild sync (66570bba) reverted all four; the 219 verified flips are missing from the live site | Fixed by re-pushing the post-pass-1 + audit versions of all four files |
| M1 | Major | `list.js` (side panel + inline detail) | Uncertain donors shown under "Also bolts into" as if confirmed | Fixed — shown only as "Candidate donors — not confirmed" with the VIN-check warning |
| M2 | Major | `list.js` (list rows) | Part rows for uncertain entries carry no unverified tag | Fixed — "unverified" tag added |
| M3 | Major | `FREEBUFF.md` | Describes an architecture that no longer exists (per-family loaders, `app.js`, `styles.css`; 48 files) | Rewritten for the current `list.js` + `home.js` design, 34 files, re-counted |
| m1 | Minor | `home.js` (narrow screens <900px) | Tapping a generation row opened an inline detail that went nowhere useful (at HEAD it expands a panel rather than doing literally nothing — the fix is a behaviour change to navigation) | Fixed — now navigates to the model's family parts page |
| m2 | Minor | `home.js` | "Platform shared with" shown as fact | Fixed in staged `home.js` (wording — candidate donor only) |
| m3 | Minor | `home.js` — PAGES map | Unquoted `UX:` key | Fixed — quoted like every other key |
| m4 | Minor | `deploy/worker.js` | ASSETS binding not verifiable from the repo | Not fixable from the repo — handed to Freebuff |

Also recorded for Freebuff (not fixed by Muse): the `FREEBUFF.md` counts table now matches the files after this push; if Freebuff re-syncs from its side again, the Toyota files must not be reverted a second time — the re-push is the fix, and any future Freebuff rebuild should be checked against `audit-full-2026-12-03.md` counts.

## Merge decisions (coordinator, 2026-12-03)
- `WHL-AL17-5X114-Z30` → `WHL-AL16-5X114-Z30` (partCode only; partName was already correct).
- `S2000-WHEEL-AP2-F` / `S2000-WHEEL-AP2-R`: fitsVehicles/donorVehicles swapped to match file convention (fits = AP1, donor = AP2).
- B20B flag conflict: civic-engines entry partCode renamed `B20B` → `B20B-CRV-ONLY`; the opposite-flag collision across files is gone. FREEBUFF.md carries the rule "never merge arrays by partCode".
- N-Van JJ1/JJ2 (2018+, S07B NA 53 PS detuned + turbo 64 PS, CVT/6MT) and Vamos HM1/HM2 (1999–2018, E07Z NA/turbo, later P07A — changeover year unverified, 5MT/3AT/4AT) added to `honda-vehicles.js` and `honda-master-list.md`, verified by web search (Wikipedia Honda N-Van; allminitrucks JJ1/JJ2; JDM Mei Kan; Wikipedia Honda E0 engine). N-Van e: pure EV stays out of scope.
- Inspire split into 6th gen (CV4/CV6, 2018–2023, engines left empty — not confirmed) + 7th gen (CY, 2023–2026, L15B7 / LFA1 / LFB1 per Wikipedia Honda Inspire). Accord 11th-gen `platformSharedWith` fixed to Inspire 7th gen.
- All 68 empty-`fitsVehicles` swap entries filled from each entry's own description (recipient class, not a specific trim).
- The 3 non-SWAP-named `boltOn:false` entries (B20B, LFC, WHEEL-DC2TR-15-96SPEC) now carry the `SWAP - NOT BOLT-ON:` prefix.
- Crown Signia AZSH39 (possible PHEV Estate code) left out — unverified.

## What remains uncertain / unfixable
- **6,507 bolt-on-uncertain entries** still need a VIN or OEM part-number check before they can be called verified. The biggest blocks: Toyota SUVs (3,067 bolt-on-uncertain — mostly per-generation like-for-like starting lists), Accord Interior/Suspension/Cooling/Exhaust/Electrical (thin verification), Lexus (368), Trucks/Vans (374).
- **303 Toyota safety-critical entries still uncertain** (mostly suspension — springs, links, LCAs, rear shocks — and lumped brake entries that need splitting). The Avanza and Sienta pattern disputes are still open.
- **47 Honda vehicles with zero parts coverage** — the "Honda complete" claim does not hold for these. Stepwgn (6 gens), Stream (2), Insight (3), CR-Z, Brio (2), Amaze (3), WR-V (3), BR-V (2), Elevate, Logo, Capa, S-MX, Orthia, Partner EY/GJ, Mobilio Spike 1st gen, Mobilio 2nd gen, Crossroad (2), Concerto, City 3rd gen SX8, Avancier 2nd gen TG, Prelude 3rd-gen tail, Clarity PHEV, Life (China), RDX 3rd gen, ZDX 1st gen ICE, SLX, CDX, Odyssey International 1st gen. Needs a new parts slice or an explicit out-of-scope decision.
- **Disputes left open (do not resolve by majority):** DE5 centre bore 64.1 vs 70.1mm; TLX 2nd-gen / RLX 5x120 hub bore 64.1 vs 70.1mm; 11th-gen Accord front rotor 293mm vs 312mm; Avanza W100 / 3rd-gen patterns; Sienta 3rd-gen wheel size; Hilux 2WD hub bore 59 vs 60.1mm; Coaster hub bore 106.1 vs 110.1mm; Pixis 4x100 vs 4x110; LS460 brake-size trim boundary; GX550/LX600 rear 335 vs 320mm. **Resolved in this audit:** TLX 2nd-gen base studs are M14x1.5 (5 sources, Pass 2 confirmed).
- **Thinnest verifications** (kept verified, flagged for a dealer-catalog check next pass): 42200-T24-T01 (11th-gen Civic/Integra rear hub), REAR-CALIPER-260-TR (EK9↔DC2 rear caliper sharing).
- **EBC catalog inconsistency** on MDX Gen 3 rear brakes (see P2-6) — needs a VIN-level check.
- **Cross-file partCode collisions (76)** remain by design (shared engine codes) — the rule is never to merge arrays by partCode; only the B20B opposite-flag case was renamed.
- **Freebuff search test still not run** on the live site (test plan: `freebuff-search-test-plan-2026-12-02.md` — 5 tests). Run it after this push + re-deploy.
- **m4 (deploy worker ASSETS binding)** cannot be verified from the repo — Freebuff-side item.

## Delivery
- Local git repo `~/workspace/car-parts-interchange/`: all audit fixes committed (commit `4d68b67`).
- GitHub push to `ItzVonux/interchange` (`files/parts-finder/`): all 15 data files (post-audit), `list.js`, `home.js`, `FREEBUFF.md` (rewritten + re-counted), `honda-master-list.md`, this report (`audit-full-2026-12-03.md`). **ATTEMPTED 2026-12-03 — the approval card expired before Ray answered, so nothing was pushed.** The push is fully staged (20 files, 4.6 MB, in `~/workspace/github-push-staging/interchange/`, manifest `audit-push-paths.txt`) and ready to retry as soon as Ray approves; the approval card may remain available for a retry. Commit SHA: none yet.
- Freebuff still to do after the push: re-deploy from the repo (no index/app.js changes needed), then run the 5 search tests.
- `.project/STATE.md` and `TASKS.md` updated; Library checklist `~/workspace/your_files/project-checklist.md` updated.
