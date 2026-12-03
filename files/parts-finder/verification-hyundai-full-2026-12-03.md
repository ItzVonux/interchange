# Hyundai Motor Group — Full Verification Pass (2026-12-03)

Verification worker report. Scope: **Hyundai + Genesis parts only**
(`hyundai-parts.js`, `genesis-parts.js`). No other files touched. No commit, no push.

Method: an entry was flipped to verified only on **2+ independent public sources
agreeing** (parts catalogues, fitment guides, OEM listings, forums with part numbers).
OEM part numbers and sources were added to each flipped entry's notes. Wrong
fitments were corrected; lumped entries were split where variants differ. What could
not be proven stays uncertain with a VIN/part-number note. No dealer EPC access —
public sources only.

## Counts — before / after

Recounted deterministically in Node (load arrays, verified = `boltOn: true` AND
`uncertain: false`), before and after this pass.

| File | Entries | Verified | Uncertain | Swaps |
|---|---|---|---|---|
| `hyundai-parts.js` — before | 436 | 154 | 282 | 12 |
| `hyundai-parts.js` — after | **440** | **187** | **253** | 12 |
| `genesis-parts.js` — before | 97 | 20 | 77 | 5 |
| `genesis-parts.js` — after | **109** | **42** | **67** | 5 |
| **Combined — before** | **533** | **174** | **359** | **17** |
| **Combined — after** | **549** | **229** | **320** | **17** |

Verified gain: **+55** (39 flips of existing entries + 16 new verified split entries).
Uncertain fell by 39 (29 Hyundai + 10 Genesis existing-entry flips; new entries add
verified only).

By category, after: Hyundai — Engine 59, Transmission 20, Brake 75, Suspension 34,
Body 46, Interior 26, Electrical 22, Cooling 19, Exhaust 19, Wheels 120.
Genesis — Engine 15, Transmission 5, Brake 29, Suspension 9, Body 12, Interior 9,
Electrical 7, Cooling 7, Exhaust 5, Wheels 11.

Validation: `node --check` passes on both edited files. No duplicate `partCode`s.
No duplicate vehicle strings inside any entry's fits/donor lists.

## Flipped to verified — existing entries (39)

