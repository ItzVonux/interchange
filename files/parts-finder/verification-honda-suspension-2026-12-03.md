# Honda suspension verification — 2026-12-03

Verification worker, item 1 (suspension). Scope: every bolt-on but uncertain
(`boltOn: true`, `uncertain: true`) **Suspension** entry in the 9 Honda files.
Method: shared OEM/aftermarket part numbers (KYB/Monroe/Moog/Honda OE strut,
shock, spring and control-arm numbers, catalogue cross-references). An entry was
flipped to verified ONLY when 2+ independent public sources agreed. No dealer EPC
access; public sources only. Nothing invented; unprovable entries stay uncertain
with a VIN/part-number note.

## Counts (recount-verified from the files, not estimates)

Baseline re-parsed from HEAD before editing (parser: brace-matching extractor +
bare-key normalisation, both `partName:` and `"partName":` styles,
`"boltOn":true` counted):

| | Before | After | Delta |
|---|---|---|---|
| Suspension entries total | 214 | 238 | +24 |
| Bolt-on uncertain | 141 | 127 | −14 |
| Bolt-on verified | 62 | 100 | **+38** |
| Swaps / non-bolt-on | 11 | 11 | 0 |

Per-file uncertain (before → after): civic-integra-brakes-suspension 11 → 11;
accord-tsx-tl 42 → 37; pilot-mdx-odyssey 28 → 22; crv-hrv-element 31 → 24;
fit-jazz 15 → 19; s2000-nsx 9 → 9; kei 5 → 5.
(Fit went UP because 4 lumped entries were split into 8 single-generation
entries, all still uncertain.)

Note on the baseline: an earlier session count read 211 total / 140 uncertain /
60 verified. Re-parsing from HEAD gives 214 / 141 / 62. The 3-entry difference
is parser coverage in the earlier count, not file changes: it missed
`SUS-STRUT-F-CRV1` (uncertain) and the two already-verified Element SC entries
(`SUS-STRUT-F-ELEMENT-SC`, `SUS-SHOCK-R-ELEMENT-SC`).

## Flipped to verified: 38 entries

### Civic / Integra (10)
- `REAR-STRUT-EP3` (2003–2005) — KYB Excel-G **341362** rear shock (Precision
  Auto Outlet, PartsGeek). 2002 split out as `REAR-STRUT-EP3-2002` (uncertain:
  341362 confirmed 2003–2005 only). Note flags the conflict: some retailers list
  KYB 331011 for this position.
- `FRONT-STRUT-FA-SEDAN` — KYB **339035/339036** (PartsGeek, 1A Auto, Summit,
  Go-Parts).
- `FRONT-STRUT-FA-SI` (Si coupe/sedan, MUGEN Si, DX coupe) — KYB **339255/339256**
  (TireRack, Jegs, AutoPartsPrime, Summit).
- `FRONT-STRUT-FA-COUPE` (EX/LX) — KYB **339206/339207** (BuyAutoParts,
  Garage99, Mudify, PartsGeek, Summit); Strut-Plus SR4629 also listed.
- `REAR-STRUT-FA-SEDAN` — KYB **343460** (Redline360, PartsGeek, VividRacing,
  AutoPartsPrime, Summit); also listed for Acura CSX.
- `REAR-STRUT-FA-SI` — KYB **348023** (Summit, Raptor Racing, fast-autos).
- `FRONT-STRUT-FB-SEDAN` — KYB **339277/339278** (CarID, AutoPartsPrime,
  AutoBarn, JDMuscle, FR Sport, SBX; OE 51611TR0A03/51621TR0A03).
- `FRONT-STRUT-FB-COUPE` — KYB **339279/339280** (Mudify, JDMuscle, CarID, Jegs,
  AutoZone, Throtl; OE 51621TR0E04).
- `REAR-STRUT-FB-SEDAN` — KYB **348085** (ShockSurplus, PartsGeek, ABS Auto).
- `REAR-STRUT-FB-COUPE` — KYB **348066** (AutoBarn, Humble Performance, JDMuscle,
  GoTurbo, Peters, SBX, Raptor; OE 52610TR2A03/52610TR7A02/52610TS8A03/52610TS9A02).

