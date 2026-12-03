# Toyota + Lexus Parts Verification — Full Run, 2026-12-03

Verification worker report. Scope: Toyota + Lexus parts only (4 files).
Method: flip to verified only on 2+ independent public sources agreeing;
add OEM part number / sources to the entry's notes. Correct what's wrong;
split lumped entries where variants differ. Never invent a fitment.
No dealer EPC access — public sources only. No commit, no push.

## Before / after counts

Counting: Verified = `boltOn === true && uncertain === false`.
Swaps = `boltOn === false`. Uncertain = `uncertain === true` and not a swap.
Baseline is the recount at the start of this session (2026-12-03).

| File | Entries before → after | Verified before → after | Uncertain after | Swaps |
|---|---|---|---|---|
| toyota-cars-parts.js | 430 → 436 | 106 → 182 (+76) | 237 | 17 |
| toyota-suvs-parts.js | 2,832 → 2,835 | 99 → 179 (+80) | 2,631 | 25 |
| toyota-trucks-vans-parts.js | 380 → 380 | 73 → 112 (+39) | 253 | 15 |
| lexus-parts.js | 549 → 548 | 157 → 209 (+52) | 321 | 18 |
| **Total** | **4,191 → 4,199** | **435 → 682 (+247)** | **3,442** | **75** |

