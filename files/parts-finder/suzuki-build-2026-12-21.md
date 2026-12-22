# Suzuki slice build — 2026-12-21

New files only (no other file edited, no GitHub push, no Freebuff):
`suzuki-vehicles.js`, `suzuki-parts.js`, `suzuki-master-list.md`, this report.

## Counts (array-parse, node vm — not line counts)
- Vehicles: **72 entries, 45 nameplates, 21 uncertain**. 1970–2026, ICE/hybrid/PHEV only, e Vitara (pure EV) excluded, kei trimmed hard.
- Parts: **642 entries — 40 verified bolt-on, 586 bolt-on uncertain (CHECK FIRST), 16 swaps (boltOn:false)**.
- Per category: Engine 88, Transmission 76, Brake 65, Suspension 68, Body 145, Interior 72, Electrical 33, Cooling 33, Exhaust 33, Wheels 29.
- Pull guides: **626/626 bolt-on entries** (tools/time/difficulty editorial; sockets omitted everywhere — not sourced, never inferred; torque only on 2 wheel entries: wheel nuts 100 Nm, Suzuki Jimny + Grand Vitara JT owner manuals).
- Verification run: `node --check` both JS files OK; 0 elision holes; 0 duplicate partCodes; 0 swaps with boltOn:true; all 16 swaps prefixed `SWAP — NOT BOLT-ON: `; every vehicle appears in ≥1 fitsVehicles; 0 fitsVehicles strings that don't exactly match a vehicle entry (`Suzuki Model generation (CHASSIS) YYYY-YYYY`); vehicle keys exactly match Mazda/Subaru schema incl. `specs`; fuel enum only petrol/diesel/hybrid/cng.
- Verified rate is deliberately low (40/642 vs Mazda 99/621): verified = 2+ independent public sources + specific size/OEM/engine/transmission code + exact overlapping donors. Same-car-twin engines/transmissions, 252mm Swift rotor (OEM 55311-58M00/55311-52R50), and three wheel-pattern entries. Body/interior all uncertain (no part-number proof). Everything else CHECK FIRST with VIN/OEM note.

## Cross-make direction (researched, wired as donorVehicles)
- Suzuki-developed → Toyota badge: Baleno=Glanza/Starlet, Vitara Brezza=Urban Cruiser (2020–22), **Grand Vitara 2022=Urban Cruiser Hyryder is Suzuki Global C developed, Toyota-produced in India — not a Toyota platform** (strong-hybrid system is Toyota-supplied), Fronx=Taisor, Ertiga=Rumion.
- Toyota-developed/built → Suzuki badge: Across=RAV4 PHEV XA50, Swace=Corolla Touring Sports E210.
- GM/Daewoo: Swift+ (Canada)=Aveo/Wave/Kalos, Forenza/Reno=Lacetti, Verona=Magnus, XL7 2007–09 GM Theta (Equinox/Torrent sibling; N36A = Suzuki-coded GM High Feature 3.6, long-block candidate only, ECU differs — left uncertain), Cultus=Geo Metro/Sprint/Firefly, Vitara ET=Geo/Chevrolet Tracker.
- Opel/Fiat: Wagon R+=Agila A, Splash=Agila B, SX4 hatch=Fiat Sedici (sedan has no Fiat twin).
- Mazda kei: Alto=Carol, Wagon R=AZ-Wagon/Flair, Spacia=Flair Wagon, Hustler=Flair Crossover, Lapin=Spiano (early), Carry/Every=Scrum.
- Nissan: MR Wagon=Moco, Palette=Roox (predecessor note only), export Alto=Pixo, Carry/Every=Clipper, Equator=Frontier D40.
- Subaru: Cultus 1994+ EU=Justy 2nd gen, Ignis=Justy 3rd gen. **1984–94 Justy is Subaru EF — no Suzuki interchange** (swap warning entry included).
- Jimny: no Toyota twin; Mazda AZ-Offroad (JB23) noted.

