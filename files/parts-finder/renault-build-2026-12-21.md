# Renault build report — 2026-12-21

Files created (only these four; nothing else edited, no GitHub push, no Freebuff):
- `renault-vehicles.js` — 79 vehicle generations, 47 uncertain
- `renault-parts.js` — 689 entries: **14 verified / 665 uncertain bolt-on / 10 swaps**
- `renault-master-list.md`
- this report

Per category: Engine 93, Transmission 17, Brake 90, Suspension 95, Body 119,
Interior 79, Electrical 93, Cooling 53, Exhaust 40, Wheels 10.
Pull guides on 679/679 bolt-on entries (tools/time/difficulty editorial;
sockets/torque omitted everywhere — none sourced to the D13 bar for these entries).

Verification (self-run): `node --check` both JS OK; vm array-parse counts above;
every vehicle appears in ≥1 fitsVehicles; 0 duplicate partCodes; 0 swaps with
boltOn:true; all swaps named `SWAP — NOT BOLT-ON: `; 0 elision holes in either
array or specs sub-arrays; every fitsVehicles string matches a vehicle entry exactly.

## Scope decisions
- 1970–2026, ICE/hybrid only. Excluded pure EVs: Zoe, Megane E-Tech, Scenic
  E-Tech, R5 E-Tech, Kangoo/Master E-Tech electric variants.
- **Alpine is note/donor-only, not entered.** A110 tail/A310/GTA are Alpine-badged;
  no Alpine make file exists, and filing them under Renault would mislabel the
  badge (same rule as Honda/Acura, D4). They appear as donor references on
  R12/R16 wheel/engine entries. Coordinator call: create Alpine later or leave.
- Dacia separate make. Renault-badged Dacia-built cars entered as Renault
  (Symbol III = Logan II); Dacia twins named in donorVehicles for reconciliation
  with the parallel Dacia build — exact Dacia strings will need aligning.
- Trimmed obscure: R15 folded into R17 entry, Rodeo/Estafette/Spider/Wind omitted,
  R5 Turbo noted as different car, not a donor.

## Verified (14) — evidence
- `BRK-280-4X100` 280x24 disc, OE 402065719R/402068053R/7701207829 — Brembo,
  NAPA, Delphi, Bendix catalogues cross-list Megane I/II, Scenic I/II, Clio II/III,
  Captur I, Laguna I, Kangoo I + Dacia Dokker/Lodgy.
- `BRK-308-5X108` 308x28 disc, OE 8200570677 — TRW + Blue Print cross-list
  Laguna II/Espace IV.
- Wheel families `WHL-4X100-601`, `WHL-5X108-601`, `WHL-5X114-661`,
  `WHL-5X118`, `WHL-5X130` — pattern+bore agree across wheelfitment.eu,
  tirewheelguide, cars-size, Swiss type-approval data, Alcar homologation.
- Badge-twin van brake/suspension: `BRK-TRAFIC2/3`, `BRK-MASTER2/3`(Master III
  entry `BRK-MASTER3` remains uncertain — see below), `SUS-ARM-TRAFIC2/3`,
  `SUS-KANGOO2/3` — twin identity (Trafic II=Vivaro A/Primastar, Trafic III=
  Vivaro B 2014–19/Talento/NV300, Master II=Movano A/Interstar, Kangoo II=
  Citan W415/NV250, Kangoo III=Citan W420/Townstar) confirmed by van VIN guide
  + fitment databases + model histories.
Everything else is honestly uncertain: same-code engines (K9K etc.) are proven
*applications* across Renault/Dacia/Nissan/Mercedes, but ancillary bolt-on is
not proven, so long-block entries stay uncertain with sub-code warnings.

## Pattern traps flagged in-file (safety-critical)
- Clio III/IV mainstream **4x100/60.1**; Clio III RS 5x108, Clio IV RS 5x114.3/66.1.
  (One fitment site claims all Clio III/IV are 5x108 — contradicted by H&R spacer
  approvals, hub databases and OE disc listings; treated as wrong, mainstream
  4x100 used, RS split stated. Settling proof: OE hub part number per VIN.)
- Megane II mainstream 4x100; RS + 2.0 dCi 5x108/60.1 (owners-club FAQ + listings).
- Captur I 4x100 vs Captur II 5x114.3; Clio V 4x100 on same CMF-B — hub swap is
  listed as a SWAP, not bolt-on.
- Trafic II 5x118/71.1 vs Trafic III 5x114.3/66.1. Master 5x130/89.1 single-wheel,
  6x200/142.1 twin-wheel. Laguna I 4x100 (V6 5x108) → II 5x108 → III 5x114.3.
  Kangoo I 4x100 → II 5x108 → III 5x114.3.
