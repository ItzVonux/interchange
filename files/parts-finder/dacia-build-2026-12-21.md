# Dacia build — 2026-12-21

Files created (only these four; nothing else edited, no GitHub push, no Freebuff):
- `dacia-vehicles.js` — 33 vehicle generations, 16 uncertain
- `dacia-parts.js` — 322 entries: **6 verified / 308 uncertain / 8 swaps**
- `dacia-master-list.md`
- this report

## Honest counts (node vm array parse, LESSONS L10)
- Vehicles 33 (target 30–45 ✓), every vehicle has ≥1 fitsVehicles entry, 0 bad fits strings
- Parts 322 (target 300–450 ✓): Engine 87, Transmission 29, Brake 44, Suspension 46,
  Body 37, Interior 21, Electrical 18, Cooling 18, Exhaust 12, Wheels 10
- 0 duplicate partCodes, 0 array holes, 0 swaps with boltOn:true, `node --check` passes both files
- Pull guides: 314/314 bolt-on entries (100%); sourced torque on 1 entry
  (DAC-WHEEL-4X100-601, wheel bolts 105 Nm — Dacia owner manual + Swiss type approval).
  Socket sizes omitted everywhere (unsourced, D13); tools/time/difficulty editorial.

Verified is deliberately low (6): wheel patterns 4x100/60.1, 5x114.3/66.1, Solenza
4x100/57.1; front discs 259x20.6 (OE 402062984R family, Brembo+Tomex) and 258x22
(OE 7701207081 family, Blue Print+Brembo); E7J engine shared SupeRNova/Solenza.
Everything else is CHECK FIRST — Dacia catalogue data is thin/recycled in public
sources and platform sharing was treated as candidate only (L3). Body/interior all uncertain.

## Safety-critical patterns (stated explicitly in both files)
- Logan/Sandero/Lodgy/Dokker/**Jogger**: 4x100 / 60.1mm / M12x1.5. Jogger is 4-lug —
  one source claiming 5-lug Jogger was rejected against 3 fitment sources.
- Duster I/II/III + Bigster: 5x114.3 / 66.1mm / M12x1.5 — does NOT bolt to 4x100 cars.
- Solenza: 4x100 / **57.1mm** bore (smaller than later 60.1 — won't seat on 60.1 hubs).
- Nova bore 60.1 single-source → uncertain; SupeRNova bore unresolved (Nova 60.1 vs
  Solenza 57.1) → omitted, measure hub.
- **DISPUTED: 1300/1310/pickup 3-stud PCD.** Owner sources say hub is 3x150 with
  ~130mm hole-to-hole measurement causing confusion; 3x130 listings are Renault 5
  pattern, stated not to fit. Recorded disputed, no winner picked (L4).
  Settling proof: measured hub PCD/bore or factory wheel stamp photo.
- Brake fronts: 259x20.6 ≠ 258x22 (different caliper/carrier); 238mm solid-disc
  Sandero variant exists; Duster 280mm is single-catalogue-source → uncertain.
  Settling proof for Duster: second catalogue/manual OE listing with thickness/height.

## Scope decisions
- 1970 tail onward for 1100 (1968–72) and 1300 (1969–79); Spring excluded (pure EV, D3);
  hybrids included (Jogger Hybrid 140, Duster/Bigster hybrid).
- Stepway II/III, Dokker Van filed as separate entries for findability (mechanicals
  shared, suspension/body differ — flagged uncertain).
- ARO 10 "Dacia Duster" (UK) excluded — ARO make. Lada Largus/XRAY and Mahindra
  Verito note-only (not filed, panel interchange unproven).

## PROPOSED edits to existing files (coordinator applies; not done here)
1. `renault-parts.js` (sibling build): add Dacia donors to Renault Logan/Symbol/Thalia,
   Sandero, Duster, Lodgy/Dokker entries once exact Renault fits strings exist —
   mirror DAC-BRK-259 / DAC-BRK-258 donor lists (Renault Logan I/II, Sandero I/II,
   Clio, Kangoo, Thalia). Reconcile exact strings with this file.
2. `nissan-parts.js`: Terrano (Russia/India Duster derivative) has 0 mentions —
   propose adding Nissan Terrano as candidate donor on Duster-family entries only
   after part-number proof; K9K appears once (BRK-NV-M20-JDM) — propose a K9K engine
   cross-reference entry (Nissan Micra/Note/Juke) marked uncertain, matching DAC-ENG-K9K.
3. No Lada file on site: Largus (=Logan MCV, catalogue-confirmed for 259mm disc) and
   XRAY (platform cousin) stay note-only until/unless Lada is filed.

## Sources (free/public only)
Wikipedia model pages (1300/1310, Nova family, Sandero, Jogger, Solenza, SupeRNova);
driventowrite Dacia histories; avtoreference + tirewheelguide + wheel-size +
reception-par-type.ch (Swiss type approval) wheel fitment; Brembo/Tomex/Blue Print/
Tarox brake catalogues; Dacia Logan/Sandero owner manual (105 Nm wheel torque);
media.dacia.com Jogger Hybrid 140; parts-catalogue engine-code listings
(H4B/K9K/K4M/H5F/H5H). Recycled fitment aggregators were not counted as independent
where they clearly share one dataset.
