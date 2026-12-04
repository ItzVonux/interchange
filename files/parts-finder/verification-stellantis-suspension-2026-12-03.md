# Stellantis Suspension Verification — 2026-12-03

Verification of every bolt-on but uncertain suspension entry in the five
Stellantis parts files. Standard: flip to verified only when 2+ independent
public sources agree on a shared OEM/aftermarket part number; correct what
is wrong; split lumped multi-generation entries where variants differ; leave
the unprovable as `uncertain: true` with a part-number/VIN note. Public
sources only (Monroe/KYB/Bilstein catalogues, Autodoc/Spareto/buycarparts,
retailer fitment lists, KYB catalogues 2021/2023). No dealer EPC.

## Counts (recount-verified from the files, Python JSON parse, not estimates)

| File | Entries | Susp. total | Verified | Uncertain bolt-on | Swaps |
|---|---|---|---|---|---|
| jeep-ram-parts.js | 322 | 49 | 12 | 34 | 3 |
| dodge-chrysler-parts.js | 279 | 32 | 11 | 19 | 2 |
| peugeot-citroen-ds-lancia-parts.js | 257 | 43 | 10 | 31 | 2 |
| fiat-alfa-maserati-parts.js | 255 | 32 | 6 | 24 | 2 |
| opel-vauxhall-parts.js | 276 | 34 | 14 | 20 | 0 |
| **Total** | **1,389** | **190** | **53** | **128** | **9** |

Baseline before this pass: 131 uncertain bolt-on suspension entries, 16
verified, 156 suspension entries total. After: **37 flipped to verified**,
**32 entries split** (net +34 entries), **128 still uncertain**.

## Flipped to verified (37)

### Jeep/Ram (5)
- **SUS-SHOCK-F-TJ-XJ** — TJ/XJ front shocks. FOX 985-24-084 + Rough
  Country M1/V2 (770742/760743_F) both list XJ 1984–2001 + TJ 1997–2006.
  (FOX also lists ZJ/WJ — NOT added; stock valving may differ.)
- **SUS-SHOCK-F-JK** (new, split from JK/JL/JT) — Bilstein B6 4600
  24-141727 (OE 68087360AB) fits JK 2007–2018 only.
- **SUS-STRUT-F-BU** — Renegade + 500X. Monroe OESpectrum 73025/73026
  (OE Jeep 68270567AA/68440035AA; KYB 3348076 cross-ref). Coverage ends
  2021 — noted.
- **SUS-SHOCK-R-WK2-WD** — WK2/WD rear shocks, coil cars only. Monroe
  911304 (OE 68029902AE).
- **SUS-SHOCK-F-RAM-DS** (new, split from DS/DT) — RWD Monroe 34800
  (OE 68040872AB/68040873AB), KYB 349110; 4WD Monroe 72292
  (OE 68040880AC), KYB 340028; Quick-Strut 172292.

### Dodge/Chrysler (8)
- **SUS-STRUT-F-LX** (new) — Monroe 172248 (RWD V6, 2005–2010);
  AWD 172254L/R; SRT 172408.
- **SUS-STRUT-F-LD** (new) — Monroe 172665 (V6 RWD) / 272665 (V8 RWD) /
  172899L/R (AWD), 2011–2023.
- **SUS-STRUT-F-WD** — Monroe 172546L/R + KYB SR4667/SR4668 (2011–2015);
  2016+ uses Monroe 273078/173077 family. Year split noted.
- **SUS-SHOCK-R-WD** — Monroe 911304 (same as WK2).
- **SUS-STRUT-F-PT** — Monroe 171592 (OE 5272981AC), PT Cruiser 2001–2010.
- **SUS-STRUT-F-JC** — Monroe 172509/172510 (V6), 272509/272510,
  172511 (2009–2010); OE 68039638AG.
- **SUS-STRUT-F-JS** — Monroe 271130/271131 (V6), 171130/171131 (2.4L);
  sedan only (convertible 172332/33; 3.6 V6 371130/31).
- **SUS-STRUT-F-UF** — Monroe 172932/172933, 2015–2016 Chrysler 200.
  Year corrected (see below).

### Peugeot/Citroën/DS/Lancia (10)
- **SUS-STRUT-F-206** (new) — KYB 333729/333730 fits 206 +
  Berlingo/Partner M49; MAPCO 20376; Bilstein 35-046479 (206 + Xsara).
- **SUS-STRUT-F-207** (new) — KYB 339707/339708 (207 + DS 3 + C3
  Picasso); KYB 3348012/3348013 (207 cc + 208 A9 + DS 3).