### Accord / TSX / TL (11)
- `FRONT-STRUT-CB` — KYB **341117/341118** (O'Reilly, Summit, Jegs, Go-Parts,
  AutoPartsPrime, CarParts.com). Donor added: Acura CL 1st gen 1997–1999.
- `FRONT-STRUT-CD` — KYB **341497/341498** (ShockSurplus, O'Reilly, Summit,
  Jegs, TireRack, Go-Parts, Wheelflip). Ascot Innova moved here (see corrections).
- `REAR-STRUT-CB` — KYB **341119** (same sources as CB front).
- `REAR-STRUT-CD` — KYB **341490** (same sources as CD front).
- `FRONT-LCA-CM-CL9` — Moog **RK640289/RK640290** (Summit, Jegs, Arnold Motor
  Supply, moog-suspension-parts.com, suspension.com; OE 51350SDAA01/A02,
  51350SDBA00/A10, Acura 51350SDBA10).
- `FRONT-STRUT-CP-24` (Accord 8th-gen 2.4L + Inspire CP3) — KYB Strut-Plus
  **SR4189/SR4190** (AutoPartsPrime, 1A Auto, PartsGeek, Summit, NAPA).
- `FRONT-STRUT-CP-V6` (Accord 8th-gen V6 3.5L) — KYB Strut-Plus **SR4187/SR4188**
  (Jegs, AutoZone).
- `FRONT-STRUT-CU2` (TSX 2nd gen) — KYB Strut-Plus **SR4764/SR4765**, bare strut
  **340047/340048** (PartsGeek, Jegs, JDMuscle, Elite Performance, Skidbillies,
  FR Sport).
