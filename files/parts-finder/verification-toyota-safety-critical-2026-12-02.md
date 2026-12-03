# Toyota Safety-Critical Verification Pass 1 — 2026-12-02

Same method as Honda pass 1 (98 flipped, 25 corrected). Scope: Brake, Suspension, Wheels/Hubs ONLY, across all 4 Toyota parts files. Flip rule: 2+ independent sources agreeing (same OEM part number, or same dimensions + mounting + part number). Public sources only — no dealer EPC. Everything not verified stays `uncertain: true`, exactly as-is, unless it was wrong (then corrected with sources in the notes).

## Totals

| File | Entries | In-scope uncertain before → after | Flipped to verified | Corrected |
|---|---|---|---|---|
| toyota-cars-parts.js | 492 → 493 | 104 → 71 | 34 net | 10 + 2 coordinator |
| toyota-suvs-parts.js | 3,216 | 133 → 68 | 65 | 32 + 3 coordinator renames |
| toyota-trucks-vans-parts.js | 467 → 468 | 96 → 78 | 19 net | 5 + 1 coordinator |
| lexus-parts.js | 478 → 532 | 133 → 86 | 101 | 53 |
| **Total in scope (541 → 597 entries)** | **4,653 → 4,709** | **466 → 303** | **219 net** | **~104** |

Entry totals grew because wrong multi-generation groupings were split into correct single-generation entries (Lexus +54, Cars +1 from the A90 split, Trucks +1 Sienta entry). No entry was deleted. All 4 files pass `node --check`; 0 duplicate partCodes in every file; 0 swaps with `boltOn: true`; no out-of-scope category was changed (verified from `git diff`: 0 changed lines in Engine/Transmission/Body/Interior/Electrical/Cooling/Exhaust).

Coordinator fixes at merge (not in worker counts): BRK-DISC-315-JZA80 flipped back to uncertain (315mm is the REAR disc, not front — Motrs spec table + Tarox 3786); BRK-DISC-340-A90 split into verified BRK-DISC-330-A90-20 (2.0) and BRK-DISC-348-A90-30 (3.0) — the old entry claimed 340mm/60.1mm bore, which matches neither trim (Toyota USA pressroom: 2.0 = 330mm, 3.0 = 348mm; FMB Wheels/Rimlist: 5x112, 66.5mm bore, M14x1.25); SUVs partCodes WHL-5X114-GH-17/-GH-20/CSUV-21 renamed to WHL-5X120-GH-18/-GH-20/CSUV-20 (the wheels are 5x120, not 5x114.3 — old codes survive only inside the correction notes); new verified wheel entry WHL-4X100-SIENTA-1G added (1st-gen Sienta is 4x100 — tirewheelguide/avtoreference/sizemywheels).

Full Lexus detail (345 lines, every flipped entry with its verification sentence) is in the companion file `verification-lexus-safety-critical-2026-12-02.md`.

## Biggest corrections found

- **FJ Cruiser front rotor is 319mm, not 338mm** — a 338mm rotor-only "fit" would have been wrong and dangerous (it needs 4Runner calipers). 338mm is the 4Runner/Prado 150 rotor.
- **RAV4 Prime brake pads are D1324; standard RAV4 XA50 pads are D2076** — fitting D1324 pads to a standard RAV4 was the live error in the file. D1324 is RAV4 Prime + Highlander XU70 + Grand Highlander only.
- **Grand Highlander and Century SUV are 5x120, not 5x114.3** — a 5x114.3 wheel physically will not bolt on. There is no 17in Grand Highlander wheel and no 21in Century SUV wheel.
- **LC200 front rotor is 340mm (2008–2015) / 354mm (2016–2021), not 338mm** — 338mm is the Prado 150/4Runner rotor.
- **GR Supra front rotors: 2.0 = 330mm, 3.0 = 348mm, bore 66.5mm** — the file's 340mm/60.1mm entry matched neither trim.
- **Supra A80 Turbo front rotor is 323mm, not 330mm or 315mm** — 315mm is the rear disc. (16in cars use 296mm front.)
- **TX/LM AH40 are 5x120/M14x1.5, not 5x114.3/M12x1.5**; **CT200h is 5x100/54.1, not 5x114.3**; **LBX uses M14x1.5 lug bolts, not M12x1.5 studs**; **LC500 front rotors are 400mm, not 380mm**.
- **LiteAce S400 (Gran Max) is 5x114.3/60.1mm, not 4x100/54.1mm** — wrong on pattern, bore, and size.
- **1st-gen Sienta is 4x100, not 5x100** (removed from the 5x100 entry; new 4x100 entry added). 3rd-gen Sienta is 5x100 but on a 15x5.5 wheel — needs its own entry.
- **Tundra 1st-gen rotor centre hole is 108mm; 106.1mm is the wheel/hub bore** — clarified, not an error.
- **GS430 front brakes are NOT larger than GS300 (both 296mm)**; **SC400 front is NOT larger than SC300 (both 296mm)**. There is **no LX 460**.
- Seven wrong rotor diameters in the Cars file alone: E100 262→255mm, ST205 300→315mm, Supra A80 330→323mm, GR86 330→326mm, Yaris 280→255mm, Prius 257→255mm, Tourer V 315→296mm.