- **SUS-STRUT-F-208-A9** (new) — KYB 3348012/3348013 (208 A9 + DS 3).
- **SUS-STRUT-F-308-T7** (new) — KYB 333768/333769, 333770/333771 (2.0 HDi).
- **SUS-STRUT-F-308-T9** (new) — KYB 3348036 (OE 1628564280), T9 only.
- **SUS-STRUT-F-EMP2-SUV** — KYB 3348091 fits 3008 P84 + 5008 II +
  Grandland X + DS 4 II + 408 (OE 9819718680).
- **SUS-STRUT-F-C3-FC** (new) — KYB 334826/334827 fits C3 I + C2 +
  C3 Pluriel + 1007.
- **SUS-TORSION-R-106-SAXO** — Metalcaucho 06768 (OE 5150.53);
  Autodoc OE 5150.54; VTS/VTR bars thicker — match variant.
- **SUS-HUB-F-206** (new) — SKF VKBA 3554 (37×72×33, OE 3350.32);
  VKBA 915 (42×82×36) variant noted.
- **SUS-STRUT-F-PARTNER-M49** (new) — KYB 333729/333730 (206 +
  Berlingo/Partner M49); MAPCO 20376.

### Fiat/Alfa/Maserati (6)
- **SUS-STRUT-F-GRANDE-PUNTO** — Koni 8750-1093 + STORM 3431DG
  (OE 51796545) + KYB SM1820 mount kit: Grande Punto + MiTo + Corsa D/E.
- **SUS-STRUT-F-500X** — Monroe 73025/73026 (Renegade 2015–2021 +
  500X 2016–2018); KYB 3348076; OE 68270567AA/68440035AA.
- **SUS-STRUT-F-147-156** — KYB 340025 fits 147 + 156 + GT (KYB
  catalogues 2021 + 2023, Autodoc); Bilstein B6 24-027960 (BE3-2796;
  OE 60624991/60663769/60671076).
- **SUS-STRUT-F-159-BRERA** — KYB 341700 fits 159 + Brera + Spider
  (Spareto, KYB catalogues; OE 50515149/50515150/50705358); Bilstein B6
  24-128780 (BE5-C878). 3.2 JTS/Q4 uses KYB 341701 — match by engine.
- **SUS-STRUT-F-DUCATO** — Monroe V4512 fits Ducato 250 / Boxer / Jumper
  2006–2026 (OE 50707078/5208L2; Bilstein 22-196682, Sachs 314 708).
- **SUS-HUB-F-500-PANDA** — SKF VKBA 3540 fits 500 + Panda 169 + MiTo
  + Punto + Ypsilon (OE 51754193/46519901); FAG 713606400 cross-ref.
  Panda 319 fitment — verify by VIN for late 319.

### Opel/Vauxhall (8)
- **SUS-STRUT-F-CORSA-BC** — KYB 333945/333946 fits Corsa C + Meriva A
  + Combo C + Tigra TwinTop + Corsa B. Second variant 333755/333756 noted.
- **SUS-STRUT-F-CORSA-DE** — Koni 8750-1093 + STORM 3431DG
  (OE 51796545): Corsa D/E + Grande Punto + MiTo.
- **SUS-STRUT-F-ASTRA-H** (new) — KYB 339702/339703 fits Astra H +
  Zafira B (OE GM 93185814).
- **SUS-STRUT-F-ASTRA-J** (new) — KYB 339371/339372, 339373/339374 fits
  Astra J + Zafira C Tourer.
- **SUS-STRUT-F-ZAFIRA-C** — same KYB 339371/339372 family.
- **SUS-STRUT-F-INSIGNIA-A** (new) — KYB 334965/334966 and
  339375/339376 (two specs — match by VIN).
- **SUS-STRUT-F-VECTRA-C** — KYB 339702/339703 cross-refs
  OE 93179661/93179680 (Vectra C + Zafira B); KYB 3348049 (Vectra C +
  Signum).
- **SUS-STRUT-F-GRANDLAND-1** (new) — KYB 3348091 (EMP2 gen 1).

## Headline corrections (wrong lumps and wrong donors)

- **LX/LD struts were one lump — they are not.** LX uses Monroe 172248;
  LD uses 172665/272665/172899L/R. Split into SUS-STRUT-F-LX and
  SUS-STRUT-F-LD, both verified. Challenger 2008–2010 is LX-based
  (172248); 2011+ is LD.
- **JK/JL/JT front shocks were one lump — JL shocks do NOT fit JK.**
  Different mounts (JK front top is a post, JL is a through-bolt
  bushing), different lengths and damping. Split; JK verified with
  Bilstein 24-141727.
- **Ram 1500 DS/DT were lumped everywhere — they differ.** DS front
  strut Monroe 172292 / shocks 34800 (RWD) / 72292 (4WD); DT uses
  Monroe 73117. All five DS/DT entries (front/rear coils, front/rear
  shocks) split.
- **Chrysler 200 UF is 2015–2016, not 2015–2017.** No 2017 model year;
  production ended December 2016. fitsVehicles corrected; entry verified
  (Monroe 172932/172933).
