# Toyota safety-critical verification — PASS 2 (2026-12-03)

Brakes / Suspension / Wheels only, across all four Toyota files
(`toyota-cars-parts.js`, `toyota-suvs-parts.js`, `toyota-trucks-vans-parts.js`,
`lexus-parts.js`). Same method as Honda pass 1, Toyota pass 1, VW pass 1:
flip to verified **only when 2+ independent public sources agree** (OEM part
number, manufacturer data, forum consensus with part numbers, cross-checked
catalogues). No dealer EPC. Never invent a fitment or part number. Public
web sources only; research via search tools, no live-browser delegation.

## Headline numbers

| | Before pass 2 | After pass 2 | Change |
|---|---|---|---|
| Total entries (4 files) | 4,163 | 4,191 | +28 (splits) |
| Verified (all categories) | 430 | 484 | **+54** |
| In-scope verified (Brake/Susp/Wheels) | 306 | 360 | **+54** |
| In-scope uncertain | 243 | 217 | **−26** |

- **54 newly verified** = 39 flips in place + 15 new verified split entries.
- **~30 corrections** (wrong diameters, wrong patterns/bores, wrong lumped
  groupings split apart, two bad 2026-12-02 reverts corrected).
- New entries created by splits: 29 (15 verified, 14 uncertain). One duplicate
  created by a rename was caught and deleted (see below).

Per file:

| File | Total | Verified | In-scope verified | In-scope uncertain |
|---|---|---|---|---|
| toyota-cars-parts.js | 423 → 430 | 106 → 122 | 56 → 72 | 51 → 42 |
| toyota-suvs-parts.js | 2,831 → 2,832 | 87 → 99 | 81 → 93 | 54 → 43 |
| toyota-trucks-vans-parts.js | 372 → 380 | 78 → 88 | 43 → 53 | 56 → 54 |
| lexus-parts.js | 537 → 549 | 159 → 175 | 126 → 142 | 82 → 78 |

Validation: all four files pass `node --check`. **0 duplicate partCodes**
within any file (engine-code partCodes such as `2GR-FE` repeat across files
as Engine entries — pre-existing by design, out of scope). **0 swaps with
`boltOn:true`.** Diff touches Brake/Suspension/Wheels categories only.

Baseline note: the task brief said 303 in-scope uncertain remained and 381
verified post-trim. On-disk ground truth was **243 in-scope uncertain** and
430 total verified (306 in-scope) — the 303 figure was pass 1's post-pass
count; the scope trim deleted 60 in-scope uncertain entries between pass 1
and pass 2. The SUVs' 54 baseline uncertain included 10 SWAP entries
(`boltOn:false`) that are not flippable.

## Batch 1 — wheels, Lexus brakes/suspension (applied 2026-12-03)

### Cars — wheels
- `WHL-14-4X100-L50` (Tercel/Starlet/Paseo 14in steel): **flipped** — FitmentX
  Tercel 4x100/54.1/M12x1.5; vivu.tv Starlet 1990–1999 4x100/54.1/ET45.
- `WHL-AL14-4X100-EP91` (was `WHL-AL15-4X100-EP91`): **CORRECTION — it is
  14in, not 15in.** carfolio 5½Jx14, 185/55R14; JDM Buy Sell P90 guide;
  spec.greeco-channel 185/55R14. Renamed, corrected, flipped (4x100/54.1).
- `WHL-AL15-4X100-IQ`: **flipped for iQ only; Glanza split out.** iQ confirmed
  (Wikipedia 175/65R15 J5; autofiles 4x100/54.1/M12x1.5/ET42–45; Element
  Wheels). Glanza is a Suzuki Baleno rebadge — M12x1.25 studs, not M12x1.5 —
  so it got its own uncertain entry `WHL-AL15-4X100-GLANZA`.
- `WHL-AL16-5X114-MA70` (Supra A70 16in): **flipped for Supra only.** supras.nl
  16"x7" ET37 PCD 5x114.3; autofiles 5x114.3/60.1/M12x1.5, 16x7.0. Soarer Z20
  removed — its alloys ranged 15–16in (toyodiy lists a 6JJ-15 wheel).
- `WHL-AL15-5X114-SW20` (was `WHL-AL16-5X114-SW20`): **CORRECTION — no
  factory 16in SW20 exists.** 1999 JDM brochure: front 15x6.0JJ, rear 15x7.0JJ;
  carfolio 6JJx15; Wikipedia Rev 5 new 15-inch wheels. Corrected to 15in
  staggered, renamed, flipped (5x114.3/60.1/M12x1.5; offset verify by VIN).
