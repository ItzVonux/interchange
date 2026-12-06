# Specs enrichment slice 9 — Vauxhall (2026-12-06)

## What was done
- All **38 Vauxhall vehicles** now carry `specs` objects (schema D11). Local commit `ab2eff2` — 1 file (`vauxhall-vehicles.js`), 39 insertions / 38 deletions.
- **202 engine rows: 172 verified / 30 uncertain**, **100 transmission rows applied** (102 in patches; 93 rewritten to the pilot "<generic> <real>" style, 2 dropped as genuine entry gaps), wheels on all 38, suspension on all 38, brakes on 27, ride height on 5.
- No parts entries touched. Entry counts unchanged (38).

## Per-group counts
| Group | Vehicles | Engine rows (verified / uncertain) | Transmission rows applied |
|---|---|---|---|
| Small cars (Nova, Corsa B–F, Tigra A/B) | 8 | 40 (34 / 6) | 24 |
| Mid-size cars (Astra F–L, Cavalier, Vectra B/C, Calibra) | 10 | 70 (65 / 5) | 31 |
| SUVs / MPVs / vans (Insignia, Mokka, Grandland, Zafira, Meriva, Combo, Vivaro, Frontera) | 20 | 92 (73 / 19) | 47 |

## Coordinator fixes at apply time
- None needed beyond the script's normal handling. 2 transmission rows dropped, both genuine entry gaps (see below). 3 warnings, all 48V mild-hybrid rows lacking "System" in the note — expected per the slice-5 convention (engine output + "mild hybrid" note), no action.

## Dropped transmission rows (genuine entry gaps, flagged as entry corrections)
- Astra 6th gen (L): `e-DCT6` — the Hybrid's only gearbox; entry lists only 6MT/8AT. (Worker 2 also flags the entry omits e-DCT7 for 2025+ PHEV/GSe.)
- Grandland 2nd gen (OV64): `e-DCT7` — the PHEV uses a 7-speed e-DCT; entry lists 6DCT/8AT (the "8AT" is wrong).

## Specs left unlisted and why
- Ride height on only 5/38 (Astra J Sports Tourer 165mm uncertain; Mokka A 158mm uncertain; Grandland 1 188mm; Frontera A 230mm uncertain; Frontera B 240mm uncertain) — not in public spec sheets or trim-dependent, never guessed.
- Wheel offset omitted everywhere (trim-dependent).
- Brakes omitted on 11 entries: Corsa E entirely; Corsa D rear (VXR disc size unconfirmed); Corsa F rear; Tigra B rear drum size (drums confirmed, size unverified); Mokka A (256 vs 280mm trim split); Grandland 2; Meriva B; Vivaro B/C; Frontera A; Astra F, Astra L, Cavalier, Vectra B (no parts-file entry, no 2-source figure).
- No rows created for engines with no entry label (flagged as entry corrections): Corsa D 1.4 Turbo A14NEL (120 PS); Corsa E VXR B16LER (205 PS); Zafira C "2.0 Turbo" and Vivaro B "2.0 CDTI" (neither engine existed).
- 48V mild-hybrid rows (Corsa F, Astra L, Mokka B, Grandland 2nd gen EB2LTEDH2 136 PS) carry the published engine figure with a "mild hybrid" note, per the slice-5 convention. PHEV rows (Astra L 225 PS GSe, Grandland 1 Hybrid4 300 PS / FWD 225 PS, Grandland 2 195 PS) carry combined system output.

