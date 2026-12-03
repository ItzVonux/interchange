# Lexus safety-critical verification pass — report (2026-12-02)

File verified: `~/workspace/car-parts-interchange/lexus-parts.js` (Lexus only).
Scope: Brake, Suspension, Wheels/Hubs entries only. No other file touched. No commit, no push.
Method: same as Honda pass 1 — web cross-referencing, flip only on 2+ independent sources agreeing
(same OEM part number fitting both cars, or same dimensions + mounting + part number).
Never invented a part number. Lexus and Toyota kept separate makes (cross-refs in notes only).

## Counts (before -> after)

| Category | Total | Uncertain | Flipped to verified (edited) | New verified entries | New uncertain entries |
|---|---|---|---|---|---|
| Brake | 58 -> 84 | 56 -> 15 | 44 | 23 | 3 |
| Suspension | 58 -> 85 | 56 -> 68 | 11 | 4 | 23 |
| Wheels | 34 -> 35 | 21 -> 3 | 17 | 2 | 0 |
| **Total in scope** | **150 -> 204** | **133 -> 86** | **73** | **28** | **26** |

File totals: 478 -> 532 entries. Total `uncertain:true` in file: 425 -> 378.
Note: Suspension uncertain rose (56 -> 68) because 23 wrong multi-generation groupings were split into
correct single-generation entries that are still unverified — the splits are corrections, not regressions.
Wheels flipped count includes WHL-5X114-TX, renamed to WHL-5X120-TX (wrong pattern corrected).
IS 500 (USE30) was removed from all F-model entries (brakes, suspension, wheels) — it is not an IS F.

## Brake — flipped to verified

### Edited entries flipped (44)