- `WHL-AL16-5X114-T270` (Avensis T270 + Allion/Premio T260): **flipped for
  Avensis only; Allion/Premio T260 are 5x100, NOT 5x114.3 — removed.**
  avtoreference Avensis T270 5x114.3/60.1/M12x1.5, 6.5Jx16 ET39; fastcarcheck
  Premio T26 6Jx16 ET45, 5x100/54.1. New uncertain entry `WHL-AL16-5X100-T260`.
- `WHL-AL15-5X100-T250` (Avensis T250 + Allion T240): **flipped** —
  manchesteralloys 5x100/54.1; auto.ae 6x15 ET39 / 6.5x16 ET45, 5x100/54.1;
  fastcarcheck Premio T24 6Jx15 ET45, 5x100/54.1.
- `BRK-DISC-275-E150` / `BRK-DISC-275-E170`: **flipped both** — Brembo
  09.A535.21 275mm (Vivid Racing) fits Scion xD + Corolla + Matrix; Bosch
  0 986 479 341 275mm (Spareto) fits Auris + Corolla; OEM 43512-02240 /
  43512-12710 / 43512-0D110. One Brembo part covers both 5x100 and 5x114.3
  cars, so the hub split is a non-issue for the disc. Caveats: 2.4L Corolla
  XRS uses ~294mm; 2.0L/diesel variants may use the 277mm disc — verify by VIN.

### SUVs — wheels
- `WHL-5X114-RAV4-XA50-ST` (17in steel): **flipped** — santaanawheel XA50
  LE/XLE 17in 5x114.3/60.1; RAV4 rims guide 17-inch steel on base trims.
- `WHL-5X114-RAV4-EARLY-16` (XA10/XA20 16in alloy): **flipped** — auto-data
  XA10 6.0Jx16, 215/70R16; cartimeline factory-option alloys; autoguide
  5x114.3/60.1/M12x1.5. Offset verify by VIN.
- `WHL-5X114-HL-XU70-20` (Highlander XU70 20in): **flipped; offset dispute
  RESOLVED.** wheel-size.com: 8Jx20 ET30 (235/55R20); 8Jx18 ET35 — the old
  ET35-vs-ET30 conflict compared two different sizes.
- `WHL-5X114-HL-EARLY-17`: **narrowed to XU20 only, flipped.** Wikipedia XU20
  standard 17-inch alloys 2001; autofiles 5x114.3/60.1/M12x1.5, 225/65R17.
  XU40 17in alloy unverified (base steel, upper trims 19in).
- `WHL-6X139-LC80-16` (LC80 16in steel): **flipped** — lrdt.co FZJ80 16x8
  ET+14, 6x139.7/106.1/M12x1.5; Element Wheels 16in.
- `WHL-6X139-LC70-16`: **CORRECTION + flipped (narrowed).** ROH Wheels: 76/78/79
  Series are 5x150; earlier 70 Series (1984–2001) are 6x139.7. The vehicle
  list lumps "Land Cruiser 70 1990–2026" into one entry, so the note states
  prominently: 6x139.7 applies to 70 series built to 2001 only.
- `WHL-6X139-4RUN-N180-16` (4Runner N180 16in alloy): **flipped** — 1999
  brochure "16-inch alloy wheels"; toyota.guide Limited 16x7; 1998 owner's
  manual 7JJ16; Custom Offsets 6x139.7/106.1/M12x1.5.
- `WHL-6X139-SEQ-XK80-20` (Sequoia XK80 20in): **flipped** — Don Valley North
  Toyota 20x8.0 ET55, 95.1, 6x139.7; Mishimoto spacers 6x139.7/95.1/M14x1.5;
  Platinum Wheels OEM 42611-60N00 20x7.5 ET60. Two OEM 20in widths exist —
  verify width by trim.
- `WHL-5X114-RUSH-16`: **CORRECTION — bore is 66.6mm, NOT 60.1mm — then
  flipped.** pakwheels 215/65R16, 5x114.3; avtoreference Terios 5x114.3,
  bore 66.6mm, M12x1.5; H&R spacer data Terios II centre 66.5mm. Rush F800 =
  Terios III (same car, Toyota badge). Bore per Terios family — verify by VIN.

### Lexus — suspension and brakes
Several entries said "Verified 2026-12-02" in their notes but still carried
`uncertain:true` — a pass-1 merge oversight, fixed here.
- `SUS-LS-F1B` (LS430 front strut, KYB 341392): **flipped** — ecer.com 341392
  front LS430 UCF30; accio OEM 48510-50200/341392; Lexus Owners Club member
  running 341392 on a 2001 LS430; pass-1 sources (JEGS, PartsGeek,
  ShockSurplus, AutoPartsPrime, FinditParts, Summit).