## Toyota Cars — 34 flipped, 10 corrected

### Flipped — Brakes (16)
- BRK-DISC-275-E120 — OEM 43512-20740; Brembo 09.9559.21 + 1A Auto TRQ BRA77708 275mm (Celica 2000–2005 + Corolla 2003–2008 + Scion tC).
- BRK-DISC-275-XV10 — Brembo 09.A386.11 275mm + 1A Auto TRQ BKA11309 (Camry 1992–2006, Avalon, ES300). Note: V6 = 275mm, 4-cyl = 255mm.
- BRK-DISC-296-XV30 — 1A Auto TRQ BRA77709 + DBA 296mm + O'Reilly Brembo 09.A417.1X. Note: XV30 4-cyl = 275mm, V6 = 296mm.
- BRK-DISC-296-XV50 — TRQ BRA77709 + DBA 296mm (XV50).
- BRK-DISC-305-XV70 — 1A Auto TRQ BRA72719 305mm + PartsGeek TRQ (Camry 2018–19 + Avalon 2019–22).
- BRK-DISC-328-XV70 — PartsGeek TRQ + TireRack + EBC S13KF1487 328mm (Camry TRD 2020–2023).
- BRK-DISC-294-ZN6 — Brembo 09.A921.11 (293mm nominal) + 1A Auto TRQ BRA10627 + Centric 320.47021 (FR-S/86/GR86).
- BRK-DISC-255-XP130 — Blue Print ADT343269 255mm, OEM 43512-0D090 / 43512-52120 + SP Performance 255.1mm (Yaris P9/P13/XP150, iQ, Prius C/Aqua).
- BRK-RDISC-281-XV30 — A-Premium kit 296/281 + 1A Auto TRQ BKA03039 (Camry 2007–2011 / 2018–19 + Avalon).
- BRK-DISC-255-E100 (was 262mm) — EBC USR747 255mm + SWAG 81 91 1893, OEM 43512-02040 + PartsGeek TRQ (Corolla 1993–2002).
- BRK-DISC-315-ST205 (was 300mm) — shoarmateam + Marlin Crawler (ST205 315mm).
- BRK-DISC-323-JZA80 (was 330mm) — Tarox 3786 323x30mm + Toymods table (Supra TT front 323, rear 324) + O'Reilly BrakeBest 96471RGS. Note: 16in cars use 296mm front.
- BRK-DISC-326-ZN8 (was 330mm) — FastWRX 326mm + StopTech 326x30mm + Paragon 326x30mm (Brembo Performance Pack).
- BRK-DISC-255-XP10 (was 280mm) — EBC D986 + Brembo 09.A707.11 255mm, OEM 43512-0D090 / 43512-52120.
- BRK-DISC-255-XW20 (was 257mm) — Brembo 09.A707.11 + EBC RK7576 + 1A Auto/PartsGeek 255mm (Prius 2004–2021).
- BRK-DISC-296-X100-4POT (was 315mm) — Protex DR748 296x32mm + Endless ER220 (Tourer V JZX100R + Crown Athlete V).

### Flipped — Suspension (1)
- SUS-HUB-F-E120 — OEM 43502-32080; 1A Auto TRQ BHA53071 + Timken HA590498 + SKF BR930598K (Celica 2000–2005 + Corolla 2003–2018).

### Flipped — Wheels (17)
- WHL-14-4X100-E90 — Element Wheels + autotk (Corolla 1991–2002 4x100/54.1mm).
- WHL-AL14-4X100-E100 — same two sources.
- WHL-14-4X100-XP10 — PG Wheels + Road Ready Wheels OEM 42611-52490 (Yaris 2006–2012, 14x5, 4x100/54.1mm).
- WHL-AL15-4X100-XP90 — PG Wheels + Element Wheels (Yaris 2007–2020).
- WHL-15-4X100-XP130 — Element Wheels + PG Wheels.
- WHL-AL15-5X100-E120 — PG Wheels E130 + Element Wheels + sizemywheels OEM 6Jx15 5/100 ET45 d54.1. Note: Euro/JDM 1.3/1.4/1.6 E120 are 4x100 — verify by VIN.
- WHL-AL16-5X100-T230 — PG Wheels + Brembo 09.9559.21 shared Celica/Corolla/tC fitment.
- WHL-AL16-5X100-XW20 — BoltPatternHQ + Element Wheels Prius (5x100/54.1mm).
- WHL-AL15-5X100-XW50 — BoltPatternHQ + Element Wheels Prius.
- WHL-AL19-5X114-XW60 — Wheelership OEM 42611-47381 (19x6.5, 5x114.3, 60.1mm, ET40, Prius Prime 2023–2026) + PG Wheels XW60.
- WHL-AL18-5X100-ZN8 — ChassisDex + Element Wheels 86 (5x100/56.1mm). Stud corrected M12x1.5 → **M12x1.25**.
- WHL-AL16-5X114-XV10 — Element Wheels Camry + Go-Parts (XV10/XV20 5x114.3/60.1mm).
- WHL-AL16-5X114-XV30 — Element + Go-Parts + OEM Wheel Shop (XV40 16x6.5 ET45).
- WHL-AL17-5X114-XV50 — Element + Go-Parts.
- WHL-AL18-5X114-XV70 — Element (XV70) + OEM Wheel Shop (5x114.3/60.1mm, +50).
- WHL-AL16-5X100-SCION — Brembo 09.9559.21 (tC 2005–2010) + Brembo 09.A535.21 (xD 2008–2014) + Element/RTX Corolla 5x100/54.1mm.
- WHL-16-4X100-IA (was 14in) — Road Ready Wheels OEM 42611-WB003 (16x5.5, 4x100/54.1mm, ET40, Scion iA 2016) + Element Wheels iA.

