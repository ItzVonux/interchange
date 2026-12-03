# Stellantis Full Verification — 2026-12-03

Verification worker report for the Stellantis parts files (Jeep/Ram, Dodge/Chrysler,
Peugeot/Citroën/DS/Lancia, Fiat/Alfa Romeo/Maserati, Opel/Vauxhall). Method throughout:
an entry was flipped to verified **only on 2+ independent public sources agreeing**
(parts catalogues, fitment guides, OEM listings, forums with part numbers). OEM part
numbers and sources were added to each verified entry's notes. Nothing was invented;
what could not be proven stays `uncertain: true` with a VIN/part-number note. No dealer
EPC access — public sources only. No commit, no push, `FREEBUFF.md` untouched.

## Counts — before / after

Counting convention: "uncertain" below counts **every** entry with `uncertain: true`,
including the swaps (all 43 swaps are marked uncertain). The header line inside each
file uses the narrower "bolt-on but uncertain" figure (verified + bolt-on-uncertain +
swaps = entries). Both agree; the table below uses the counter convention so it matches
`/tmp/count-stell.js`.

| File | Entries | Verified | Uncertain | Swaps |
|---|---|---|---|---|
| jeep-ram-parts.js | 307 → **312** | 72 → **131** | 235 → 181 | 10 |
| dodge-chrysler-parts.js | 276 → **276** | 56 → **109** | 220 → 167 | 9 |
| peugeot-citroen-ds-lancia-parts.js | 245 → **245** | 38 → **88** | 207 → 157 | 8 |
| fiat-alfa-maserati-parts.js | 251 → **250** | 28 → **106** | 223 → 144 | 8 |
| opel-vauxhall-parts.js | 272 → **272** | 33 → **93** | 239 → 179 | 8 |
| **Total** | **1,351 → 1,355** | **227 → 527 (+300)** | **1,124 → 828 (−296)** | **43** |

Validation: `node --check` passes on all 5 files; recounts done deterministically in
Node (`/tmp/count-stell.js`). All 5 files were also reformatted back to their original
layout (2-space indented entries, blank line between category groups) so the diff vs
the repo contains only real content changes, not whitespace churn.

Verified by category (final): Engine 160/199, Transmission 78/97, Brake 146/191,
Suspension 16/156, Wheels 127/127, Body 0/255, Interior 0/92, Electrical 0/93,
Cooling 0/85, Exhaust 0/60. Wheels are now fully verified in every file.

## What was done, by stage

### Stage 1 — Jeep/Ram + Dodge/Chrysler engines & transmissions
Engines/transmissions verified with 2+ sources (Magnum, PowerTech, Hemi incl. Hellcat,
Pentastar, EcoDiesel, OM642, World/GEMA, Tigershark, Viper V10s, 545RFE, NAG1, 62TE,
948TE, NV3550/NSG370/AX-15, 8HP, TR-6060/T-56, etc.). Corrections: 8.0 Magnum V10 is
Ram 2500/3500 only (removed from Ram 1500); 3.5 V6 split into EGG/EGJ/EGF (1998–2010)
+ new EGE (1993–1997); 2.0 SOHC/DOHC Neon fits corrected; 1.0 FireFly Turbo Fiat
500/Panda donors removed (they are the 70 hp MHEV, not the 120 hp turbo); dodge NV3500
entry deleted (RWD truck box, not the Neon transaxle) and a corrected NV3500 added to
jeep-ram; dodge 6F24 deleted and a corrected 6F24 added to jeep-ram (Compass/Patriot
MK, 2014+ only); 62TE split — 2013 Grand Caravan RT 62TE is NOT bolt-compatible with
2013 ProMaster VF 62TE (bellhousing differs); NP231/NP242 split (WJ never had NP231);
MP3023/MP3010 — JL/JT removed (they use MP3022/NV241); G56 — 2019–2026 DJ/D2 removed
(discontinued 2019; 2025+ Ram HD uses ZF PowerLine 8).

### Stage 2 — all 5 files, engines & transmissions
PSA: PureTech/THP/HDi/BlueHDi/TU/XU/XUD/DW12/DT17/ES9 verified; 1.0 renamed TU9
(`1.0-TU9`, TU1 is the 1.1); 2.0 EW10 corrected (308 T7, 3008 T84, 5008 T87 never had
a 2.0 petrol); AM6 and EAT6 are the same gearbox (TF-80SC) under different era names
— both verified with a cross-note, not merged. Fiat/Alfa: FIRE/TwinAir/MultiJet/JTD/
Twin Spark/Busso/JTS/TBi/GME/QV/Nettuno verified; 1.6 16v Torque, 1.8 Torque, 2.0 20v,
2.4 20v corrected (wrong Alfa/Fiat donors removed). Opel/Vauxhall: Family 0/1/2,
V6, CDTI, Twinport split (`1.4-TWINPORT-OPEL` new entry), AF22/AF23 split (AF23 5AT +
new `AF22-4AT`), 2.5 CDTI split (Vectra C + new `2.5-CDTI-VIVARO-A` Renault G9U),
1.6 Diesel Insignia B deleted as a duplicate of 1.6 CDTI, 6AT Vivaro deleted (Vivaro B
had no automatic; Vivaro C uses EAT8).