- `SUS-LS-R1B` (LS430 rear strut, KYB 341393): **flipped** — ecer.com 341393
  rear LS430; pass-1 sources (ShockSurplus set, Summit, Home Depot).
- `SUS-LS-F1` (LS400 front strut, KYB 341159): **flipped** — AutoZone lists
  341159 for Lexus LS; pass-1 sources (PartsGeek, jdmuscleusa, sixityauto).
- `BRK-LS-F1` (LS400/LS430 front rotor 315mm): **split** — rotor verified
  (EBC GD7207/USR7207 315mm, FMSI D665; O'Reilly 96691RGS; Brembo 09.8315.10;
  Power Stop K5099). Caliper NOT confirmed → new uncertain `BRK-LS-F1-CAL`.
- `BRK-LS-R1` (LS400 rear rotor 307mm vented): **split** — rotor verified
  (NiBK RN1488V 307mm, LS400 UCF10/UCF20; Brembo 09.A138.10 307mm; RDA7511).
  **Conflict recorded:** Black Ops Brembo 09.B453.11 lists LS400 1994–2000 rear
  as 310mm — 3 sources agree 307mm, the 310mm listing is noted. Caliper →
  new uncertain `BRK-LS-R1-CAL`.
- `BRK-LS-R1B` (LS430 rear rotor 310mm): **split** — rotor verified (Brembo
  09.B453.11 310mm, LS430 2001–2006; 1A Auto BKA11844; Power Stop). Caliper →
  new uncertain `BRK-LS-R1B-CAL`.
- `BRK-ES-F1` (ES XV10/XV20 front rotor 275mm): **split** — rotor verified
  (Centric 120.44085; transitauto; 1A Auto). Caliper → new uncertain
  `BRK-ES-F1-CAL`.
- `BRK-ES-R1` (ES rear rotor 268.8mm): **split** — XV20 rotor verified
  (Centric 120.44079; transitauto; 1A Auto) as new entry `BRK-ES-R1-ROTOR`;
  XV10 rear unconfirmed — old code narrows to XV10, stays uncertain; caliper
  → new uncertain `BRK-ES-R1-CAL`.
- `BRK-LS-F2` / `BRK-LS-R2` (LS460 XF40): **two sizes, NOT one part** — base
  RWD 2007–09 front 334.8mm/rear 315mm (Power Stop KOE4111, Centric
  120.44148/120.44149) vs L/AWD/Sport/Touring front 357.1mm/rear 335mm
  (Power Stop CRK4112/K4112, also LS600h). Split into verified rotor entries
  `BRK-LS-F2A`/`BRK-LS-F2B`/`BRK-LS-R2A`/`BRK-LS-R2B` with VIN caveat (2009 L
  RWD appears under both kits); old codes become caliper-only uncertain entries.
- `BRK-CT-R1` (CT200h rear): **split** into verified `BRK-CT-R1A` 259mm
  (Brembo 08.A534.31 + Centric 906.44002; 2011–13) and `BRK-CT-R1B` 279mm
  (Brembo 08.D416.11 + Centric 905.44003 + TRQ BRA10617; 2014–17, some
  2011–13); old code becomes caliper-only uncertain entry. This resolves the
  pass-1 CT200h rear 259 vs 279mm dispute — **both are real, by year**.
- `WHL-5X114-LS1` (LS XF10/XF20/XF30 alloy): **flipped** — Element Wheels
  5x114.3/60.1; FitmentX 2000 LS 5x114.3/60.1/M12x1.5; autostw LS400 16x7.0J
  ET+45 / LS430 17x7.5J ET+45. Note: some aftermarket guides wrongly list
  67.1mm bore — 60.1 confirmed by 3 sources.
- `WHL-LUG-M12`: **CORRECTION — seat is FLAT mag seat with captive washer,
  NOT conical — then flipped.** caldrive.jp: Toyota M12x1.5, 21mm hex, OEM seat
  "Flat (mag seat with washer)", 103 N·m; PriusChat Gen 5 Prius mag-style nuts
  90942-01131; DoneDeal Lexus/Toyota alloy nuts M12x1.5, 21mm, flat seat.
  90942-01007 is the TAPERED nut for STEEL wheels, not alloys.

## Batch 2 — cars brakes, SUV pads/shocks, trucks brake/suspension splits