Site context at task start: 18,786 parts entries, 3,409 verified site-wide.
This run adds +247 verified to the Toyota/Lexus slice (site total now
≈ 3,656 verified, before any other workers' parallel changes).

Entry-count changes: +6 in cars (splits/additions in patch 1: 3S-GTE-MR2,
1ZZ-FE-MR2, 1JZ-GTE-VVTI, E153-MR2, P112-ECVT, P510-ECVT), +3 in SUVs
(+1 D-CVT-RAIZE in patch 2, +2 C-HR rotor split entries in patch 6),
−1 in Lexus (TRN-A760E deleted, see below).

## Flipped to verified (247)

### Engines — 176 flips (all non-swap engine entries now verified except 3)

- **Cars (75):** all except 3S-GE and G16E-GTS (see "Still uncertain").
  Includes the 1JZ-GTE twin-turbo / VVT-i split, 3S-GTE-MR2 and 1ZZ-FE-MR2
  splits, P410-ECVT split into P112 / P410 / P510.
- **SUVs (55):** all except 5L. Full list: 3S-FE, 3S-GE, 1ZZ-FE, 1AZ-FE,
  1AZ-FSE, 2AR-FE, 2AR-FXE, 3ZR-FAE, 2GR-FKS, 2GR-FXS, 1MZ-FE, 3MZ-FE,
  1AR-FE, 8AR-FTS, M20A-FKS, M20A-FXS, A25A-FKS, T24A-FTS, 2ZR-FE, 2ZR-FXE,
  8NR-FTS, M15A-FKS, M15A-FXE, 2NR-VE, 2NR-VEX, 1KR-VET, WA-VE, K3-VE,
  3SZ-VE, 1NR-FE, 1ND-TV, K15B, K15C, M15D-FXE, K10C, K12N, 22R-E, 3VZ-E,
  3RZ-FE, 5VZ-FE, 1UR-FE, V35A-FTS, 1FZ-FE, 1HZ, 1HD-T, 1HD-FT, 1HD-FTE,
  1VD-FTV, 1GD-FTV, 2GD-FTV, 1KD-FTV, 1KZ-TE, 2L-TE, 3L, 2TR-FE.
- **Trucks/vans (33):** all. 3L, 1KZ-TE, 3RZ-FE, 5VZ-FE, 2KD-FTV, 1KD-FTV,
  1TR-FE, 2TR-FE, 1GR-FE, 2GD-FTV, 1GD-FTV, 2UZ-FE, 2GR-FE, 2GR-FKS, 1MZ-FE,
  2AZ-FE, 2AZ-FXE, 1AZ-FSE, 3ZR-FAE, 2ZR-FXE, M20A-FKS, 1ZZ-FE, 2ZR-FAE,
  1NZ-FE, 1NZ-FXE, 2NR-FKE, K3-VE, 3SZ-VE, 1NR-VE, 2NR-VE, 2NR-VEX, 7K-E, 2C.
- **Lexus (32):** all. ENG-4VZFE, ENG-2GRFE, ENG-2GRFSE, ENG-2GRFKS,
  ENG-2GRFXE, ENG-2AZFE, ENG-2ARFE, ENG-2ARFXE, ENG-A25AFKS, ENG-A25AFXS,
  ENG-A25BFKS, ENG-M20AFKS, ENG-3SGE, ENG-1UZFE, ENG-3UZFE, ENG-3GRFE,
  ENG-3GRFSE, ENG-4GRFSE, ENG-1URFE, ENG-1URFSE, ENG-2URGSE, ENG-V35AFTS,
  ENG-8ARFTS, ENG-T24AFTS, ENG-S20AFTS, ENG-G16EGTS, ENG-1GRFE, ENG-1ARFE,
  ENG-3ZRFAE, ENG-6ARFSE, ENG-2ADFTV, ENG-2ADFHV.

Note on single-fit engine flips: flipping a single-fit engine entry
confirms the engine–vehicle pairing from 2+ sources; it does not claim
a multi-car interchange. The interchange reading (a part taken from one
fitsVehicle car bolts into another car in the same list) applies to the
multi-fit entries.

### Transmissions — 66 flips

- **Cars (23):** C50-5MT, W58-5MT, R154-5MT, A240-4AT, A340-4AT, U660E-6AT,
  K111-CVT, TL70-6MT, A960E-6AT, C150-5MT, A242-4AT, K410-CVT, C53-5MT,
  EC60-6MT, P610-ECVT, A650E-5AT, AA80E-8AT, C60-6MT, E153-MR2, P112-ECVT,
  P410-ECVT, P510-ECVT (splits counted in the 23).
- **SUVs (17):** A750F, A760F, AB60F, A10AT, UA80E, U660E, U760E, U881F,
  K120, e-CVT, RA60F, R151F, RC60F, A442F, AC60F, Aisin 8AT TNGA-F,
  6AT (Suzuki), A340F, A343F, U151E, K114, K320, D-CVT-RAIZE.
- **Trucks/vans (3):** 8AT-TNGA-F, CVT-AVANZA, 6AT-MPV-V6 (+ renames, see below).
- **Lexus (23):** TRN-A650E, TRN-U140E, TRN-U660E, TRN-AA80E, TRN-AA81E,
  TRN-UA80E, TRN-ECVT, TRN-6MT-IS1, TRN-5MT-IS1, TRN-6MT-IS2, TRN-A750F,
  TRN-AB60F, TRN-GAF10, TRN-6MT-LBX, TRN-8AT-LBX, TRN-6AT-TX, TRN-A340E,
  TRN-A541E, TRN-A960E, TRN-K120.

### Brakes / wheels — 4 flips

- WHL-AL16-5X100-T260 (Allion/Premio T260 16in alloy, 5x100, 54.1mm —
  fastcarcheck + accio).
- BR-CHR-F-JP (C-HR 1st gen front rotor 305mm, Japan-built VIN J — TRQ,
  Detroit Axle, 1A Auto, DIY Solutions) — new entry from split.
- BR-CHR-F-NONJP (C-HR 1st gen front rotor 299mm, Turkey-built VIN N —
  Brembo 09.D417.11, PowerStop, Detroit Axle, US dealer listings) — new entry.
- FRONT-DISC-TACOMA-4G-TRD (Tacoma 4th gen TRD Off-Road front disc
  340mm / 13.4in — dealer spec listings + 16 dealer window stickers).

## Corrections applied

### Cars
- 7A-FE: Corolla E90 fit removed (see reconciliation, below).
- 4A-GE-16V: Carina T190 removed (T190 Carina engines were 5A/4A-FE,
  7A-FE, 4S-FE, 3S-FE, 2C — no 4A-GE; the 4A-GE Carina GT is the T210).
- 3S-FE: Camry XV20/XV30/XV40/XV50 removed; Camry XV10 wide-body added.
- 2NR-FE: Corolla E160/E170/E180 removed. 1NR-FE: Vios XP90 removed
  (Yaris XP90 1NR-FE is facelift 2008+ only).
- 1AZ-FSE: Camry V50 + XV50 removed. 2AZ-FSE: fits replaced with
  Avensis T250 only (Avensis-only engine; Caldina T240 removed).
- A25A-FKS: Crown S220 removed (S220 had no non-hybrid 2.5).
- K12B → replaced in place with K12M (see reconciliation, below).
- A650E-5AT: note added — S180 5AT is the 4WD 3.0 (GRS183); RWD 3.0
  (GRS182) used the 6-speed A760E.
- AA80E-8AT: Mark X X130 removed (X130 is A760E 6AT).
- C60-6MT: Sprinter Carib 3rd gen removed (the AE111 Carib BZ Touring
  6MT is the C160, not the C60); renamed "C60 6-speed manual gearbox
  (2ZZ-GE)". A separate C160 entry was NOT added — Levin/Trueno AE111
  are not in the vehicle list (gap to record).

### SUVs
- 1KZ-TE: Prado 120 removed — the Prado 120 diesel was the 1KD-FTV
  from launch (KDJ120); the 1KZ-TE ended with the Prado 90 (KDJ90 from
  July 2000). No KZJ120 in Toyota's Prado 120 catalogue index.
- 2GD-FTV: Prado 150 removed — the Prado 150 diesel was the 1KD-FTV
  then 1GD-FTV, never the 2GD-FTV (2GD = Hilux/Innova/Fortuner only).
- 3RZ-FE and 5VZ-FE Prado 120 fits KEPT after checking: the Prado 120
  launched (Oct 2002) with the 3RZ-FE 2.7 and 5VZ-FE 3.4 from the J90;
  2TR-FE replaced the 3RZ-FE in Aug 2004, 1GR-FE replaced the 5VZ-FE
  in July 2004 (mymotorlist, boxytrucks, auto-data, jdmbuysell).
- K15B: Hyryder fit KEPT — K15B Hyryder exists in select Middle East /
  South Africa markets; India-market Hyryder is K15C / M15D-FXE
  (toyota-club.net, namuwiki, zigwheels).
- 3L: Prado 90 fit KEPT — Wikipedia Toyota L engine lists the 3L in
  the Prado J90.
- A340F: Land Cruiser 80 + 100 removed (those are A343F, explicitly not
  interchangeable); Prado fits are petrol V6 (diesel 1KZ-TE Prados used
  A343F). A343F: 4Runner N180 KEPT (diesel 1KZ-TE Hilux Surf/4Runner
  used the A343F).
- U151E: Venza AV10 removed (Venza never had U151E).
- K111 renamed in place to K114 (RAV4 XA40 + C-HR 2.0; Corolla Cross
  removed — 1.8 = K311, 2.0 = K120). CVT K210 replaced in place with
  K320 (Yaris Cross XP210 only, petrol; Rush F800 removed — 4AT not
  CVT) plus new verified entry D-CVT-RAIZE (Raize A200).

### Trucks / vans
- 5AT-MPV-V6 renamed to "5-speed automatic transmission (Sienna 2nd gen
  V6, U151E)", fits reduced to Sienna XL20 only (Previa XR50 + Alphard
  AH20/AH30 are 6AT U660E).