- 1970s 3-lug: R12/R17 3x150 (rim listings incl. Alpine A110), R4/R5/R6/R16
  3x130; bores single-source/unverified — flagged measure-first.
- Vivaro/Movano badge traps: Vivaro from 2019 is PSA Expert-based, Movano C
  from 2021 is Ducato-based — neither is a Renault donor; stated in entries.

## Disputes / open proof
1. Clio III/IV pattern (above). Settle: OE hub/disc part number by VIN.
2. Opel file `BRK-ROT-F-305-VIVARO` claims 305mm Vivaro front rotor; my
   Trafic entries assert no diameter. Settle: OE disc number cross-listing
   Trafic II vs Vivaro A (X83) — if 305mm is X82-only, Opel entry needs split.
3. R4 centre bore 58.1mm single-source; R12 3x150 bore 67.5mm single-source.
   Settle: hub measurement / OE wheel spec.
4. Master I 5x190/141.5 single-source. Settle: OE wheel listing.
5. Grand Koleos (Geely CMA) and Clio VI specs thin — entries uncertain,
   chassis codes not asserted. Settle: type-approval data.
6. Engine hp/torque in specs are representative per code, all rows uncertain —
   exact figures vary by sub-code/market (stated in every row).

## Proposed edits to existing files (coordinator applies)
Nissan (`nissan-parts.js`):
- `ENG-M9R`: add donors "Renault Laguna II/Espace IV/Megane III/Koleos I-II 2.0 dCi (M9R)".
- `ENG-R9M`: add donors "Renault Megane III/IV, Scenic III/IV, Kadjar, Trafic III 1.6 dCi (R9M)".
- `ENG-HR13DDT`: add donors "Renault Megane IV/Captur II/Clio V 1.3 TCe (H5H)".
- `BRK-QAS-J10-296` / `BRK-QAS-J11`: add candidate donor "Renault Kadjar/Megane III front disc 296mm (measure hat/bore)".
- `BRK-NAV-D23`: add donor "Renault Alaskan front disc (Navara twin)".
- New entries suggested: K9K 1.5 dCi engine (Micra/Note/Qashqai/Juke — no K9K
  entry exists in nissan-parts.js), Koleos/Qashqai CMF-CD cross-refs, Townstar=Kangoo III twin.
Mitsubishi (`mitsubishi-parts.js` / vehicles):
- No Captur-based ASX (2023–) or Clio-based Colt (2023–) entries exist — the
  ASX entries present are Outlander Sport. Suggest new vehicle+parts entries
  as badge twins of Renault Captur II / Clio V (donors in my file already name them).
Opel/Vauxhall (`opel-vauxhall-parts.js`):
- `2.5-CDTI-VIVARO-A`: add donor "Renault Trafic II 2.5 dCi (G9U)".
- `6MT-VIVARO`, `SUS-STRUT-F-VIVARO`, `COOL-RAD-VIVARO`, `WHL-5X118-VIVARO`:
  add Trafic II donors; split X83 (Trafic II, 5x118) vs X82 (Trafic III, 5x114.3).
- `BRK-ROT-F-305-VIVARO`: verify/split per dispute 2 above.
- Vivaro C / Movano C entries: confirm no Renault donors claimed (PSA/Fiat vans).
Dacia (parallel build): align donor strings for Logan/Sandero/Duster/Dokker/Lodgy
K9K/K4M/H4M, 280mm disc (Dokker/Lodgy), Symbol III=Logan II, B0/CMF-B LS parts-bin candidates.
Mercedes/Smart/Fiat/AMC (no files checked): Citan W415/W420 = Kangoo II/III,
Smart Forfour W453 = Twingo III, Talento = Trafic III, Alliance/Encore = R9/R11 —
donors already named in renault-parts.js if those makes are built.

## Sources (public only)
Wikipedia model/platform histories (CMF, Koleos, Captur); Renault media
(Alaskan); wheel-fitment databases (wheelfitment.eu, tirewheelguide.com,
cars-size.com, hubcentric-rings, Swiss reception-par-type type-approval data);
OE brake-disc catalogues (Brembo, NAPA, Delphi, TRW, Blue Print, Bendix via
parts listings); K9K application tables (Pichler, Dayco service info, engine
guides); van twin guide (vinsearch.online Master/Trafic/Kangoo); Megane II
owners club wheel FAQ; Drive/MotorTrend/Autocar (Alaskan=Navara); Smart/Twingo
twin reporting (Edgepedia, repair wiki). No licensed database data used.
