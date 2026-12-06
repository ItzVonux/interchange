# Specs enrichment slice 7 — popular extras (2026-12-06)

## What was done

All **234 popular-extras vehicles** now carry `specs` objects (schema D11, hybrid hp = combined system output, pilot convention). Local commit `79887dc` — 5 files, 239 insertions / 234 deletions (234 changed entry lines + 5 header lines).

- `nissan-vehicles.js` — 72 vehicles (Altima 6, Sentra 6, Maxima 6, Versa 3, Hardbody/Frontier/Navara/Titan 7, Pathfinder 5, Rogue 3, Murano 4, Xterra 2, Armada 3, 240SX/Silvia/300ZX/350Z/370Z/Z 7, GT-R 4, Juke/Kicks 3, Quest 4, Cube/NV200/Patrol/X-Trail/Qashqai 9)
- `infiniti-vehicles.js` — 25 vehicles (J30, I30/I35, Q45 x2, G35, G37, Q50, Q60 x2, EX35, QX50 x2, QX55, FX x2, QX70, QX4, QX56/QX80 x3, JX35/QX60 x2, M x2, QX30)
- `mazda-vehicles.js` — 50 vehicles (323/Protege 3, 626 3, MX-6, Mazda6 3, Mazda3 4, Mazda2 3, MX-5 4, RX-7 2, RX-8, CX-3/30/5/50/9/7/60/90/8 11, Tribute 2, B-Series 2, BT-50 3, MPV 2, Premacy/Mazda5 3, Millenia, MX-3, 929)
- `subaru-vehicles.js` — 43 vehicles (Impreza 6, WRX 5, STI 4, Legacy 7, Outback 7, Forester 6, Crosstrek 3, Ascent, BRZ 2, Baja, SVX)
- `mitsubishi-vehicles.js` — 44 vehicles (Lancer 5, Evo 4, Eclipse 4, Eclipse Cross, Outlander 4, Outlander Sport, Mirage 4, Galant 4, Diamante 2, Endeavor, Montero 3, Montero Sport 3, Raider, 3000GT, Starion, Triton 4, Delica D:5)

No parts entries touched. Entry counts unchanged.

**Fields added:** 581 engine rows (296 verified / 285 uncertain), 453 transmission rows applied (461 in patches; 288 rewritten to the pilot "<generic> <real>" style, 8 dropped as genuine entry gaps), wheels on all 234, suspension on all 234, brakes on 225, ride height on 138. Sources arrays on all 234.

## Verification (all passed)

- `node --check` on all 5 edited files and all 5 staged copies: pass.
- Deterministic array-parse recount: 234/234 entries have `specs`; per-file engine/transmission counts reconcile exactly against the 9 worker reports (nissan cars 43/50, nissan trucks-suvs 35/37, nissan sports-vans 47/48, infiniti 38/31, mazda cars 80/57, mazda suvs-trucks 74/49, subaru cars 61/45, subaru suvs 51/34, mitsubishi 152/110).
- Applied-file recount: 581 engine rows, 453 transmission rows, 234 sources arrays, 234 wheels, 234 suspension, 225 brakes objects, 138 ride heights.
- Diff vs pre-edit backups: exactly 239 insertions / 234 deletions (234 entry lines + 5 header lines) — no other changes. All 5 backups match git HEAD exactly.
- Spot check: Altima U13 KA24DE 150 hp, "5MT RS5F32A" / "4AT RE4F04B", wheels/brakes mirror verified parts entries.

## Coordinator fixes at apply time

1. **Unquoted-keys bug:** the 5 vehicle files use unquoted object keys (`{ make: ...`), while the slice-6 apply script's parser expected quoted keys (`"make":`) — first run matched 0 entries and failed before writing anything (no files modified). Fixed the parser to accept both styles; re-ran clean.
2. **FB25 false flag:** the dispCc soft-check flagged both Forester SL FB25 rows as "Not in vehicle entry" because the entry label is the code itself ("FB25") with no displacement to match. Both rows were `uncertain: false` in the patch. Fixed the check (code-in-label counts as a match), restored all 5 files from backups, re-ran — warnings dropped from 11 to 9, FB25 rows now `uncertain: false` with clean notes.
3. **No hybrid normalization needed** — all hybrid rows already carried combined system output with "System" in the note.

## Transmission rows dropped (8, all genuine entry gaps — flagged as entry corrections)