### Corrected in Cars (10)
E100 disc 262→255mm; ST205 300→315mm; Supra A80 330→323mm; GR86 330→326mm; Yaris 280→255mm; Prius 257→255mm; Tourer V 315→296mm; E150 disc 294→275mm (left uncertain — USDM 5x100 vs JDM/EUDM wide-body 5x114.3 split); GR86 stud M12x1.5→M12x1.25; Scion iA wheel 14in→16x5.5. Coordinator: A80 315mm front claim reverted to uncertain (315mm is the rear disc); GR Supra 340mm entry split into verified 330mm (2.0) / 348mm (3.0), bore corrected 60.1→66.5mm.

### Conflicts left in Cars
BRK-DISC-255-E90 (E100 255mm confirmed; E90 base 238mm, GTS 258mm — entry lumps E90+E100); BRK-DISC-275-E150 (USDM 5x100 vs wide-body 5x114.3; 2.4L XRS ~294mm disc); BRK-DISC-275-E170 (same hub split); BRK-DISC-275-XW50 (XW50/Prime 255mm vs XW60 ~282mm vs Prius v 275mm); BRK-DISC-296-X90 (296mm confirmed Tourer V only); BRK-RDISC-269-E120 (269mm confirmed Celica GTS + Corolla 2003–2008; E140/E150 + Auris rear unconfirmed); BRK-DRUM-203-XP90 (rear drum both 200mm and 203mm variants); SUS-STRUT-E120 (KYB 334277 Celica only); SUS-HUB-F-E150 (US 5x100 vs Auris/xB 5x114.3); WHL-AL16-5X114-E150 and WHL-AL16-5X114-SCION (same 5x100/5x114.3 split; Scion iM is 5x100).

## Toyota SUVs — 65 flipped, 32 corrected