### Cars — brakes
- `BRK-DISC-255-E100` (was `BRK-DISC-255-E90`): **the 255mm disc is E100/E110
  only; E90 is 238/243/258mm, NEVER 255mm.** A verified `BRK-DISC-255-E100`
  entry already existed in the file (pass 1, with Carina T190/Corona T190/
  Sprinter Carib fits) — my rename duplicated it. The duplicate was deleted
  and the surviving entry enriched with pass-2 sources (KAMOKA 1031588, OEM
  43512-12550; Stark SKBD-0020061, OEM 43512-17120) plus the E90 cross-ref.
- New `BRK-DISC-238-E90` (238mm vented, E90 Corolla 1988–1992): **verified** —
  EBC GD336 FMSI D242 (238mm, Corolla 1986–1992); SP Performance S52-4024
  (238mm, Corolla 1988–1992); brakediscfactory OEM 43512-12330 (238mm, 18mm,
  55.1mm centre, PCD 100); Herth+Buss J3302066 (238mm, OEM 43512-12330). Centre
  bore 54mm vs 55.1mm per source — verify by VIN. Carina/Corona T170 share the
  E90 platform but their disc diameter is not confirmed here.
- New `BRK-DISC-258-E90` (258mm vented, late AE92 GTi/SX Seca from 6/91):
  **uncertain** — single source (toymods AE82/92/101 guide). Early AE92 base
  cars used a 243mm solid disc (also toymods) — noted, not a separate entry.
- `BRK-DISC-255-XW50` (was `BRK-DISC-275-XW50`): **CORRECTION — XW50 front is
  255mm, NOT 275mm.** Verified: EBC RK7576 FMSI D1184 (255mm, Prius 2010–2021);
  Brembo 09.B494.11 (255mm, Prius 2010–2015 + CT200h); Zimmermann 590.2561.20
  (255mm); NiBK RN1058V (255mm, OEM 43512-47040); 1A Auto TRQ BRA78583
  (2016–2022 Prius/Prime); Brembo 09.A707.11. XW60 is a different disc — new
  uncertain entry `BRK-DISC-XW60-F` (dealer spec ~282mm/11.1in, single source).
  Prius v is 275mm but a DIFFERENT rotor (25mm thick, 62mm bore, 5x114.3, OEM
  43512-42040) — do NOT add Prius v to `BRK-DISC-275-E150`.
- `BRK-DISC-296-S180` (was `BRK-DISC-310-S180`): **CORRECTION — front is
  296mm, NOT 310mm; 310mm is the REAR.** Front verified: NiBK RN1536VSET
  (296mm, OEM 43512-30320, Crown GRS180/181/182, Majesta UZS186, IS250 GSE25,
  Mark X GRX120/121, GS300 GRS195); GDST OE 43512-0P010 (296mm, 28mm thick,
  62mm bore); Lexus Owners Club (IS250 front 296mm x 28mm). Thickness varies
  28mm vs 32mm by variant — verify by VIN. Mark X 2nd gen (X130) front
  diameter not confirmed — removed from fits.
- New `BRK-RDISC-310-S180` (rear 310mm, Crown S180 + Mark X X120): **verified**
  — A.B.S. 17682 (310mm, 18mm, 62mm centre, fits Crown 2003–2008 + Mark X
  2004–2009 + Lexus GS/IS); Lexus Owners Club (IS250 rear 310mm x 18mm);
  Transitauto IS250C kit (296mm front / 310mm rear). S200 rear uses the same
  NiBK part RN1665V — likely the same disc, verify by VIN.
- `BRK-DISC-320-S210`: **left uncertain.** NiBK lists RN1258V as the front
  rotor for Crown ARS210 (S210 2.0T) and for IS250/IS300h — RN1258V diameter
  unconfirmed (IS250 front is 296mm, so the S210 2.0T may also be 296mm, not
  320mm). Note updated with the lead.
- `BRK-RDISC-324-JZA80` (was `BRK-RDISC-315-JZA80`): **CORRECTION — Turbo rear
  is 324mm, NOT 315mm.** Verified: EBC RK1039/USR1039 FMSI D630 (324mm/12.8in,
  62mm centre, 68mm height, 16mm thick, Supra 1993–1998 rear); Dixcel
  (JZA80 324mm rear DISC). The 315mm figure (Motrs table; EBC GD1030) may
  belong to the NA/SZ model — new uncertain entry `BRK-RDISC-315-JZA80-NA`.
- `BRK-RDISC-269-E120`: **split — 269mm verified for E120/Celica only.**
  EBC S9KR1334/S12KR1179 + PartsGeek TRQ 269mm rear (Celica GTS 2000–2005 +
  Corolla 2003–2008). E140/E150 + Auris E150 rear unconfirmed — new uncertain
  entry `BRK-RDISC-E140-R`.