- **206/207 struts were one lump with C3/C2 donors — wrong on both
  counts.** 206 = KYB 333729/333730 (donors Berlingo/Partner M49);
  207 = KYB 339707/339708 (donor DS 3). C3 FC uses KYB 334826/334827.
  Split into SUS-STRUT-F-206, -207, -C3-FC, -C3-SC, -PARTNER-M49,
  -PARTNER-B9.
- **308 T7/T9 were one lump with C4 donors — wrong.** T7 = KYB
  333768/333769; T9 = KYB 3348036 (EMP2). C4 B7 is PF2 and is not a T9
  donor. Split; both verified. The same PF2/EMP2 error also removed
  C4 B7 donors from the 308 T9 rear shocks, coil springs, control arms
  and steering rack.
- **EMP2 SUV struts: C5 Aircross and DS 7 are NOT donors.** KYB 3348091
  covers 3008/5008 + Grandland X + DS 4 II + 408 only. Donors removed
  from SUS-STRUT-F-EMP2-SUV and SUS-STRUT-F-GRANDLAND; C5 Aircross
  also removed from the 3008 P84 rear shocks.
- **Compass MP does NOT share Renegade/500X struts.** Monroe 73025 lists
  Renegade BU + 500X only. 500X donor removed from SUS-STRUT-F-MP and
  from the Fiat SUS-STRUT-F-500X entry.
- **500/Panda struts were one lump — three different struts.** 500 =
  Monroe 172953/172954; Panda 169 = KYB 333763/333764; Panda 319 =
  KYB 3348066/3348067. Split into three entries (all still uncertain —
  one source each). Same split applied to the rear shocks.
- **Bravo 198 / Giulietta / Delta 844 struts were lumped — wrong.**
  Bravo 198 = KYB 339731 (Bravo-only per Spareto). Giulietta and Delta
  donors removed from the Bravo entry; Delta donors removed from the
  Lancia entry.
- **WK2 air compressor: Durango WD donor removed.** The WD Durango was
  never offered with Quadra-Lift air suspension. The compressor entry
  (OE 68204387/68041137, WK2 + Ram 1500) stays uncertain — one supplier
  source only. The dodge-file SUS-AIR-COMP-WD entry is corrected to
  record that there is no WD air compressor.
- **Ram HD leafs and BR/DR leafs split** (DR vs DJ; 2500 rear coils from
  2014); **LX/LD steering rack split** (hydraulic LX vs electric LD);
- **508 W2/R8, 306/307, Ypsilon 843/846, 206/207 rear shocks / control
  arms / racks, Astra G/H, Astra J/K, Insignia A/B, Grandland 1/2,
  Corsa-era entries** split where generations use different parts.

## Still uncertain (128) and why

- **Part number found, single source only** (kept uncertain with the
  number noted): PM/MK 2007–2010 struts (Monroe 72368); 306 struts
  (KYB 9347511, 306↔Xsara↔ZX); C4 struts (KYB 333772/333773, C4↔308 T7);
  500 struts (Monroe 172953/172954); Panda 169 (KYB 333763/333764);
  Panda 319 (KYB 3348066/3348067); Bravo 198 (KYB 339731); RT minivan
  struts (Monroe 171665, Grand Caravan only); WK2 air compressor
  (OE 68204387/68041137); TJ/XJ steering box (USA Standard ZSG7560).
- **No part number found yet**: RS/NS/LH minivan struts; RU Pacifica
  and Neon struts; LX/LD rear shocks, coil springs, control arms, sway
  links; RT rear shocks; KL struts (KYB 3410084/3410104 are KL-only, no
  cross-fitment); WL struts (WK2 Monroe numbers do NOT cover WL);
  208 P21 / Corsa F / Astra L / Mokka A / Vivaro / K9 / Doblo K9 /
  Grande Panda CMP struts; 147/156 and Giulia control arms and racks;
  all Opel rear shocks, control arms and axle beams; all remaining
  hubs (308 T9, CMP, Giulia, 159/Brera, Ghibli); 159/Brera and Giulia
  rear shocks; Levante air compressor; Hydractive spheres; 206 rear
  torsion bar.
- **WK2/WL air-suspension caveat stands**: air variants are NOT
  interchangeable with coil variants; entries keep the split and stay
  uncertain unless proven.

## Notes on this pass

- Window export lines (`if (typeof window !== "undefined")
  window.<NAME> = <NAME>;`) were appended by the parent coordinator to
  all five files before this work and are intact as the last line of
  each file after these edits (verified by `node --check` + tail check).
  The live-site loader reads `window[NAME]`; without these lines
  searches for these makes failed to load.
- No other files touched. No brake/wheel/engine/transmission entries
  touched. `node --check` passes on all five files. No duplicate
  partCodes. All entries parse as JSON.
- Local commit only; not pushed to GitHub.