### Flipped — Brakes (31)
- BR-RAV4-PRIME-F — 328mm, OEM 43512-42070 — PartsGeek/Detroit Axle, SP Performance, EBC. Dual-piston caliper; same rotor also fits Sienna 2021+ (cross-ref only).
- BR-RAV4-XA40-F — 296mm, OEM 43512-0R020 — Brembo 09.A417.11, PartsGeek, TireRack, MicksGarage. Corrected 297→296mm.
- BR-RAV4-XA40-R — 281mm (no OEM found) — MicksGarage Brembo, CoreBrakeParts, Detroit Axle. Corrected 284→281mm.
- BR-LC200-F — 340mm OEM 43512-60180 (2008–2015) / 354mm OEM 43512-60210 (2016–2021) — Nittanya, NiBK RN1268V, Kamoka/Zimmermann/MEYLE/A.B.S./Bosch, BrakeLinePros, PartSouq, SP Performance 52-482. Corrected: 338mm is the Prado 150/4Runner rotor, not LC200.
- BR-SEQ-XK60-F — 354mm (no OEM found); LC200 2016–2021 added as donor — 1A Auto TRQ, SP Performance 52-482, transitauto CMX (354mm, 5x150).
- BR-LC300-F — 340mm (DBA3768S) / 354mm OEM 43512-60290 (DBA3770S/E); Prado 250 added as donor (354mm only) — DBA, DNA4x4.
- BR-PRADO150-F — 338x32mm, OEM 43512-60190/60191 — Masuma BD-1223, Zimmermann 590.2827.20, ATE 24.0132-0187.1, Brembo 09.B634.11, Bendix. FJ removed as donor.
- BR-4RUN-N280-F — 338x32mm, OEM 43512-60190/60191 — same sources. FJ removed as donor.
- BR-FJ-F — 319x28mm (no OEM found) — Brembo 09.B461.11, Detroit Axle, 1A Auto TRQ BKA12345. Corrected: stock FJ is 319mm, not 338mm; 338mm needs 4Runner calipers. 4Runner/Prado donors removed.
- BR-PRADO120-F — 338mm OEM 43512-0K210 (17in wheels) / 319mm Brembo 09.B461.11 (16in wheels) — Saikan, DBA/Basco, Brembo. Calipers 13WG=319mm, 13WH=338mm.
- BR-PRADO250-F — 354x32x83.5mm; LC300 added as donor — DBA DBA3770S/DBA43770, Powerbrake D-Line. 4Runner N380 stays candidate-only.
- BR-LC100-F — 312mm IFS OEM 43512-60130 / 322mm solid-axle OEM 43512-60141 — Brembo 09.9143.11, DBA, RDA, Masuma BD-1267, Longtop.
- BR-LC80-F — 311mm OEM 43512-60090 (8/1992–1998) / 286mm (pre-8/1992) — DBA, RDA. Corrected: split is by year, not diesel vs petrol.
- BR-SEQ-XK30-F — 319mm, OEM 43512-0C010/0C011 — eBay, AM Autoparts, DFC, Detroit Axle, 1A Auto TRQ.
- BR-SEQ-XK80-F — 354mm (no OEM found) — Detroit Axle, SP Performance 44220C, Autopart Premium, AllRotors PP575358. Applies 2023+ (file label says 2022–2026 — left as-is).
- BR-FORT2-F — 338x28mm, OEM 43512-0K210 — DBA, Basco BDR10032, Bunnings, Delios, Ultima.
- BR-FORT1-F — 319x28mm, OEM 43512-0K090 — Brembo 09.D617.11, Cars245, AUTODOC, iParts, onlinecarparts.
- BR-CC-F — 305mm (no OEM found); RAV4 XA50 added as donor — Wagner BD180796E, TRQ, Beck Arnley, SP Performance 52-4202, R1 Concepts.
- BR-HA-XU80-F — 305mm; RAV4 XA50 donor confirmed — TireRack PowerStop, TRQ, Wagner BD180796E, Detroit Axle.
- BR-VENZA-F — 324mm, OEM 43512-0T010 — A-Premium, TRQ, EBC, Autopart Premium. Corrected: Highlander XU40 removed as donor (XU40 front is 328mm, rear 309mm; Venza and XU40 share no rotors).
- BR-GH-F — 340mm — Dynamic Friction 604-76172, SP Performance 44237C. Thickness split unresolved (28 vs 38mm — see conflicts).
- BR-YC-XP210-F — 283mm, OEM 43512-02390, Brembo 09.E229.11 — CarsGuide/Carsauce, Brembo, ak24parts. The 258mm figure was the Yaris hatch rotor, not the Cross.
- BR-HA-XU60-R — 281x12mm, OEM 42431-0R010; RAV4 XA40 donor confirmed — SAT, MicksGarage Brembo, CoreBrakeParts, Detroit Axle.
- BR-LC70-R-DRUM — 295mm ID, OEM 42431-60250 — Ultima AAP1868, RDA RDA6605.
- BR-LC70-R — 312x18mm (no OEM found) — Ultima AAP794, RDA RDA7677, DBA.
- BR-PAD-TNGAK-F — FMSI D1324, OEM 04465-48150 — Akebono ACT1324A, Zimmermann 24452, HERTH+BUSS J3602009. Major correction: D1324 is RAV4 Prime + Highlander XU70 + Grand Highlander ONLY. Standard RAV4 XA50 uses D2076 / 04465-0E060 (NA) or 04465-33480 (Japan) per Toyota's own 2024 pad chart. Harrier XU80 and Crown Signia removed as donors.
- BR-PAD-LC200-F — FMSI D1303, OEM 04465-60280 — BrakeLinePros, Thani Parts, FEBI D1303-8419, SKF VKBP 80635A, Masuma MS-1541X.
- BR-PAD-PRADO150-F — FMSI D976, OEM 04465-35290 — Barbaro KD2482, Spareto ABE C12111ABE-P, Thani Parts.
- BR-CAL-LC200-F — OEM 47750-60280 (LH) / 47730-60280 (RH), 4-piston Sumitomo, 51mm pistons — LAUBER 77.4996, NTY HZP-TY-046, ESEN SKV 46SKV711, TRISCAN 8170 344216. Corrected: V8 vs diesel calipers do NOT differ; 48mm-piston variant 47750-60300 exists for some trims (verify by VIN). Sequoia caliper differs (47750-0C030) — only repair kit/pistons shared.
- BR-PAD-CHR-CC-F — FMSI D2076, OEM 04465-0E060 / 04465-33480 — PowerStop 17-2076, Akebono ACT2076, BLUE PRINT ADBP420101. Note: some C-HR trims use D2065 / 04465-F4010/F4020/F4021 — verify by VIN.
- BR-ABS-PRADO150-F — OEM 89542-60050 (RH) / 89543-60050 (LH); 4Runner N280 donor confirmed — SIDAT 84.1213/AUTODOC, accio, A-Premium. 89542-04020 is the US-market 4Runner/Tacoma equivalent.