## PROPOSED edits to existing files (coordinator applies — not edited here)
Exact file + partCode + donor string to add to `donorVehicles` (keep each entry's existing uncertain flag unless noted):
1. `toyota-cars-parts.js` — `K12M` — add `"Suzuki Baleno Hatch gen (WB) 2015-2022"`; `K12N` — add `"Suzuki Baleno 2022 gen (WB facelift) 2022-2026"`; `WHL-AL15-4X100-GLANZA` — add `"Suzuki Baleno Hatch gen (WB) 2015-2022"` (bore disputed 54.1 vs 60 — keep uncertain).
2. `toyota-suvs-parts.js` — `K15B` — add `"Suzuki Vitara Brezza / Brezza 1st gen (YH) 2016-2022"` and `"Suzuki Ertiga / XL6 2nd gen (NC) 2018-2026"`; `K15C` — add `"Suzuki Grand Vitara 2022 gen (Global C) 2022-2026"`; `M15D-FXE` — add same Grand Vitara string; `K10C` — add `"Suzuki Fronx 1st gen (WDB) 2023-2026"`; `K12N` (Taisor entry) — add same Fronx string; `A25A-FXS` — add `"Suzuki Across 1st gen (XA50) 2020-2025"`.
3. `toyota-cars-parts.js` — `2ZR-FXE` — add `"Suzuki Swace 1st gen (E210) 2020-2025"` (note: existing fits list ends at Corolla E180; Swace is E210 Corolla Touring — coordinator to check whether a separate E210 entry exists first).
4. `nissan-parts.js` — `ENG-VQ40DE`, `ENG-QR25DE`, `TRN-RE5R05A`, `BRK-FRO-D40`, `BRK-FRO-D40-V6` — add `"Suzuki Equator 1st gen (D40) 2008-2012"` (same truck, Nissan-built; brake entries keep measured-size split).
5. `chevrolet-parts.js` — `ENG-EQUINOX-1ST-GEN-THETA`, `TRN-EQUINOX-1ST-GEN-THETA` — add `"Suzuki XL7 2nd gen (GMT193 Theta) 2007-2009"` **as uncertain candidate only** (N36A/LY7 family, Suzuki ECU/mounts differ; do NOT flip verified). Note Aveo entries already carry Swift+ donors — no change.
6. `pontiac-saturn-oldsmobile-parts.js` — `ENG-TORRENT-1ST-GEN-THETA`, `TRN-TORRENT-1ST-GEN-THETA` — same XL7 string, same uncertain-only caveat.
7. `opel-vauxhall-parts.js` — **no Agila entries exist** (0 fits hits): proposal is new Agila A/B vehicle+parts entries or donor-only notes pointing at Suzuki Wagon R+ / Splash; nothing to patch in place.
8. `fiat-alfa-maserati-parts.js` — **no Sedici entries exist**: same, new entry or donor note to Suzuki SX4.
9. `mazda-parts.js` — **no Carol/AZ-Wagon/Flair/Scrum entries exist** (kei trimmed Mazda-side): donor notes only if Mazda kei scope ever opens.
10. `subaru-parts.js` — Justy entries correctly state no Suzuki donor for 1st gen; **do not add Suzuki donors there**. If a Justy 2nd/3rd gen entry is ever added, donors are Suzuki Cultus SF / Ignis FH.

## Disputes left flagged (proof that would settle each)
- **Standard Swift/Baleno 4x100 bore: 54.1mm (wheel guides) vs 60mm centre hole (rotor catalogues).** Settle: hub spigot measurement / OEM hub part number. Entries state both, bore marked uncertain.
- **Swift Sport bore 60 vs 60.1mm** (jp-time guide vs 60.1 convention). Settle: measured spigot on ZC31S/32S/33S.
- **Vitara LY / Global C stud pitch M12x1.25 vs M12x1.5** (elpiauto lists LY M12x1.5; Suzuki convention M12x1.25). Settle: thread pitch gauge on LY hub / OEM nut part number.
- **Swift AZG front rotor 252 vs 272mm** overlapping years/engines in catalogues. Settle: measure rotor OD per car; entries split by size, not year.
- **Kizashi rotors ~299.5/~277.9mm** single catalogue family (Transit Auto). Settle: second catalogue / OEM disc number.
- **XL7 Theta wheel pattern 5x115/70.3** inferred from Equinox, no Suzuki-specific listing found. Settle: XL7 hub measurement / OEM wheel spec.
- **XL7 N36A vs LY7 complete-engine bolt-on** — family proven, ECU/mounts differ. Settle: mount/ECU part-number comparison.
- **Early Alto CL/Carry/Cappuccino PCD/bore** (4x114.3 listings, bore unproven). Settle: measurement.
- **Across/Swace engine codes** (A25A-FXS / 2ZR-FXE / M20A-FXS) from Toyota twin identity, not Suzuki plate. Settle: VIN plate photo.
- **Swift+ / Forenza / Verona engine codes** (F16D/U20SED/X25D1 listings vary). Settle: engine stamp.
- **India Wagon R / Alto K10 / Super Carry** share names with JP kei cars but are larger derivatives — entries warn, panels/interior not claimed. Settle: market-specific part numbers.

## Sources used (free public only, no licensed databases)
Wikipedia model/engine/badge-engineering listings (Swift, SX4, Cultus, Wagon R, Carol, Grand Vitara 2022, XL-7, Equinox/Torrent, Roox); 91wheels + Team-BHP + TorqueYou (Toyota–Suzuki rebadges); Autoblog + AutoAtlas (Across/Swace direction); Motor Trend (XL7 Theta/N36A); elpiauto + Element Wheels + tirewheelguide + wheel-size.com + cars-size (bolt pattern/bore/stud); jp-time.club + Rawrkee (Swift Sport 5-lug split); DBA/Supercheap + Embertek + EBC/DC Performance + Bunnings + R1 Concepts + Procarparts (252/272/276mm rotors, OEM 55311-58M00/55311-52R50); Transit Auto (Kizashi rotor dims); Suzuki Jimny/Grand Vitara owner manual excerpts via carmanualsonline/manua.ls (wheel-nut torque 100 Nm); Auto News (Moco/AZ-Wagon OEM), Gizumo (MR Wagon/Moco, Wagon R gens), Julian's Locksmith + Fandom Suzuki list (Forenza/Verona/Equator/Daewoo direction — weakest sources, those entries left uncertain). Existing project files read for schema/proposals: mazda-vehicles/parts, subaru-parts, toyota-cars/suvs-parts, chevrolet-parts, pontiac-saturn-oldsmobile-parts, nissan-parts, opel-vauxhall-parts, fiat-alfa-maserati-parts, mazda-parts, subaru-parts.

## Notes for coordinator
- Loader wiring (picker make list, Freebuff prompt) not touched per brief — Suzuki is a new make, needs adding wherever makes are registered.
- Body category is largest (145 = 2/vehicle panels+lights, all uncertain) mirroring Mazda shape (117); trim there first if file size matters.
- No git repo action taken.