### Hyundai engines (17)
- `SMART-2.5` (G4KN) — Sonata DN8, Tucson NX4, Santa Fe TM/MX5, K5 DL3, Sportage NQ5, Sorento MQ4. Go-Parts + motorreviewer + Wikipedia Smartstream agree. G4KM MPI variant differs — long block only.
- `SMART-2.5T` (G4KP) — Sportage NQ5 removed (no NQ5 2.5T exists); remaining 5 confirmed. Wikipedia + Cerma + motorreviewer.
- `SMART-1.6T` (G4FP) — Tucson NX4, Kona SX2, Sportage NQ5. Wikipedia + namu.wiki + motorreviewer.
- `GAMMA-1.6T` (G4FJ) — Elantra AD, i30 PD, Kona OS, Veloster FS/JS, Forte YD, Ceed JD, Sportage QL. enginegoogle + wzd-power + zqengine. Tune caveat kept: 177hp detuned vs 201/204hp differ in turbo tune/pistons/ECU.
- `THETA-2.4-GDI-G4KJ` — Sonata LF, Tucson TL, Optima JF, Sportage QL. powerengines + terrabisonauto + autodatalog + weengineparts. Gen1 vs Gen2 G4KJ blocks NOT interchangeable.
- `GAMMA-II-1.6` (G4FG) — Kona SX2 removed (SX2 has no G4FG; its 1.6s are G4FP/G4FT/G4NA); remaining 6 confirmed. Wikipedia + enginetechspecs/WZD.
- `SMART-1.0T` (G3LE) — i20 BC3, Venue QX, Stonic YB. Wikipedia + CarsBits G3LE table + autoparts-24 OEM 97AQ1-07F01. Venue 1.0T is G3LE from 2020 (G3LC in 2019).
- `DIESEL-2.2-R` (D4HB) — Sorento MQ4 + Carnival KA4 removed (Smartstream D4HE, not D4HB); **Palisade LX2 added** (Wikipedia R engine + eBay "Palisade 2024 LX2 2.2 CRDI D4HB"). Remaining: Santa Fe DM/TM, Sorento UM, Carnival YP, Palisade LX2.
- `DIESEL-2.0-SMART` — code corrected **D4HA → D4HD** (D4HA is the old R 2.0; NX4/NQ5 2.0 CRDi is Smartstream D4HD). mymotorlist + namu.wiki + autodatalog + bigfilter.
- `SIRIUS-II-2.4` (G4JS) — Sonata EF, Santa Fe SM, Optima MS, Sorento BL. Wikipedia + mymotorlist + enginedna. Mitsubishi 4G64 derivative; timing belt; 141PS.
- `BETA-II-2.0-CVVT` (G4GC) — Elantra XD/HD, Tucson JM, Tiburon GK, Forte LD, Sportage JE/KM. Wikipedia + mymotorlist + reman-engine + pullscout. (The "Sportage JE" worry was unfounded — the file already says "JE / KM".)
- `DIESEL-1.5-CRDI` (D4FA) — Accent LC removed (LC had no D4FA; D4FA from 2005); remaining Accent MC, Getz, Matrix. mymotorlist + motorfiable. Tune split noted (Getz 88hp / Rio 79–110hp / Accent-Matrix 110hp).
- `DIESEL-1.7-CRDI` (D4FD) — i40 VF, Carens RP. autohints + goldenshine + fair-motors. Tune split noted (116/135/136/141hp).
- `DIESEL-1.1-CRDI` (D3FA) — **added i10 IA, i20 PB, i20 GB, Rio UB** to the existing i10 PA + Picanto SA. Wikipedia U engine + mymotorlist. Euro 4 (U1) vs Euro 5 (U2) differ in injectors/ECU — long block shared.
- `KAPPA-1.2` (G4LA) — i10 PA/IA, Picanto SA/TA. mymotorlist + Wikipedia Kappa. 1.25L (1248cc) vs Indian 1.2L (1197cc, G4LB) — different stroke; Kappa II 86hp vs Kappa I 77/78hp.
- `GAMMA-1.6-GDI` (G4FD) — Kona OS removed (Kona OS 1.6 is G4FJ turbo or G4FP, never G4FD NA); remaining 7 confirmed. Wikipedia + mymotorlist.
- `NU-2.0-MPI-G4NA` (renamed from `NU-2.0-GDI-G4ND`) — **no 2.0 GDi Veloster exists.** Veloster FS base = 1.6 GDi Gamma (G4FD); Veloster JS base = 2.0 MPI Nu (G4NA). Veloster JS only. australiancar.reviews + carexpert (G4NA) + NHTSA VIN decode (MPI NU).

### Hyundai transmissions (4)
- `DCT-7SPD` (D7UF1) — Elantra AD, i30 PD, Tucson TL, Kona OS, Veloster FS/JS, Forte BD, Ceed JD, Sportage QL. gearboxlist + elektroskrzynie (up to 340Nm). D7GF1 is the lighter variant (up to 220Nm) — distinct. Other D7UF1 cars (i30 GD, Sonata LF, i40 VF, Accent BN7, i20 BC3) are not in this entry's fits — separate entries needed.
- `DCT-8SPD-N` (D8LF1) — Kona SX2 replaced with **Kona OS** (Kona N was the 1st-gen OS, 2021–2023; SX2 has no N). Hyundai press release + nexaautoparts + NHTSA TSB 22-AT-011H.
- `CVT-IVT` (Smartstream IVT / Gamma CVT C0GF1) — Accent BN7, Venue QX, Rio YB, K3 BL7, Forte BD, Seltos SP2, Soul SK3. gearboxlist + Ryvon filter fitment. K3 BL7 is the least-sourced fit (same 1.6 MPI + IVT powertrain as Rio YB) — verify by VIN. Early Soul IVT failures pre-May 2020 — check build date.
- `AT-6SPD-SMALL` (A6GF1) — **removed i20 PB/GB (4AT cars), Seltos SP2 + Soul SK3 2.0 (IVT, not 6AT).** Remaining 10: Accent RB/HC, Elantra MD/AD, Rio UB/YB, Forte YD/BD, Soul AM/PS. gearboxlist + Wikipedia A6GF1 table + Scribd webinar. Soul AM kept — the 2012–2014 facelift got the 6-speed A6GF1. Rio YB 1.6 is 6AT to 2019, IVT from 2020.