- `WHL-AL16-5X114-E150` (Corolla E140/E150 16in alloy): **flipped, with a
  correction — Scion xB removed from fits** (its factory alloys are 17in; 16in
  is its steel size). tirewheelguide 2007 Corolla E150 (205/55R16 on 16x6.5
  ET45 5x114.3, bore 60.1); automobile-spec.com 2012 E150 Elegance (16in,
  6.5 width, PCD 114.3); arendaavto-sochi (6.5JxR16 ET45 5x114.3). EUDM
  wide-body only — USDM E150 is 5x100/54.1.
- `WHL-AL15-4X100-GLANZA`: note updated only, stays uncertain — nupi.nl wheel
  guide confirms the Baleno family 4x100/54.1/M12x1.25/ET45, but a 15in ALLOY
  for the modern Glanza is still unconfirmed (1996 Baleno GT ran 14in).

### SUVs — pads and shocks
- `BR-PAD-RAV4-XA10-F` (was `BR-PAD-RAV4-EARLY-F`): **split — XA20 verified,
  XA10 stays uncertain.** XA10: FMSI D695 confirmed (Motorman D695-7441,
  132.8 x 52.9 x 18.3mm; Elig TA01 cross-compat list) but D562 vs D570
  sub-variant is unresolved (Motorman lists D570-7450, 120 x 54 x 15mm, for
  RAV4 I) — verify by VIN.
- New `BR-PAD-RAV4-XA20-F` (XA20 front pads, FMSI D862, OEM 04465-42080):
  **verified** — Kashiyama D2202 (123 x 60.8 x 17.3mm, RAV4 XA20 ACA20/ACA21);
  Herito Brake (FMSI D862, OEM 04465-42080); EBC S1KF1437 (pads UD862 + rotors
  RK7232, RAV4 2001–2005); Allied Nippon ADB03208 (123 x 60.2 x 17mm, WVA
  23585); Motorman (FMSI D862-7738).