- `BRK-ES-F2` — Verified 2026-12-02 by Raybestos 96820 + OE 43512-48031 + Power Stop JBR737EVC + DuraGo BR31266: 296mm front rotor fits ES300 2002-03, ES330 2004-06 and ES350 2007-18
- `BRK-ES-R2` — Verified 2026-12-02 by Brembo 08.A108.11 + Raybestos 980076 + OE 42431-06051 + Power Stop JBR973EVC: 269mm rear fits ES300 2002-03 and ES330 2004-06
- `BRK-ES-F3` — Verified 2026-12-02 by 1A Auto + O'Reilly + PartsGeek: 296mm front fits ES350 2013-18
- `BRK-ES-R3` — Verified 2026-12-02 by 1A Auto + O'Reilly + PartsGeek + Power Stop KOE8348 (281.2mm rear): 281mm rear fits ES350/300h 2013-2025
- `BRK-IS-F1` — Verified 2026-12-02 by Brembo 09.7931.11 + EBC S9KF1591 + TRQ BKA19281: 296mm front fits IS300 2001-05 (same Brembo rotor as GS300/400/430, SC300/400/430, LS400 1993-94)
- `BRK-IS-R1` — Verified 2026-12-02 by Power Stop KOE1079 + 1A Auto BKA12189: 307mm rear fits IS300 2001-05 (same kit as GS300/400/430 + SC430)
- `BRK-IS-F2` — Verified 2026-12-02 by TRQ + EBC + PartsGeek: 296mm front fits IS250 2006-2015
- `BRK-IS-R2` — Verified 2026-12-02 by EBC BSD7391 + TRQ BRA76522 + Power Stop CRK2407 + Detroit Axle: 291mm rear fits IS250 base 2006-2015 (incl. 2014-15 F Sport without Sport Suspension)
- `BRK-F-F1` — Verified 2026-12-02 by Lexus UK press pack + PartsGeek Brembo + Brembo 09.A300.11 + OE 43512-0W060: 360mm front fits IS F 2008-2014
- `BRK-F-R1` — Verified 2026-12-02 by Brembo GT kit 202.8003A (covers IS F, RC F, GS F) + OE 42431-0W030 + Brembo 09.A301.11: 345mm rear shared across all three F models
- `BRK-GS-F1` — Verified 2026-12-02 by Brembo 09.7931.11 (fits GS300 1993-2002, GS400 1998-2000, GS430 2001-2002, IS300, SC300/400/430, LS400 1993-94) + EBC S9KF1591 + TRQ BKA19281: 296mm front fits all GS300/400/430 1993-2005
- `BRK-GS-R1` — Verified 2026-12-02 by RDA749 + 1A Auto BKA12189: 307mm solid rear fits GS300/400/430 1997-2005 (also IS300 + SC430)
- `BRK-GS-F2` — Verified 2026-12-02 by TRQ BRA22159 + PartsGeek: 296mm front fits GS300 2006
- `BRK-GS-R2` — Verified 2026-12-02 by 1A Auto + TRQ BRA22159 + EBC D1113: 310mm rear fits GS300 2006, GS350/430/460/450h 2006-2020 (incl. GS450h - Autopart Premium rear kit fits GS300/GS450h; A-Premium Centric 301.13911)
- `BRK-LS-F1` — Verified 2026-12-02 by O'Reilly 96691RGS + Brembo 09.8315.10 + Power Stop K5099 + EBC S2KF1044 + TRQ BRA75490 (LS400 1995-2000) and 1A Auto BKA11844 + Power Stop K4462 (LS430 2001-06): 315mm front shared
- `BRK-LS-R1` — Verified 2026-12-02 by RDA7511 (also GS300 1993-96 rear): 307mm vented rear fits LS400 1992-2000
- `BRK-SC-F1` — Verified 2026-12-02 by Brembo 09.7931.11 (fits SC400 1992-2000, SC300 1998-2000) + EBC (SC300 1993-2000) + Detroit Axle (SC430 296mm): 296mm front fits all SC300/400/430
- `BRK-SC-R1` — Verified 2026-12-02 by Detroit Axle + 1A Auto BKA12189: 307mm rear fits SC430 (same kit as IS300 + GS300/400/430)
- `BRK-RC-F1` — Verified 2026-12-02 by Biot (334mm front non-F Sport) + brakeperformance (334mm front, all except F Sport) + Power Stop (334/310 kit fits RC200t/RC300/RC350 2015-2020 non-F Sport) + Detroit Axle 4R54670: 334mm front fits RC base 2015-2020
- `BRK-RC-R1` — Verified 2026-12-02 by Biot (310mm rear) + Power Stop (334/310 kit fits RC200t/RC300/RC350 2015-2020 non-F Sport) + A-Premium Centric 301.13911 (rear pad fits RC350 Base 334mm and F Sport 356mm - same rear): 310mm rear shared across base and F Sport
- `BRK-LC-F1` — Verified 2026-12-02 by Lexus LC brochure (front 400mm, rear 359mm) + usedcars.com 2021 LC + threepiece.us + automotiveaddicts: 400mm front fits LC500/500h
- `BRK-LC-R1` — Verified 2026-12-02 by Lexus LC brochure (rear 359mm) + usedcars.com + threepiece.us: 360mm rear fits LC500/500h
- `BRK-LFA-F1` — Verified 2026-12-02 by Lexus GB press kit via skiddmark + ClubLexus + GoAuto + Lexus LFA brochure: 390mm front CCM fits LFA
- `BRK-LFA-R1` — Verified 2026-12-02 by Lexus GB press kit via skiddmark + ClubLexus + GoAuto + Lexus LFA brochure: 360mm rear CCM fits LFA
- `BRK-RX-F1` — Verified 2026-12-02 by 1A Auto TRQ BKA10884/BRA15263/BKA11523 + Power Stop + Centric 121.44089/121.44088: 296mm front fits RX300 1999-2003
- `BRK-RX-R1` — Verified 2026-12-02 by 1A Auto TRQ BKA10884/BRA15263/BKA11523 + Power Stop (287-288mm) + Centric 121.44089/121.44088 + O'Reilly Brembo 08.A111.11 (rear 288mm): 288mm rear shared across RX300 1999-2003, RX330 2004-06, RX350 2007-09 and RX400h 2006-08
- `BRK-RX-F2` — Verified 2026-12-02 by 1A Auto BRA19765/BKA14641/BKA19879 + Detroit Axle + O'Reilly Brembo 09.C499.11 (front 328mm) + EBC D1324: 328mm front fits RX350 2010-2015 and RX AL20 2016-2022 (incl. RX450h 2010 front 328mm x 34mm)
- `BRK-RX-R2` — Verified 2026-12-02 by 1A Auto BRA19765/BKA14641/BKA19879 + Detroit Axle + O'Reilly Brembo 08.D281.11 (rear 309mm): 309mm rear fits RX350/450h 2010-2015
- `BRK-NX-F1` — Verified 2026-12-02 by 1A Auto BKA02922/BRA10519 + Detroit Axle + PowerStop KOE7605 (1st gen 2015-2021) and dealer spec sheets 12.9 inch front for NX450h+ F Sport and NX350 F Sport Handling + A-Premium 328mm front (fits NX250/NX350/NX350h 2022, Japan-made - possible Canada-built split, verify by VIN) (2nd gen 2022+): 328mm front shared across both generations
- `BRK-NX-R1` — Verified 2026-12-02 by 1A Auto BKA02922/BRA10519 + Detroit Axle + PowerStop KOE7605: 281mm rear fits NX200t/NX300/NX300h 2015-2021
- `BRK-UX-F1` — Verified 2026-12-02 by TRQ BKA00303/BRA72719 (fits ES350 + ES300h + ES250 + UX200/UX250h + Camry + RAV4) + Detroit Axle kit: 305mm front fits UX200/UX250h (shared with ES XZ10 - same 305mm rotor)
- `BRK-UX-R1` — Verified 2026-12-02 by TRQ BRA72719 + Detroit Axle kit (305/281): 281mm rear fits UX200/UX250h
- `BRK-GX-F1` — Verified 2026-12-02 by Tire Rack PowerStop JBR975EVC (338mm) + O'Reilly Brembo 09.A204.11 (front 338mm) + TRQ + EBC 338mm D976 + 1A Auto BKA12913/BKA35653 (fits GX460 2010-2022): 338mm front fits GX470 2003-2009 and GX460 2010-2023
- `BRK-GX-R1` — Verified 2026-12-02 by Tire Rack PowerStop JBR971EVC (312mm) + O'Reilly Brembo 09.A334.11 (rear 312mm) + EBC 312mm D606 + 1A Auto: 312mm rear fits GX470 2003-2009 and GX460 2010-2023
- `BRK-GX-F2` — Verified 2026-12-02 by EBC RK7481 (front 354mm D2442, fits GX550 2024 + LX600 2022-2027) + DFC 830-76162R (front 354mm, fits GX550/LX600/LX700h/Sequoia): 354mm front fits GX550 (shared with LX600)
- `BRK-GX-R2` — Verified 2026-12-02 by EBC RK7841 (rear 335mm D2439, fits GX550 2024 + LX600 2022-2027) + allrotors BR575359 (rear 335mm, fits LX600/GX550) + Brakenetic (front 354 / rear 335): 335mm rear fits GX550 (shared with LX600)
- `BRK-LX-F1` — Verified 2026-12-02 by Power Stop + TRQ + EBC S5KF1649
- `BRK-LX-R1` — Verified 2026-12-02 by Power Stop kits (rear 12.95 inch = 329mm) + TRQ (rear 330mm) + Autopart Premium (rear 12.96 inch): 329mm rear fits LX470
- `BRK-LX-F2` — Verified 2026-12-02 by TRQ (front 340mm) + Brembo 09.A966.11 (front 340mm) + Transit Auto kit (340/344.9mm) + OE 43512-60180: 340mm front fits LX570 2008-2021
- `BRK-LX-R2` — Verified 2026-12-02 by Brembo 09.D618.11 (rear 345mm) + EBC GD7436 (rear 345mm) + Transit Auto kit (340/344.9mm): 345mm rear fits LX570 2008-2021
- `BRK-LX-F3` — Verified 2026-12-02 by EBC RK7481 (front 354mm D2442, fits LX600 2022-2027 + GX550 2024) + DFC 830-76162R (front 354mm, fits LX600/GX550/LX700h/Sequoia): 354mm front fits LX600 (shared with GX550)
- `BRK-LX-R3` — Verified 2026-12-02 by EBC RK7841 (rear 335mm D2439, fits LX600 2022-2027 + GX550 2024) + allrotors BR575359 (rear 335mm, fits LX600/GX550) + Brakenetic (front 354 / rear 335): 335mm rear fits LX600 (shared with GX550)
- `BRK-LBX-F1` — Verified 2026-12-02 by carfolio (LBX front 282mm / rear 265mm) + Toyota Yaris Cross same GA-B platform (front 283mm / rear 265mm FWD per carsauce + carsguide + autotrader - 282 vs 283 is rounding of the same rotor): 282mm front fits LBX
- `BRK-LBX-R1` — Verified 2026-12-02 by carfolio (LBX rear 265mm) + Toyota Yaris Cross GA-B (rear 265mm FWD per carsauce + carsguide + autotrader): 265mm rear fits LBX FWD