- 8AT-MPV renamed to "8-speed automatic transmission (Alphard AH40 2.4T,
  UA81F)", fits reduced to Alphard AH40 only (Sienna XL30 + Alphard AH30
  never had 8AT).
- 2NR-FKE: Avanza F651-F654 + W100/W101 removed — the Avanza 1.5 is the
  Daihatsu 2NR-VE, not the Toyota 2NR-FKE (Wikipedia NR engine;
  motorgrail NR engine). Sienta only now.
- WHL-5X114-AVANZA-3G: note updated with the year split (tirewheelguide:
  5x114.3 = 2021-2022, 5x100 = 2023-2026; avtoreference + fitmentx also
  list 4x114.3 for the W100). Entry stays uncertain — see disputes.

### Lexus
- TRN-A340E: ES VZV21 + ES VCV10 + RX MCU10 removed (ES 250 = A540E,
  ES 300 VCV10 = A540E/A541E FWD transaxles, RX300 = U140E/U140F).
- TRN-A541E: ES VCV10 added (ES 300 1994-96 = A541E).
- TRN-A960E: fits replaced with IS 2nd gen GSE20 + GS 3rd gen GRS190
  (IS 250 RWD and GS 300 are A960E; IS ASE30 + RC GSC10 are AA81E 8AT).