- `SU-SHOCK-SEQ-XK60-F` (KYB 340050) and `SU-SHOCK-SEQ-XK60-R` (KYB 349135):
  **flipped — correcting two bad 2026-12-02 reverts.** The file notes already
  contained 2+ independent sources each (F: ShockSurplus, Summit Racing,
  O'Reilly, AutoZone; R: FinditParts, AutoZone, FRSport, Summit, Autrex,
  O'Reilly) and the "Pass 2 reverted 2026-12-02: only one source (AutoZone)"
  note contradicted its own first sentence. Both treated as revert errors and
  corrected. Rear keeps the air-suspension caveat (PartsGeek: without air
  leveling system).

### Trucks/vans — brakes and suspension
- `FRONT-DISC-HILUX-297` (was `FRONT-DISC-HILUX-789`): **split — pre-facelift
  Vigo 297mm/25mm verified.** 4x4australia (pre-facelift N70 2005–2012, smallest
  rotors of the series at 297mm x 25mm; facelift upgraded to 319mm x 28mm);
  Brembo 09.A634.11 (297mm, 25mm, OEM 43512-0K060/0K070/0K250). 2WD low models
  use a different, smaller disc (Terbon lists OEM 43512-0K120 as 275mm x 28mm,
  5x114.3 — single source, unconfirmed).
- New `FRONT-DISC-HILUX-319` (Vigo facelift 2012–2015 + Revo 2015–2025,
  319mm/28mm): **verified** — 4x4australia; Brembo 09.B627.10; DBA 319mm;
  LUSAUTO. Travo (9th gen, 2025+) unconfirmed — not included.
- `FRONT-DISC-TACOMA-4G-TRD` (was `FRONT-DISC-TACOMA-4G`): **split — base
  verified, TRD Off-Road uncertain.** New `FRONT-DISC-TACOMA-4G-BASE`
  (319.2mm/12.6in, SR/SR5/TRD PreRunner): **verified** — PowerStop KOE9318
  (319.2mm) + dealer spec 12.6in. TRD Off-Road 340mm (13.4in) is dealer-spec
  only — single source, stays uncertain.
- `FRONT-DISC-SIENNA-1G` (was `FRONT-DISC-SIENNA-12G`): **split — 1st gen
  275mm verified** (PowerStop 274.5mm; Brembo 09.A386.11 275mm). New
  `FRONT-DISC-SIENNA-2G` (2nd gen 296mm): **verified** — A-Premium 296mm; MAX
  Brakes 296mm; OEM 43512-08040. 3rd gen front is 328mm (12.9in, dealer specs)
  — separate part, not in either entry.
- `REAR-DISC-TUNDRA-2G` (was `REAR-DISC-TUNDRA-23G`): **split — 2nd gen rear
  345mm verified.** TRQ kit (rear 13.58in/345mm, Tundra 2007–2021); Detroit
  Axle (13.58in/345mm rear); MotoIQ (OEM 345mm x 18mm, 2009–2021); StopTech
  126.44157SL (345mm rear); PowerStop KC3073-36 (13.580in/345.00mm); Hawk
  HTS5011 (13.58in rear). 3rd gen (XK70, 6x139.7) — new uncertain entry
  `REAR-DISC-TUNDRA-3G`; do not assume 345mm carries over.
- `FRONT-DISC-WISH`: **split — 2nd gen verified 275mm.** New
  `FRONT-DISC-WISH-2G` (Wish ZGE20/ZGE25): **verified** — TRW DF8238 (Wish
  ZGE20, 5 holes, 275mm); Bosch 0 986 479 767 (275mm, 22mm, 55mm centre, OEM
  43512-02240/02270/02300/12710/0D110); ATE 24.0122-0276.1 (275mm, 22mm, 55mm
  centre, PCD 100). Same rotor as the Corolla E150 275mm disc (OEM
  43512-02240) — see `BRK-DISC-275-E150`. 1st-gen Wish / Isis diameter still
  unconfirmed — old code narrows to those, stays uncertain.
- `REAR-DISC-SIENNA`: **split — 3rd gen verified 309mm.** New
  `REAR-DISC-SIENNA-3G` (2010–2020, solid, 10mm thick, 62mm centre):
  **verified** — dealer specs (rear 12.2in/309mm, front 12.9in/328mm); Detroit
  Axle kit (12.91in front / 12.17in rear, Sienna 2011–2020); eBay PR41546LR
  (12.17in/309mm rear, fits Sienna 2011–2020 3.5L V6 + Highlander 2014–2019 +
  RX350); AUTOSTEADY kit. Shares the rear rotor with Highlander XU50 / RX
  AL10. Old code narrows to 2nd + 4th gen, stays uncertain.
- `SHOCK-FRONT-TACOMA-2G` (was `SHOCK-FRONT-TACOMA-23`): **split — 2nd gen
  verified, KYB 341340** (autopartsprime, ShockSurplus, TheYotaGarage,
  AutoZone — evidence already in the file note). 3rd gen uses a different part
  — new uncertain entry `SHOCK-FRONT-TACOMA-3G`.
- `STRUT-FRONT-SIENNA-2G` (was `STRUT-FRONT-SIENNA-23`): **split — 2nd gen
  verified, KYB 339101/339102** (jdmuscleusa, SBX Performance, MADNESS; KYB
  Strut-Plus SR4144/SR4145 fits 2007–2010 Sienna — evidence already in the
  file note). 3rd gen uses a different part — new uncertain entry
  `STRUT-FRONT-SIENNA-3G`.

## Disputes — resolved, and still open

**Resolved in pass 2:**
- CT200h rear 259 vs 279mm — **both real, by year** (259mm 2011–13, 279mm
  2014–17, some 2011–13).
- LS460 brake-size trim boundary — **split into two verified sizes** (base RWD
  334.8/315mm vs L/AWD/Sport/Touring 357.1/335mm); 2009 L RWD overlap noted
  as verify-by-VIN.
- GX550/LX600 rear 335 vs 320mm — already resolved in pass 1 (335mm verified:
  EBC RK7841 + allrotors + Brakenetic vs one dealer spec at 320mm). No action.
- Coaster bore 106.1 vs 110.1mm and Pixis/Hijet 4x100 vs 4x110 — **no
  corresponding entries exist in the current (post-trim) files**
  (`WHL-6X139-COASTER`, `WHL-4X100-PIXIS`, `FRONT-DISC-PIXIS` not found in
  any of the four files). Nothing to resolve.
- Sienta 3rd-gen pattern — resolved to 5x100 in pass 1; per-generation rotor
  diameters (`FRONT-DISC-SIENTA`) still unverified.
- Sequoia shocks — the 2026-12-02 reverts to uncertain were errors; both
  flipped (see above).

**Still open (left uncertain, note says what to check):**
- Avanza W100 / 3rd-gen pattern — genuinely market/trim-dependent (SE Asia
  2021–22 5x114.3/60.1, 2023+ 5x100, Mexico 4x114.3).
- Hilux 2WD bore 59 vs 60.1mm (`WHL-5X114-HILUX-2WD`) — carinterior.alibaba
  lists "59 mm or 60.1 mm", repeating the dispute rather than resolving it.
- Crown S210/S220 front 320mm (`BRK-DISC-320-S210`) — NiBK RN1258V lead
  (S210 ARS210 front rotor, also fits IS250/IS300h) — diameter unconfirmed.
- C-HR front rotor (`BR-CHR-F`) — Japan-built 305mm front / 281mm rear vs
  non-Japan 299mm / 292mm split still disputed (Japan 305mm not independently
  confirmed; the file note's TRQ/PartsGeek/Detroit Axle/1A Auto/DIY Solutions
  citations are the same TRQ part listed by multiple retailers, not
  independent sources).
- RAV4 XA50 strut/shock/caliper (`SU-STRUT-RAV4-XA50-F`, `SU-SHOCK-RAV4-XA50-R`,
  `BR-CAL-RAV4-XA50-F`) — only aggregator listings; no confirmation.
- RAV4 XA10 front pads — D562 vs D570 sub-variant unresolved.
- Sienna 1st-gen front drum note: 1st-gen Sienna used rear drums — never mix.
- All remaining KYB struts (see pass-3 target list below).

## What did NOT flip (left uncertain, with reasons)

- Wheels: `WHL-13-4X100-PASSO` (13in steel confirmed as a size, PCD/bore not
  2-sourced), `WHL-AL18-5X114-S210` (18in exists on upper S210 trims but the
  5x114.3/60.1 pattern is not yet 2-sourced for S210/S220), `WHL-AL16-5X100-T260`
  (single source: fastcarcheck Premio T26), `WHL-AL15-4X100-GLANZA` (Baleno
  pattern/thread confirmed, 15in alloy size unconfirmed), `WHL-4X100-RAIZE-16`
  (4x100 pattern not 2-sourced for the Raize itself), `WHL-6X139-LC300-17`
  (17in LC300 wheel is STEEL, not alloy — no factory 17in alloy confirmed),
  `WHL-5X114-HILUX-2WD` (bore dispute), `WHL-5X114-AVANZA-3G` (pattern
  dispute), `WHL-4X114-KIJANG` (no KF-series-specific source found). Lexus
  hubs (`WHL-HUB-5X114` / `WHL-HUB-5X120` / `WHL-HUB-6X139`) stay uncertain
  per file convention — no hub part-number evidence.
- Brakes: `BRK-DRUM-200-L50`, `BRK-DRUM-203-XP90` (200 vs 203mm conflict
  documented; no clean second diameter source), `BRK-DISC-320-S210` (above),
  `BR-CHR-F` (above), `BR-CAL-RAV4-XA50-F`, `FRONT-DISC-PREVIA-23G`,
  `FRONT-DISC-NOAH`, `REAR-DISC-NOAH`, `FRONT-DISC-SIENTA`,
  `FRONT-DISC-INNOVA-ZENIX`, `REAR-DISC-HIACE-H300`,
  `FRONT-DISC-HIACE-H100-5LUG`, `FRONT-DISC-PREVIA-1G`, `FRONT-DISC-AVANZA-3G`,
  `BRK-TX-F1` (TX front 340 vs 338mm, 2mm conflict), plus all caliper / master
  cylinder / booster / ABS entries (see pass 3).
- Suspension: the whole KYB strut pool (see pass 3), plus `SU-SHOCK-LC80-F`
  (OE 48511-69185 single source, PartSouq), `HUB-FRONT-TUNDRA-2G` (2WD vs 4WD
  hubs differ, sources disagree).

## Pass-3 target (not this pass)

The remaining 217 in-scope uncertain are dominated by:
1. **KYB struts** — three rounds of searches failed to pin KYB Excel-G numbers
   to specific generations via snippets (AutoZone/retailer pages don't expose
   year fitment in snippets). **Critical warning found in pass 2: KYB 3350026
   (right) / 3350027 (left) are the E210 Corolla (2019+) front struts, NOT
   E150 (2009–2013) — do NOT use them for `SUS-STRUT-E150`.** KYB numbers seen
   but NOT tied to a generation by a second source: E100 — SR4273/SR4239/
   SR4183/SR4066/SR4117/SR4067/SR4064/SR4068/SR4751/SR4750, accio "333117
   Front Strut Assemblies KYB Excel-G Fits: Toyota Corolla 1993-2002" (single
   aggregator source); E150 — 341448, 3340080, 3340047/3340048, 3410014,
   3340079, 333237; Camry XV30 — 339288/339289/339290/339291,
   335070/335071/335076/335077/335078/335079 (all AutoZone listings with no
   year in snippet). `SUS-STRUT-E120`: KYB 334277 is Celica-only, not Corolla
   (CARiD/ShockSurplus) — a shared Corolla+Celica E120 strut is not confirmed.
   Entries: `SUS-STRUT-E100`, `SUS-STRUT-E120`, `SUS-STRUT-E150`,
   `SUS-STRUT-XV30`, `SUS-STRUT-XV50`, `SUS-STRUT-XV70`, `SUS-STRUT-JZA80`,
   `SUS-STRUT-ZN6`, `SUS-STRUT-XP130`, `SUS-STRUT-XW30`, `SUS-STRUT-S180`,
   `SUS-STRUT-T240`; SUVs `SU-STRUT-HL-XU20-F`, `SU-STRUT-HL-XU70-F`,
   `SU-STRUT-HA-XU60-F`, `SU-STRUT-HA-XU80-F`, `SU-STRUT-CHR-F`,
   `SU-STRUT-YC-XP210-F`, `SU-STRUT-GH-F`, `SU-SHOCK-HL-XU40-R`,
   `SU-SHOCK-LC80-F`, `SU-SHOCK-LC300-F`, `SU-SHOCK-YC-XP210-R`; all Lexus
   struts (`SUS-ES-F1/R1`, `SUS-IS-F1/R1`, `SUS-GS-F2B`, `SUS-SC-F1B`,
   `SUS-RX-R1`, `SUS-NX-F1`, `SUS-UX-F1`, `SUS-CT-F1`, `SUS-GX-F1`,
   `SUS-LX-F1C`).
