# Volvo slice build report — 2026-12-21

Files owned/created (only these four; nothing else edited, no GitHub push, no Freebuff):
- `volvo-vehicles.js` — 52 generations, 4 uncertain
- `volvo-parts.js` — 606 entries
- `volvo-master-list.md` — Step 1 vehicle layer
- `volvo-build-2026-12-21.md` — this report

## Honest counts (node vm array parse, not line grep — L10)
- Vehicles: **52** (target ~50–70), 4 uncertain (P1800 tail, 262C, 66, 780).
- Parts: **606** (target ~500–650): **verified bolt-on 29, bolt-on uncertain/CHECK FIRST 565, swaps (boltOn:false) 12**.
- Per category: Engine 108, Transmission 65, Brake 76, Suspension 72, Body 58, Interior 43, Electrical 58, Cooling 58, Exhaust 30, Wheels 38.
- Pull guides: **594/594 bolt-on entries (100%)**; swaps have no pull (D13 pilot scope). Torque rows: 11 entries carry a sourced lug-torque row (single-source/disputed rows flagged `uncertain:true` on the row). Socket sizes: **0 listed** — none sourced to the schema bar; every pull note says bring a full metric/Torx set, do not infer from bolt diameter.
- Verified rate is deliberately low (29/594 bolt-on). Most entries are cluster-level CHECK FIRST: platform sharing was not treated as part sharing (L3). Fresh-eyes pass downgraded 3 initially-claimed verified engines (B14, B172, D5244T family) to uncertain because their donor/suffix claims were candidate-level.

## Verification run
- `node --check` both JS files: pass.
- vm parse: 0 holes in either array (L9/L12), 0 duplicate partCodes, 0 swaps with boltOn:true, every fitsVehicles string matches a vehicle entry exactly, every vehicle has ≥1 fitsVehicles entry, fuel enum clean (petrol/diesel/hybrid only), specs engine/transmission arrays hole-free.

## Scope decisions
- Volvo its own make; Ford/Mazda/Mitsubishi/Renault/PSA/Geely/Lynk appear only as donor cross-references.
- ICE/hybrid/PHEV only: XC40 Recharge BEV, C40, EX30, EX90 excluded (D3). XC40 entry is ICE/mild-hybrid/PHEV only.
- Trimmed: P1800/140/164 are 1970s tails; 262C/66/780 kept small/uncertain; S60 Cross Country / XC90 Excellence / S80L folded or omitted; glass omitted (D6).
- Specs hp mostly omitted (varies by market/year; never copied across cars, D11). Displacement/fuel/aspiration given per engine code, rows flagged uncertain.

## Safety-critical splits verified explicitly (2+ independent public sources each)
- Wheels: RWD 5x108/65.1 ET25 (wheelfitment.eu + wheelatlas); 300/400 4x100/52.1 M12x1.25 (wheelfitment + H&R catalogue); S/V40 VS 4x114.3/67.1 M12x1.5 (tirewheelguide + fitment/spacer catalogues); P80 S70/V70/C70 5x108/65.1 ET43 M12x1.75 (wheelfitment + wheelatlas + ipd); P2 5x108/65.1 M14x1.5 (wheel-size tables + ipd + Element); **XC90 I 5x108/67.1 unique bore** (tirewheelguide + elpiauto + ipd) — brief's assumption of a generic XC90 pattern would have been wrong; P1 5x108/63.4 M12x1.5 nuts (Element + spacer catalogues); P3/SPA/CMA 5x108/63.4 M14x1.5 (Element + spacer catalogues + owner manuals).
- Brakes (diameter proven, trim assignment NOT proven — measure): 240 front 263 (solid/vented/Girling/Teves split) + rear 281 shared 240/740/940 solid-axle (Brembo catalogue + rotor listings); P80 front 280 standard (302 package flagged uncertain); P2 front 286 + 305 (Brembo 09.8633.11 / 09.9130.11 listings), R 330 Brembo flagged; P1 front 278/300/320; XC90 I front 316 + 336; P3 front 300/316, XC60 I 328 (Brembo 09.B025.11 / Volvo 31277342 family); SPA 322/345/366 catalogue packages flagged uncertain.
- Lug torque: SPA 140 Nm from owner manuals (XC90 2019, S60 2020, V60 2021 — manual, verified row); P2 140 Nm (guides + Brembo spec); 240/P80 rows single-source/disputed, flagged.

## Cross-make donors wired in volvo-parts.js
- **Ford**: B5254T3/T7 T5 → Focus Mk2 ST (Duratec-ST, same engine; RS noted internals differ), Mondeo 2.5T (verified). PSA/Ford diesels D4164T (DV6) + D4204T (DW10) → Focus/Mondeo TDCi + Peugeot HDi family (verified family, long-block only). Duratec/MZR P1 petrols → Focus/Mazda3 candidate-only (uncertain). P1 320mm brake note flags Focus ST same-size package (no donor claim published).
- **Mitsubishi**: B4184SJ/SM GDI (4G93) → Carisma 1.8 GDI (verified; Volvo Cars NedCar release + Carisma/S40 references). D4192T Renault diesel → Carisma/Renault candidate-only. VS wheel → Carisma pattern family (offset verify).
- **Renault**: B14 Cleon, B172 = F2N, B18FT, D4192T F8Q/F9Q — identity proven, Renault-car donors candidate-only (uncertain entries).
- **Geely/Lynk (CMA)**: modern wheel entry donors Lynk & Co 01 + Geely Xingyue (hub spec 5x108/63.4/M14 matches site data; offset/load per wheel). B3154T → Lynk 01 / Xingyue 1.5T candidate-only (CEVT same-family statement, no part-number proof — uncertain). No SPA→Geely donor claims (engines Volvo-side, unproven).
- **VW/Audi**: D24 and D5252T families candidate-only. **PRV**: Peugeot/Renault candidate-only. **Yamaha**: B8444S V8 verified XC90/S80.