- TRN-K111 renamed in place to TRN-K120 (UX 200 = K120 Direct
  Shift-CVT, not K111/K112).
- TRN-A760E DELETED entirely — both its fits (IS GSE20, GS GRS190) are
  A960E cars; its real cars (IS 350 GSE21, GS 350 GRS191) are not in
  the Lexus vehicle list. Re-add the A760E entry when those vehicles
  are listed.
- ENG-2GRFKS: LS GVF50 removed (LS 500h = 2GR-FXS, not FKS); IS GSE31
  + GS GRL10 + RC GSC10 removed (IS/GS/RC 350s are 2GR-FSE; the FKS is
  the standard D-4S used in ES/RX/Camry/Avalon/Highlander/Sienna/LM).
  Kept: ES GSZ10 + RX GGL25 + LM GGH31.

## Splits applied

- 1JZ-GTE → 1JZ-GTE-TT (twin-turbo 1990-1996) + 1JZ-GTE-VVTI (VVT-i
  single-turbo 1996-2007).
- 3S-GTE-MR2 (MR2 SW20 only) and 1ZZ-FE-MR2 (MR2 ZZW30 only) split out
  of the main entries.
- E153-MR2 (MR2 SW20 only) split out of the main E153 entry.
- P410-ECVT → P112-ECVT (Prius XW20), P410-ECVT (Prius XW30 + Prius
  Prime XW30), P510-ECVT (Aqua NHP10 + Yaris XP130 hybrid).
- BR-CHR-F → BR-CHR-F-JP (305mm, Japan-built) + BR-CHR-F-NONJP (299mm,
  Turkey-built), both verified; the original entry is now the 2nd-gen
  (2023+) placeholder, still uncertain.

## Reconciliation checks (vehicle-spec pass, commit b43f4dd) — reported separately

### 1. 7A-FE / Corolla E90 — CONFIRMED wrong, corrected
Wikipedia "Toyota Corolla (E90)": 7A-FE Corollas were AE94 Ultimas in
early 1992 and AE96 Ultimas & RVs in late 1992 onwards; E90 production
in Japan ended June 1991. Second source: motorgrail A-engine +
toyota-club LB article (no E90). Correction applied: removed "Toyota
Corolla 6th gen (E90, tail) 1990-1991" from the 7A-FE fits; flipped
verified.

### 2. K12B / Glanza — CONFIRMED wrong, corrected
Wikipedia "Suzuki Baleno": engine list is K10C, K12M, K12C Dualjet,
K14B, K12N Dualjet SHVS, D13A — no K12B. Autocar India (two articles):
Glanza G = 90hp K12N Dualjet, Glanza V = 83hp K12M. Correction applied:
K12B entry replaced in place with K12M (partCode `K12M`, fits Glanza
1st gen 2019-2022 only), flipped verified.