2. **Remaining trucks/vans brakes** (listed above under "did NOT flip").
3. **Calipers / master cylinders / boosters / ABS:** `BRK-CAL-1P-E120`,
   `BRK-CAL-2P-XV40`, `BRK-MC-E100`, `BRK-MC-XV30`, `BRK-ABS-E140`,
   `BRK-BOOST-XV50`, `BR-MC-RAV4-XA50`, `BR-BOOST-LC100`, `BR-PARK-4RUN-N280`,
   `BR-HOSE-HL-XU70-F`, `MASTER-CYL-TRUCK-6LUG`, `BOOSTER-MPV`,
   `ABS-SENSOR-TRUCK`, `FRONT-CALIPER-HILUX`, `FRONT-CALIPER-TUNDRA-2G`,
   Lexus `BRK-MC-IS`, `BRK-BST-LS`, `BRK-ABS-ES/RX`, plus the Lexus caliper
   entries created in batch 1 (`BRK-LS-F1-CAL`, `BRK-LS-R1-CAL`,
   `BRK-LS-R1B-CAL`, `BRK-ES-F1-CAL`, `BRK-ES-R1-CAL`).
4. **Springs / arms / leaf springs / AHC / KDSS / LFA struts** — mostly no
   clean 2-source part numbers; likely stay uncertain.
