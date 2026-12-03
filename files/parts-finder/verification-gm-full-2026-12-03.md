# GM Full Verification — 2026-12-03

Verification worker report for General Motors parts (Ray's Hollander-style bolt-on interchange site).
Scope: `chevrolet-parts.js`, `buick-gmc-cadillac-parts.js`, `pontiac-saturn-oldsmobile-parts.js`.
No commit, no push, no changes to `FREEBUFF.md` / `index.html` / `home.js` / `list.js`.
Method: flip to verified only on 2+ independent public sources agreeing (parts catalogues,
fitment guides, OEM listings, forums with part numbers). No dealer EPC access. Never invent a
fitment or part number. What cannot be proven stays `uncertain: true` with a VIN/part-number note.
All counts below are deterministic Node counts. Verified = `boltOn: true` AND `uncertain: false`.
"Uncertain" below means bolt-on uncertain (swaps excluded); total uncertain = bolt-on uncertain + swaps.

## Before / after counts

| File | Entries | Verified | Bolt-on uncertain | Swaps |
|---|---|---|---|---|
| **Task start** | | | | |
| chevrolet-parts.js | 1,069 | 230 | 835 | 4 |
| buick-gmc-cadillac-parts.js | 1,186 | 192 | 990 | 4 |
| pontiac-saturn-oldsmobile-parts.js | 622 | 81 | 537 | 4 |
| **GM total (start)** | **2,877** | **503** | **2,362** | **12** |
| **After Engine/Transmission pass** | | | | |
| chevrolet-parts.js | 1,099 (+30) | 415 (+185) | 680 | 4 |
| buick-gmc-cadillac-parts.js | 1,221 (+35) | 377 (+185) | 840 | 4 |
| pontiac-saturn-oldsmobile-parts.js | 638 (+16) | 191 (+110) | 443 | 4 |
| **GM total (after ENG/TRN)** | **2,958 (+81)** | **983 (+480)** | **1,963** | **12** |
| **After Brake pass (this session)** | | | | |
| chevrolet-parts.js | 1,099 | 420 (+5) | 675 | 4 |
| buick-gmc-cadillac-parts.js | 1,221 | 386 (+9) | 831 | 4 |
| pontiac-saturn-oldsmobile-parts.js | 639 (+1) | 203 (+12) | 432 | 4 |
| **GM total (final)** | **2,959 (+82)** | **1,009 (+506)** | **1,938** | **12** |

Full-run delta: **+82 entries, +506 verified, −424 bolt-on uncertain.**

Remaining bolt-on uncertain by category (final):
- chev: Engine 7, Transmission 8, **Brake 85**, **Suspension 150**, Body 85, Interior 85, Electrical 85, Cooling 85, Exhaust 85.
- BGC: Engine 33, Transmission 9, **Brake 132**, **Suspension 177**, Body 96, Interior 96, Electrical 96, Cooling 96, Exhaust 96.
- PSO: Engine 6, Transmission 2, **Brake 77**, **Suspension 92**, Body 51, Interior 51, Electrical 51, Cooling 51, Exhaust 51.
- Brake + Suspension bolt-on uncertain: **713** (Brake 294, Suspension 419). The safety-critical pass-2
  remainder was 738; the brake pass removed 25 (all Brake). Suspension is untouched in this run.

## Engine / Transmission pass — COMPLETE

All ENG and TRN entries verified/flipped/split/corrected via the edit engine
(`/tmp/edits-chev.json`, `/tmp/edits-bgc.json`, `/tmp/edits-pso.json`),
`node --check` passed, header count lines updated. **+480 verified** (chev +185, BGC +185, PSO +110),
+81 entries from splits. Flip rule: flip only if every listed engine/transmission is shared
(same RPO code) with every donor, or the donor list is empty and the factory list is confirmed
correct by 2 sources. Donor lists were narrowed where a donor shares only some listed engines.

### Headline corrections (ENG/TRN)

- ENG-CAVALIER-3RD-GEN: added `2.3 Quad 4` (1995 Z24/LS, LD2, 150 hp — the vehicle file omits it;
  flag for the vehicle worker) and TRN-CAVALIER-3RD-GEN added `3AT` (3T40, 1995–96 base).
- ENG-MALIBU-5TH-GEN: removed `3.5 V6` (1997–2003 Malibu was 2.4 + 3.1 only; the 2.2 belongs to
  the 2004–05 Malibu Classic).
- ENG-CORSICA-1ST-GEN / ENG-BERETTA-1ST-GEN / ENG-CAVALIER-2ND-GEN / ENG-REGAL-3RD-GEN:
  removed 2.0 and/or 2.8 V6 (pre-1990 only, per the vehicle-spec pass).
- ENG-SKYLARK-N-BODY: added `3.1 V6` (L82, 1994–1998).
- ENG-CAMARO-5TH-GEN: added `7.0 V8` (LS7, 2014–2015 Z/28, 505 hp — LS7's only two factory
  applications were C6 Z06 and 5th-gen Z/28).
- ENG-TAHOE-3RD-GEN-GMT900: kept the `6.2` — the GMT900 Tahoe DID have the 6.2 (L92/L94 LTZ, 2008–14);
  the earlier finding that it never had one was wrong.
- TRN-TAHOE/SUBURBAN/YUKON/ESCALADE K2XX: kept `10AT` (10L80 standard on 2018 Tahoe RST /
  Yukon Denali / Escalade). TRN-SILVERADO/SIERRA T1XX: kept `8AT` (2019 Silverado 1500:
  6L80 + 8L90 + 10L80).
- TRN-TRAX-2ND-GEN-VSS-F: `CVT; 9AT` → `6AT` (2024+ Trax is 6-speed automatic only; the CVT/9AT
  belong to TrailBlazer 2nd / Encore GX).
- TRN-CATERA-1ST-GEN: `5AT` → `4AT` (4-speed GM 4L30-E).
- TRN-SPARK-1ST-GEN-US-M400: added `4AT` (2013–15; CVT from 2014). TRN-VERANO-1ST-GEN-DELTA-II:
  added `6MT` (2.0T, 2013+).
- ENG-SILVERADO-4TH-GEN-T1XX and ENG-SIERRA-4TH-GEN-T1XX: removed an erroneous GMT400
  Sierra/Silverado donor (copy-paste error); narrowed to each other only.
- TRN-YUKON-1ST-GEN-GMT400: removed Chevrolet Blazer 1st/2nd gen (S-10) donors — wrong platform;
  donors now [Tahoe 1st, Suburban 8th].
- ENG-GRAND-AM-4TH-GEN: the `3.4 V6` was CONFIRMED (LA1, GT, from 1996) — the plan to change it
  to 3.3 was cancelled; instead the 3.4 was split out with Alero + Grand Am 5th gen as donors.
- G8 three-way split: 3.6 V6 is the LY7 (port-injected, 2008–09; donors CTS 1st + SRX 1st), NOT the
  Camaro 5th gen's LLT/LFX (DI, 2010+); 6.2 V8 is the LS3 (donor Camaro 5th); 6.0 V8 is the L76
  (donor-less, uncertain — PPV's L77 is a different RPO).
- ENG-ENVISION-2ND-GEN and ENG-XT4-1ST-GEN: donors changed from Equinox 3rd/Terrain 2nd to each
  other (LSY only; M3H 9-speed shared). Same for TRN-ENVISION-2ND-GEN and TRN-XT4-1ST-GEN.
- ENG-CAPRICE-PPV-1ST-GEN-WM: split 6.0 V8 L77 (donor-less flip) + 3.6 V6 LFX (donors Impala 9th /
  LaCrosse 2nd / XTS, flip). PPV kept the L77 through 2017; LS3 went to the SS and the WN Caprice.
- TRN-CORVETTE-C6: split 6MT/4AT (donor-less flip; no 7MT — 7MT arrived with C7) + 6AT (donor XLR,
  UNCERTAIN — 6L80 MYC, not yet confirmed from a second source).
- Aurora TRN edits belong in the PSO file (Oldsmobile), not BGC — moved there during the BGC run
  (TRN-AURORA-1ST-GEN narrowed to [Seville 5th], TRN-AURORA-2ND-GEN narrowed to [DeVille 9th];
  both 4T80E, both flipped).
- TRN-XLR-1ST-GEN-Y-BODY: split 5AT (donor-less, UNCERTAIN — 5L50-E; Corvette C6 removed as a donor,
  it has no 5AT) + 6AT (donor Corvette C6, UNCERTAIN — Corvette C6 6AT split is itself uncertain).
- TRN-RIVIERA-8TH-GEN: donors replaced — Eldorado 11th + Aurora (both 4T80E) were WRONG for the
  Riviera's 4T65E; now [LeSabre 8th, Park Ave 2nd, Bonneville 10th], flipped, with a note about
  the 1995 4T60E + SC 4T65E-HD.
- ENG-LACROSSE-1ST-GEN: three-way split — 3.8 V6 L26 (donor Grand Prix 7th, flip), 3.6 V6 LY7
  (donors Lambda cars, flip), 5.3 V8 LS4 Super (donors Impala 8th / Monte Carlo 6th / Grand Prix 7th, flip).
- ENG-REGAL-3RD-GEN 3.8 split stays UNCERTAIN: the Regal 3.8 is the Series I LN3/L27, but the
  donors' entries lump Series I + Series II (L36) — RPOs do not match exactly.
- ENG-GRAND-PRIX-7TH-GEN 3.8 SC split stays UNCERTAIN: GTP is the L32 (2004–05); donors' entries
  lump L67 + L32.

### Left uncertain in the ENG/TRN pass

Northstar engine entries (blanket rule — LD8 vs L37 variants differ); Malibu 7th/9th, Regal 5th/6th,
LaCrosse 2nd/3rd, Impala 9th/XTS (share 3.6 only), CTS 1st/2nd/3rd, ATS, CT4/CT5 2.7/3.0TT/6.2SC
splits, CT6 TRN (8AT/10AT — 10AT pairing needs a confirming source), Envision 1st 2.0T (LTG vs
donors' LTG/LSY lump), Envista 1.5T / XT5/XT6 2.0T (China-only LSY), Equinox/Terrain 3rd 2.0T lump
(flipped as-is with the lump noted), Vibe 2nd gen ENG/TRN (not yet confirmed from a second source),
City Express ENG/TRN (Nissan NV200, no GM donor, no second source), Vue 1st-gen TRN (Vue's 5AT is
the Honda 5AT; Equinox/Torrent's is the Aisin AF33 — different boxes), Malibu 7th/9th TRN,
Cruze 2nd TRN, Camaro 6th TRN, XLR TRN splits, ELR ENG/TRN (Volt powertrain link noted as a lead,
no second source consulted for the ELR specifically), STS/DTS/XLR/SRX 1st Northstar engines.

Key RPO distinctions applied: 4T65E-HD (MN7) ≠ 4T65E; 4T80E is Northstar-only. 5L40-E (5AT) vs
6L50/6L80/6L90 (6AT) vs 8L45/8L90 (8AT) vs 9T50 (M3H, XT4/Envision) vs 9T65 (Blazer/Acadia/XT5/XT6)
vs 10L80 (10AT). 6T70 vs 6T75 (Lambda) vs 6T40. VT40 CVT vs VTi CVT. LSY vs LTG. L26 (Series III
3800) vs L36 (Series II) vs L27/LN3 (Series I). L67 (SC 3800) vs L32 (SC Series III). LS4 (5.3
W-body) vs L76 (G8 GT 6.0) vs L77 (PPV 6.0) vs LS3 (6.2). LY7 (3.6 port-injected) vs LLT/LFX/LGX
(3.6 DI). LA1 (3.4) vs LG8/L82 (3.1) vs LQ1 (3.4 DOHC). LFX (3.6) vs LF3 (3.6TT) vs LGW (3.0TT)
vs LTA (4.2TT).

## Brake pass — COMPLETE (this session)

**+26 verified** (25 flips + 1 new verified split entry), +1 entry, Brake bolt-on uncertain
319 → 294. Edits via `/tmp/gm-edit.js` with a new `notes.full` option (the engine's ENG/TRN note
surgery does not match Brake phrasing — Brake notes say "Platform twins that may share this part",
not "Donors that may share this part"). Dry-run reviewed, then `--write`, `node --check` passed on
all three files, recount done, header count lines updated.

### The W-body / H-body / G-body / U-body front-rotor families (the headline finding)

The "W-body 303mm front rotor family" lead that sat in 10 entries is **wrong for every one of
those cars**. The 303mm rotor belongs only to the Impala 7th/8th gen, Monte Carlo 6th gen,
Lucerne and DTS. The real families, each confirmed by 2+ independent catalogue sources:

- **267mm (10.5 in) — 1988 to early-1995 W-body.** Lumina 1st gen, Regal 3rd gen (1990–early-95),
  Grand Prix 5th gen (1990–early-95), Cutlass Supreme (1990–early-95). Sources: w-body.com
  (10.5 in for 1988 to early-95, upgrade to 11.25 in was standard on late-95+), Power Stop KOE1499,
  Detroit Axle R.5566x2, TRQ BRA75898, EBC RK7074.
- **286mm (11.25 in) — late-1995 to 2001 W-body.** Lumina 2nd gen, Monte Carlo 5th gen, Regal 3rd
  gen (late-95–96), Grand Prix 5th gen (late-95–96), Cutlass Supreme (late-95–97). The W-body front
  brakes changed **mid-1995** (new knuckle/strut, GM rotor #18021389) — the 1995 model year is
  split, early-build cars have the 267mm rotor. Sources: Centric 120.62054 / 121.62054,
  DuraGo BR55013, Power Stop AR8254 / KOE15125DK / CRK5454, Raybestos 580450R, AC Delco 18A712A,
  SP Performance 55-013 (285.3mm), w-body.com.
- **278mm (10.94 in) — 1997+ W-body (Century/Regal/Grand Prix), H-body, G-body, U-body pre-2005,
  Intrigue, F-body 1993–97.** Century 6th gen, Regal 4th gen, Grand Prix 6th gen, Intrigue,
  LeSabre 7th/8th gen, Bonneville 9th gen + 10th gen base, Eighty Eight 10th gen, Park Avenue
  1st gen, Venture, Montana 1st gen, Silhouette 2nd gen. Sources: Power Stop AR8250 / AR8250EVC,
  A-Premium APBRR135 / APBRS055, Autopart Premium, TRQ BRA74771 / BRA77190, EBC (FMSI D369),
  R1 RNC631-52011, Callahan EBYK015067, Detroit Axle.
- **297mm (11.69 in) — LaCrosse 1st gen / Grand Prix 7th gen + 2005 CSV minivans.** LaCrosse 1st
  gen (including Super), Grand Prix 7th gen (including GXP), Uplander, Montana SV6, Terraza, Relay.
  Sources: Brembo 09.B532.11, Power Stop KOE1589, A-Premium APBRPS958, Autopart Premium, TRQ
  BRA13686 / BRA13991 / BRA24917, Detroit Axle 10PR2300068, Raybestos 580188FZN, Stoptech 121.62073,
  EBC, DuraGo BR55087-01. Rear rotor for LaCrosse 1st / Grand Prix 7th is **270mm (10.63 in)**.
- **303mm (11.93 in) — Impala 7th/8th gen, Monte Carlo 6th gen, Lucerne, DTS.** Already verified in
  pass 1 for Impala 7th/8th, Monte Carlo 6th and Lucerne; DTS flipped in this pass. Sources: TRQ,
  AC Delco 18A2322/18A2322A, Brembo 09.B535.11, PHILTOP 12162098, Detroit Axle R-55126, A-Premium.
- **323mm (12.71 in) — Bonneville GXP performance brake.** Shared with the STS (performance brakes)
  and CTS (sport package). Sources: Power Stop K1431 (322.8mm front / 297mm rear), SP Performance
  55-105, A-Premium APBRPR1501 (12.72 in), AllRotors BR55105 (OE 89047762).

### Flipped in the brake pass (25 entries + 1 insert)

| Entry | Rotor | Notes |
|---|---|---|
| BRK-F-LUMINA-1ST-GEN (chev) | 267mm | Donors unchanged; 1995–96 donors share only for 1990–early-95 cars |
| BRK-F-LUMINA-2ND-GEN (chev) | 286mm | Donors corrected to the 286mm family (was Century/Regal 4th/Grand Prix 6th) |
| BRK-F-MONTE-CARLO-5TH-GEN (chev) | 286mm | Donors corrected (Lumina 1st gen removed — 267mm) |
| BRK-F-VENTURE-1ST-GEN-U-BODY (chev) | 278mm | Montana SV6 + Terraza removed as donors (297mm CSV vans) |
| BRK-F-UPLANDER-1ST-GEN-U-BODY (chev) | 297mm | Montana 1st gen removed as donor (278mm old body) |
| BRK-F-CENTURY-6TH-GEN-W-BODY (BGC) | 278mm | Impala 7th removed as donor (303mm); Grand Prix 6th added |
| BRK-F-REGAL-4TH-GEN-W-BODY (BGC) | 278mm | Impala 7th removed as donor; Century 6th added |
| BRK-F-LACROSSE-1ST-GEN-W-BODY (BGC) | 297mm | Impala 8th removed as donor (303mm); Grand Prix 7th is the donor |
| BRK-R-LACROSSE-1ST-GEN-W-BODY (BGC) | 270mm rear | Impala 8th removed (rear 278mm); Super rear unconfirmed, noted |
| BRK-F-DTS-1ST-GEN-G-BODY (BGC) | 303mm | DeVille 9th removed as donor (not in the 303mm fitment); Impala 8th added |
| BRK-F-LESABRE-7TH-GEN-H-BODY (BGC) | 278mm | Donors unchanged |
| BRK-F-LESABRE-8TH-GEN-G-BODY (BGC) | 278mm | Wrong single-source 303mm lead removed; GXP exception noted |
| BRK-F-PARK-AVENUE-1ST-GEN-C-BODY (BGC) | 278mm | Donors unchanged |
| BRK-F-TERRAZA-1ST-GEN-U-BODY (BGC) | 297mm | Montana 1st gen removed as donor (278mm) |
| BRK-F-GRAND-PRIX-6TH-GEN (PSO) | 278mm | Impala 7th removed as donor; Century 6th added |
| BRK-F-GRAND-PRIX-7TH-GEN (PSO) | 297mm | Impala 8th removed as donor; includes GXP (same 297mm rotor) |
| BRK-R-GRAND-PRIX-7TH-GEN (PSO) | 270mm rear | Impala 8th removed; GXP rear unconfirmed, noted |
| BRK-F-BONNEVILLE-9TH-GEN-H-BODY (PSO) | 278mm | Wrong 303mm lead removed (it also cited the wrong generation, 2000–2005) |
| BRK-F-BONNEVILLE-10TH-GEN-G-BODY (PSO) | 278mm base | Park Avenue 2nd removed as donor (unconfirmed); GXP split out |
| BRK-F-BONNEVILLE-10TH-GEN-G-BODY-GXP (PSO, NEW) | 323mm | New split entry; donors STS 1st gen + CTS 1st gen (performance brakes) |
| BRK-F-EIGHTY-EIGHT-10TH-GEN-H-BODY (PSO) | 278mm | Donors unchanged |
| BRK-F-INTRIGUE-1ST-GEN (PSO) | 278mm | Impala 7th + Monte Carlo 6th removed as donors; wrong 303mm lead removed |
| BRK-F-MONTANA-1ST-GEN-U-BODY (PSO) | 278mm | Donors unchanged; SV6 is a different van (297mm) |
| BRK-F-MONTANA-SV6-1ST-GEN-U-BODY (PSO) | 297mm | Donors unchanged (CSV family) |
| BRK-F-SILHOUETTE-2ND-GEN-U-BODY (PSO) | 278mm | Donors unchanged |
| BRK-F-RELAY-1ST-GEN-U-BODY (PSO) | 297mm | Montana 1st gen removed as donor (278mm) |

### Corrections to already-verified (pass 1) entries — donors were wrong

- BRK-F-IMPALA-7TH-GEN: removed Buick Century 6th gen as a donor (278mm, not 303mm). Stays verified.
- BRK-F-MONTE-CARLO-6TH-GEN: removed Pontiac Grand Prix 7th gen as a donor (297mm, not 303mm).
  Stays verified.
- BRK-F-IMPALA-8TH-GEN: removed Buick LaCrosse 1st gen + Pontiac Grand Prix 7th gen as donors
  (both 297mm); replaced with Buick Lucerne + Cadillac DTS (both 303mm, same rotor part family
  per PHILTOP 12162098 / Brembo 09.B535.11 / AC Delco 18A2322). Stays verified at 303mm.
- BRK-F-LUCERNE-1ST-GEN-G-BODY: added Chevrolet Impala 8th gen as a donor (shares the 303mm rotor).
  Stays verified.

### Note corrections only (stay uncertain)

- BRK-F-REGAL-3RD-GEN-W-BODY, BRK-F-GRAND-PRIX-5TH-GEN, BRK-F-CUTLASS-SUPREME-W-BODY-TAIL-ONLY:
  the wrong 303mm lead is removed and replaced with the real split — 267mm for 1990 to early-1995
  cars, 286mm for late-1995 onward. They stay uncertain because the rotor size splits within the
  generation; verify by build date / VIN.

### Resolved conflicts (brake pass)

- The 1995 Lumina / 1997 Monte Carlo LS 267mm listings (Power Stop KOE15124DK, Detroit Axle
  R.5566x2, EBC RK7074, Dynamic Friction 631-47019L) are the **early-build 1995** cars, not a
  trim split — w-body.com and the Facebook Lumina group both confirm the mid-1995 change
  (early-95 = 267mm, late-95+ = 286mm, new knuckle/strut).
- The 1994 Cutlass Supreme 286mm listing (Reibung) conflicts with w-body.com (change was mid-1995);
  treated as 267mm (pre-change) with the conflict noted in the report, not the entry.
- TRQ BRA13686 "does not fit GXP" vs 6+ sources showing the Grand Prix GXP uses the 297mm rotor
  (Brembo 09.B532.11, Raybestos 580188FZN, Stoptech 121.62073, EBC, DuraGo, Bendix — all list GXP
  and Super): the TRQ exclusion is a kit (pads/calipers) quirk, not a rotor difference. The GXP
  and Super share the 297mm front rotor with the base cars.
- The 2005 Pontiac brochure claims the Bonneville GXP front rotors are 14 in; four catalogues say
  323mm (12.71 in) — catalogues trusted, brochure not cited in the entry.
- An Instagram post claiming "GM used the same brake setup from 2000-2005 across Monte Carlos,
  Impalas, and Grand Prix models" is wrong for the Grand Prix (6th gen = 278mm, 7th gen = 297mm);
  catalogue evidence prevails.
- The Impala 7th gen and Impala 8th gen both use a 303mm front rotor but the catalogues do not show
  them sharing the same rotor part number (PHILTOP 12162098 / Brembo 09.B535.11 cover 2006–2013
  only); the Impala 8th gen is therefore NOT listed as a donor on the Impala 7th gen entry, and
  the notes flag the interchange as unconfirmed.

### Caveats on the CSV minivan flips

The 297mm rotor for the Uplander / Montana SV6 / Terraza / Relay is confirmed for the **2005**
model year by three sources (Brembo 09.B532.11, Stoptech 121.62073, DuraGo BR55087-01). The
2006–2009 (Uplander / Montana SV6) and 2006–2007 (Terraza / Relay) cars are the same CSV platform
with no brake change; the entries say so explicitly and still ask for a VIN check. The "2005
Pontiac Montana" in those fitments is read as the Montana SV6 (grouped with the other 2005 CSVs),
not the old-body Montana 1st gen (which is the 278mm car in the Power Stop AR8250 fitment).

## Reconciliation string fixes — reported separately

Vehicle-spec pass landed for GM + extras (commits 638439f, b51078d, dd99974, b3a3035, c02b9ad).
All fixes below were applied via `/tmp/fix-reconciliation.js` (every replacement count asserted
in-script), `node --check` passed on all 4 touched files, post-fix recount done. No commit/push.

- **mercury-parts.js**: Villager 2nd gen `(V42)` → `V41`, ×26. Sable 3rd gen `(DN5) 1996-1999` →
  `(DN101)`, ×27. Ford Taurus 3rd gen `(DN5)` → `(DN101)`, ×12 (ford-vehicles.js line 43 confirms
  DN101; also Wikipedia: 1986–1995 Taurus DN5, 1996–1999 DN101). TRN-SABLE-02 deleted (1 entry) —
  the "5MT manual gearbox (Sable)" fitment was false: Sable never offered a manual in any
  incarnation (Wikipedia Ford Taurus + Mercury Sable, ford-taurus.org, motorgrail, supermotors all
  agree); the Taurus MT-5 5-speed (2.5 HSC, 1986–88) is real but Taurus-only and does not belong
  in the Mercury file. Other 5MT entries in mercury (Cougar, Milan, Mystique, Tracer) are
  legitimate and untouched. 12 `V42` occurrences remain, all inside partCodes
  (e.g. `BRK-F-VILLAGER-2ND-GEN-V42`) — deliberately left as stable keys.
- **chevrolet-parts.js**: Aura `1st gen 2007-2009` → `2007-2010`, ×19; bare `Aura 2007-2009` →
  `2007-2010`, ×2 (both in KYB SR4094 fitment quotes in verified front-strut notes). Malibu 7th-gen
  `2.0 Turbo` removed, ×5 strings in 4 entries (ENG/ELC/CLG/EXH; partName + notes now
  `2.4; 3.6 V6; 2.4 Hybrid`). Corvette C6 `7MT` → `4AT`, ×2 strings in TRN-CORVETTE-C6 (now
  `6MT; 4AT; 6AT`) + correction annotation in notes (2005 C6 automatic was the 4L65-E 4-speed;
  6L80 6-speed from 2006; 7MT arrived with C7 — confirmed by Vette Vues, Nexa, CorvetteForum,
  TunerStore, Village Vettes). Envista years ×23 (donor refs in Trax 2nd / TrailBlazer 2nd entries).
- **pontiac-saturn-oldsmobile-parts.js**: Aura `1st gen 2007-2009` → `2010`, ×51; bare
  `Aura 2007-2009` → `2010`, ×2; Sky `1st gen 2007-2009` → `2010`, ×52. Aura/Sky to 2010
  corroborated by JDPower, Simple Wikipedia Saturn Corporation (Sky 2007–2010, Aura 2007–2010),
  saturnautosalvage, ForCar.
- **buick-gmc-cadillac-parts.js**: Envision `1st gen 2016-2020` → `2014-2023`, ×36. Envista
  `1st gen (VSS-F) 2024-2026` → `2023-2026`, ×36. Envision ENG added `1.5 Turbo (China only)`
  (partName + notes, with correction annotation citing GM Authority / Wikipedia Buick Envision —
  Envision 20T, 1.5L SIDI turbo + 7-speed DCT from Apr 2015; no donor in file shares it). Envision
  TRN added `7DCT (China 1.5T only)` + annotation. Envision ELC/CLG/EXH engine lists ×3 updated to
  `(2.5; 2.0 Turbo; 1.5 Turbo — China only)`. Envista ENG added `1.5 Turbo (China only)` +
  annotation (China Envista 1.5T LYX + CVT from Aug 2022 — MotorAuthority / GM Authority /
  Wikipedia Buick Envista; no donor shares it). Envista TRN added `CVT (China 1.5T only)` +
  annotation. Envista ELC/CLG/EXH lists ×3 updated.
- **No fix needed (verified, report these)**: Camaro `Z/28` — 3 refs, all 5th-gen, CORRECT (2014–2015
  Z/28 had carbon-ceramic brakes; no 6th-gen Z/28 refs exist anywhere). Malibu 8th-gen `Premier` —
  0 occurrences in all files (parts files never had it; Premier arrived with the 9th gen). GMT325 —
  0 refs in all 4 files (Blazer/Jimmy GMT325→GMT330 clean). Colorado/Canyon 3rd-gen `extended cab` —
  0 refs. LaCrosse 3rd gen already `2017-2023` everywhere (24 BGC + 12 chev).
- Post-reconciliation recount (Node): chev 1,069/230/839/4 (unchanged), BGC 1,186/192/994/4
  (unchanged), PSO 622/81/541/4 (unchanged), mercury 310/40/270/5 (was 311/40/271/5 — TRN-SABLE-02
  deleted; Transmission bolt-on uncertain 19→18). Mercury header counts line updated (was stale:
  309/2/302; now 310 entries, 40 verified, 265 bolt-on uncertain, 5 swaps; per-category Engine 38,
  Transmission 18, Brake 44, Suspension 42, Body 42, Interior 21, Electrical 42, Cooling 21,
  Exhaust 21, Wheels 21). GM files' header counts lines unchanged (counts unchanged).

## Still uncertain — what this run did NOT cover

- **Suspension rears (419 bolt-on uncertain)**: Delta, Epsilon, Theta, GMT360 rear part numbers;
  GMT900 front shock Bilstein 24-317825 (single source only — no second source found in this pass);
  Ion front strut (single-source lead; Ray's 2005 Ion 2 front strut differs from Cobalt/G5/HHR and
  the Ion stays removed as a front donor — do not re-add without part-number proof).
- **Brakes for unresearched models**: 3rd-gen Camaro/Firebird, Trax/Encore/Envision, Acadia/Enclave
  2nd/3rd gen, XT4/XT5/XT6, SRX, CT4, Colorado 3rd gen, Equinox 4th gen, Terrain 3rd gen,
  Traverse 3rd gen, plus the 2500-SUV brake split candidate. Also: DeVille 9th gen / Seville 5th gen
  front brakes (sizes unconfirmed — DeVille 9th is NOT the 303mm part, Eldorado 11th / Riviera 8th /
  Aurora 1st/2nd span the AR8250 fitment only for 1992–96), Park Avenue 2nd gen front brake
  (278mm not confirmed from a second source), Lumina APV / Silhouette 1st gen (1992–1996 = 278mm
  per AR8250; 1990–1991 unconfirmed), Grand Prix GXP rear + LaCrosse Super rear (sizes unconfirmed;
  Bonneville GXP rear = 297mm confirmed but not yet split into the rear entries), STS/CTS 1st gen
  front brakes (span base + 323mm performance sizes, not split).
- **Cooling / Exhaust / Electrical twins (B7)**: not covered in this pass — flip only for true twins
  with a catalogue fitment source confirming the shared part; none was established here.
- **Body / Interior**: left uncertain by design — no part-number proof that twin panels/interiors
  interchange.
- **Northstar engines**: blanket rule, left uncertain (LD8 vs L37 variants differ).

## Flags and disputes left open (for the parent / other workers)

- ford-parts.js: Taurus DN5→DN101 (45 refs) — Ford worker's file, not mine.
- ENG-SABLE-01 (mercury-parts.js) is missing the 3.8 V6 Sable engine — the vehicle file lists
  Sable 1st gen engines `["3.0 V6", "3.8 V6"]` but the parts entry lists only `3.0 V6`.
- LaCrosse 3rd-gen rear brake lead note misattributes Wagner BD180390E (covers 2010–2017 = 2nd gen)
  to the 3rd-gen entry.
- Vehicle-file flags: gm-vehicles.js Cavalier 3rd gen omits the 1995 2.3 Quad 4 and 3AT (added to
  the parts entries anyway); Grand Am 4th gen 3.3 V6 (1992–93 GT) is missing from the vehicle file
  (Achieva lists it).
- City Express ENG/TRN left unverified (no second source consulted); Vibe 2nd gen ENG/TRN not yet
  confirmed; CT6 TRN 10AT pairing needs a confirming source.
- The 12-line difference between /tmp/gm-eng-trn2.txt (476) and /tmp/gm-eng-trn.txt (464) was not diffed.
- 1994 Cutlass Supreme rotor: Reibung lists 286mm for 1994, w-body.com says the change was
  mid-1995 — treated as 267mm here; a 1994 build-date check would settle it.

## Validation

- `node --check` passed on chevrolet-parts.js, buick-gmc-cadillac-parts.js,
  pontiac-saturn-oldsmobile-parts.js after every write.
- Counts are deterministic Node counts (arrays loaded by direct eval; verified = boltOn true AND
  uncertain false; both `partName:` and `"partName":` styles counted).
- Edit engine `/tmp/gm-edit.js` (with the new `notes.full` option for Brake entries) asserted every
  partCode exists exactly once and every expected donor list matched before writing; dry runs were
  reviewed before `--write`.
- Header count lines (line 46 of each file) updated to the final counts.
- No commit, no push. Git status shows only my three files modified among GM parts files; other
  workers' files are also modified in the repo — not touched.