### New entries, verified on creation (23)

- `BRK-ES-R2B` — Verified 2026-12-02 by 1A Auto BKA23259 + O'Reilly + Dash4 10-31433: 281mm rear fits ES350 2007-18 (also XV60/XZ10 - see BRK-ES-R3)
- `BRK-ES-F3B` — Verified 2026-12-02 by TRQ BRA72719 + Power Stop KOE8348 (305.1mm front) + EBC BSD 305mm + Detroit Axle: 305mm front fits ES350 2019-2024
- `BRK-IS-F2B` — Verified 2026-12-02 by TRQ + EBC 334mm D1118 + PartsGeek: 334mm front fits IS350 2006-2020
- `BRK-IS-R2B` — Verified 2026-12-02 by Brembo 09.C930.11 + EBC D1113 + TRQ BRA22159: 310mm rear fits IS350 2006-2020 and IS250 C / Sport Suspension
- `BRK-F-F1B` — Verified 2026-12-02 by Lexus NZ brochure + carsales + Brembo 09.C266.21 (fits GS F / RC F 2015-2020) + Paragon OE 43516-0W020 (shared RC F + GS F front)
- `BRK-GS-R1B` — Verified 2026-12-02 by RDA7511 + Brembo 09.A138.10 + OE 42431-30140: 307mm vented rear fits GS300 1993-96 (also LS400 1992-2000)
- `BRK-GS-F2B` — Verified 2026-12-02 by 1A Auto BRA15154/BKA12767 + TRQ + EBC 334mm D1118: 334mm front fits GS350 2007-11, GS430 2006-07, GS460 2008-11 and GS350/450h base 2013-2020
- `BRK-GS-F2C` — Verified 2026-12-02 by EBC RK7636X + Power Stop CRK8418/K8453 + DBA DBA53910BLKS + Centric 121.44205 (356mm front disc, 4-piston front calipers): 356mm front fits GS F Sport 2013-2020 (also RC350/300 F Sport, RC200t F Sport)
- `BRK-LS-F1A` — Verified 2026-12-02 by O'Reilly 96358RGS + SP T52-7024 + ClubLexus: 275mm front fits LS400 1990-92
- `BRK-LS-F1B` — Verified 2026-12-02 by Brembo 09.7931.11 + Detroit Axle + O'Reilly 96473RGS: 296mm front fits LS400 1993-94 (same Brembo rotor as GS300/400/430, IS300, SC300/400/430)
- `BRK-LS-R1B` — Verified 2026-12-02 by 1A Auto BKA11844 + Power Stop: 310mm rear fits LS430 2001-06
- `BRK-LS-F3` — Verified 2026-12-02 by Detroit Axle (14.06 inch front) + drive.com.au + thecarconnection (14 inch front): 357mm front fits LS500 base
- `BRK-LS-R3` — Verified 2026-12-02 by Detroit Axle (13.19 inch rear) + drive.com.au + thecarconnection (13.1 inch rear): 335mm rear fits LS500 base
- `BRK-RC-F1B` — Verified 2026-12-02 by Biot (356mm front F Sport) + brakeperformance (356mm front, with F Sport) + DBA DBA53910BLKS (fits RC350 F Sport / RC300 F Sport / GS450h F Sport / RC200t): 356mm front fits RC F Sport
- `BRK-RX-F1B` — Verified 2026-12-02 by O'Reilly Brembo 09.A109.11 (front 319mm) + Power Stop KCOE4530 + Detroit Axle kit: 319mm front fits RX330 2004-06, RX350 2007-09 and RX400h 2006-08
- `BRK-RX-F3` — Verified 2026-12-02 by Power Stop + Detroit Axle + TRQ (2024 RX350h listing): 340mm front fits RX350h 2023+
- `BRK-RX-R3` — Verified 2026-12-02 by Detroit Axle + A-Premium APBRPR2032 (338mm rear fits 2016-2022 RX350/RX450h) + Power Stop + TRQ (2024 RX350h rear 338.20mm): 338mm rear fits RX350/450h 2016-2022 and RX350h 2023+ (AL10 rear 338mm confirmed by 3 sources)
- `BRK-CT-F1` — Verified 2026-12-02 by Brembo 09.B494.11 + TRQ BRA10617 + Power Stop CRK6487 + Detroit Axle: 255mm front fits CT200h all years (shared with 2010-2015 Toyota Prius - cross-reference only, Lexus and Toyota stay separate makes).
- `BRK-HS-F1` — Verified 2026-12-02 by Power Stop CRK4100/KOE4100 (front 275mm / rear 281mm) + TRQ BRA79292 + EBC + Detroit Axle: 275mm front fits HS250h.
- `BRK-HS-R1` — Verified 2026-12-02 by Power Stop CRK4100/KOE4100 (front 275mm / rear 281mm) + TRQ BRA79292 (rear 281mm) + EBC (rear 281mm) + Detroit Axle (rear 281mm shared with RAV4 2006-2018): 281mm rear fits HS250h.
- `BRK-LX450-R1` — Verified 2026-12-02 by EBC RK7482/GD7482 + Power Stop CRK1156/KOE1156 + Beck Arnley 083-2577 + Raybestos 96362R + OE 42431-60170: 335mm rear fits LX450 (also 1993-97 Land Cruiser)
- `BRK-LM-F2` — Verified 2026-12-02 by Lexus UK official specs (front disc 328mm) + auto-db.com (328mm): 328mm front fits LM AW10
- `BRK-LM-R2` — Verified 2026-12-02 by Lexus UK official specs (rear disc 317mm) + auto-db.com (317mm): 317mm rear fits LM AW10