5. **Remaining wheels** (listed above) and Lexus hubs.

## Files and delivery

- Edited: `toyota-cars-parts.js`, `toyota-suvs-parts.js`,
  `toyota-trucks-vans-parts.js`, `lexus-parts.js` (local repo
  `~/workspace/car-parts-interchange/`).
- Batch-1 script `/tmp/apply_pass2_batch1.py` (backups `/tmp/cars.bak`,
  `/tmp/suvs.bak`, `/tmp/trucks.bak`, `/tmp/lexus.bak`); batch-2 script
  `/tmp/apply_pass2_batch2.py` (backups `/tmp/cars.bak2`, `/tmp/suvs.bak2`,
  `/tmp/trucks.bak2`). Counting script `/tmp/count3.js`.
- GitHub push: 4 data files + FREEBUFF.md to `ItzVonux/interchange` under
  `files/parts-finder/` (commit SHA to be filled in after Ray approves the
  push). FREEBUFF.md must be re-read from the CURRENT repo HEAD before the
  push and re-applied onto that version (race hazard — see STATE.md); after
  the push, re-read the repo's four Toyota files back and confirm the verified
  counts are actually in them (Freebuff rebuild revert hazard — pass 1's 219
  flips were once silently reverted live).
- Freebuff after the push: re-deploy only; no index/app.js changes needed.

## Scope note

This pass touched brakes/suspension/wheels ONLY. No Type R wheel entries in
`honda-civic-integra-remaining-parts.js` were touched (Ray's standing
decision D8). `data.js` (live Honda vehicles file) was not touched.
`index.html`, `home.js`, `list.js` were not touched.