### Flipped — Suspension (14)
- SU-HUB-RAV4-XA50-F — OEM 43550-0R070 (RAV4) / 43550-0E020 (Highlander); XU70 added as donor — SKF BR931104, Timken HA590760, NTN WE61876, MOOG 513450, PFI PHU57831, 1A Auto TRQ BHA30641, Mevotech MB86323.
- SU-HUB-LC200-F — hub 43502-60190 / 43502-0C031, bearing 43570-60030 / 43570-0C010; Sequoia XK60 added as donor — PartSouq, Spareto FEBEST 0182-UZJ200F, OPTIMAL 981940L2, ESEN SKV 29SKV673, IRQE.
- SU-HUB-PRADO150-F — MOOG 515040, OEM 43502-04010 / 43570-60010; 4Runner N280 + FJ donors confirmed — Timken HA590097, SKF BR930678, Koyo DACF1091A, NSK 44BWKHS09, Mevotech H515040, Dorman 950-004. Prado 150 via GX460 J150-twin bridge — verify by VIN.
- SU-UCA-PRADO150-F — aftermarket UCA (no OEM number yet); FJ donor confirmed — Apache Offroad, SuperPro TRC6480/TRC6485, The4WDShed, Formula4x4.
- SU-SHOCK-PRADO150-F / SU-SHOCK-4RUN-N280-F / SU-SHOCK-FJ-F — KYB 341340 / TOKICO U3785, OEM 48510-35230 — TOKICO U3785, TMC 78-71371, KYB 341340 Excel-G, KYB 5510017, KYB SRG4131. Non-KDSS, non-X-REAS only.
- SU-SHOCK-PRADO120-F — KYB 341340 / TOKICO U3785, OEM 48510-35230 — TOKICO U3785, KYB 341340.
- SU-SHOCK-PRADO150-R / SU-SHOCK-4RUN-N280-R — KYB 5540040 / 340085 — JDMuscleUSA KYB 5540040, FRSport KYB 340085, KYB 1000 Series, JEGS KYB 344410. X-REAS exclusion.
- SU-SHOCK-LC200-F — KYB 340062 Excel-G, OE 48510-69405 / 48510-60180 — Trodo, iParts, onlinecarparts. AHC cars differ. Sequoia donor NOT confirmed (SU-SHOCK-SEQ-XK60-F stays uncertain).
- SU-STRUT-VENZA-F / SU-STRUT-HL-XU40-F — KYB 339216 (RH) / 339217 (LH) — HowToo, KYB Strut-Plus BSR4446–4449, TRQ SKA50096/SKA70685. Venza fitment shown 2013–2015 in KYB listings — verify early Venza by VIN.
- SU-LCA-RAV4-XA50-F — OEM 48068-0R060 (Japan-built) / 48068-0R050 (NA-built) — myautoparts1668, SZX, OtoMotors.shop. Flipped as single-vehicle verified; Harrier XU80 removed to candidate-only (1 source). Highlander XU70 is NOT a donor (48068-0E0xx numbers).

### Flipped — Wheels (20)
- WHL-5X114-RAV4-XA50-18 — 18x7.5J ET39/40/45 — arendaavto-sochi, Alibaba guides, Go-Parts (OE 4261B0R230, 4261A42150). Harrier XU80 removed as donor (its 18in wheel is 7J, not 7.5J).
- WHL-5X114-HA-XU80-18 — 18x7J ET35 — avtoreference, tirewheelguide, Venza owner's manual (18x7J). RAV4 removed as donor (7.5J vs 7J).
- WHL-5X114-CHR-17 — 17x6.5J ET45; Corolla Cross confirmed donor (ET45 trims only) — usa.parts, tirewheelguide, avtoreference, mintfit.
- WHL-5X114-CC-18 — 18x7J ET50 (US 2.0) / ET40 (Japan 1.8); C-HR confirmed donor for ET50 only — tirewheelguide, avtoreference, WheelWork.
- WHL-6X139-LC300-18 — 18x7.5J ET60, CB 95.2mm, M14x1.5; Prado 250 confirmed donor — avtoreference, RNG, tiresizefit, CNC Wheels. Corrected bore/thread from 106.1mm/M12x1.5 (Prado 150 spec).
- WHL-5X150-LC200-18 / WHL-5X150-SEQ-XK60-18 — 18x8J ET60, 5x150, CB 110.1mm, M14x1.5; each other confirmed as donors — avtoreference, CanadaBuys, thedriveradviser, autofiles, Element Wheels.
- WHL-6X139-PRADO150-17 — 17x7.5J ET25 — wheel-size.com, avtoreference. 4Runner (ET15), FJ (ET15) and Fortuner (ET30) donors all removed.
- WHL-6X139-PRADO150-18 — 18x7.5J ET25 — wheel-size.com, avtoreference. 4Runner removed as donor (N280 has no 18in wheel).
- WHL-6X139-PRADO120-17 — 17x7.5J ET30; 4Runner N210 confirmed donor — arendaavto-sochi, Hardrock.
- WHL-6X139-4RUN-N280-17 / WHL-6X139-FJ-17 — 17x7.5J ET15; each other confirmed as donors, shared OE 42611-35340/35480/35540/35580/35600 — thedriveradviser, Hardrock, Apex, vehiclesizes, DYC Wheels, eBay. Prado 150 (ET25) removed as donor from both.
- WHL-6X139-FORT2-17 — 17x7.5J ET30 — Aura Forged, Instagram OEM wheel post. Prado 150 (ET25) removed as donor.
- WHL-5X120-GH-18 (was WHL-5X114-GH-17, renamed by coordinator) — 18x7.5J ET45, 5x120, OEM 4260D0E041 — SoCal Wheels, Go-Parts. There is NO 17in Grand Highlander wheel; GH is 5x120, not 5x114.3. XU70 donor removed.
- WHL-5X120-GH-20 (was WHL-5X114-GH-20, renamed by coordinator) — 20x8J ET40, 5x120, OEM 4261A0E311 (Hollander 10526) — SoFlo, eBay, Go-Parts. XU70 donor removed.
- WHL-5X114-CS-19 — 19x7J ET40, 5x114.3, CB 60.1, M14x1.5 lug bolts — avtoreference (2023/2024/2025). Corrected thread (was M12x1.5 studs). XU70 + GH donors removed.
- WHL-5X120-CSUV-20 (was WHL-5X114-CSUV-21, renamed by coordinator) — 20x8J ET40, 5x120, Century SUV — avtoreference, auto-db, thecarspec, FitmentX. Century SUV has NO 21in wheel (factory 20in and 22in) and is 5x120.
- WHL-HUB-6X139-PRADO150-F — MOOG 515040, OEM 43502-04010 / 43570-60010 — same hub sources as SU-HUB-PRADO150-F.
- WHL-HUB-5X150-LC200-F — OEM 43502-60190 / 43570-60030 — same hub sources as SU-HUB-LC200-F.
- WHL-HUB-5X114-RAV4-XA50-F — OEM 43550-0R070 — same hub sources as SU-HUB-RAV4-XA50-F. XU70 added as donor; Harrier XU80 removed (no source lists Harrier for 43550-0R070).