### Stage 3 — brakes & wheels (safety-critical pass 2 remainder)
All single-source brake/wheel disputes from the task brief are now resolved — see
"Headline corrections" below. 68 entries flipped to verified in this stage, 3 new
entries added, 3 wrong/duplicate entries deleted.

### Stage 4 — suspension targeted pass (Monroe/KYB cross-references)
4 entries flipped to verified in jeep-ram: WK/XK front struts (Monroe 171377L/R fits
both WK and XK), MK Compass/Patriot front struts (Monroe 172367/172368 for 2007–2011
incl. Caliber donor; 172950/172951 for 2011/2012–2017), WK2/WD front struts (Monroe
172546L for 2011–2015; 173077/173078 for 2016–2021, steel-spring only), and a NEW
entry for WK/XK rear shocks (Monroe 32407 fits both). MP/BU/500X front struts could
NOT be verified — Monroe 173025/173026 is catalogued for the Renegade BU only; no
source yet confirms the same part number on the Compass MP or 500X. The lead is
recorded in the notes of all three entries.

### Ypsilon fits-string defect (PSA file, mechanical fix)
31 wrong fits strings corrected to match the vehicle list: 8× 1st gen (840), 10× 2nd
gen (843), 10× 3rd gen (846), 3× 4th gen (L21). Zero wrong strings remain.

## Headline corrections (wrong in the file, now fixed)

**Wheels — pattern corrections:**
- Dodge Journey (JC) is **5x127**, not 5x114.3 — 71.5mm bore, M12x1.5 (Element Wheels
  measured data + autoalmanac). The JC is minivan-derived; 5x114.3 was a wrong
  platform inference.
- Chrysler Pacifica/Voyager (RU) is **5x127**, not 5x114.3 — 71.5mm bore (Element
  Wheels + thedriveradviser).
- Alfa Giulia Quadrifoglio is **5x110**, not 5x114.3 — 65.1mm bore (Element Wheels:
  every Giulia measured is 5x110, explicitly including the QV).
- Maserati Grecale is **5x110**, not 5x114.3 — 65.1mm bore (Element Wheels measured +
  FitmentX). It is on the Giorgio platform (Giulia/Stelvio), not the Ghibli platform.
- Opel Combo D (= Fiat Doblo 263) is **5x98**, not 5x118 — 58.1mm bore, M12x1.25
  (Blue Print disc ADL144315 + FEBI bearing 34956 both measure a 98mm bolt circle;
  the 5x110 aggregator claims were rejected). 5x118 is the Vivaro pattern.
- Opel Frontera B is **6x139.7 for all trims**, not 5x110 — the 5x110 alloy entry was
  deleted; the steel entry corrected to 15x6.5, 100mm bore (was 15x6, 93.1mm).
- Calibra V6 alloy is **15x6**, not 16x7 (205/55 R15, 6J x 15).
- Maserati Ghibli/Levante wheel + hub **5x114.3 / 67.1mm confirmed** as written
  (Element Wheels measured Ghibli + Levante pages).

**Brakes — size corrections:**
- WJ front rotor **305mm** (was 302mm); WL Grand Cherokee front **353mm** (was 350mm —
  350mm was the WK2 HD size); Dakota ND front **312mm** (was 336mm) + NEW Durango HB
  336mm entry (Durango HB / Aspen use the 336mm disc).
- Hellcat front split: **390mm for 2015–2020** (Mopar 68184587AE) + NEW **400mm entry
  for 2021+** (Mopar 68474087AB, incl. Durango SRT Hellcat). Durango WD removed from
  the 390mm entry — the Durango Hellcat is 2021+ only.
- LH cars front **297mm** (was 300mm); 1st-gen fits removed (EBC fitment starts 1998).
- NS minivans front **282mm** (was 305mm); 257mm is the 14in-wheel variant. RS
  minivans front **281mm** (was 302mm — 302mm is the RT 2008+ size).
- 407/C5 base front **283mm** (was 302mm — 302mm is the 308 T7/3008 T84/C4 disc);
  V6 is 330mm. 106/Saxo standard front **247mm** (was 266mm — 266mm is the bolt-on
  upgrade from 206 GTi/306/Xsara).