## PROPOSED edits to existing files (coordinator applies; not done here)
1. `ford-parts.js` **ENG-FOCUS-23** (2.5 ST/RS engine, Focus Mk2): add donorVehicles `Volvo S40 2nd gen (P1) 2004-2012`, `Volvo V50 1st gen (P1) 2004-2012`, `Volvo C30 1st gen (P1) 2007-2013`, `Volvo C70 2nd gen (P1) 2006-2013` (T5 B5254T3/T7; note RS internals differ, long block only). Consider flipping/annotating with engine code B5254T3.
2. `ford-parts.js` **ENG-FOCUS-08** (1.6 TDCi Mk2/Mk3) and **ENG-FOCUS-19** (2.0 TDCi Mk2/Mk3): add candidate donors `Volvo S40 2nd gen (P1) 2004-2012`, `Volvo V50 1st gen (P1) 2004-2012`, `Volvo C30 1st gen (P1) 2007-2013` with DV6/DW10 family note, long-block only — keep uncertain if currently uncertain.
3. `ford-parts.js` **ENG-FOCUS-07 / ENG-FOCUS-10 / ENG-FOCUS-14** (1.6/1.8/2.0 Duratec Mk2): candidate donors as above (B4164S3/B4184S11/B4204S3), uncertain, ancillaries differ.
4. `mazda-parts.js` **ENG-Z6** (1.6 MZR, Mazda3 BK/BL) and **ENG-LF** (2.0 LF, Mazda3 BK): candidate donors `Volvo S40 2nd gen (P1) 2004-2012`, `Volvo V50 1st gen (P1) 2004-2012`, `Volvo C30 1st gen (P1) 2007-2013`, uncertain, long-block only. No Mazda3 brake/suspension donor claims — P1 Volvo pattern/bore (5x108/63.4) differs from Mazda3, do not wire wheels.
5. `mitsubishi-parts.js` **4G93** (1.8 engine): add donor `Volvo S40 1st gen (VS) 1996-2004`, `Volvo V40 1st gen (VS) 1996-2004` — **GDI version only** (B4184SJ/SM); note non-GDI 4G93 is not the same engine, management differs. No Carisma entry exists in mitsubishi-parts.js (grep found none) — coordinator may want a Carisma vehicle/parts entry before wiring platform donors the other way.
6. `byd-saic-geely-parts.js` **LYNK-WHL-011-5X108** and **GLY-WHL-XINGYUE1-5X108** (verified 5x108/63.4/M14): add donor `Volvo XC40 1st gen (ICE/hybrid) (CMA) 2018-2026` (hub spec proven; offset/load per wheel). Optionally SPA Volvos same hub spec — offset/load check, coordinator's call.
7. `byd-saic-geely-parts.js` **LYNK-ENG-011-15TPHEV / LYNK-ENG-031-15T3G15TD**: candidate donor `Volvo XC40 1st gen (ICE/hybrid) (CMA) 2018-2026` (B3154T family), keep uncertain — no part-number proof.
8. No Renault/PSA/Peugeot file edits proposed here (donors already candidate-flagged from Volvo side; coordinator to check peugeot-citroen file for DV6/DW10 entries if wiring both ways).

## Disputes / open proof
- **850 hub changeover year**: early 4x108 vs late 5x108 agreed; year disputed (1993 vs 1994 vs 1996 across tables). Entry VOL-WHL-850-SPLIT uncertain; settling proof = VIN/owner manual or lug-count photo. Do not publish a year split.
- **P80 lug torque**: 110 vs 135 Nm in public sources; row flagged uncertain. Settling proof = year-specific Volvo owner manual.
- **Brake trim assignment** (which engine/trim got which rotor mm) unproven for P1/P2/P3/SPA — diameters proven, assignment by measurement only. Settling proof = VIN brake-package code / Volvo parts catalogue by VIN (public-source only, D9).
- **D4204T code reuse**: PSA/Ford DW10 (P1) vs Volvo Drive-E diesel (P3/SPA) share the code — entries separated and warned; year/VIN decides.
- **CMA part sharing** beyond hub spec: platform + engine-family only; no bolt-on proof. Settling proof = shared OEM part numbers (public catalogue cross-reference).

## Sources (free public only)
wheelfitment.eu Volvo model pages; wheelatlas.cc 5x108/65.1 table; tirewheelguide.com Volvo S40/XC90/850 pages; Element Wheels Volvo fitment guides (V50, S40/V40, S80, V70, S90/V90); ipdusa wheel fitment guide 1994–2008 + XC60 328mm rotor listing; elpiauto XC90 hub page; H&R spacer catalogue (300/400-series); Brembo parts catalogue (240 discs, P2 286/305); EBC/Vivid Racing rotor listings (P80 280, XC90 336); FCP Euro Volvo rotor catalogue (P3/SPA packages); Go-Parts P3 brake guide (300/316 caliper split); PowerStop/PartsGeek P1 rotor listings (278/300/320); Volvo owner manuals via carmanualsonline (SPA 140 Nm wheel bolts); Volvo Cars media releases (V40 NedCar, XC40 CMA/Luqiao); Wikipedia model/engine articles used only as application indexes cross-checked against the above (S40, V50, Carisma, PSA HDi, Renault F-engine, Volvo 300 series, XC40/CMA); Australian Car.Reviews RNC engine table (B5254T3 applications incl. Focus ST); CEVT/Paul Tan B3154T5/JLH-3G15TD statement. No licensed/paid database data used.