### Hyundai wheels (8)
- `WHL-4X100-ACCENT-HC` — **4x100/54.1 confirmed.** wheel-size.com + cararac + LFI (owner's manual) + autofiles. Dissent noted in entry: Element Wheels alone lists the US 2018–2022 HC as 5x114.3/67.1 — not corroborated.
- `WHL-5X114.3-GRANDEUR-XG` — 5x114.3/67.1 confirmed. fastcarcheck + BASCO/Supercheap hub + Bunnings + Carnoisseur spare kit + JustJap brake kit.
- `WHL-4X114.3-CLARUS-GC` (renamed from `WHL-5X114.3-CLARUS-GC`) — **correction: 4x114.3, NOT 5x114.3.** H&R spacers + automobile-spec + razmery + DC Performance + Leader4x4.
- `WHL-4X114.3-FORTE-LD` (renamed from `WHL-5X114.3-FORTE-LD`) — **correction: 4x114.3, NOT 5x114.3.** wheel-size.com (Cerato I LD 2003–2008 = 4x114.3) + KIPARDO + Element Wheels + Brembo disc (4 holes). The old "GT 18in" note fragment was wrong — no GT trim on the LD.
- `WHL-4X100-SEPHIA-FB` + `WHL-4X100-SEPHIA-NOCC` — 4x100/54.1 confirmed. Element Wheels + PartsGeek/A-Premium/Ichiba spacers. KIPARDO's 67.1mm bore claim is the outlier.
- `WHL-4X100-RIO-BL7` (K3 BL7) — 4x100/54.1 confirmed. tirewheelguide + FitmentX + avtoreference.
- `WHL-5X114.3-GRANDEUR-LX` (renamed from `WHL-4X114.3-GRANDEUR-LX`) — **correction: 5x114.3, NOT 4x114.3.** avtoreference Debonair 1991/1994/1996/1997/1999 (5x114.3/67.1/M12x1.5) + tirewheelguide 1999 Debonair + AUTODOC brake discs for LX (5 holes, 114.3 circle). Grandeur LX is the Mitsubishi Debonair twin.

### Genesis engines (8)
- `GEN-LAMBDA-3.8-GDI` (G6DJ) — **Grandeur TG/HG/IG donors removed** (Grandeur 3.8 GDi is the FWD G6DH, not the RWD G6DJ). Fits: G80 BH + DH 2013–2020 + G90 HI. mymotorlist + motorreviewer + auto-data + Wikipedia G80 engines table. BH 3.8 GDi is 2012–2014 only; early BH 3.8 was MPI G6DA.
- `GEN-LAMBDA-3.3T` (G6DP) — G70 IK, G80 DH, G90 HI. mymotorlist + Boost Lab (turbo PNs 28231-3L000/3L010) + motorreviewer.
- `GEN-LAMBDA-3.5T` (G6DS) — G80 RG3, G90 RS4, GV70, GV80. ECU5 + TooMuchSauce + motorreviewer + Genesis AU GV80 spec. e-SC 409hp variant differs (supercharger hardware) — long block only.
- `GEN-THETA-2.0T` (G4KL) — **Sonata YF/LF donors removed** (Sonata 2.0T is G4KH, not G4KL). Fits: G70 IK + G80 DH. Wikipedia Theta + motorreviewer + carsandwrenches + reman-engine. G70 2.0T replaced by 2.5T G4KR in the 2022 facelift (G4KL G70 is 2017–2021). Stinger 2.0T is also G4KL but out of Genesis-file scope.
- `GEN-SMART-2.5T` — code corrected **G4KP → G4KR** (G4KP = FWD transverse; G4KR = RWD longitudinal). **All FWD Hyundai/Kia donors removed.** Fits: G70 IK, G80 RG3, GV70, GV80. mymotorlist G4KR + motorreviewer (G4KP FWD / G4KR RWD) + go-parts. Oil pan differs RWD vs AWD.
- `GEN-TAU-4.6` (G8BA) — **Hyundai Mohave/Borrego added to fits** (same RWD layout, same engine). Wikipedia Tau + carbuzz. Mohave 4.6 was 2008–2009 only. (This is the one exception to the Genesis file's "Hyundai/Kia never as fitsVehicles" header rule — the header was updated to record it.)
- `GEN-TAU-5.0` (G8BE) — G80 BH + DH 2013–2020, G90 VI + HI. Wikipedia Tau + carbuzz. Earliest Equus 5.0 (2009–2011) was MPi G8BB — verify by VIN.
- `GEN-DIESEL-2.2` — code corrected **D4HB → D4HC** (D4HB is FWD transverse; the DH G80 2.2 CRDi is the RWD D4HC, 203PS). **G70 IK added to fits.** Sorento MQ4 / Carnival KA4 removed as donors (D4HE, not D4HB). Wikipedia G80 engines table + mymotorlist D4HC + Wikipedia R engine + avtoreference. Stinger CK 2.2D is also D4HC but out of Genesis-file scope.

### Genesis brakes (2)
- `GEN-BRK-REAR-G80-DH-38` (renamed from `GEN-BRK-REAR-G80-RG3-38`) — **314mm rear, G80 DH 3.8, flipped.** Was single-source (CarGurus) in safety pass 1; now confirmed by 1A Auto BRA10562 + TireRack (2019 G80 3.8 AWD) + TransitAuto KG-101139 (345mm front / 314mm rear) + CarGurus (12.4in).
- `GEN-BRK-REAR-GV80-35T` — **360mm rear, GV80 3.5T, flipped.** Was single-source (dealer listings) in safety pass 1; now confirmed by Genesis official spec PDF + AutoDatalog + qesot + whichtrim (2026 GV80 Coupe 3.5T).

## New verified split entries (16)

### Hyundai (4)
- `BRK-FRONT-NX4-NQ5-325` — front 325mm, Tucson NX4 / Sportage NQ5. OE12345 (front OD=325mm) + PartsGeek/A-Premium (2023 Sportage 325mm/12.80in) + Detroit Axle (12.80in, all 2023 Sportage trims). Note: base 2.0 MPI trims may use smaller discs (AUTODOC lists 300/305mm variants) — verify by VIN.
- `BRK-REAR-NX4-NQ5-300` — rear 300mm, Tucson NX4 / Sportage NQ5. OE12345 (rear OD=300mm) + PartsGeek/A-Premium (2023 Sportage 300mm/11.81in).
- `DIESEL-2.2-SMART` (D4HE) — Santa Fe TM (2020+ facelift), Sorento MQ4, Carnival KA4. mymotorlist D4HE + Youngstar Motor long block + Teslatechnics starter fitment. D4HF is the RWD version (Genesis) — not interchangeable. Tucson NX4 2.2 D4HE + Staria 2.2 D4HE are single-source only — NOT added.
- `SUS-FRONT-STRUT-TL-QL` (OE 54661-D3000) — front strut, Tucson TL / Sportage QL. OPTIMAL A-5272GR + SACHS 319 600 (OE 54661-D3000/D3100/D3150/D3160/D3170) + VITAL 212172. OEM Sportage QL numbers are 54661-D7000/54651-D7000 — same mounts, possibly different valving/spring rates; verify spring rate by VIN. (The only suspension split verified this pass; see below.)

### Genesis (12)
- `GEN-DIESEL-2.2-SMART` (D4HF) — G80 RG3 + GV70 JK1, 210hp/441Nm. mymotorlist D4HF + Purflux catalogue + Genesis AU GV70 spec (D2.2 FR VGT 2,151cc 154kW/440Nm). GV80 diesel is the 3.0 I6 (D6JA), not this engine.
- `GEN-BRK-FRONT-G80-RG3-25T` / `GEN-BRK-REAR-G80-RG3-25T` — front 345mm / rear 325mm, G80 RG3 2.5T (US market). Dealer Monroney listings (2021 G80 2.5T = 13.6in/12.8in) + thecarconnection 2021 G80. AU-market difference noted: Genesis AU G80 spec lists 360/345 for BOTH engines — verify by market/VIN.
- `GEN-BRK-FRONT-G80-RG3-35T` / `GEN-BRK-REAR-G80-RG3-35T` — front 360mm / rear 345mm, G80 RG3 3.5T. Dealer Monroney (14.2in/13.6in) + Genesis AU G80 spec (360x34 / 345x20).
- `GEN-BRK-FRONT-GV70-STD` / `GEN-BRK-REAR-GV70-STD` — front 345x30mm / rear 325x12mm solid, GV70 standard brake package (2.5T/2.2D base trims). Genesis AU GV70 spec (standard package 345x30 / 325x12) + thecarconnection 2022 GV70 2.5T AWD (13.6/12.8) + dealer Monroney listings.
- `GEN-BRK-FRONT-GV70-SPORT` / `GEN-BRK-REAR-GV70-SPORT` — front 360x34mm / rear 345x20mm vented, GV70 Sport Line / 3.5T Sport package. Genesis AU GV70 spec (Sport Line 360x34 / 345x20; 3.5T Sport same) + dealer Monroney (3.5T 14.2/13.6). **The split is by brake package, not engine** — the 2.5T Sport Line also gets this package.
- `GEN-BRK-REAR-G90-HI-341` — rear 341mm (13.4in), G90 HI 3.3T/5.0. EBC rear 341mm + Raybestos rear 341mm + Autopart Premium rear 341mm (2017–2019) + window stickers (13.4in). Front stays uncertain (see disputes).
- `GEN-BRK-FRONT-G90-RS4-360` / `GEN-BRK-REAR-G90-RS4-345` — front 360mm (14.2in) / rear 345mm (13.6in), G90 RS4 3.5T non-e-SC. thecarconnection 2024 G90 + Genesis dealer Monroney listings. e-SC rear is 360mm — do not mix.

## Corrections that stay uncertain (not flipped)
- `NU-2.0-GDI` — Veloster FS/JS removed (no 2.0 GDi Veloster exists). G4NC vs G4ND split unresolved — stays uncertain.
- `THETA-II-2.0T` (G4KH) — Kona SX2 removed (no G4KH Kona SX2; Kona N was OS). Stays uncertain: N tunes (276–286hp) vs Sonata/Sorento 2.0T (240–245hp) — long block not a free swap between tunes.
- `DIESEL-1.6-SMART` (D4FE) — stays uncertain: i30 PD pre-facelift 1.6 CRDi is D4FB, not D4FE — the entry mixes codes. Needs a split.
- `AT-6SPD-MIDSIZE` (A6MF1) — stays uncertain: mixes A6MF1 cars with A6GF1 cars (i30 GD/PD, Kona OS, Veloster FS) and A6MF2 AWD variants. Needs a split. `AT-6SPD-SMALL` is now the verified small-car 6AT.
- `AT-6SPD` (lumped A6MF1/A6GF1/A6LF1) — stays uncertain; notes now point to the verified `AT-6SPD-SMALL` split.
- `WHL-4X114.3-RIO-NOCC` (Rio Pride) — **corrected bore 54.1 → 59.6mm and thread M12x1.5 → M10x1.5** (tirewheelguide). Stays uncertain: market/trim split — a 1996 63hp Pride trim is listed 4x100/54.1; pattern varies by trim.
- `GEN-AT-8SPD` — 1st-gen Equus (LZ/YJ) removed (it had a 5-speed auto, not the 8AT). Stays uncertain: early BH/VI cars had the 6AT — 6AT→8AT transition unresolved.
- `GEN-BRK-FRONT-G90` — G90 HI front brakes **disputed: 360mm** (Monroney/window stickers, 2017–2018 G90 3.3T/5.0, 14.2in) **vs 375mm** (EBC + Raybestos). Do not flip until resolved. Rear 341mm verified (new split above).

## Headline corrections (wrong data fixed)
1. **Clarus and Forte LD wheels are 4x114.3, not 5x114.3** — both entries had the wrong pattern (codes renamed).
2. **Grandeur LX wheels are 5x114.3, not 4x114.3** — Debonair twin; code renamed.
3. **No 2.0 GDi Veloster exists** — the `NU-2.0-GDI-G4ND` entry was fiction; corrected to Nu 2.0 MPI (G4NA), Veloster JS only.
4. **Genesis 2.5T is G4KR, not G4KP** (G4KP = FWD transverse; G4KR = RWD longitudinal); **G80 2.2 diesel is D4HC, not D4HB**; **Tucson/Sportage 2.0 diesel is D4HD, not D4HA.**
5. **No Sportage NQ5 2.5T, no Kona SX2 G4FG / G4KH / N, no Kona OS G4FD, no Accent LC D4FA, no Sorento MQ4 / Carnival KA4 D4HB** — all removed from the wrong entries.
6. **G80 DH brake splits were filed as RG3** — four codes renamed `GEN-BRK-*-G80-RG3-33T/-38` → `GEN-BRK-*-G80-DH-33T/-38` (the 2017–2020 cars are DH, not RG3).
7. **G80 stud thread resolved: M12x1.5 lug nuts on ALL G80 generations** (was "STUD SIZE NOT CONFIRMED" in all four G80 wheel entries). PartsGeek Dorman 153799 (2021 G80, M12-1.50) + cartreatments (G80 2017-present, 12x1.5, 79–94 ft-lbs) + thedriveradviser (2020+ G80, M12x1.5, 78.9–93.7 lb-ft) + boltpatternhq (2024 G80, 12x1.5) agree. Dissent: Element Wheels alone claims the RG3 uses M14x1.5 lug bolts — not corroborated. The old note's 101-116 lb-ft torque figure was the **G90's**, not the G80's. The Genesis file's "M12x1.5 throughout the brand" header comment and the G70/G80 wheel entries' copy of that phrase were corrected: G70/G80 = M12x1.5, G90/GV70/GV80 = M14x1.5.
8. **WHL-5X114.3-G80-RG3 had the DH car's fits** (a copy-paste error from the old numbering) — corrected to the RG3 2020–2026 car. Its sibling `WHL-5X114.3-G80-NOCC` is now a duplicate of it (same car, same specs) — see open items.

## Reconciliation — G80 renumbering, Mohave, Palisade (vehicle-spec pass cfb1451)

Separate from the verification flips. All counts below are fits/donor string
occurrences in the parts files.

### Genesis G80 renumbering (`genesis-parts.js`)
Old numbering (vehicle file): 1st gen BH 2008–2013; 2nd gen DH 2013–2016; 3rd gen RG3
2016–2020; 4th gen 2020–2026. New numbering: 1st gen BH 2008–2013 (unchanged);
2nd gen DH **2013–2020**; 3rd gen **(RG3) 2020–2026**. (The 2016–2020 cars are the
G80-badged DH, i.e. 2nd gen — there is no 2016–2020 RG3 generation.)

Strings remapped in fits/donor arrays (113 total):
- 34× `Genesis G80 2nd gen (Hyundai Genesis, DH) 2013-2016` → `... DH) 2013-2020`
- 43× `Genesis G80 3rd gen (RG3) 2016-2020` → `Genesis G80 2nd gen (Hyundai Genesis, DH) 2013-2020`
- 36× `Genesis G80 4th gen 2020-2026` → `Genesis G80 3rd gen (RG3) 2020-2026`
- 27 duplicate strings deduped per entry (entries that listed both old 2nd and old 3rd gen now list DH once).

Resulting strings in file: 49× DH 2013–2020, 41× RG3 2020–2026. Zero stale G80
generation strings remain in fits/donor arrays; zero duplicate vehicle strings
inside any entry.

Prose fixes from the same renumbering: `GEN-BODY-HEADLIGHT-G80` notes ("RG3 and the
4th gen" → "RG3 (3rd gen)"), `GEN-BODY-DOOR-G80` partName ("G80 RG3 / 4th gen" →
"G80 RG3") + notes (DH vs RG3), `GEN-INT-SEAT-G80` notes ("the 4th gen has Ergo
Motion seats" → "the RG3 (3rd gen) has…"), `WHL-5X114.3-G80-NOCC` partName
("G80 4th gen" → "G80 3rd gen (RG3)"), Genesis file header gen list
("BH/DH/RG3/4th gen" → "BH/DH/RG3").

Entries whose fitment genuinely differs between the 2016–2020 DH and the 2020+ RG3
were split rather than merged: the G80 RG3 brake splits (2.5T 345/325mm, 3.5T
360/345mm) and the G80 RG3 diesel (D4HF) are RG3-only; the DH brake splits
(3.3T/5.0 360/330mm, 3.8 345/314mm) and DH engines (3.8 GDi, 3.3T, 2.0T, 2.2D
D4HC) are DH-only. No entry was left spanning both generations without listing
both new strings.

### Mohave + Palisade year fixes (`hyundai-parts.js`)
- Mohave: 4× `Mohave 1st gen (HM, Borrego) 2008-2026` → `2008-2024` (production ended July 2024). Fitment unchanged.
- Palisade: 17× `Palisade 1st gen (LX2) 2018-2026` → `2018-2025` (LX2 ended 2025), plus 1 new Palisade fit added already with 2018–2025 (`DIESEL-2.2-R`) = 18× the corrected string in the file. Fitment unchanged. (One Palisade brake note mentioning "2026 Palisade 2nd gen" is about the 2nd gen and was left alone.)

## Still uncertain / open items
- **Suspension bulk (safety-critical remainder, mostly unresolved):** only one verified split this pass (`SUS-FRONT-STRUT-TL-QL`, OE 54661-D3000). All other Hyundai (33) + Genesis (9) suspension entries are still lumped by family with no part-number research. This is the biggest remaining block.
- **G90 HI front brakes disputed** — 360mm (Monroney) vs 375mm (EBC/Raybestos). Rear 341mm verified.
- **GV80 2.5T rear unconfirmed** — an Australian Genesis GV80 spec sheet lists 380mm front / 360mm rear for ALL engines including the 2.5T, conflicting with the verified US split (2.5T front 360mm). Treat as a possible AU-market difference; 2.5T rear needs a US/second source.
- **G80 RG3 AU vs US brakes** — AU spec lists 360/345 for both the 2.5T and 3.5T; the verified splits are US-market (2.5T 345/325, 3.5T 360/345). Verify by market/VIN.
- **D4FE/D4FB split** (i30 PD pre-facelift 1.6 CRDi is D4FB) and **G4NC/G4ND split** — both entries stay uncertain until split.
- **THETA-II-2.0T N tune split** — N (276–286hp) vs Sonata/Sorento 2.0T (240–245hp) long blocks differ; stays uncertain.
- **Rio Pride trim split** — 4x114.3/59.6mm/M10x1.5 vs a 1996 63hp trim at 4x100/54.1. Pattern varies by trim.
- **AT-6SPD-MIDSIZE mixed family** (A6MF1/A6GF1/A6MF2) and **GEN-AT-8SPD 6AT→8AT transition** — both need splits.
- **Dissenters noted, not resolved:** Element Wheels (US Accent HC 5x114.3; G80 RG3 M14 bolts), KIPARDO (Sephia 67.1mm bore).
- **Duplicate to decide (needs parent call):** `WHL-5X114.3-G80-NOCC` duplicates `WHL-5X114.3-G80-RG3` (same car, same specs). The NOCC entry was created when the 2020+ G80 had no chassis code in the vehicle file. Recommend deleting the NOCC entry — **not** deleted in this pass (no deletion authority).
- **Pre-existing inconsistency, flagged not fixed:** `SUS-MOHAVE` lists the vehicle as "Kia Mohave 1st gen (HM, Borrego)" while the other three Mohave strings say "Hyundai Mohave". Year was fixed to 2008–2024 in all four; the Kia/Hyundai prefix needs a vehicle-file decision.
- **Possible future additions (single-source only, NOT added):** Sonata LF 1.7 CRDi D4FD; Tucson NX4 2.2 D4HE + Staria 2.2 D4HE; G4NA entries for Elantra/i30/Kona/Forte/Soul/Seltos; D7UF1 entries for i30 GD/Sonata LF/i40 VF/Accent BN7/i20 BC3; GV80 3.0 CRDi D6JA (no parts entry exists for it).

## Notes for the parent
- Other agents are working concurrently in the same repo (git status shows many other modified files). I touched **only** `hyundai-parts.js` and `genesis-parts.js`; I did **not** commit, push, or touch `FREEBUFF.md` / `index.html` / `home.js` / `list.js`.
- The `/tmp` scratch files (`count.js`, `dump*.js`, `edit1.js`, `edit2.js`, backups) are shared with other workers — one of my dump files was clobbered by another agent's output mid-run. No data was lost (validation was re-run from the files themselves), but future passes should use unique scratch names.
- Nothing in this pass changes what Freebuff needs to wire up: same two files, same format, no new script tags. The new split entries sit directly after their parent entries in each file.