### Corrected in SUVs (32, incl. 9 still uncertain)
FJ front rotor 338→319mm; LC200 338→340/354mm; RAV4 XA40 front 297→296mm, rear 284→281mm; LC80 split by year not fuel; Venza/XU40 share no rotors (donor removed); RAV4 Prime pads D1324 vs standard D2076; LC200 V8 vs diesel calipers do NOT differ; LC300 bore/thread 106.1mm/M12 → 95.2mm/M14x1.5; Prado 150/4Runner/FJ/Fortuner wheel offsets separated (ET25 vs ET15 vs ET30 — donors removed where offset differs); Grand Highlander + Century SUV 5x114.3 → 5x120 (partCodes renamed by coordinator); Crown Signia thread M12 studs → M14x1.5 lug bolts; Sequoia XK80 bore/thread 95.1mm/M14x1.5; LC300 17in bore/thread 95.2mm/M14x1.5; SWP-5X150-ON-LC300 note corrected (LC300 hub 95.2mm/M14x1.5, not 106.1mm/M12x1.5); BR-PAD-RAV4-EARLY-F: XA10 and XA20 front pads are different shapes — entry lumping them is wrong.

### Conflicts left in SUVs
BR-CHR-F (Japan-built C-HR 305mm vs non-Japan ~299mm vs Detroit Axle 296mm Japan figure; 2nd gen unverified); BR-GH-F thickness 28 vs 38mm (likely Hybrid MAX 38mm — verify by VIN); SU-SHOCK-LC300-F (OEM 48510-80B69 vs 48510-80C89 — likely trim/variant split); SU-SHOCK-RAV4-XA50-R (KYB 3440181 US vs 3440083 EU); BR-PAD-XA40-F (D1211/04465-42140, 1 source, vs D1324 catalogue listings — catalogue overreach); Crown Signia 19in (avtoreference 7Jx19 ET40 vs ThreePiece.us 19x7.5 ET35); Fortuner bore (Aura Forged 106.1mm vs carinterior.alibaba 110mm); LC200/Sequoia hub bore 110.1 vs 110.5mm (rounding); LC250/LC300 bore 95.2 vs 95.1mm (rounding).

## Toyota Trucks/Vans — 18 flipped, 5 corrected

### Flipped — Brakes (10)
- FRONT-DISC-TACOMA-1G-6LUG — OEM 43512-04020, 297mm, 22mm, 6-hole, rotor centre hole 108mm — MAX Brakes, A-Premium, Raybestos cross-ref, TireRack/Centric 120.44109.
- FRONT-DISC-TACOMA-1G-5LUG — Brembo 09.7266.10, 254mm, 5-hole, 22mm, height 41mm, bore 86mm — Brembo via Vivid Racing / LGC Racing, Motorevo guide. OEM number NOT confirmed — noted in entry.
- FRONT-DISC-TACOMA-23G — OEM 43512-04052, fits 2005–2023, 318–319mm, 6-stud, 28mm — ToyotaPartsDeal, PartsGeek Wagner BD126090E / Advics A6F057, Euro4x4parts.
- REAR-DISC-TACOMA-4G — OEM 42431-04100, rear rotor 309/310mm (12.2in) — PowerStop KOE9318, Partzeal, dealer spec listings.
- FRONT-DISC-TUNDRA-1G — OEM 43512-0C011, 318.6/319mm, 28mm, 6x139.7, rotor centre hole 108mm — Brembo 09.8196.81, MAX Brakes, AUTODOC. Note added: 106.1mm is the wheel/hub bore, not the rotor centre hole.
- FRONT-DISC-TUNDRA-2G — OEM 43512-0C020, 354/355mm, 5-hole — Brembo KT00928, 1A Auto, PowerStop, TRW DF8372S cross-ref.
- FRONT-DISC-TUNDRA-3G — OEM 43512-0C030, 354mm, 32mm, 6x139.7 — PowerStop JBR1920EVC, ToyotaPartsDeal, NiBK RN2534V.
- FRONT-DISC-SIENNA-34G — 328mm, 5-hole, vented, 3rd and 4th gen. OEM numbers differ by gen and both recorded: 3rd gen 43512-48110 / 43512-0E030, 4th gen 43512-08060 — Brembo 09.C499.11, PartsGeek Brembo KT00189, NiBK RN2417V.
- FRONT-DISC-AVANZA-4LUG — OEM 43512-BZ020 / 43512-BZ050 (also BZ180/BZ190), 233mm, SOLID, 18mm, 4-hole — NiBK RN2025, Blue Print ADT343242, Ferodo DDF1844X. Correction: entry said "vented" — sources say solid.
- FRONT-DISC-HILUX-56 — OEM 43512-35190 / 43512-35110, 289mm, vented, 20mm, 6-hole, centering 100mm. Same rotor covers 5th gen (1988–1997) and 6th gen (1997–2005) 4WD — NiBK RN1005V, Euro4x4parts. Supersedes the entry's "diameter varies" note for 4WD; 2WD caveat retained.