- Nissan Maxima A34: RE5F22A (entry lists 6MT/CVT only)
- Nissan Patrol Y61: RE5R05A 5AT (entry lists 5MT/4AT)
- Nissan X-Trail T31: JF613E diesel 6AT (entry lists 6MT/CVT)
- Nissan Qashqai J10: JF613E diesel 6AT (entry lists 6MT/CVT)
- Nissan Qashqai J12: single-speed direct drive (entry lists CVT only; e-Power)
- Mitsubishi Lancer CY: TC-SST (entry lists 5MT/6MT/CVT)
- Mitsubishi Outlander GF: PHEV single-speed (entry lists CVT/6AT)
- Mitsubishi Outlander GM: PHEV single-speed (entry lists CVT)

## Specs left unlisted and why

- Brakes on 9 Mitsubishi entries (Mirage A00, Galant DJ, Diamante F10/F30, Endeavor, Montero V60/V80, Starion, Delica — no verified size); Qashqai J10 front rotor (320 vs 296 mm conflict, unresolved); Kicks P16 brakes (front unverified).
- Ride height on only 138/234 (not in public spec sheets or trim-dependent — never guessed). Wheel offset omitted almost everywhere (trim-dependent).
- 9 engine rows have no hp/torqueNm (unpublished — Mazda 626 GD F8 / GE FS / GE RF, MX-6 FS, CX-30 P5, MPV LW FS/RF, MX-3 B6, Mirage C50 4G16); kept, flagged in the note.
- CX-30 "P5" 1.5 row has no figures at all — no 1.5 CX-30 exists in any public source; entry likely in error (see corrections).

## Headline disputes (full lists in the 9 research reports)

- **Nissan:** VQ35DE tunes span 240–300 hp across cars (per-vehicle rows); KA24DE L30 revised 155 hp for 2000–01; MRA8DE 130 vs 124 hp split; GA16DE 110 (B13) vs 115 hp (B14); R51 YD25DDTi 171 hp vs 190 PS tunes; D21 hub bore resolved 100.1 mm; R50 front rotor build-date split (283 vs 300 mm); A60/WA60 front rotor 320 vs 350 mm model-year split; Y62 studs M14x1.5 verified; GT-R RB26DETT 280 PS all gens, torque 353/368/392 Nm; VR38DETT launch figure 480 hp with progression noted.
- **Infiniti:** QX56 JA60 hp 305 vs 315 vs 320 (recorded 315, uncertain); FX45 315 vs 320 hp year split; M35 VQ35DE 275 hp SAE vs 280 PS; I30/I35 5AT disputed by Infiniti's own 2003 press kit (entry + parts file say 5AT existed).
- **Mazda:** 58/80 car engine rows uncertain — mostly US/EU/JP rating splits, flagged not papered over; 626 GD wheels split (US 2.2 5x114.3/59.6 vs EU base 1.8 4x114.3); ND hub bore resolved 54.1 mm (67.1 is a catalogue error); RX-8 brakes resolved (standard front 303, Sport 323, rear 302); CX-8 rear brakes 325 (RedBook) vs 303 mm (catalogue); Tribute CD hybrid is NOT a Toyota engine (see corrections).
- **Subaru:** 45/61 car engine rows uncertain — EJ20G/K/207 spanning 220–280 PS under one code; EJ25D 155 vs 165 hp; EJ257 re-rates 300→293→305 hp; FB25 170→182 hp; FA20 BRZ 197 vs 205 hp; EG33 230 vs 240 hp; EZ30 Mk I 217 vs Mk II 245 PS; STI GD 2004 5x100 vs 2005–07 5x114.3; BH/SF/SJ/SK/BS brake-size disputes vs the parts file (used catalogue figures, flagged); all 25 car suspensions flagged uncertain (ride height varies by market/trim/body).
- **Mitsubishi:** 126/152 engine rows uncertain — mostly family attributions; Evo torque ladder verified (IV 353 → IX 400 Nm); 4N16 three tunes confirmed (150/184/204 PS); 4G61/4G67 attribution honoured (only C58A/C50/E35A); Outlander PHEV system outputs verified (GF 2019–21 224 PS, GM 248 hp/450 Nm).

## Entry/part corrections flagged, NOT applied (see per-group reports for the full lists)