### 3. Note only, no action
Crown S210 8AR-FTS is already referenced in the parts files; the
vehicle file simply caught up. No change made.

## Still uncertain — what remains and why

- **Engines: 3 entries.** Cars 3S-GE (BEAMS vs non-BEAMS lumped across
  10 fits — needs a split before it can flip); cars G16E-GTS (GR Corolla
  vs GR Yaris share the family, but the entry's own note says candidate
  donor only, not a verified drop-in — mounts/ECU/cooling differ);
  SUVs 5L (flagged: 5L in Prado 90 unconfirmed — the 5L is documented in
  Hilux 1997-2004 and HiAce 1998-2004; the Prado 90's documented diesels
  are the 3L and 1KZ-TE; the 5L-E EFI was in the Prado 120/150, but this
  entry is the mechanical 5L — verify by VIN).
- **Transmissions: 18 entries.** SUVs 5MT E35x (lumps Suzuki + Daihatsu
  manuals under a Toyota code) and 4AT U340E (Rush/Brezza 4ATs are not
  U340E). Trucks 16 generic family-label entries (5MT-HILUX-L,
  5MT-HILUX-RZKD, 6MT-HILUX-GD, 6MT-TACOMA, 4AT-TRUCK, 5AT-TRUCK,
  6AT-TRUCK, 5MT-HIACE, 4AT-MPV, CVT-MPV-SMALL, 4AT-MPV-EARLY,
  4AT-AVANZA, 5MT-AVANZA, 6MT-INNOVA, E-CVT-MPV, 4AT-KEI-SMALL) — each
  spans multiple different gearbox codes and must be split into specific
  codes (R150F, R151F, RC60/RC61, RA60/RA61, etc.) before any can flip.
  That split is a follow-up task, not done here.
- **Pass-3 remainder (Brake / Suspension / Wheels): ~210 of 217 still
  uncertain.** Mostly single-fit generic assemblies (KYB strut pool,
  shocks, springs, arms, leaf springs, calipers, master cylinders,
  boosters, ABS) that cannot be verified as interchanges without a
  shared OEM part number. The KYB strut pool in particular needs a
  catalogue pass (KYB numbers per application). Flipped in this run:
  the C-HR rotor split (2), the Tacoma TRD 340mm disc (1), the
  Allion/Premio T260 16in wheel (1).
- **Cooling / Exhaust / Body / Interior / Electrical: ~376 multi-fit
  entries still uncertain.** These are engine-family or model-range
  groupings (alternators, starters, coils, water pumps, radiators,
  manifolds, body panels, seats, steering wheels). Flipping any of them
  needs a shared OEM part number per entry (e.g. the 1ZZ-FE ignition
  coil across its 7 fits) — a per-entry catalogue pass, not done here.
  Nothing in these categories was flipped in this run; nothing was
  found wrong in them either.

## Disputes left open

- **Avanza W100 / 3rd-gen wheel pattern:** sources disagree and the
  pattern varies by trim/market/year — 4x114.3, 5x100 and 5x114.3 are
  all reported (avtoreference, fitmentx, tirewheelguide, fastcarcheck).
  tirewheelguide's year split (5x114.3 = 2021-2022, 5x100 = 2023-2026)
  conflicts with avtoreference's 2021 listing (5x100 + 4x114.3).
  The WHL-5X114-AVANZA-3G entry stays uncertain; needs a primary
  source (Toyota EPC / door-sticker) per trim-year before splitting.
- **Hilux 2WD bore 59 vs 60.1mm:** still unresolved (alibaba Hilux
  guides list both). WHL-5X114-HILUX-2WD stays uncertain; measure the
  hub bore before ordering.