- Maserati Ghibli/Levante front **345mm** (was 330mm — 330mm is the Levante rear
  size); S models 360mm, Trofeo 380mm (verified separately).
- Fiat 500X: the 330mm entry was a **duplicate** of the already-verified 305mm entry
  and was deleted (SP Performance aftermarket listing, not a standard size).
- Astra J front **276mm** (was 300mm); the 267mm Astra J entry deleted as a
  wrong/duplicate. Astra K front **300mm** (was 302mm).
- Vectra C front **302mm** (was 300mm); Zafira B removed from it + NEW Zafira B
  308mm entry. Vectra C rear **278mm** (was 264mm); Zafira B removed (unconfirmed).
  Insignia A rear **292mm** (was 278mm); Insignia B removed (unconfirmed).
- Corsa rear 240mm disc is **Corsa C**, not Corsa D/E (D/E use rear drums on most
  models). Vivaro 305mm front is **Vivaro A (X83) only** — B/C fits removed.
- Giulietta 305mm: Bravo 198 + Delta 844 donors removed (both 4x98, wrong disc);
  159/Brera added (same HY1487 disc). Delta 305mm: Giulietta donor removed (5x110);
  the Delta disc is 4x98/59mm (TAROX) — the Bravo part. Giulietta 330mm is now
  QV-only in the partName (2.0 JTDM size is disputed — see below).
- 308 T9 rear 268mm: C4 B7 hatch donor removed (4x108, 4-hole disc); the C4 Picasso II
  (filed under the C4 B7 vehicle entry) does use the 5-hole disc.
- Insignia A 296mm front confirmed (brochure + garage.wiki J60/J61); 321mm (J61) and
  337mm (V6) variants noted.

## Still uncertain — what could not be proven

- **Body / Interior / Electrical / Cooling / Exhaust: 0 verified in all 5 files.**
  These are mostly single-model panels/trim/electrics with no part-number cross-reference
  found. They were NOT flipped merely because the part exists — the fitment claim needs
  a cross-reference. This is the largest remaining pool (Body 255, Interior 92,
  Electrical 93, Cooling 85, Exhaust 60 entries).
- **Suspension: 140 of 156 entries still uncertain.** Only the 4 Monroe-verified
  assemblies above plus 3 pre-existing (jeep) and 6 (opel) are verified. MP/BU/500X
  front struts need a shared part-number source. Jeep axles (Dana 30/44/60, AAM 9.25)
  are axle families, not bolt-on assemblies — their own notes contradict the fits
  lists; splitting by model is needed.
- **Corrected but left uncertain (single source only):** Insignia B front 300mm
  (Blue Print ADG043166 only; 2.0 uses 315mm) and Zafira C front 300mm (same single
  source; 2.0 uses 315mm). Both need a second source before they can be verified.
- **Open disputes:** Giulietta 2.0 JTDM front — HaoYue says 305mm, garage.wiki says
  330mm (check by VIN). Ram HD 353mm confirmed 2003–2008; 2009 check by VIN; 4th gen
  is 360/358mm.
- **Not researched with 2 sources:** PT Cruiser diesels 1.6/2.0/2.2 CRD (likely only
  2.2 CRD existed); 2.5 VM / 2.1 Renault diesel XJ and 2.7/2.8/3.1 VM diesel WJ
  (rare export diesels); 2.0/2.2 MultiJet diesel (jeep); 3.0 EcoDiesel ProMaster
  (Iveco) — file says 2014–2026, Wikipedia says 2014–2017 only, year correction
  likely needed; 2.0 CRD VW (Journey/Caliber); 6MT-EMP2 vs ML6 duplication (308 T9
  in both — data-quality note); the two PSA ECU entries (1.6 THP ECU, 1.2 PureTech
  ECU) stay uncertain — ECUs need VIN programming and immobiliser matching, so they
  are not bolt-on in the site's sense.
- **Insignia bore note:** Insignia is 5x120, not 5x115 — already established; the
  Blue Print 300mm disc's "5x115" is the disc's bolt circle as catalogued and does
  not change the wheel pattern.

## Files changed

Only the 5 parts files listed in the table above. No commit, no push, no
`FREEBUFF.md` / `index.html` / `home.js` / `list.js` changes. Edit scripts used:
`/tmp/edit-stell-stage1.js`, `/tmp/edit-stell-stage2.js`, `/tmp/edit-stell-stage3.js`,
`/tmp/edit-stell-stage4.js`, `/tmp/fix-ypsilon-psa.js`, `/tmp/reformat-stell.js`;
counting via `/tmp/count-stell.js`.