### Flipped — Wheels (8)
- WHL-6X139-HIACE-H100 — 6x139.7, 106.1mm bore, M12x1.5, 6Jx15 — cars-size, jp-time.club Hiace guide, NWA spacer list.
- WHL-5X114-NOAH — 5x114.3, 60.1mm, M12x1.5, OEM 15x6 ET50 / 16x6 ET50 — tirewheelguide, avtoreference, sizemywheels, DMS Engineering, fastcarcheck. Correction: 16x6.5 → 16x6.
- WHL-5X100-WISH — 5x100, 54.1mm, M12x1.5, OEM 15x6 ET45 / 16x6 ET45 — tirewheelguide, sizemywheels, fitmentx. Correction: 16x6.5 → 16x6; bore doubt resolved to 54.1mm.
- WHL-5X114-INNOVA-2G — 5x114.3, 60.1mm, M12x1.5 — autostw, alibaba Innova alloy guide, machter spacer fitment (AN140).
- WHL-5X114-INNOVA-ZENIX — 5x114.3, 60.1mm, M12x1.5 — autostw, avtoreference (2025 Zenix AG10).
- WHL-4X100-PROBOX — 4x100, 54.1mm, M12x1.5, OEM 14x5 ET39 — tirewheelguide, avtoreference, sizemywheels, cararac.
- WHL-5X100-SIENTA — 5x100, 54.1mm, M12x1.5, 2nd gen only — tirewheelguide, avtoreference, sizemywheels, autostw, fastcarcheck. Correction: 1st-gen Sienta (2003–2015) is 4x100, NOT 5x100 — removed from fitsVehicles; 3rd-gen dispute resolved to 5x100.
- WHL-5X114-LITEACE-S400 (renamed from WHL-4X100-LITEACE-S400) — Correction: LiteAce S400 (Gran Max) is 5x114.3, 60.1mm, M12x1.5, OEM 13x4.5 ET40 — the entry's 4x100 / 54.1mm / 14x5 was wrong on pattern, bore and size. Sources: BONOSS spacer data, avtoreference (2019/2024/2025 Gran Max), sizemywheels (4.5Jx13 5/114.3 ET40 d60.1 OEM).

### Corrected in Trucks/Vans (5)
Avanza disc vented → solid; Noah wheel 16x6.5 → 16x6; Wish wheel 16x6.5 → 16x6, bore doubt resolved to 54.1mm; Sienta 1st gen removed from 5x100 entry (4x100); LiteAce S400 4x100/54.1/14x5 → 5x114.3/60.1/13x4.5, partCode renamed. Coordinator: new verified entry WHL-4X100-SIENTA-1G added for the orphaned 1st-gen Sienta wheel.