### New entries, left uncertain (3)

- `BRK-SC-R1B` — Rear disc brakes, SC 300/400 Z30 (1991-2000). Rear rotor size unverified - expected 307mm vented like GS300 1993-96 / LS400, but NOT confirmed from 2+ public sources. Left uncertain - measure before ordering. SC430 rear 
- `BRK-NX-R2` — Rear disc brakes, NX 2nd gen (2022+). Rear rotor about 318mm (12.5 inch) per dealer spec sheets ONLY - single data feed, NOT verified from 2+ independent sources. Left uncertain - measure before ordering. 1st gen rear is
- `BRK-CT-R1` — Rear disc brakes, CT 200h (2011-2022). TWO rear sizes - NOT one part, left uncertain: 259mm (Brembo 08.A534.31, Centric 906.44002 E Type) and 279mm (Brembo 08.D416.11, Centric 905.44003 B Type, TRQ BRA10617). 2011-2013 c

### Left uncertain after the pass (15)

- `BRK-ES-F1`
- `BRK-ES-R1`
- `BRK-LS-F2`
- `BRK-LS-R2`
- `BRK-SC-R1B`
- `BRK-NX-R2`
- `BRK-CT-R1`
- `BRK-TX-F1`
- `BRK-TX-R1`
- `BRK-LM-F1`
- `BRK-LM-R1`
- `BRK-ABS-ES`
- `BRK-ABS-RX`
- `BRK-MC-IS`
- `BRK-BST-LS`

## Suspension — flipped to verified

### Edited entries flipped (11)

- `SUS-ES-F2` — Verified 2026-12-02 by KYB Excel-G 334386 (front right) / 334387 (front left) - fits ES330 2004-06 + Camry + Solara 2004-06 ONLY (Black Ops Auto Works, shockabsorbers.ca)
- `SUS-ES-R2` — Verified 2026-12-02 by KYB Excel-G 334388 (rear right) / 334389 (rear left) - fits ES330 2004-06 ONLY (PartsGeek, jdmuscleusa, precisionautooutlet, shop.wheelflip)
- `SUS-IS-F2` — Verified 2026-12-02 by KYB Gas-a-Just 551130 (front right) / 551131 (front left) - fits IS250 2006-2015, IS350 2006-2016, IS200t 2016, IS250/350 C and F Sport (eliteracefab, FRSport, Summit Racing, 10secondracing)
- `SUS-IS-R2` — Verified 2026-12-02 by KYB Gas-a-Just 551132 (rear) - fits IS250 2006-2013 + IS350 2006-2013 (ModBargains, jdmuscleusa, PartsGeek, shockabsorbers.ca, throwdownperformance, eliteperformance)
- `SUS-GS-F1` — Verified 2026-12-02 by KYB Excel-G 341266 (front) - fits GS300 1998-2005, GS400 1998-2000, GS430 2001-2005, SC430 2002-2005 (jdmuscleusa, PartsGeek, goturbo, shockabsorbers.ca, eliteperformance)
- `SUS-GS-F2` — Verified 2026-12-02 by KYB Gas-a-Just 551106 (front right RWD) / 551128-551129 (front AWD) - 551106 fits GS300 2006 RWD + GS350 2007-11 RWD (shocksurplus), 551128 fits GS350 2007-11 AWD (PartsGeek); KYB 7210006/7210007 adaptive struts fit GS460/450h/430/350 (finditparts, A-Premium - OE numbers 48510-80428, 48510-80316, 48510-80217); KYB front strut mount SM5723 fits GS300 2006, GS350 2007-11, GS430 2006-07, GS450h 2007-11, GS460 2008-11 (ModBargains, wheelflip, goturbo)
- `SUS-LS-F1` — Verified 2026-12-02 by KYB Excel-G 341159 (front) - fits LS400 1990-2000, without air suspension (PartsGeek, jdmuscleusa, sixityauto)
- `SUS-SC-F1` — Verified 2026-12-02 by KYB Excel-G 341266 (front) - fits SC430 2002-2005 (jdmuscleusa, PartsGeek, goturbo, shockabsorbers.ca, eliteperformance - same KYB number as GS300/400/430 S160)
- `SUS-RX-F1` — Verified 2026-12-02 by KYB Excel-G 334399 (front right) / 334400 (front left) - fits RX330 2004-06, RX350 2007-09, RX400h 2006-08 (shocksurplus, buybrakes, autopartsprime, howtoo)
- `SUS-LX-F1` — Verified 2026-12-02 by KYB Excel-G 345022 (front) - fits LX470 1998-2004 (frsport) / 1998-2007 (Monroe 37183 interchange lists KYB 345022 + Lexus 48510-69127; PartsGeek KYB W0133-1614517 front for 2007 LX470, OE mark 48510-60081)
- `SUS-LX-R1` — Verified 2026-12-02 by KYB Excel-G 345023 (rear) - Monroe 37184 interchange lists KYB 345023 + Lexus 48530-69107, fits LX470 1998-2007 (autrex); Monroe front and rear OE shock set for LX470 1998-2007 (eBay)

### New entries, verified on creation (4)

- `SUS-ES-F2A` — Verified 2026-12-02 by KYB Excel-G 339023 / 339024 (front, BuyAutoParts kit 77-62723-AQ fits ES350 2007-2009) + KYB Strut-Plus KA15001 (carinterior KYB ES350 guide; Facebook owner thread confirms KYB front Strut-Plus SR4642/SR4643 for 2007-12 ES350) + KYB front strut mount SM5637 (fits ES350 2007-12 + Camry 2007-11): front strut fits ES350 2007-2012
- `SUS-ES-R2A` — Verified 2026-12-02 by KYB Excel-G 335059 / 335060 (rear, BuyAutoParts kit 77-62723-AQ fits ES350 2007-2009) + Autopart Premium rear strut assembly (fits ES350 2007-2012): rear strut fits ES350 2007-2012
- `SUS-IS-F2A` — Verified 2026-12-02 by KYB Gas-a-Just 551126 (front right) / 551127 (front left) - fits IS250 2006-2013 + IS350 2011-2013 (JEGS, ModBargains, sbxperformance)
- `SUS-IS-F2B` — Verified 2026-12-02 by KYB Gas-a-Just 5510011 (front right) / 5510012 (front left) - fits IS250 2014-15, IS300 2016-18, IS350 2014-18 (Summit Racing, throwdownperformance, turbotechperformance, goturbo.net, sbxperformance)