## Headline disputes (full lists in the 3 per-group research reports)
- **Insignia B wheels — safety-critical, parts-file correction flagged:** parts entry WHL-ALLOY-5X120-INSIGNIA-B says 5x120/67.1mm "verified", but five independent sources plus the parts file's own brake entry BRK-ROT-F-300-INSIGNIA-B (5x115/70.7mm) and the E2XX twin Buick Regal say Insignia B is **5x115/70.3mm**. The patch uses 5x115, marked uncertain, and does NOT mirror the wheel entry. Insignia A stays 5x120/67.1mm.
- Grandland 1 brakes now verified — front 304mm / rear 268mm (slice 8 had omitted them).
- Grandland 2 has no 8-speed auto — PHEV uses a 7-speed e-DCT (entry "8AT" is wrong).
- Mokka A has a second 1.4 Turbo (B14XFT 152 PS, Mokka X facelift); Zafira B OPC is Z20LEH 240 PS.
- Slice-8 Opel figures corrected for Vauxhall on UK sources: Nova 10S torque 82→68 Nm; Nova 1.2 C12NZ 55→45 PS, 1.3 13S 70 PS→C13N 60 PS (1990–93 tail cars are catalysed variants); Corsa E B10XFL 105→90 PS; Tigra B diesel Z13DTH 90 PS→Z13DT 70 PS; Vectra B 1.7 TD is the 82 PS X17DT, not the 68 PS X17DTL; Astra L diesel code DV5RC (not DV5RD); Astra J gains A20DTR BiTurbo 195 PS/400 Nm.
- Z18XE torque 170 Nm vs 165 Nm (Vauxhall sources win, left uncertain); A13DTE torque 190 vs 180 Nm (downgraded from slice 8's verified); Corsa B 1.5 TD 67 vs 65 PS; Corsa F EB2FAD torque 118 vs 110/116 Nm by manual printing; A20NFT displacement 1998 vs 1956cc (1956 rejected as diesel conflation); C20LET torque rpm 2400 vs 3000; Y22DTR torque 280 vs 270 Nm.
- Cavalier Turbo gearbox: F28 6-speed confirmed (auto-db's 5-speed is wrong) — also an entry omission.
- Astra L PHEV has three system outputs by year/trim (180/195/225 PS).

## Entry / parts-file corrections flagged (NOT applied — for a later pass)
- 10 (small cars) + entry notes calling UK cars "OPC" where they were GSi (Astra G) / VXR (Astra H, J, Vectra C); Astra H omits 1.6 Turbo Z16LET 180 PS; Astra K omits 1.4T 145 CVT (VT40); Astra L omits e-DCT7; Cavalier omits F28 6MT; Vectra C omits CVT VT20E; Corsa E note wrongly calls the VXR a "1.4 turbo (207 hp)" (it's the 1.6 B16LER, 205 PS) and omits 5Easytronic; Corsa F omits 6DCT/e-DCT6; Corsa D omits 1.4 Turbo, 6AT unverified; Nova 4AT vs 3-speed THM125; Corsa B omits 4MT; Corsa C omits 1.6 and 4AT AF13.
- 16 (SUVs/MPVs/vans): Meriva A VXR 1.6T (Z16LET) missing; Grandland 1 missing 1.6 Diesel 120 PS and 1.2 Hybrid 136 PS; Frontera A missing 2.5 TDS and 4AT; Combo B missing 1.2, "1.6" unconfirmed; Combo D "1.4 Turbo" is the CNG A14FC; Mokka B missing e-DCT6.
- Parts-file correction: WHL-ALLOY-5X120-INSIGNIA-B (Insignia B 5x120/67.1mm "verified") is wrong — should be 5x115/70.3mm.

## Verification
- `node --check` passes on the edited file and on the staged copy.
- Array-parse recount (vm load): 38 entries, all with `specs`; 202 engine rows (172 verified / 30 uncertain); 100 transmission rows; wheels 38; brakes 27; suspension 38; ride height 5.
- Diff vs pre-edit backup: exactly 39 insertions / 38 deletions (38 entry lines + 1 header line) — no other changes. Backup sha256 == file at git HEAD before applying.
- Remote-base comparison: repo HEAD re-verified immediately before staging: `953aa224` (slice 8) — unchanged. Remote `vauxhall-vehicles-data.js` at HEAD: blob `0b01bdf9…` (23,866 bytes). Local pre-edit base: blob `c4140cbc…`. Same 38 entries, nothing added or lost — but the remote is the **older pre-verification version: 3 uncertain vs 1 locally**. This push restores verified corrections the repo lost (same class as slices 3/4/5/7/8): Grandland 1st gen chassis codes A18/P1UO (remote wrongly says "X" — that was the name suffix, not a code), Grandland 2nd gen chassis OV64 (remote has none), Calibra chassis C89 (remote has none). Noted clearly in the FREEBUFF.md section and the report; I did NOT claim "no vehicle-entry fields changed".

## Files
- Consolidated report: this file.
- Per-group research reports: `specs-slice9-small-cars-research.md`, `specs-slice9-mid-cars-research.md`, `specs-slice9-suvs-mpvs-vans-research.md`.
- Patch JSONs: `.scratch/specs-slice9-{small-cars,mid-cars,suvs-mpvs-vans}.json`.
- Apply script: `.scratch/apply-specs-slice9.py` (adapted from slice 8).
- `.project/TASKS.md` appended with the slice-9 entry only.

## Next
Remaining rollout: 60 vehicles — BYD/SAIC/Geely (last, thinnest docs). Vehicles specced after this slice: 1,471/1,531. Site totals unchanged by this push: 19,540 entries / 5,635 verified / 1,531 vehicles (no parts entries added or removed).