- `FRONT-STRUT-UA8-UA9` (TL 4th gen FWD + SH-AWD, merged) — KYB **340054/340055**
  front, **340049** rear (ShockSurplus, AutoZone, O'Reilly, Jegs, AutoPartsPrime).
- `FRONT-STRUT-CR-V6` — KYB Strut-Plus **SR4237/SR4238** (HPT Autosport, CarID,
  PartsGeek, AutoZone). Donor added: TLX 1st-gen V6 3.5L.
- `FRONT-STRUT-UB1-V6` (TLX 1st-gen V6) — KYB Strut-Plus **SR4237/SR4238** (same
  sources). Donor: Accord 9th-gen V6.

### Pilot / MDX / Odyssey (7)
- `SUS-STRUT-RL3-LATE` (Odyssey 2008–2010) — Monroe Quick-Strut **172541/172542**
  (PartCatalog, BuyAutoParts, RealTruck, Suspension.com, CARiD, O'Reilly); KYB
  Strut-Plus SR4499 cross-ref, bare strut KYB 339263/339264.
- `SUS-STRUT-MDX2` — KYB **339037/339038**, assembly SR4382/SR4383 (Jegs,
  AutoPartsPrime, PartsGeek, JDMuscle, FR Sport, PartsHawk; OE 51605STXA03/05).
  Donor added: ZDX 1st gen 2010–2013. ADS excluded.
- `SUS-SHOCK-MDX2` — KYB **349025** (Jegs, PartsGeek, BlackOps, KSeriesParts,
  FR Sport, ShockSurplus, Go-Parts, FindItParts, AutoZone, SBX; OE 52610STXA02/04).
  Donor added: ZDX 1st gen. ADS excluded.
- `SUS-STRUT-Y6` (Pilot Gen 3, bare strut) — KYB **3347506/3347507** (KYB, Summit,
  PartsGeek). Donors corrected: Passport out, MDX Gen 3 in, Ridgeline kept.
  Assembly/springs remain trim-specific — not verified as one shared part.
- `SUS-SHOCK-Y6` (Pilot Gen 3) — KYB **3410134** (BlackOps, JDMuscle,
  ShockAbsorbers.ca, SpeedFactor, PartsGeek, Summit). Donors corrected:
  Passport + Ridgeline out, MDX Gen 3 in.
- `SUS-STRUT-MDX3` (bare strut) — KYB **3347506/3347507** (Summit, PartsGeek).
  Donors added: Pilot Gen 3, Ridgeline Gen 2.
- `SUS-SHOCK-MDX3` — KYB **3410134** (BlackOps, JDMuscle, ShockAbsorbers.ca,
  Summit, PartsGeek). Donor added: Pilot Gen 3.

### CR-V / HR-V / Element (10)
- `SUS-STRUT-F-CRV2` — KYB **331048/331049** (AutoZone, O'Reilly, BuyAutoParts,
  ShockSurplus; OE 51605S9AA22/S9AG22/S9ET12 cover 2002–2004 and 2005–2006).
- `SUS-SHOCK-R-CRV2` — KYB **341463** (KYB catalogue listing; OE 52610SKNG01/
  52611SKNG01/52611S9AA12/S9AG04/S9ET12; PartsGeek confirms KYB rear-shock
  fitment 2002–2006).
- `SUS-STRUT-F-ELEMENT-EARLY` (2003–2006) — KYB **331046/331047** (FindItParts,
  BuyBrakes, AutoPartsPrime, ShockSurplus, O'Reilly; OE 51605SCVA04).
- `SUS-SHOCK-R-ELEMENT` (2003–2011 DX/EX/LX, non-SC) — KYB **344611**
  (ShockSurplus, AutoPartsPrime, Jegs, JDMuscle, PartsGeek, WheelFlip,
  LMPerformance; OE 52611SCVA02).
- `SUS-STRUT-F-CRV3` — KYB **339261/339262** (ShockSurplus, Jegs,
  AutoPartsPrime, PartsHawk, WheelFlip, JDMuscle, Go-Parts; OE Honda
  51605SWAA04/21, 51605SXSA01/02/21; Acura 51605STKA01/02/03). Donor added:
  Acura RDX 1st gen 2007–2012 (bare strut).
- `SUS-SHOCK-R-CRV3` — KYB **341492** (ShockSurplus, Summit, AutoZone,
  AutoPartsPrime, PartsHawk, 1A Auto, Go-Parts; OE 52611SWAA01/02/11).
  RDX is NOT listed for 341492 — no RDX rear donor.
- `SUS-STRUT-F-CRV4-EARLY` (2012–2014) — KYB **339365/339366** (ShockSurplus,
  AutoZone).
- `SUS-STRUT-F-CRV4-LATE` (2015–2016) — KYB **3340096/3340097** (Summit,
  AutoZone, O'Reilly).
- `SUS-SHOCK-R-CRV4` — KYB **340115** (Summit, AutoZone).
- `SUS-STRUT-F-CRV5-GAS` (2017–2022 non-Hybrid) — KYB **3350072/3350073** (Jegs,
  JDMuscle); assembly SR4790/SR4791 for 1.5L. Hybrid excluded.

## Splits: 20 operations + 1 merge (22 original entries → 46 new entries)

- Civic: `FRONT-STRUT-FA` → sedan / Si-DX-coupe / coupe-EX-LX (3 verified);
  `REAR-STRUT-FA` → sedan / Si-DX-coupe (verified) + coupe-EX/LX (uncertain,
  number not found); `FRONT-STRUT-FB` → sedan / coupe (verified) + ILX
  (uncertain, strut length differs); `REAR-STRUT-FB` → sedan / coupe (verified)
  + ILX (uncertain); `REAR-STRUT-EP3` → 2003–2005 (verified) + 2002 (uncertain);
  `FRONT-LCA-FC-FE` → FC / FE (both uncertain, explicitly not donors).
- Accord: `FRONT-STRUT-CB-CD` → CB / CD (both verified); `REAR-STRUT-CB-CD` →
  CB / CD (both verified); `FRONT-LCA-CM-CL9-UA6` → CM-CL9 (verified) + UA6
  (uncertain); `FRONT-STRUT-CP-CU2` → CP 2.4L / CP V6 / CU2 (all verified);
  `FRONT-STRUT-UB1` → V6 (verified) + 2.4L (uncertain); `FRONT-LCA-CV-CY` →
  CV / CY (both uncertain).
- Pilot/Odyssey: `SUS-STRUT-RL3` → 2005–2007 (uncertain, Monroe 172537 lead)
  + 2008–2010 (verified).
- CR-V/Element: `SUS-STRUT-F-ELEMENT` → 2003–2006 (verified) + 2007–2011
  (uncertain); `SUS-STRUT-F-CRV4` → 2012–2014 / 2015–2016 (both verified);
  `SUS-STRUT-F-CRV5` → non-Hybrid (verified) + Hybrid (uncertain).
- Fit: `SUS-ARM-F-GDGE` → GD / GE; `SUS-ARM-F-GKGR` → GK / GR;
  `SUS-SHOCK-R-GDGE` → GD / GE; `SUS-SWAY-F-GDGE` → GD / GE (all 8 uncertain;
  cross-generation sharing was never confirmed).

## Merge: 1

- `FRONT-STRUT-UA8-FWD` + `FRONT-STRUT-UA9-SHAWD` → `FRONT-STRUT-UA8-UA9`
  (verified). The FWD and SH-AWD TL share the same bare front strut
  (KYB 340054/340055); assemblies/springs still differ by drivetrain.

## Corrections (donor / cross-reference fixes)

1. **Ascot Innova moved CB → CD.** Ascot Innova 1992–1996 CB3/CB4 is a
   CD-platform car; it was listed under the CB (4th-gen) entry. Now under
   `FRONT-STRUT-CD`. Ascot 1st gen CB1–CB4 (1989–1993) stays with CB.
2. **Element ↔ CR-V Gen 2 struts/shocks are NOT shared.** CR-V Gen 2 front is
   KYB 331048/331049, Element front is KYB 331046/331047 (different extended
   lengths: 18.11 in vs 18.7 in); CR-V Gen 2 rear is KYB 341463, Element rear is
   KYB 344611. Cross-donors removed from all four entries
   (`SUS-STRUT-F-CRV2`, `SUS-SHOCK-R-CRV2`, `SUS-STRUT-F-ELEMENT`,
   `SUS-SHOCK-R-ELEMENT`). Only the strut mount is shared (KYB SM5403).
   The CR-V-rear-on-Element lift seen in forums needs a top-hat swap — a
   modification, not a direct bolt-on.
3. **Passport is NOT a Pilot Gen 3 strut donor.** KYB 3347506/3347507 is
   catalogued for MDX/Pilot/Ridgeline only; Passport removed from
   `SUS-STRUT-Y6`, MDX Gen 3 added. Passport + Ridgeline also removed from
   `SUS-SHOCK-Y6` (KYB 3410134 covers MDX + Pilot only); MDX Gen 3 added.
4. **MDX Gen 3 struts/shocks ARE shared with Pilot Gen 3.** The old notes on
   `SUS-STRUT-MDX3` / `SUS-SHOCK-MDX3` claimed "NOT bolt-on into a Pilot Gen 3"
   — wrong for the bare strut/shock (same KYB numbers 3347506/3347507 and
   3410134). Notes corrected; Pilot Gen 3 (+ Ridgeline for the strut) added
   as donors. Assemblies/springs remain trim-specific; ADS excluded.
5. **RDX added as a CR-V Gen 3 front donor** (KYB 339261/339262 fits 2007–2012
   RDX) — but NOT for the rear shock (341492 is CR-V only).
6. **TLX V6 ↔ Accord V6 front strut shared** (KYB SR4237/SR4238); each added
   as the other's donor.
7. **SR4777/SR4778 trap flagged on `FRONT-STRUT-CV`.** That number is the
   9th-gen Accord 2.4L/Hybrid assembly (already verified as `FRONT-STRUT-CR-24`),
   NOT the 10th-gen CV part — confirmed against RCA Garage / ThreePiece
   fitment data. CV front/rear struts stay uncertain; the note now warns
   against the wrong flip. Related lead: KYB SR4775/SR4776 is listed for
   "TLX or Accord" (AutoZone/NAPA) but the Accord years/trim are unpinned —
   recorded as an unconfirmed lead on `FRONT-STRUT-UB1-24`.
8. **Element SC excluded from the 344611 rear shock.** Some KYB fitment tables
   list 344611 for SC 2007–2010, but the SC has its own verified entry
   (`SUS-SHOCK-R-ELEMENT-SC`) stating SC shocks differ (factory-lowered). The
   conflict is recorded in the note; SC is not listed as sharing this part.

## Still uncertain: 127 entries, and why

- **Fit/Jazz (19, incl. 8 new split entries):** JDM cars; KYB Japan numbers are
  not in the US catalogues searched. Struts GD/GE/GK/GR, torsion beams, LCAs,
  rear shocks, sway bars — all need JDM part numbers or VIN checks.
- **Accord/TSX/TL (37):** CB/CD LCAs + sway bars; JP/EU 6th-gen struts; CM/UA6
  sway bars + LCA bushings; CP/CU2 LCA; UA8/UA9 sway bars (FWD 30/19mm vs
  SH-AWD 31/20mm differ); KB RL struts/LCA; CR rear strut + LCA; UB1 2.4L;
  UB1 rear; KC RLX; CV front/rear (KYB numbers unconfirmed); CY; UB5/UB7
  (incl. Type S); KA7/KA9 Legend/RL.
- **CR-V/HR-V/Element (24):** Gen 1 struts/shocks/LCA; Gen 2 LCAs, sway bar,
  trailing arm; Element 2007–2011 front strut; Gen 3 LCA; Gen 4 LCA; Gen 5
  rear shock + LCA + Hybrid front; Gen 6 all; HR-V RU/RV/RZ/GH1 all.
- **Pilot/MDX/Odyssey (22):** Gen 4 Pilot/MDX (too new); hubs (5, no
  Timken/Moog numbers sourced); tie rods; sway links/bars; RL5/RL6 arms;
  RA Odyssey; Passport strut/shock; Y6 LCA (no Moog number found).
- **Civic/Integra (11):** EG/EK/DC sway bars (trim-specific, no OE numbers
  sourced); DE5 hub bore still disputed (64.1mm in 5 sources vs 70.1mm in 1 —
  left untouched per Ray's decision); EP3 2002 rear; FA coupe-EX/LX rear;
  ILX front/rear; FC/FE LCAs.
- **S2000/NSX (9):** AP1/AP2 struts + sway bar, CR, NSX NA1/NA2, NC1
  MagneRide — OEM Showa, no shared aftermarket numbers readily available.
- **Kei (5):** N-Box JF1/JF3 struts/springs, Acty HA8 rear — JDM kei, no
  public cross-references found.

## Files changed (5)

- `honda-civic-integra-brakes-suspension.js`
- `honda-accord-tsx-tl-parts.js`
- `honda-pilot-mdx-odyssey-parts.js`
- `honda-crv-hrv-element-parts.js`
- `honda-fit-jazz-parts.js`

No other files touched. No wheel/brake/engine entries changed
(`WHEEL-FK8TR-20`, `WHEEL-FL5TR-19`, `WHEEL-DE5TS-19` untouched per Ray's
decision D8). `node --check` passes on all 5 edited files. All changed
entries are `category: "Suspension"` (verified in the diff).

## Verification performed

- `node --check` on all 5 edited files — pass.
- Deterministic recount (Python brace-matching parser, both `partName:` and
  `"partName":` styles): before 214 / 141 uncertain / 62 verified; after
  238 / 127 / 100. Deltas reconcile exactly with the edit plan (36 original
  entries touched: 13 flipped in place, 22 split/merged — 21 codes retired,
  1 code reused for the verified piece — and 1 note-only edit; 60 entries now
  occupy those spans: 38 verified + 21 uncertain + 1 note-only uncertain).
- Spot-checked the diff: UA8/UA9 merge, FA 3-way split, Y6 donor correction,
  Ascot Innova move, all 44 new partCodes present, all 21 removed lumped
  codes gone, zero `WHEEL-` lines in the diff.