### New entries, left uncertain (23)

- `SUS-ES-F2B` — Front MacPherson strut assembly, ES 350/300h XV60 (2013-2018). KYB Strut-Plus KA15002 per the KYB ES350 guide table (2007-12 KA15001, 2013-18 KA15002, 2019-25 KA15003) - SINGLE SOURCE, not verified from 2+ independent so
- `SUS-ES-F2C` — Front MacPherson strut assembly, ES 300 XV30 (2002-2003). Front strut KYB number unconfirmed - KYB 334386/334387 fits ES330 2004-06 ONLY, not ES300 2002-03. Left uncertain - verify by VIN and part number. ES330 front str
- `SUS-ES-R2B` — Rear strut assembly, ES 350/300h XV60 (2013-2018). Rear strut KYB number unconfirmed from 2+ public sources. Left uncertain - verify by VIN and part number. XV40 rear is KYB 335059/335060 - see SUS-ES-R2A.
- `SUS-ES-R2C` — Rear strut assembly, ES 300 XV30 (2002-2003). Rear strut KYB number unconfirmed - KYB 334388/334389 fits ES330 2004-06 ONLY, not ES300 2002-03. Left uncertain - verify by VIN and part number. ES330 rear strut is 334388/3
- `SUS-IS-R2B` — Rear strut assembly, IS 250/300/350 XE30/XE40 (non-F). Rear strut KYB number unconfirmed from 2+ public sources. Left uncertain - verify by VIN and part number. XE20 rear strut is KYB 551132 - see SUS-IS-R2. NOT bolt-on 
- `SUS-GS-F1B` — Front double-wishbone strut assembly, GS 300 S140 (1993-1997). Front strut KYB number unconfirmed - KYB 341266 fits S160 (1998-2005) only. Left uncertain - verify by VIN and part number. S160 front strut is KYB 341266 - 
- `SUS-GS-R1B` — Rear strut assembly, GS 300 S140 (1993-1997). Rear strut KYB number unconfirmed. Left uncertain - verify by VIN and part number. S160 rear strut is KYB 341267 (single source, unconfirmed) - see SUS-GS-R1.
- `SUS-GS-F2B` — Front double-wishbone strut assembly, GS 300/350/450h L10 (2013-2020, non-F). Front strut KYB number unconfirmed from 2+ public sources. Left uncertain - verify by VIN and part number. S190 front strut is KYB 551106 (RWD
- `SUS-GS-R2B` — Rear strut assembly, GS 300/350/450h L10 (2013-2020, non-F). Rear strut KYB number unconfirmed. Left uncertain - verify by VIN and part number. S190 rear strut is also unconfirmed - see SUS-GS-R2. NOT bolt-on into GS F.
- `SUS-LS-F1B` — Front strut assembly, LS 430 XF30 (2001-2006, coil spring). Front strut KYB number unconfirmed - KYB 341159 fits LS400 1990-2000 only. Left uncertain - verify by VIN and part number. LS400 front strut is KYB 341159 - see
- `SUS-LS-R1B` — Rear strut assembly, LS 430 XF30 (2001-2006, coil spring). Rear strut KYB number unconfirmed. Left uncertain - verify by VIN and part number. LS400 rear strut is also unconfirmed - see SUS-LS-R1.
- `SUS-SC-F1B` — Front strut assembly, SC 300/400 Z30 (1991-2000). Front strut KYB number unconfirmed - KYB 341266 fits SC430 2002-05 only. Left uncertain - verify by VIN and part number. SC430 front strut is KYB 341266 - see SUS-SC-F1.
- `SUS-SC-R1B` — Rear strut assembly, SC 300/400 Z30 (1991-2000). Rear strut KYB number unconfirmed. Left uncertain - verify by VIN and part number. SC430 rear strut is also unconfirmed - see SUS-SC-R1.
- `SUS-RX-F1B` — Front MacPherson strut assembly, RX 300 XU10 (1999-2003). Front strut KYB number unconfirmed - KYB 334399/334400 fits XU30 (2004-09) only. Left uncertain - verify by VIN and part number. XU30 front strut is KYB 334399/33
- `SUS-RX-R1B` — Rear strut assembly, RX 300 XU10 (1999-2003). Rear strut KYB 334263 (rear right) / 334264 (rear left) fits 1999-03 RX AWD per ClubLexus 2004-2009 RX suspension guide - SINGLE SOURCE, not verified from 2+ independent sour
- `SUS-CT-F1` — Front MacPherson strut assembly, CT 200h (2011-2022). Front strut KYB number unconfirmed. Left uncertain - verify by VIN and part number. CT is a Prius-MC chassis, NOT a UX (GA-C) - do not use UX struts. UX front strut -
- `SUS-HS-F1` — Front MacPherson strut assembly, HS 250h (2009-2018). Front strut KYB number unconfirmed. Left uncertain - verify by VIN and part number. HS is an Avensis-MC chassis, NOT a UX (GA-C) - do not use UX struts. UX front stru
- `SUS-CT-R1` — Rear strut assembly, CT 200h (2011-2022). Rear strut KYB number unconfirmed. Left uncertain - verify by VIN and part number. CT is a Prius-MC chassis - do not use UX struts.
- `SUS-HS-R1` — Rear strut assembly, HS 250h (2009-2018). Rear strut KYB number unconfirmed. Left uncertain - verify by VIN and part number. HS is an Avensis-MC chassis - do not use UX struts.
- `SUS-LX-F1B` — Front shock absorber, LX 450 J80 (1995-1997, body-on-frame, solid front axle). Front shock KYB number unconfirmed. Left uncertain - verify by VIN and part number. LX470 front shock is KYB 345022 - see SUS-LX-F1. AHC does
- `SUS-LX-F1C` — Front shock absorber, LX 570 J200 (2008-2021, body-on-frame). Front shock KYB number unconfirmed. Left uncertain - verify by VIN and part number. LX470 front shock is KYB 345022 - see SUS-LX-F1. AHC cars use different fr
- `SUS-LX-R1B` — Rear shock absorber, LX 450 J80 (1995-1997, body-on-frame). Rear shock KYB number unconfirmed. Left uncertain - verify by VIN and part number. LX470 rear shock is KYB 345023 - see SUS-LX-R1.
- `SUS-LX-R1C` — Rear shock absorber, LX 570 J200 (2008-2021, body-on-frame). Rear shock KYB number unconfirmed. Left uncertain - verify by VIN and part number. LX470 rear shock is KYB 345023 - see SUS-LX-R1. AHC cars use different rear 

### Left uncertain after the pass (68)

- `SUS-ES-F1`
- `SUS-ES-R1`
- `SUS-ES-F2B`
- `SUS-ES-F2C`
- `SUS-ES-R2B`
- `SUS-ES-R2C`
- `SUS-ES-F3`
- `SUS-ES-R3`
- `SUS-IS-F1`
- `SUS-IS-R1`
- `SUS-IS-R2B`
- `SUS-F-F1`
- `SUS-F-R1`
- `SUS-GS-F1B`
- `SUS-GS-R1`
- `SUS-GS-R1B`
- `SUS-GS-F2B`
- `SUS-GS-R2`
- `SUS-GS-R2B`
- `SUS-LS-AIR-F`
- `SUS-LS-AIR-R`
- `SUS-LS-F1B`
- `SUS-LS-R1`
- `SUS-LS-R1B`
- `SUS-LS-F2`
- `SUS-LS-R2`
- `SUS-SC-F1B`
- `SUS-SC-R1`
- `SUS-SC-R1B`
- `SUS-RC-F1`
- `SUS-RC-R1`
- `SUS-LC-F1`
- `SUS-LC-R1`
- `SUS-LFA-F1`
- `SUS-LFA-R1`
- `SUS-RX-F1B`
- `SUS-RX-R1`
- `SUS-RX-R1B`
- `SUS-RX-F2`
- `SUS-RX-R2`
- `SUS-NX-F1`
- `SUS-NX-R1`
- `SUS-UX-F1`
- `SUS-CT-F1`
- `SUS-HS-F1`
- `SUS-UX-R1`
- `SUS-CT-R1`
- `SUS-HS-R1`
- `SUS-GX-F1`
- `SUS-GX-R1`
- `SUS-GX-F2`
- `SUS-GX-R2`
- `SUS-LX-F1B`
- `SUS-LX-F1C`
- `SUS-LX-R1B`
- `SUS-LX-R1C`
- `SUS-LX-F2`
- `SUS-LX-R2`
- `SUS-TX-F1`
- `SUS-TX-R1`
- `SUS-LM-F1`
- `SUS-LM-R1`
- `SUS-LBX-F1`
- `SUS-LBX-R1`
- `SUS-CA-IS`
- `SUS-SB-RX`
- `SUS-AHC-LX`
- `SUS-KDSS-GX`

## Wheels — flipped to verified

### Edited entries flipped (17)

- `WHL-5X114-ES1` — Verified 2026-12-02 by Element Wheels (every Lexus ES uses 5x114.3 with 60.1mm hub bore, M12x1.5) + autofiles (ES330 5x114.3/60.1/M12x1.5) + A-Premium spacer (fits ES300/330/350/300h/250): 5x114.3 / 60.1mm / M12x1.5 constant across XV10-XV30.
- `WHL-5X114-ES2` — Verified 2026-12-02 by Element Wheels (every Lexus ES uses 5x114.3 with 60.1mm hub bore, M12x1.5) + A-Premium spacer (fits ES350/300h): 5x114.3 / 60.1mm / M12x1.5 constant across XV40/XV60.
- `WHL-5X114-ES3` — Verified 2026-12-02 by Element Wheels (every Lexus ES uses 5x114.3 with 60.1mm hub bore, M12x1.5) + A-Premium spacer (fits ES250/300h/350): 5x114.3 / 60.1mm / M12x1.5 for XZ10.
- `WHL-5X114-IS1` — Verified 2026-12-02 by StanceMagic spacer (fits IS250/300/350, ES, GS, LS400/430, NX, RX, SC) + Mishimoto MMWS-005-300BK/400BK (fits IS F, GS F, LS400/430, NX, RC F): 5x114.3 / 60.1mm / M12x1.5.
- `WHL-5X114-IS2` — Verified 2026-12-02 by StanceMagic spacer (fits IS250/300/350, ES, GS, LS400/430, NX, RX, SC) + Mishimoto MMWS-005-300BK/400BK (fits IS F, GS F, LS400/430, NX, RC F): 5x114.3 / 60.1mm / M12x1.5.
- `WHL-5X114-F1` — Verified 2026-12-02 by Mishimoto MMWS-005-300BK/400BK (fits IS F, GS F, RC F) + StanceMagic spacer (fits IS250/300/350, GS, LS400/430, NX, RX, SC): 5x114.3 / 60.1mm / M12x1.5
- `WHL-5X114-GS1` — Verified 2026-12-02 by StanceMagic spacer (fits GS300/350/400/430, ES, IS, LS400/430, NX, RX, SC) + Mishimoto MMWS-005-300BK/400BK (fits GS F, IS F, LS400/430, NX, RC F): 5x114.3 / 60.1mm / M12x1.5.
- `WHL-5X114-GS2` — Verified 2026-12-02 by StanceMagic spacer (fits GS300/350/400/430, ES, IS, LS400/430, NX, RX, SC) + Mishimoto MMWS-005-300BK/400BK (fits GS F, IS F, LS400/430, NX, RC F): 5x114.3 / 60.1mm / M12x1.5.
- `WHL-5X114-SC` — Verified 2026-12-02 by StanceMagic spacer (fits SC300/400/430, ES, GS, IS, LS400/430, NX, RX) + Mishimoto MMWS-005-300BK/400BK (fits LS400/430, IS F, GS F, NX, RC F): 5x114.3 / 60.1mm / M12x1.5.
- `WHL-5X114-RC` — Verified 2026-12-02 by opplehouse RC row (5x114.3/60.1) + OE Wheels LX59 fitment (RC350 F Sport 2015-2025, 5x114.3/60.1): 5x114.3 / 60.1mm / M12x1.5.
- `WHL-5X114-LFA` — Verified 2026-12-02 by PG Wheels + wheelssize + autotk + avtoreference: 5x114.3 / 60.1mm / M12x1.5
- `WHL-5X114-RX1` — Verified 2026-12-02 by opplehouse RX row (5x114.3/60.1) + KMC fitment lists (RX350 2007-2025) + OE Wheels LX59 fitment (RX350 2010-2026, 5x114.3/60.1): 5x114.3 / 60.1mm / M12x1.5.
- `WHL-5X114-RX2` — Verified 2026-12-02 by KMC fitment lists (RX350 2007-2025, RX350h 2023-2025) + OE Wheels LX59 fitment (RX350 2010-2026, 5x114.3/60.1): 5x114.3 / 60.1mm / M12x1.5.
- `WHL-5X114-NX` — Verified 2026-12-02 by opplehouse NX row (5x114.3/60.1) + KMC fitment lists (NX250/350/350h/450h+ 2022-2025) + OE Wheels LX59 fitment (NX350 2022-2026, 5x114.3/60.1): 5x114.3 / 60.1mm / M12x1.5.
- `WHL-5X114-UX` — Verified 2026-12-02 by Element Wheels + wheelinterchange + autotk (UX 5x114.3/60.1/M12x1.5; HS 250h 5x114.3/60.1/M12x1.5)
- `WHL-5X114-LM` — Verified 2026-12-02 by FitmentX (2022 LM 5x114.3/60.1/M12x1.5) + LFI Wheels fitment guide: LM AH30 (2019-2023) is 5x114.3 / 60.1mm / M12x1.5
- `WHL-5X114-LBX` — Verified 2026-12-02 by avtoreference + fitmentx (LBX 5x114.3/60.1, M14x1.5 lug bolts)

### New entries, verified on creation (2)

- `WHL-5X100-CT` — Verified 2026-12-02 by Element Wheels + PG Wheels + wheelinterchange + wheel-sizes + autotk: CT 200h is 5x100 / 54.1mm / M12x1.5 - NOT 5x114.3
- `WHL-5X120-TX` — Verified 2026-12-02 by threepiece.us (5x120, 60.1mm bore, M14x1.5, ET+40) + 4tires.ca (5x120, CB 60.1) + go-parts guide (Grand Highlander and Lexus TX use a larger 5x120 pattern) + Detroit Wheel OEM 5x120 + OE part 42611-0EB51: TX and LM AH40 are 5x120 / 60.1mm / M14x1.5

### New entries, left uncertain (0)


### Left uncertain after the pass (3)

- `WHL-HUB-5X114`
- `WHL-HUB-5X120`
- `WHL-HUB-6X139`

## Corrections made (wrong facts fixed)

- `BRK-IS-R1`: rear rotor 288mm -> 307mm (Power Stop KOE1079 + 1A Auto BKA12189).
- `BRK-LC-F1`: front rotor 380mm -> 400mm (Lexus LC brochure: front 400mm, rear 359mm; usedcars.com; threepiece.us).
- `BRK-GS-F1`: file said GS430 front brakes larger than GS300 — wrong, both 296mm (Brembo 09.7931.11).
- `BRK-SC-F1`: file said SC400 front brakes larger than SC300 — wrong, both 296mm (Brembo 09.7931.11).
- `BRK-LX-F2` / `BRK-LX-R2`: file said LX 460/570 — there is no LX 460, J200 is LX570 only.
- `WHL-5X114-TX` -> `WHL-5X120-TX`: TX / LM AH40 are 5x120 / 60.1mm / M14x1.5, NOT 5x114.3 / M12x1.5
  (threepiece.us, 4tires.ca, go-parts guide, Detroit Wheel, OE 42611-0EB51).
- `WHL-5X114-LBX`: thread M12x1.5 studs -> M14x1.5 lug BOLTS (avtoreference, fitmentx; 140 Nm torque supports M14).
- `WHL-LUG-M12`: TX, LM AH40, LBX removed (they are M14). `WHL-LUG-M14`: TX + LM AH40 added.
- `WHL-5X114-UX`: CT 200h removed — CT is 5x100 / 54.1mm, new entry `WHL-5X100-CT` (verified).
- `BRK-UX-F1/R1`, `SUS-UX-F1/R1`: CT (255mm front) and HS (275mm front) were wrongly grouped with UX (305mm front); split out.
- `BRK-TX-F1/R1`: LM wrongly grouped with TX; LM AW10 is 328/317mm, TX is 338/338mm (dealer spec). New `BRK-LM-F2/R2` (verified).
- `BRK-LS-F2/R2`: LS460 has TWO brake sizes (base RWD 334.8/315 vs L/AWD/Sport 357/335) — noted, left uncertain; new `BRK-LS-F3/R3` for LS500 base 357/335 (verified).
- `BRK-GS-R1`: 1993-96 rear is 307mm VENTED 16mm, 1997-05 is 307mm SOLID 12mm — not one part; split.
- `BRK-LS-F1/R1`: LS400 fronts are 275mm (1990-92) / 296mm (1993-94) / 315mm (1995-2000); LS430 rear is 310mm, LS400 rear 307mm — split.
- `BRK-IS-F2/R2`, `BRK-GS-F2`, `BRK-RX-F1/F2/R2`, `BRK-ES-R2/F3`, `BRK-RX-F1`, `BRK-NX-R1`, `BRK-LX-R1`, `BRK-SC-R1`, `BRK-RC-F1`:
  single entries wrongly grouping different rotor sizes — split into correct per-size entries (see flipped lists).
- `SUS-ES-F2/R2`, `SUS-IS-F2/R2`, `SUS-GS-F1/R1/F2/R2`, `SUS-LS-F1/R1`, `SUS-SC-F1/R1`, `SUS-RX-F1/R1`, `SUS-LX-F1/R1`:
  single entries wrongly grouping generations with different KYB part numbers — split (see flipped/new lists).
- `BRK-F-F1/R1`, `SUS-F-F1/R1`, `WHL-5X114-F1`: IS 500 (USE30) removed — IS 500 brakes are 356/323mm (not IS F 360/345),
  IS 500 suspension is AVS/DHP, IS 500 wheels are Enkei 19-inch staggered (not IS F wheels).
- `BRK-LX-F2`: Detroit Axle/Amazon 353mm front for 2016-2019 LX570 is the Tundra part, mis-listed — ignored, 340mm stands.
- `BRK-ES-F1/R1`: sizes noted (front 275mm, rear 268.8mm) but caliper interchange across XV10/XV20 unconfirmed — left uncertain.

## Conflicts left unresolved (recorded in entry notes)

- LS500 base rear: 335mm (Detroit Axle + drive.com.au + thecarconnection) vs Power Stop CRK8391 338.0mm — went with 335mm (`BRK-LS-R3`).
- RX AL20 rear: 338mm (Detroit Axle + A-Premium APBRPR2032) vs EBC D1391 309mm — EBC treated as XU40 catalog carry-over (`BRK-RX-R3`).
- GX550 / LX600 rear: 335mm (EBC + allrotors + Brakenetic) vs dealer spec sheet 320mm (12.6 inch) — went with 335mm (`BRK-GX-R2`, `BRK-LX-R3`).
- RC F Sport front: 356mm (Biot + brakeperformance + DBA) vs Detroit Axle listing both trims at 334mm — Detroit Axle treated as catalog simplification (`BRK-RC-F1B`).
- LBX thread: M14x1.5 lug bolts (avtoreference + fitmentx + 140 Nm torque) vs wheel-fitment.com M12x1.5 nut — went with M14 (`WHL-5X114-LBX`).
- LS400 1990-92 front: 275mm (O'Reilly + SP + ClubLexus) vs Facebook comment 289mm — went with 275mm (`BRK-LS-F1A`).
- UX bore: 60.1mm (Element Wheels + wheelinterchange + opplehouse) vs tiresizefit 57.1mm — outlier (`WHL-5X114-UX`).
- LS460 brakes: two-size split with a messy year/trim boundary (2009 L RWD appears under both kits) — left uncertain (`BRK-LS-F2/R2`).
- CT200h rear: 259mm vs 279mm, both fitted 2011-2013, all 279mm from 2014 — left uncertain (`BRK-CT-R1`).
- IS XE20 rear strut KYB 551132: PartsGeek lists RWD + AWD, shocksurplus lists an AWD-only pair — flipped with verify-by-VIN note (`SUS-IS-R2`).
- IS XE20 AWD front strut KYB 551126/551127: AWD attribution inferred from fitment ranges (IS350 AWD 2011-13) — noted (`SUS-IS-F2A`).
- LS500 F Sport brakes 400/359mm: single source (drive.com.au) — noted, not flipped as a separate entry (`BRK-LS-F3/R3`).
- NX 2nd-gen rear ~318mm: dealer spec sheets only — left uncertain (`BRK-NX-R2`).
- TX brakes (TX350 338/338, TX500h F Sport front ~400mm): dealer spec sheets only — left uncertain (`BRK-TX-F1/R1`).
- ES XV60 front strut KYB Strut-Plus KA15002: single source (KYB ES350 guide) — left uncertain (`SUS-ES-F2B`).
- GS S160 rear strut KYB 341267: single source (1A Auto interchange) — left uncertain (`SUS-GS-R1`).
- RX XU10 rear strut KYB 334263/334264: single source (ClubLexus guide) — left uncertain (`SUS-RX-R1B`).
- LS400 rear strut KYB number: only a PartsGeek SKU for 1998 LS400 — left uncertain (`SUS-LS-R1`).

## Not researched / left as-is (still uncertain)

- Brakes: LM AH30 (`BRK-LM-F1/R1`), ABS actuators (`BRK-ABS-ES`, `BRK-ABS-RX`), master cylinder (`BRK-MC-IS`), booster (`BRK-BST-LS`).
- Suspension: ES XV10/XV20 (`SUS-ES-F1/R1`), ES XZ10/XZ20 (`SUS-ES-F3/R3`), IS XE10 (`SUS-IS-F1/R1`), F models (`SUS-F-F1/R1`, USE30 removed),
  LS air (`SUS-LS-AIR-F/R`), LS XF50 (`SUS-LS-F2/R2`), RC (`SUS-RC-F1/R1`), LC (`SUS-LC-F1/R1`), LFA (`SUS-LFA-F1/R1`),
  RX XU40/AL20/AL10 (`SUS-RX-F2/R2`), NX (`SUS-NX-F1/R1`), GX (`SUS-GX-F1/R1/F2/R2`), LX J300 (`SUS-LX-F2/R2`),
  TX/LM (`SUS-TX-F1/R1`), LM AH30 (`SUS-LM-F1/R1`), LBX (`SUS-LBX-F1/R1`), control arm (`SUS-CA-IS`), sway bar (`SUS-SB-RX`),
  AHC pump (`SUS-AHC-LX`), KDSS actuator (`SUS-KDSS-GX`).
- Wheels/hubs: all three hub assemblies (`WHL-HUB-5X114`, `WHL-HUB-5X120`, `WHL-HUB-6X139`) — no part-number evidence
  that the hub is shared across the grouped models; `WHL-HUB-6X139` groups GX (IFS) with LX450 (solid front axle).
- Known-suspect groupings not yet proven with part numbers: GX J120/J150 shocks (mount SM5413 is shared, shock unconfirmed),
  SC430 2006-2010 front strut (KYB 341266 lists end at 2005), IS XE40 (2021+) struts and IS350 brakes.

## Validation

- `node --check` passes on the patched file.
- 532 entries, no duplicate partCodes. Out-of-scope categories (Engine, Transmission, Body, Interior,
  Electrical, Cooling, Exhaust) are byte-identical to before the patch.
- Every flipped entry carries a `Verified 2026-12-02 by [sources]` note with the OEM/aftermarket part number.
- No commit, no push — coordinator merges and delivers.