### Conflicts left in Trucks/Vans
FRONT-DISC-HILUX-789 (Vigo pre-facelift 297mm/25mm, facelift 319mm/28mm, Revo 319mm/28mm — needs splitting); FRONT-DISC-SIENNA-12G (1st gen 275mm vs 2nd gen 296mm — two rotors in one entry); FRONT-DISC-TACOMA-4G (OEM 43512-04060 / 43512-04070; base ~320mm vs TRD Off-Road 340mm — needs splitting by trim); FRONT-DISC-PREVIA-1G (279 vs 271 vs 255mm; ABS vs non-ABS differ); FRONT-DISC-INNOVA (1st gen verified separately, OEM 43512-0K010, 255mm vented — NiBK RN1340V, Blue Print ADT343233, DBA — but 2nd-gen Crysta uses a different rotor, so the lumped entry can't flip); FRONT-DISC-SIENTA (1st-gen hub 4x100 so its disc differs; 3rd-gen pattern resolved to 5x100, per-generation rotor diameters not verified); FRONT-DISC-PIXIS / WHL-4X100-PIXIS (4x100/54.1 vs 4x110/56mm bore — kei-truck sources contradict); WHL-5X114-HILUX-2WD (pattern 5x114.3 agreed, bore 59mm vs 60.1mm); WHL-5X114-AVANZA-3G (still disputed 5x100 vs 5x114.3, no new evidence); WHL-6X139-COASTER (single source says bore 110.1mm not 106.1mm, rim size varies by generation — NOT corrected, flagged in notes only, pending a second source); STRUT-FRONT-SIENNA-23 (KYB 339101/339102 verified for 2nd gen only); SHOCK-FRONT-TACOMA-23 (KYB 341340 verified for 2nd gen only); HUB-FRONT-TUNDRA-2G (OEM 43570-0C010/0C011, Moog 515103, Timken BM500017/18 found, but 2WD vs 4WD hubs differ and sources disagree); REAR-DISC-TUNDRA-23G (spans 5x150 2nd gen + 6x139.7 3rd gen — left as-is); REAR-DISC-HIACE-H300 (single source only, 320mm rear, no OEM — left as-is). All other in-scope uncertain entries: no usable evidence found, left exactly as-is.

## Lexus — 101 flipped, 53 corrected

Full per-entry detail in `verification-lexus-safety-critical-2026-12-02.md`. Summary: Brakes 44 edited + 23 new verified entries; Suspension 11 edited + 4 new verified; Wheels 17 edited + 2 new verified. 23 wrong multi-generation groupings were split into correct single-generation entries (file grew 478 → 532; Suspension uncertain rose 56 → 68 because the new split entries are still unverified — corrections, not regressions). IS 500 (USE30) was removed from all F-model entries — it is not an IS F.

Key corrections: IS rear 288→307mm; LC front 380→400mm; GS430 front "larger than GS300" — wrong, both 296mm; SC400 front "larger than SC300" — wrong, both 296mm; "LX 460/570" — no LX 460 exists; TX/LM AH40 are 5x120/M14x1.5, not 5x114.3/M12x1.5 (entry renamed WHL-5X120-TX); LBX uses M14x1.5 lug bolts, not M12x1.5 studs; CT200h is 5x100/54.1, not 5x114.3; WHL-LUG-M12 had TX/LM AH40/LBX wrongly in it (removed; TX/LM added to WHL-LUG-M14); GS rear 1993–96 is 307mm vented vs 1997–05 solid (split); LS400 fronts are 275/296/315mm by year, LS430 rear 310mm vs LS400 307mm (split); LS460 has two brake sizes (334.8/315 base RWD vs 357/335 L/AWD/Sport — noted, left uncertain); CT/HS wrongly grouped with UX in brakes and suspension (split — UX 305mm, CT 255mm, HS 275mm fronts); LM wrongly grouped with TX (split); IS F/GS F/RC F front split (IS F 360mm vs GS/RC F 380mm); IS250/IS350 split (296 vs 334mm front; 291 vs 310mm rear by trim/suspension); GS F2 split three ways (GS300 296 / GS350–460 334 / F Sport 356mm); RX splits (RX300 296 vs RX330/350 319 front; XU40 309 vs AL20/AL10 338 rear; AL10 340 front); suspension generation splits by KYB number (ES, IS, GS, LS, SC, RX, LX).

Conflicts left in Lexus: LS500 base rear 335mm (3 sources) vs Power Stop CRK8391 338.0mm; RX AL20 rear 338mm vs EBC D1391 309mm (EBC treated as XU40 catalog carry-over); GX550/LX600 rear 335mm (3 aftermarket) vs dealer spec 320mm; RC F Sport front 356mm vs Detroit Axle listing both trims at 334mm; LBX thread M14 bolts vs wheel-fitment.com M12 nut; LS400 1990–92 front 275mm vs Facebook comment 289mm; UX bore 60.1mm vs tiresizefit 57.1mm (outlier); LX570 front 340mm vs Detroit Axle/Amazon 353mm (353mm is the mis-listed Tundra part); LS460 two-size split, messy trim boundary (2009 L RWD under both kits — left uncertain); CT200h rear 259 vs 279mm; IS rear strut 551132 (PartsGeek says RWD+AWD, shocksurplus says AWD-only pair — flipped with verify-by-VIN note); LS500 F Sport 400/359mm single-source (noted, not flipped separately); NX 2nd-gen rear ~318mm and TX brakes dealer-spec-only (left uncertain); single-source KYB numbers left uncertain (ES XV60 KA15002, GS S160 rear 341267, RX XU10 rear 334263/4, LS400 rear strut).

Caveats: suspension flips rest on KYB bare-strut numbers where the entry is a strut assembly (spring rates still vary by trim — notes say so); IS XE20 AWD front attribution (551126/7) is inferred from fitment ranges, flagged in the note; SC430 2006–10 front strut and IS XE40 struts/brakes remain unverified; GX J120/J150 shocks unproven (mount SM5413 is shared, shock itself unconfirmed).

## What remains

- In-scope uncertain after this pass: **303 of 597** (Cars 71, SUVs 68, Trucks/Vans 78, Lexus 86). Concentrated in Suspension — mostly springs, links, LCAs and rear shocks with no clean 2-source part number — and in multi-generation lumped brake entries that need splitting (Hilux Vigo/Revo, Sienna 1st/2nd gen, Tacoma 4th-gen trims, Innova 1st/2nd gen, Previa 1st gen).
- Disputed and still open (do not resolve by majority): Avanza W100 pattern, Sienta 3rd-gen wheel size (15x5.5 entry still needed), Wish/Isis/Sienta bores, Coaster bore 106.1 vs 110.1mm (single source), Avanza 3rd-gen pattern 5x100 vs 5x114.3, Pixis/Hijet 4x100 vs 4x110, Hilux 2WD bore 59 vs 60.1mm, LS460 brake-size trim boundary, CT200h rear 259 vs 279mm, GX550/LX600 rear 335 vs 320mm.
- This was public-source only (no dealer EPC) — not a 100% factory guarantee.