- **Nissan:** Versa C11 missing HR16DE; Versa N17 wrongly lists MR18DE (NA cars HR16DE-only); T33 Rogue omits 2021 QR25DE; Titan A61 omits 2020+ 9AT JR913E; D40 omits 2020–21 VQ38DD + 9AT; R52 omits 2017+ VQ35DD; R51 omits VK56DE V8; Qashqai J11 engine label wrong — "MR16DDT 1.2 turbo" is really HR12DDT (1197cc, 115 hp); Y61/T30/T31/J10 omit diesel gearboxes; J12 lists only "CVT" (e-Power is single-speed); parts file ENG-GA16DE wrong (B13 is 110 hp, not 115); parts file SUS-NAV-D23 wrong (most D23s have 5-link coil rear, not leaf).
- **Infiniti:** QX60 L51 engines wrong for 2022–24 (VQ35DD 295 hp, KR20DDET only from 2025); QX60 L50 add VQ35DD + QR25DER hybrid; Q50 add Hybrid (360 hp system) + 7G-Tronic; M37/M56/Q70 add M35h/Q70 Hybrid; EX35 add VQ37VHR; FX S51 add VQ35HR; G37 add 2008 coupe 5AT; I30/I35 add 5MT; parts file TRN-RE4R01A wrongly lists Q45 FY33 (used RE4R03A).
- **Mazda:** Tribute CD "A25A-FXS" is WRONG (hybrid is Ford/Mazda 2.5 Atkinson, 177 hp system); BT-50 UP/UR "Y4AT" does not exist (2.2 is P4AT, 3.2 P5AT); Premacy CW diesel "RF" is wrong (1.6 MZ-CD Y6); CX-30 "P5" 1.5 almost certainly doesn't exist — recommend removing; missing engines CX-60 PHEV PY-VPH, CX-8 2.5T, CX-3 1.8 diesel S8-DPTS; missing gearboxes CX-7 5AT, Millenia 5MT; B-Series UN "Lima-2.3" covers 1998–2000 only (2001+ Duratec 2.3).
- **Subaru:** Impreza GU omits FB25 (RS trim); Legacy BL "EJ20T" is not a real code (EJ20X/Y); Legacy BC/BD/BE generic "EJ20" covers NA and twin-turbo — recommend splitting; WRX GC lists EJ207 (STI-only then); Outback BP omits EJ255 (XT) and 4AT; Outback BH lists 5AT (no BH with 5EAT documented); Crosstrek GU omits 2026 Hybrid; Baja "EJ25T" is really EJ255; SVX vehicle-file bore note is stale (57.1 mm resolved); parts-file fits to review: BRK-ROT-F-277 (BH), BRK-ROT-F-260 (SF), BRK-ROT-R-286 (SJ).
- **Mitsubishi:** Outlander GF omits PHEV engines (4B11/4B12) + PHEV single-speed; Outlander GM omits PHEV single-speed; Lancer CY omits TC-SST; Starion lists "4G63"/"4G54" (real codes G63B/G54B); Raider hub-bore note stale (77.8 mm resolved); parts file WHL-4X100-561 / WHL-4X114-671 miss C58A/C50/E35A fits; F5A51 wrongly lists Endeavor (4AT-only); BRK-EVO-300R vs BRK-EVO56-300R overlap.

## Files

- Consolidated report: specs-slice7-report-2026-12-06.md (this file)
- Per-group research reports: specs-slice7-nissan-cars-research.md, specs-slice7-nissan-trucks-suvs-research.md, specs-slice7-nissan-sports-vans-research.md, specs-slice7-infiniti-research.md, specs-slice7-mazda-cars-research.md, specs-slice7-mazda-suvs-trucks-research.md, specs-slice7-subaru-cars-research.md, specs-slice7-subaru-suvs-research.md, specs-slice7-mitsubishi-research.md
- Apply script: .scratch/apply-specs-slice7.py (with the unquoted-keys + code-in-label fixes); patch JSONs in .scratch/specs-slice7-*.json; backups in .scratch/backup/*.bak-specs-slice7 (all match git HEAD).
- .project/TASKS.md appended with the slice-7 entry only (other tracks' uncommitted edits untouched).

## Next

Remaining rollout: 317 vehicles — Stellantis (219) next, then Vauxhall (38), BYD/SAIC/Geely (60). Vehicles specced after this slice: 1,214/1,531. Site totals unchanged by this push: 19,540 entries / 5,635 verified / 1,531 vehicles (no parts entries added or removed).