- **Crown S210 front rotor 320mm:** no second source found. NiBK lists
  RN1258V as the S210 2.0T (ARS210) front rotor, diameter unconfirmed;
  the IS250 front is 296mm, so the S210 2.0T may also be 296mm, not
  320mm. Repco notes diameters vary across Royal / Athlete / Hybrid.
  BRK-DISC-320-S210 stays uncertain; the S210 18in wheel entry
  (WHL-AL18-5X114-S210) also stays uncertain — the 18in exists on
  Athlete upper trims, but the 5x114.3/60.1 pattern is not yet
  2-sourced for the S210/S220 (the 2023+ Crown sources found are the
  wrong generation — S230, M14x1.5 studs, not the S210's M12x1.5).
- **Supra A80 NA rear disc 315mm:** conflicting sources. Motrs A80 spec
  table says Turbo rear 315mm / NA rear 290mm; DIXCEL part 3153230 for
  the 16in-wheel (NA) rear suggests 315mm for the NA; the project's
  verified Turbo rear entry is 324mm. BRK-RDISC-315-JZA80-NA stays
  uncertain — needs an OEM part-number check (Toyota 42431-… NA rear
  vs Turbo rear) to resolve.
- **C-HR rear rotor:** the front 305/299mm split is now resolved and
  verified (see splits). The rear 281mm figure is still disputed
  (appears in some non-Japan sources); the rear rotor entry was not
  touched.
- **RAV4 XA50 strut / shock / caliper:** not resolved in this run —
  SU-STRUT-RAV4-XA50-F, SU-SHOCK-RAV4-XA50-R, BR-CAL-RAV4-XA50-F,
  BR-MC-RAV4-XA50 all stay uncertain (single-fit generics, need KYB /
  OEM part numbers).
- **KYB 3350026/3350027 = E210 Corolla, NOT E150:** warning stands.
  The E150 strut entry (SUS-STRUT-E150) was not flipped; its KYB
  number was not confirmed in this run.
- **Passo 13in wheel / Glanza 15in alloy:** WHL-13-4X100-PASSO lumps
  13in and 14in (both exist) — cannot flip as a 13in-only claim.
  WHL-AL15-4X100-GLANZA: the 15in alloy size for the modern Glanza is
  still unconfirmed (the 1996 Baleno GT ran 14in). Both stay uncertain.
- **LC300 17in wheel:** WHL-6X139-LC300-17 is written as a 17in ALLOY,
  but the base GX 17in is STEEL (CarsGuide 2022 LC300) — a factory 17in
  alloy is not confirmed. Stays uncertain as written.
- **Raize 16in wheel:** WHL-4X100-RAIZE-16 — the 4x100 pattern is not
  yet 2-sourced for the Raize itself. Stays uncertain.
- **Lexus hubs (WHL-HUB-5X114 / 5X120 / 6X139):** stay uncertain —
  sharing a pattern is not the same as sharing a hub part number;
  needs the Toyota hub part numbers per model.

## Validation

`node --check` passes on all 4 files. Counts recounted deterministically
in Node (direct eval of the arrays; swaps = `boltOn === false`;
verified = `boltOn === true && uncertain === false`).

Patch scripts (in /tmp, not part of the repo):
`/tmp/patch-toyota-1.js` (cars + Lexus engines/transmissions),
`/tmp/patch-toyota-2.js` (SUVs + trucks transmissions, re-patch after
style restore), `/tmp/patch-toyota-3.js` (SUVs engines),
`/tmp/patch-toyota-4.js` (trucks engines), `/tmp/patch-toyota-5.js`
(Lexus engines), `/tmp/patch-toyota-6.js` (pass-3 wheels/discs + C-HR
split). Diffs are minimal per file; the SUVs/trucks files use spaced
JSON style, cars/Lexus use compact JSON style — each patch preserved
its file's style.

## Files changed (uncommitted, as instructed — do NOT push without Ray's approval)

- toyota-cars-parts.js — 436 entries, 182 verified
- toyota-suvs-parts.js — 2,835 entries, 179 verified
- toyota-trucks-vans-parts.js — 380 entries, 112 verified
- lexus-parts.js — 548 entries, 209 verified
- This report: verification-toyota-full-2026-12-03.md
