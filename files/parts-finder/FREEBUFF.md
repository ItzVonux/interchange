# FREEBUFF — how to use the data files in this folder

This file tells the Freebuff agent exactly what each data file is, how to load it,
and the rules for showing it. Read this before wiring anything in.

## Architecture — how the site is built (current design)

There is ONE shared list renderer and ONE home-page script. There are no
per-family loader files and no `app.js`.

- **Family pages** (37 of them): each page sets `data-list="<GLOBAL_NAME>"` on
  `<body>`, loads its own `-data.js` file FIRST (it declares its array on
  `window`), then loads the shared `list.js` SECOND. `list.js` reads the
  `window` array named by `data-list` and renders the searchable,
  expandable parts list. Every family page uses the stylesheet `simple.css`.
- **Home page** (`index.html`): the vehicle search only. It loads `data.js`
  (Honda/Acura vehicles), `toyota-vehicles-data.js` (Toyota/Lexus
  vehicles), `vw-vehicles-data.js` (VW Group vehicles),
  `hyundai-vehicles-data.js` (Hyundai/Kia/Genesis),
  `gm-vehicles-data.js` (Chevrolet/Buick/GMC/Cadillac),
  `stellantis-vehicles-data.js` (Jeep/Ram/Dodge/Chrysler/Fiat/Alfa Romeo/
  Peugeot/Citroën/Opel/DS/Lancia/Maserati), `ford-vehicles-data.js`
  (Ford/Lincoln), `byd-saic-geely-vehicles-data.js` (BYD/MG/Roewe/
  Geely/Lynk & Co), `pontiac-vehicles-data.js` (Pontiac),
  `saturn-vehicles-data.js` (Saturn), `mercury-vehicles-data.js`
  (Mercury), `oldsmobile-vehicles-data.js` (Oldsmobile) and
  `vauxhall-vehicles-data.js` (Vauxhall), then
  `home.js`, which renders make → model →
  generation and links each model to its family parts page. It also uses
  `simple.css`. (Freebuff: add the 5 new `-vehicles-data.js` script tags
  the same way the Toyota and VW ones were added, and the 4 extra-make
  ones the same way again.)
- **There is no `app.js`, no `styles.css`, and no per-family loader `.js`
  files** (no `parts.js`, `brakes.js`, `accord.js`, `toyota-cars.js`, etc.).
  If any page still references one of those names, the reference is stale —
  remove it. The full file list in this folder is 117 files: 54 data files,
  38 pages (`index.html` + 37 family pages), `list.js`, `home.js`,
  `simple.css`, `garage.css`, `FREEBUFF.md`, `REDESIGN-HANDOFF.md`,
  18 master lists (`honda-master-list.md`,
  `toyota-master-list.md`, `vw-master-list.md`, `hyundai-master-list.md`,
  `gm-master-list.md`, `stellantis-master-list.md`, `ford-master-list.md`,
  `byd-saic-geely-master-list.md`, `pontiac-master-list.md`,
  `saturn-master-list.md`, `mercury-master-list.md`,
  `oldsmobile-master-list.md`, `vauxhall-master-list.md`,
  `nissan-master-list.md`, `infiniti-master-list.md`,
  `mazda-master-list.md`, `subaru-master-list.md`,
  `mitsubishi-master-list.md`), and `audit-full-2026-12-03.md`. (The two Toyota
  verification reports are NOT in this folder — they live in the project
  workspace, not the repo — so references to them below as in-folder files
  are stale.)
- **Jump links.** `index.html` links to 32 family pages, and each family
  page links to every other family page and back to `index.html`. The 5 new
  Stellantis pages still need jump links — see "Changes in this push —
  Stellantis Step 2" below.

## Load order (script tags, in this order per page)

1. The family's `-data.js` file FIRST (it declares its array on `window`).
2. The shared `list.js` SECOND (it reads the array named by `data-list`).
3. `index.html` loads `data.js`, then `toyota-vehicles-data.js`,
   `vw-vehicles-data.js`, `hyundai-vehicles-data.js`,
   `gm-vehicles-data.js`, `stellantis-vehicles-data.js`,
   `ford-vehicles-data.js` and `byd-saic-geely-vehicles-data.js`, plus
   `pontiac-vehicles-data.js`, `saturn-vehicles-data.js`,
   `mercury-vehicles-data.js`, `oldsmobile-vehicles-data.js`,
   `vauxhall-vehicles-data.js`, `nissan-vehicles-data.js`,
   `infiniti-vehicles-data.js`, `mazda-vehicles-data.js`,
   `subaru-vehicles-data.js` and `mitsubishi-vehicles-data.js`, then
   `home.js` — that page is the vehicle search only. (Freebuff: add the 5
   new `-vehicles-data.js` script tags, and the 4 extra-make ones the same
   way; each declares its array on
   `window` — `HYUNDAI_VEHICLES`, `GM_VEHICLES`, `STELLANTIS_VEHICLES`,
   `FORD_VEHICLES`, `BYD_SAIC_GEELY_VEHICLES`, `PONTIAC_VEHICLES`,
   `SATURN_VEHICLES`, `MERCURY_VEHICLES`, `OLDSMOBILE_VEHICLES`,
   `VAUXHALL_VEHICLES`, `NISSAN_VEHICLES`, `INFINITI_VEHICLES`,
   `MAZDA_VEHICLES`, `SUBARU_VEHICLES`, `MITSUBISHI_VEHICLES` — same pattern as the
   Toyota and VW files.)

## Data files — what they are

Counts below were re-counted from the files in this folder on 2026-12-03
(scope trim applied — see "Changes in this push" below).
"Verified bolt-on" = neither `uncertain` nor `boltOn: false`. A few entries
are BOTH uncertain and a swap (1 in `parts-data.js`, 1 in
`remaining-data.js`, 1 in `toyota-cars-data.js`, 25 in
`toyota-suvs-data.js`), so verified + uncertain + swaps can exceed the
total by that overlap — that is correct, do not "fix" the arithmetic.

| File | Array (`window.*`) | Entries | Verified bolt-on | Uncertain | Swaps (not bolt-on) |
|---|---|---|---|---|---|
| data.js | HONDA_VEHICLES | 98 vehicles | — | 27 vehicles | — |
| parts-data.js | HONDA_CIVIC_INTEGRA_PARTS | 77 | 52 | 20 | 6 |
| brakes-data.js | HONDA_CIVIC_INTEGRA_BRAKES_SUSPENSION | 62 | 45 | 12 | 5 |
| remaining-data.js | HONDA_CIVIC_INTEGRA_REMAINING_PARTS | 572 | 181 | 347 | 45 |
| accord-data.js | HONDA_ACCORD_TSX_TL_PARTS | 1,160 | 389 | 736 | 35 |
| pilot-data.js | HONDA_PILOT_MDX_ODYSSEY_PARTS | 661 | 216 | 417 | 28 |
| crv-data.js | HONDA_CRV_HRV_ELEMENT_PARTS | 421 | 102 | 302 | 17 |
| fit-data.js | HONDA_FIT_JAZZ_PARTS | 212 | 16 | 186 | 10 |
| s2000-data.js | HONDA_S2000_NSX_PARTS | 89 | 23 | 60 | 6 |
| kei-data.js | HONDA_KEI_PARTS | 90 | 7 | 78 | 5 |
| toyota-vehicles-data.js | TOYOTA_VEHICLES | 214 vehicles | — | 56 vehicles | — |
| toyota-cars-data.js | TOYOTA_CARS_PARTS | 436 | 182 | 238 | 17 |
| toyota-suvs-data.js | TOYOTA_SUVS_PARTS | 2,835 | 179 | 2,656 | 25 |
| toyota-trucks-vans-data.js | TOYOTA_TRUCKS_VANS_PARTS | 433 | 129 | 289 | 15 |
| lexus-data.js | LEXUS_PARTS | 548 | 209 | 321 | 18 |
| vw-vehicles-data.js | VW_VEHICLES | 159 vehicles | — | 24 vehicles | — |
| vw-parts-data.js | VW_PARTS | 417 | 169 | 248 | 12 |
| audi-parts-data.js | AUDI_PARTS | 401 | 178 | 223 | 20 |
| skoda-seat-cupra-parts-data.js | SKODA_SEAT_CUPRA_PARTS | 666 | 205 | 451 | 10 |
| porsche-parts-data.js | PORSCHE_PARTS | 330 | 98 | 222 | 10 |
| hyundai-vehicles-data.js | HYUNDAI_VEHICLES | 131 vehicles | — | 9 vehicles | — |
| hyundai-parts-data.js | HYUNDAI_PARTS | 440 | 187 | 253 | 12 |
| genesis-parts-data.js | GENESIS_PARTS | 108 | 41 | 67 | 5 |
| byd-saic-geely-parts-data.js | BYD_SAIC_GEELY_PARTS | 955 | 74 | 881 | 6 |
| chevrolet-parts-data.js | CHEVROLET_PARTS | 1,099 | 420 | 679 | 4 |
| buick-gmc-cadillac-parts-data.js | BUICK_GMC_CADILLAC_PARTS | 1,221 | 386 | 835 | 4 |
| pontiac-saturn-oldsmobile-parts-data.js | PONTIAC_SATURN_OLDSMOBILE_PARTS | 639 | 203 | 436 | 4 |
| nissan-vehicles-data.js | NISSAN_VEHICLES | 72 vehicles | — | 12 vehicles | — |
| infiniti-vehicles-data.js | INFINITI_VEHICLES | 25 vehicles | — | 4 vehicles | — |
| mazda-vehicles-data.js | MAZDA_VEHICLES | 50 vehicles | — | 8 vehicles | — |
| subaru-vehicles-data.js | SUBARU_VEHICLES | 43 vehicles | — | 2 vehicles | — |
| mitsubishi-vehicles-data.js | MITSUBISHI_VEHICLES | 44 vehicles | — | 1 vehicle | — |
| nissan-parts-data.js | NISSAN_PARTS | 384 | 101 | 283 | 10 |
| infiniti-parts-data.js | INFINITI_PARTS | 152 | 38 | 114 | 8 |
| mazda-parts-data.js | MAZDA_PARTS | 359 | 41 | 318 | 12 |
| subaru-parts-data.js | SUBARU_PARTS | 318 | 61 | 257 | 12 |
| mitsubishi-parts-data.js | MITSUBISHI_PARTS | 271 | 105 | 156 | 10 |
| jeep-ram-parts-data.js | JEEP_RAM_PARTS | 312 | 131 | 181 | 10 |
| dodge-chrysler-parts-data.js | DODGE_CHRYSLER_PARTS | 276 | 109 | 167 | 9 |
| peugeot-citroen-ds-lancia-parts-data.js | PEUGEOT_CITROEN_DS_LANCIA_PARTS | 245 | 88 | 157 | 8 |
| fiat-alfa-maserati-parts-data.js | FIAT_ALFA_MASERATI_PARTS | 250 | 106 | 144 | 8 |
| opel-vauxhall-parts-data.js | OPEL_VAUXHALL_PARTS | 272 | 93 | 179 | 8 |
| ford-parts-data.js | FORD_PARTS | 1,668 | 263 | 1,405 | 8 |
| lincoln-parts-data.js | LINCOLN_PARTS | 359 | 68 | 291 | 5 |
| mercury-parts-data.js | MERCURY_PARTS | 318 | 71 | 247 | 5 |

Honda total: 9 parts files, 3,344 entries (1,031 verified bolt-on, 2,158 uncertain,
157 swaps) + 98 vehicles. Scope: 1990–2026, Honda + Acura only, no pure EVs.
Hybrids with a petrol engine are in. (Scope trim 2026-12-03: was 3,544 entries /
1,053 verified / 183 vehicles.)

Toyota total: 4 parts files, 4,404 entries (759 verified bolt-on, 3,570 uncertain,
75 swaps) + 214 vehicles. (2026-12-05: Pixis Truck/Van 1st gen added to the
picker; trucks/vans parts 430 -> 433 entries, 125 -> 129 verified.) (Full verification, 2026-12-03: was 4,191 entries /
435 verified / 3,707 uncertain. Safety-critical verification pass 2, 2026-12-03: was
Hybrids / plug-in hybrids with a petrol engine are included. Every one of the 214
vehicle entries is covered by exactly one parts file. (Scope trim 2026-12-03: was
4,682 entries / 426 verified / 316 vehicles.)

Volkswagen Group total: 4 parts files, 1,814 entries (650 verified bolt-on,
1,144 uncertain, 52 swaps) + 159 vehicles (Volkswagen 57, Audi 39, Skoda 20,
SEAT 21, Cupra 4, Porsche 18; 61 nameplates; 24 vehicles uncertain). Every one
of the 159 vehicle entries is covered by exactly one parts file. Scope: 1990–2026, TRIMMED (mainstream NA/EU models only),
VW + Audi + Skoda + SEAT + Cupra + Porsche, no pure EVs. Hybrids / plug-in hybrids
with a petrol engine are included. Bentley / Lamborghini / Bugatti are NOT in the
list (excluded at Step 1 — donor notes only). Cupra is its own make (standalone
since 2018); pre-2018 Cupra-badged cars are SEAT trims. (Trimmed scope: ~159
entries vs ~215–230 worldwide-complete.)

Hyundai Motor Group total: 2 parts files, 548 entries (228 verified bolt-on,
303 uncertain, 17 swaps) + 131 vehicles (Hyundai 64, Kia 56, Genesis 11;
50 nameplates; 9 vehicles uncertain). Every one of the 131 vehicle entries is
covered by exactly one parts file. Scope: 1990–2026, TRIMMED, Hyundai + Kia +
Genesis, no pure EVs. Hybrids / plug-in hybrids with a petrol engine are
included. Genesis is its own make (BH/DH + Equus filed as G80/G90
predecessors); the Hyundai Genesis Coupe (BK) stays under Hyundai — it was
never sold as a Genesis-brand car. Hyundai/Kia twins (Elantra/Forte,
Sonata/K5, Tucson/Sportage, Santa Fe/Sorento, Palisade/Telluride) are filed
once with a cross-reference, never merged.

BYD / SAIC / Geely total: 1 parts file, 955 entries (74 verified bolt-on,
875 uncertain, 6 swaps) + 60 vehicles (BYD 19, MG 15, Roewe 5, Geely 14,
Lynk & Co 7; 52 nameplates; 43 vehicles uncertain). Every one of the 60
vehicle entries is covered by exactly one parts file. Scope: 1990–2026,
TRIMMED (Option A, Ray's decision), BYD + SAIC (MG/Roewe) + Geely
(Geely/Lynk & Co), ICE/hybrid only, no pure EVs. No Zeekr, no Volvo —
Volvo is NOT under Geely here. 43 of the 60 vehicle entries are uncertain
only because BYD/Geely publish no VW-style chassis codes — years and
engines are sourced, no codes were invented.

General Motors total: 3 parts files, 2,959 entries (1,009 verified bolt-on,
1,938 uncertain, 12 swaps) + 232 vehicles (Chevrolet 85, Buick 32, GMC 29,
Cadillac 35, Pontiac 23, Saturn 12, Oldsmobile 16; 4 vehicles uncertain).
Every one of the 232 vehicle entries is covered by exactly one parts file.
(Safety-critical verification pass 1, 2026-12-03: was 2,821 entries / 92 verified / 2,717 uncertain.)
Scope: 1990–2026, Chevrolet + Buick + GMC + Cadillac + Pontiac + Saturn +
Oldsmobile, no pure EVs. Hybrids / plug-in hybrids with a petrol engine are
included. Brands strictly separate, cross-references only.

Popular extras total: 5 parts files, 1,535 entries (376 verified bolt-on,
1,107 uncertain, 52 swaps) + 234 vehicles (Nissan 72, Infiniti 25, Mazda 50,
Subaru 43, Mitsubishi 44; 49 + 26 + 11 + 17 nameplates; 20 vehicles
uncertain). (2026-12-05: Mitsubishi 41 -> 44 vehicles — Mirage C50, Lancer
C58A/C68A, Galant E35A added to the picker; entries unchanged.) Every one of the 231 vehicle entries is covered by exactly one
parts file. Scope: 1990–2026, TRIMMED, Nissan + Infiniti + Mazda + Subaru +
Mitsubishi, no pure EVs. Hybrids / plug-in hybrids with a petrol engine are
included. Infiniti is its own make, separate from Nissan (same as
Lexus≠Toyota, Acura≠Honda). Cross-make donors are common here
(Nissan-Renault-Mitsubishi alliance, Mazda-Ford sharing, Subaru-Toyota
86/BRZ, Mitsubishi-Renault/Nissan/Chrysler) but each fit is verified or
marked uncertain — shared platform alone is not proof a part bolts on.
(Safety-critical verification pass 1, 2026-12-03: was 1,407 entries / 135
verified / 1,272 uncertain.) Brakes and wheels are now mostly verified —
see "Changes in this push — Popular extras safety-critical verification
pass 1" below. Suspension is still unverified (no shared part numbers
found in public sources).

Stellantis total: 5 parts files, 1,355 entries (527 verified bolt-on,
785 uncertain, 43 swaps) + 257 vehicles (Jeep 20, Ram 13, Dodge 24,
Chrysler 21, Peugeot 28, Citroën 22, Opel 38, Fiat 26, Alfa Romeo 12,
DS 6, Lancia 6, Maserati 3, Vauxhall 38; 134 nameplates; 24 vehicles
uncertain). Every one of the 257 vehicle entries is covered by exactly
one parts file. Scope: 1990–2026, TRIMMED, Jeep + Ram + Dodge + Chrysler
+ Peugeot + Citroën + Opel + Vauxhall + DS + Fiat + Alfa Romeo + Lancia
+ Maserati, no pure EVs. Hybrids / plug-in hybrids with a petrol engine
are included. Brands strictly separate, cross-references only — Opel and
Vauxhall are twins filed separately (Vauxhall Nova = Opel Corsa A,
Cavalier = Vectra A; the Opel twin is named in every Vauxhall entry).
Joint-venture twins are filed on one side only with a cross-reference
(e.g. Fiat 124 Spider → Mazda MX-5, Ram ProMaster → Fiat Ducato).
SRT/Hellcat/Quadrifoglio/OPC/VXR trims are variant-specific.
(Safety-critical verification pass 1, 2026-12-03: was 1,296 entries /
18 verified / 1,235 uncertain.)

Ford total: 3 parts files, 2,345 entries (402 verified bolt-on,
1,943 uncertain, 18 swaps) + 146 vehicles (Ford 101, Lincoln 24, Mercury 21).
Every one of the 146 vehicle entries is covered by exactly one parts file.
Scope: 1990–2026, Ford + Lincoln + Mercury, no pure EVs. Hybrids / plug-in
hybrids with a petrol engine are included. Mercury ended in 2011 — every
Mercury entry is 1990–2011. (Verified + uncertain + swaps exceeds the total
by 18 because every swap is also marked uncertain — same convention as the

## Pages — which file loads which

| Page | Data file | Renderer |
|---|---|---|
| index.html | data.js + toyota-vehicles-data.js + vw-vehicles-data.js | home.js (vehicle search) |
| civic-integra-parts.html | parts-data.js | list.js (`data-list="HONDA_CIVIC_INTEGRA_PARTS"`) |
| civic-integra-brakes.html | brakes-data.js | list.js (`data-list="HONDA_CIVIC_INTEGRA_BRAKES_SUSPENSION"`) |
| civic-integra-body.html | remaining-data.js | list.js (`data-list="HONDA_CIVIC_INTEGRA_REMAINING_PARTS"`) |
| accord-tsx-tl.html | accord-data.js | list.js (`data-list="HONDA_ACCORD_TSX_TL_PARTS"`) |
| pilot-mdx-odyssey.html | pilot-data.js | list.js (`data-list="HONDA_PILOT_MDX_ODYSSEY_PARTS"`) |
| crv-hrv-element.html | crv-data.js | list.js (`data-list="HONDA_CRV_HRV_ELEMENT_PARTS"`) |
| fit-jazz.html | fit-data.js | list.js (`data-list="HONDA_FIT_JAZZ_PARTS"`) |
| s2000-nsx.html | s2000-data.js | list.js (`data-list="HONDA_S2000_NSX_PARTS"`) |
| kei.html | kei-data.js | list.js (`data-list="HONDA_KEI_PARTS"`) |
| toyota-cars.html | toyota-cars-data.js | list.js (`data-list="TOYOTA_CARS_PARTS"`) |
| toyota-suvs.html | toyota-suvs-data.js | list.js (`data-list="TOYOTA_SUVS_PARTS"`) |
| toyota-trucks-vans.html | toyota-trucks-vans-data.js | list.js (`data-list="TOYOTA_TRUCKS_VANS_PARTS"`) |
| lexus.html | lexus-data.js | list.js (`data-list="LEXUS_PARTS"`) |
| vw-parts.html | vw-parts-data.js | list.js (`data-list="VW_PARTS"`) |
| audi-parts.html | audi-parts-data.js | list.js (`data-list="AUDI_PARTS"`) |
| skoda-seat-cupra-parts.html | skoda-seat-cupra-parts-data.js | list.js (`data-list="SKODA_SEAT_CUPRA_PARTS"`) |
| porsche-parts.html | porsche-parts-data.js | list.js (`data-list="PORSCHE_PARTS"`) |
| hyundai-parts.html | hyundai-parts-data.js | list.js (`data-list="HYUNDAI_PARTS"`) |
| genesis-parts.html | genesis-parts-data.js | list.js (`data-list="GENESIS_PARTS"`) |
| byd-saic-geely-parts.html | byd-saic-geely-parts-data.js | list.js (`data-list="BYD_SAIC_GEELY_PARTS"`) |
| chevrolet-parts.html | chevrolet-parts-data.js | list.js (`data-list="CHEVROLET_PARTS"`) |
| buick-gmc-cadillac-parts.html | buick-gmc-cadillac-parts-data.js | list.js (`data-list="BUICK_GMC_CADILLAC_PARTS"`) |
| pontiac-saturn-oldsmobile-parts.html | pontiac-saturn-oldsmobile-parts-data.js | list.js (`data-list="PONTIAC_SATURN_OLDSMOBILE_PARTS"`) |
| nissan-parts.html | nissan-parts-data.js | list.js (`data-list="NISSAN_PARTS"`) |
| infiniti-parts.html | infiniti-parts-data.js | list.js (`data-list="INFINITI_PARTS"`) |
| mazda-parts.html | mazda-parts-data.js | list.js (`data-list="MAZDA_PARTS"`) |
| subaru-parts.html | subaru-parts-data.js | list.js (`data-list="SUBARU_PARTS"`) |
| mitsubishi-parts.html | mitsubishi-parts-data.js | list.js (`data-list="MITSUBISHI_PARTS"`) |
| jeep-ram-parts.html | jeep-ram-parts-data.js | list.js (`data-list="JEEP_RAM_PARTS"`) |
| dodge-chrysler-parts.html | dodge-chrysler-parts-data.js | list.js (`data-list="DODGE_CHRYSLER_PARTS"`) |
| peugeot-citroen-ds-lancia-parts.html | peugeot-citroen-ds-lancia-parts-data.js | list.js (`data-list="PEUGEOT_CITROEN_DS_LANCIA_PARTS"`) |
| fiat-alfa-maserati-parts.html | fiat-alfa-maserati-parts-data.js | list.js (`data-list="FIAT_ALFA_MASERATI_PARTS"`) |
| opel-vauxhall-parts.html | opel-vauxhall-parts-data.js | list.js (`data-list="OPEL_VAUXHALL_PARTS"`) |
| ford-parts.html | ford-parts-data.js | list.js (`data-list="FORD_PARTS"`) |
| lincoln-parts.html | lincoln-parts-data.js | list.js (`data-list="LINCOLN_PARTS"`) |
| mercury-parts.html | mercury-parts-data.js | list.js (`data-list="MERCURY_PARTS"`) |

## Rules — do not break these

1. **Interchange = direct bolt-on only, no modifications.** `boltOn: true` = it bolts
   straight on. `boltOn: false` = a famous swap / conversion. NEVER show a
   `boltOn: false` entry as a direct fit — only under "Conversions" / "Swaps",
   clearly marked as NOT a bolt-on.
2. **Uncertain entries are not confirmed fits.** `uncertain: true` means verify by
   VIN / OEM part number before publishing. Never show its `donorVehicles` as a
   confirmed fit. `list.js` shows them only as "Candidate donors — not confirmed"
   with the VIN-check warning, and marks the part row itself with an
   "unverified" tag. Do not change that behaviour.
3. **Honda and Acura stay separate.** Never merge them. Cross-references only
   (e.g. "Acura MDX → fits Honda Pilot"). Same for every make pair.
4. **US Accord ≠ Euro/JDM Accord.** TSX is the Euro/JDM Accord, not the US Accord.
   Do not cross that split. HR-V Global (RV) ≠ HR-V North America (RZ) — different
   cars, do not merge. S2000/NSX share with almost nothing — do not force donors.
5. **Bolt patterns are safety-critical.** 5x114.3 and 5x120 never mix. Type R
   (FK2/FK8/FL5) and Type S (DE5) are 5x120, M14x1.5. EK9/DC2 Type R are 5x114.3.
   Do NOT change WHEEL-FK8TR-20, WHEEL-FL5TR-19, or WHEEL-DE5TS-19 in
   remaining-data.js — those entries are intentionally left as-is (DE5 centre bore
   is disputed: 64.1mm in some sources, 70.1mm in others — verify by VIN).
6. **Known disputes — leave marked uncertain, do not resolve by majority:**
   DE5 bore (above); TLX 2nd-gen / RLX 5x120 hub bore 64.1 vs 70.1mm;
   11th-gen Accord front rotor 293mm vs 312mm; Sienta 3rd-gen wheel size;
   Hilux 2WD hub bore 59 vs 60.1mm; (Avanza W100 pattern RESOLVED 2026-12-05:
   5x100/54.1mm — see WHL-5X100-AVANZA-3G. Coaster RESOLVED 2026-12-05:
   5x203.2/146mm — see WHL-5X203-COASTER-175 / WHL-5X203-COASTER-16.)
   BYD S6/S7/Song wheel bore 60.1 vs 64.1mm; BYD Surui wheel bore 64.1 vs
   60.1mm; MG ZS 1st-gen wheel bore 56.1 vs 57.1mm (PCD resolved 5x100,
   2026-12-03 pass 1); MG GS wheel bore 57.1 vs 56.1mm; MG HS 1st-gen bore
   split (pre-facelift 66.6 vs facelift 57.1mm, eHS itself disputed);
   MG HS 2nd-gen / Roewe RX5 3rd-gen bore 66.6 vs 57.1mm (possible market
   split); Lynk 06 market split (5x108 China vs 5x114.3 global); BYD Qin L
   pattern single-source (5x114.3/60.1mm); BYD Seal DM-i single-source
   (5x120/64.1mm, thread unsourced); Roewe RX5 wheel bore 66.6mm (1st gen)
   vs 57.1mm (3rd gen). RESOLVED 2026-12-03 (pass 1): BYD F3 bore 54.1mm
   (56.1mm was one retailer); MG ZS 1st-gen PCD 5x100 (5x105 and 5x112
   both wrong); Roewe i6 / MG6 2nd-gen 5x100, not 5x112; BYD Surui/Qin 1st
   5x114.3, not 4x100; BYD Qin L 5x114.3, not 5x120; S6/S7/Tang 1st studs
   M12x1.5, not M14x1.5.
   Sportage JA hub bore 95.1 vs 95.3mm; Terracan hub bore 106.1 vs 106.2/106.5mm.
   GM: all resolved 2026-12-03 (GM safety-critical pass 1) — Impala 9th gen /
   CTS 3rd gen / XTS / LaCrosse 2nd gen are 5x120 (not 5x115); Regal 5th gen is
   5x120; Lambda bore is 74.5mm (Enclave/Outlook 1st gen verified; 78.1mm was
   wrong); Colorado 1st-gen bore 100.3mm; Colorado 3rd-gen bore 78.1mm.
   RESOLVED 2026-12-03 (audit Pass 2, 5 sources): TLX 2nd-gen base 2.0T studs
   are M14x1.5, not M12x1.5 — all TLX 2nd-gen trims are 5x120 / 64.1mm / M14.
7. **No glass/windshield entries exist on purpose** — they could not be verified
   by part number, so they were omitted rather than guessed. Do not invent them.
8. **Do not invent part numbers, fitments, or donors.** If a fitment cannot be
   verified from the data, leave it out or mark it uncertain.
9. **Ford bolt patterns are generation-specific — never assume one Ford pattern.**
   Panther (Crown Victoria / Grand Marquis / Town Car) is 5x114.3 / 70.5mm /
   1/2"-20; F-150 is 5x135 (1997–2003) then 6x135 (2004 on, M14x2.0 to 2014,
   M14x1.5 from 2015); Mustang is 4x108 (Fox-body) then 5x114.3 / 70.5mm
   (SN95 on, 1/2"-20 to 2014, M14x1.5 from 2015); Focus is 4x108 (Mk1/Mk2)
   then 5x108 (Mk3 on); Explorer is 5x114.3 / 70.5mm (1991–2010), 63.4mm
   bore (2011–2019), 70.5mm again (2020 on); Super Duty is 8x170; Ranger is
   5x114.3 (US, to 2011) then 6x139.7 (T6/P703); Transit is 5x160 (6x180 on
   dual-rear-wheel V363); Edge is 5x114.3 (2007–2014, bore 70.5mm to 2010,
   63.4mm from 2011) then 5x108 (2015 on, M14x1.5). Brake rotor diameters
   are now stated in the Ford files where 2+ sources agree (verification
   pass 1, 2026-12-03) — trim variants are listed in each entry's notes;
   where the size is still unknown the entry stays uncertain, check by VIN.
10. **Stellantis bolt patterns are safety-critical (corrected in
   verification pass 1, 2026-12-03).** WJ Grand Cherokee (1999–2004) is
   5x127, NOT 5x114.3. Ram 2500/3500 is 8x165.1 to 2018; 8x200 from 2019
   is 3500 dually ONLY — SRW 2500/3500 stay 8x165.1. Ram 1500 is 5x139.7
   to 2018 and 6x139.7 DT 2019+. Dakota ND (2005–2011) + Durango HB
   (2004–2009) are 5x139.7, NOT 6x114.3. MK Compass/Patriot are
   5x114.3/67.1mm, NOT 5x110 (Mitsubishi GS platform). Stud threads:
   older Jeeps + JK are 1/2"-20, JL/JT/WK2/WL are M14x1.5, Ram 1500 is
   M14x1.5 (9/16"-18 for 2009–2011 DS), LX/LD are M14x1.5. LX/LD
   Charger/Challenger/300/Magnum are 5x115, NOT 5x114.3. Fiat/Alfa small
   cars are 4x98, NOT 4x100 (124 Spider is 4x100 — Mazda MX-5
   underneath); Giulietta is 5x110. PSA small cars are 4x108, NOT 4x100
   (a C1 wheel never bolts onto a Toyota Aygo); 308 T7 is 4x108, T9 is
   5x108. Corsa A–E are 4x100 but Corsa F is 4x108; Astra J 1.4 is 5x105
   while 1.6+ cars are 5x115; Astra K is 5x105, Astra L is 5x108,
   Insignia is 5x120, NOT 5x115. Giulia/Stelvio Quadrifoglio are
   5x114.3 while standard Giulia/Stelvio are 5x110 — verify by VIN.
   ProMaster/Ducato wheels are 5x130, bore 78.1mm, M16x1.5 bolts;
   ProMaster City / Doblo 263 is 5x98, NOT 5x114.3.


## Changes in this push — Honda leftovers + Camry XV30 rear-disc split (2026-12-04)

- DE5 Type S centre bore resolved: 64.1mm, verified 2026-12-03 (7 sources
  agree; the 70.1mm claim rested on false logic — see
  `honda-leftovers-xv30-2026-12-04.md`). Wording updated in the
  `remaining-data.js` header, the `brakes-data.js` header, and the
  `FRONT-ROTOR-350-TR` and `FRONT-HUB-5X120-TR` notes. `FRONT-HUB-5X120-TR`
  stays uncertain: no DE5 hub/bearing OEM part number was found, so the
  hub/bearing interchange itself is not proven by part number.
  `SWAP-WHEEL-DE5-FL5-BORE` removed — its premise (the bore mismatch) is
  resolved.
- 11th-gen Accord CY front rotor: trim split verified — 1.5T 293mm, hybrids
  312mm (Honda's own spec sheet). `FRONT-ROTOR-312-CY-HYBRID` flipped to
  verified.
- Camry XV30 rear disc: 269mm, NOT 281mm — split out of `BRK-RDISC-281-XV30`
  (renamed `BRK-RDISC-281-XV40`) into new verified entry `BRK-RDISC-269-XV30`,
  donor Lexus ES XV30 (Brembo 08.A108.11, OEM 42431-06020).
- The three Type R wheel entries (`WHEEL-FK8TR-20`, `WHEEL-FL5TR-19`,
  `WHEEL-DE5TS-19`) are UNTOUCHED per Ray — their notes still say 70.1mm
  for the DE5 by design.
- Counts after this push: 19,522 entries / 5,605 verified / 13,486 bolt-on
  uncertain / 431 swaps. Files changed: `remaining-data.js` (571 entries,
  195 verified, 44 swaps), `brakes-data.js` (counts unchanged),
  `accord-data.js` (1,168 entries, 405 verified), `toyota-cars-data.js`
  (463 entries, 212 verified).
- Freebuff: re-deploy only. No index/home/list changes.

## Changes in this push — Suspension verification, open list item 1 (2026-12-03)

All 8 make groups verified on shared OEM/aftermarket part numbers (KYB /
Monroe / Bilstein / OE), 2+ independent public sources per flip. **408
entries flipped to verified** (GM 161, Toyota/Lexus 52, Ford/Lincoln/Mercury
61, Honda/Acura 38, Stellantis 37, VW Group 20, Hyundai/Kia/Genesis 15,
BYD/SAIC/Geely + popular extras 24). Site totals now 19,169 entries
(18,993 + 176 splits), 5,353 verified (was 4,945), 13,384 bolt-on uncertain,
432 swaps. Suspension verified 264 → 672; 1,310 suspension entries still
uncertain (BYD 117 with no shared numbers in English sources, GM 258, Ford
249, VW 109, Honda 127, Stellantis 128, Toyota/Lexus 111, Hyundai 42).
Headline corrections: W-body rear KYB 335014 (not SR4026); Element/CR-V Gen 2
struts NOT shared; Panther 2003 split; MLB Evo rear air spring OE 4M0 616
001/002 (not 4M0616019/6020AD); Macan PASM OE 95B413031F vs standard
95B413031D/E; KYB 3350026/3350027 are E210/XW50 not E150; JK/JL shocks do NOT
interchange; Elantra CN7 base trims are torsion beam. Full per-make reports
in this folder (`verification-*-suspension-2026-12-03.md` + roll-up
`verification-suspension-2026-12-03.md`).

Freebuff after this push: re-deploy only. NOTE: this push's data files already
contain the window-export fix lines; window-export fix is already in the repo (433d463a).

## Changes in this push — Body / Interior / Electrical / Cooling / Exhaust verification, open list item 2 (2026-12-03)

All 8 make groups verified on shared OEM part numbers, 2+ independent public
sources per flip. **241 entries flipped to verified** (GM 76, VW Group 61,
Ford/Lincoln/Mercury 37, Stellantis 23, Honda/Acura 21, Toyota/Lexus 10,
BYD/SAIC/Geely + popular extras 7, Hyundai/Kia/Genesis 6). Entries grew
19,168 → 19,504 (+336 splits, mostly Toyota single-vehicle splits). Site
totals now 19,504 entries, 5,593 verified, 13,479 bolt-on uncertain, 432
swaps. Almost all flips are Electrical and Cooling — Body/Interior/Exhaust
barely moved, as expected: panels/trim are model-specific and exhausts
differ by engine/output/market/wheelbase.
Headline corrections: RNS510 is NOT an Audi part (A3 8P used RNS-E
8P0035192); 1.8T MAF OE is 06A906461L; window regulators are
door/model-specific, NOT platform-shared; GM pickup↔SUV exhaust donors
removed (cat-backs differ by body/wheelbase, Avalanche donors emptied);
Camaro↔ATS/CTS, Impala↔LaCrosse/XTS and other platform-sibling body donors
removed; 5.7 Hemi has 8 coils / 16 plugs, not 16 coils; 9th-gen Si / ILX
2.4 alternator is 31100-RX0-A01; M37/M56 engine mix-up fixed. Full per-make
reports in this folder (`verification-*-body-interior-2026-12-03.md` +
roll-up `verification-body-interior-2026-12-03.md`).

Freebuff after this push: re-deploy only. (This push's data files already contain the suspension work and the export lines.)

## Changes in this push — Mercury Marauder parts slice, open list item 4 (2026-12-03)

The Marauder had zero parts entries (only a swap note). **17 new entries**
in `mercury-parts-data.js` — 9 verified, 8 uncertain. Engine: 4.6 DOHC 32V
long block shared with 2003–04 Mustang Mach 1 / 2003–05 Lincoln Aviator.
Transmission: 4R70W (2003) / 4R75W (2004), same-year Panther donors only.
Rear axle: 3.55 LSD + aluminium driveshaft shared with Crown Victoria P71.
Brakes: front 305mm / rear 295mm — the 2003–11 Panther set. Wheels:
5x114.3 / 70.5mm bore / 1/2"-20, 18x8 +50mm. Cooling fan TYC 621290
(OE 3W1Z-8C607-BD); starter Motorcraft F3LY-11002-A / F7LZ-11002-BA.
Deliberately NOT claimed: Grand Marquis shocks (Marauder rears are Monroe
5995, fronts Tokico monotube), SOHC 4.6 as an engine donor, Mach 1
intake/exhaust manifolds (long block only), civilian Panther axles, CV rear
air springs, alternator (no source lists the Marauder), cat-back exhaust,
body, lamps, interior (all Marauder-specific). Mercury totals now 353
entries (115 verified). Full report in this folder
(`marauder-parts-2026-12-03.md`).

Also in this push: the Marauder vehicle entry was missing from Step 1
entirely — `mercury-vehicles-data.js` gains one entry (Marauder 3rd gen
EN114, 2003–2004, 302 hp 4.6 DOHC) and `mercury-master-list.md` gains its
section (22 entries / 11 nameplates now). Without it the site picker could
not show the Marauder at all. No new pages or script tags needed — the
existing Mercury files already load.

Freebuff after this push: re-deploy only.

## Changes in this push — Missing chassis codes, open list item 5 (2026-12-03)

The brief said 63 blank chassis codes — stale: the vehicle-spec passes had
already filled 68 of the 89 baseline blanks, so only **21 were actually
blank**. One is now proven and filled, one wrong code corrected, 20 stay
blank (all "no published code" cases, not "not yet looked" — see the report
for what was checked on each).
- **Kia Sephia II / Spectra (1997–2003) → FB** — Kia VIN vehicle-line code
  (positions 4–5): FA = Sephia 1994–97, FB = Sephia 1998–2001 / Spectra
  2000–mid-2004 (Wikibooks KIA VIN table + real KNAFB… VINs + GoAuto +
  carsart). TecDoc filing all Sephias under FA is a catalogue grouping,
  not the factory code.
- **Correction: Sephia 1st gen is FA, not FB** — the file had FB on the
  wrong generation (KNAFA… VINs for 1995/96 Sephias). Fixed here, and the
  8 `Kia Sephia 1st gen (FB)` strings in `hyundai-parts-data.js` go to
  `(FA)` (the `WHL-4X100-SEPHIA-FB` partCode is left unchanged as a stable
  ID). `hyundai-vehicles-data.js` is now 0 missing chassis codes and
  0 uncertain.
- Still blank (20): 12 early BYD (no published factory code — QCJ numbers
  are per-variant MIIT type-approval numbers, rejected), MG7 1st gen (R40
  is Rover 75's, SAC528 is Roewe 750's), Ford Ranger NA ×3 + F-150 8th/9th
  (Ford published no program code pre-T6/PN96 — a source calling the 9th
  gen "PN-96" is wrong), Fiat Grande Panda ("Type GP" from one weak source
  rejected; real VINs are Stellantis VYF…), VW T-Roc Mk2 (no Typ code
  published yet; car only entered production Nov 2025). Re-check Grande
  Panda and T-Roc Mk2 in ~6 months. Full report in this folder
  (`missing-chassis-codes-2026-12-03.md`).

Freebuff after this push: re-deploy only.

## Changes in this push — Two flagged entries, open list item 6 (2026-12-03)

Two corrections, no count changes (Mercury still 353 entries / 115
verified; Buick-GMC-Cadillac still 1,221 / 463).
- **Sable 3.8 Essex: the flag was stale.** `ENG-SABLE-05` ("3.8 V6 Essex
  engine (Sable)") has existed since the Ford Step 2 push, with the
  correct fits (Sable 1st-gen tail 1990–1991 + 2nd gen DN5 1992–1995)
  and donors (Taurus 1st/2nd gen + Lincoln Continental 9th gen) —
  verified against Wikipedia's Essex applications list, Consumer Guide
  and SuperMotors. Only the name was strengthened (to match the file's
  Duratec/Vulcan naming) and the note now records the facts: optional
  engine, 140 hp / 215 lb-ft, dropped for the 1996 3rd gen; the
  1991–1994 Continental 3.8 is a higher-output unit (155–160 hp) — match
  the engine code. Entry stays uncertain (long-block interchange not
  proven by part number).
- **LaCrosse 3rd-gen rear rotor corrected: 315mm → 288mm (11.3 in)
  solid.** Wagner BD180390E is the 2nd-gen (Epsilon II) 315mm vented
  rear rotor (LaCrosse 2010–2016, Impala, XTS) and was misattributed to
  the 3rd-gen car. Correct size per GM's 2018 LaCrosse product guide,
  auto-data.net and thecarconnection 2018/2019. The BD180390E citations
  in the 2nd-gen entries are correct and untouched. Entry stays
  uncertain; one residual flag: some dealer feeds list the 2017 rear as
  12.4 in (315mm) — most likely carryover data, verify a 2017 car by VIN.
  Full report in this folder
  (`flagged-entries-sable-lacrosse-2026-12-03.md`).

Freebuff after this push: re-deploy only. (This push's `mercury-parts-data.js` is the latest version, including the Marauder slice.)

## Changes in this push — Cross-make interchange, open list item 7 (2026-12-03)

305 cross-make donors added to 209 entries across 16 parts files — genuine bolt-on fits only (shared platforms, joint ventures, rebadges, same supplier part with matching OEM number). 84 already-verified entries got 130 verified donors; 125 uncertain entries got 175 donors and stay uncertain. 0 flips, 0 new entries; site totals unchanged (19,522 entries, 5,603 verified, 13,487 bolt-on uncertain, 432 swaps). Headline pairs: Pontiac Vibe ↔ Toyota Matrix, Chevy Prizm ↔ Toyota Corolla, Toyota 86 ↔ Subaru BRZ, GR Supra ↔ BMW Z4 (348mm brakes only), Ford Escape ↔ Mazda Tribute, Mercury Villager ↔ Nissan Quest, Saturn Astra ↔ Opel Astra H, Saturn Vue ↔ Chevy Captiva Sport, Fiat 124 Spider ↔ Mazda MX-5 ND, Infiniti QX30 ↔ Mercedes GLA, Mitsubishi Outlander ↔ Peugeot 4007 / Citroën C-Crosser, Honda Odyssey ↔ Isuzu Oasis, Chrysler 300 ↔ Lancia Thema. Full per-pair findings, shared part numbers, sources, rejections and open questions in `cross-make-interchange-2026-12-03.md`.

Freebuff after this push: re-deploy only.

## Changes in this push — §10 donor coverage, open list item 8 (2026-12-03)

486 donors added to 145 verified entries across 4 parts files — the §10 donor-coverage sweep, verified entries with zero donors first: Hyundai/Kia wheels (116 entries, 419 donors — Sonata↔Optima, Tucson↔Sportage, Elantra↔Forte, Santa Fe↔Sorento, Palisade↔Telluride), Genesis G70 ↔ Kia Stinger (17 entries, 50 donors), Lexus ES ↔ Toyota Camry brakes (12 entries, 17 donors). 0 flips, 0 new entries; site totals unchanged (19,522 entries, 5,603 verified, 13,487 bolt-on uncertain, 432 swaps). Zero-donor entries 12,988 → 12,843; verified zero-donor 2,810 → 2,665. §10 verdict is PARTIAL, not earned in full: 12,843 entries still have zero donors (2,665 verified), mostly legitimately donor-less model-specific parts or unresearched — see `section-10-final-checks-2026-12-03.md` for the per-file table and the remaining clusters. Counting correction in this pass: the true site totals are 19,522 / 5,603, not 19,521 / 5,602 — one Genesis entry shares a line with another, so all earlier line-based counts were 1 short (deltas unaffected).

Freebuff after this push: re-deploy only.







## Changes in this push — Window export fix (2026-12-03)

The live-site check found a real defect: 7 parts files declared their array
with `const NAME = [...]` but never handed it to `window`, and the home-page
loader reads `window[NAME]` — so every search for those makes failed with
"The parts file for X did not load." The live homepage showed 17,028 parts
instead of 18,993; the missing 1,903 entries are exactly these files.

Fix: one line appended to the end of each file —
`if (typeof window !== "undefined") window.NAME = NAME;` — no entries added
or changed, counts identical before/after. Files:
`dodge-chrysler-parts-data.js` (276), `fiat-alfa-maserati-parts-data.js`
(250), `genesis-parts-data.js` (108), `hyundai-parts-data.js` (440),
`jeep-ram-parts-data.js` (312), `opel-vauxhall-parts-data.js` (272),
`peugeot-citroen-ds-lancia-parts-data.js` (245). Affected makes now working:
Jeep, Ram, Dodge, Chrysler, Fiat, Alfa Romeo, Maserati, Peugeot, Citroën, DS,
Lancia, Opel, Vauxhall, Hyundai, Kia, Genesis.

Freebuff after this push: re-deploy only. After the re-deploy the live site
should show all 18,993 entries and searches for the 15 affected makes should
work. (Note: a 62-entry gap remains unexplained between the live 17,028 and
18,993 − 1,903 = 17,090 — flagged for a later check, not part of this fix.)

## Changes in this push — Toyota + Lexus full verification (2026-12-03)

- **Full parts verification (engines and transmissions first, then the
  safety-critical remainder) across all 4 Toyota/Lexus files.** 247 entries
  newly verified on 2+ independent public sources (176 engines, 66
  transmissions, 4 brakes/wheels), ~40 corrected. Totals now: Cars 436,
  SUVs 2,835, Trucks/Vans 380, Lexus 548 — **4,199 entries (682 verified
  bolt-on, 3,468 uncertain, 75 swaps)**. Every non-swap engine entry is now
  verified except 3 (3S-GE BEAMS split, G16E-GTS candidate-only, 5L Prado 90).
- **Headline corrections:** 1KZ-TE Prado 120 removed — the 120's diesel was
  the 1KD-FTV from launch, 1KZ-TE ended with the Prado 90; 2GD-FTV Prado 150
  removed — never the 2GD, 2GD is Hilux/Innova/Fortuner only; Avanza removed
  from 2NR-FKE — the Avanza 1.5 is the Daihatsu 2NR-VE, not the Toyota
  2NR-FKE; Lexus 2GR-FKS corrected — LS 500h removed (it is the 2GR-FXS
  hybrid) and IS/GS/RC 350 removed (they are the 2GR-FSE); Lexus TRN-A760E
  deleted — its fits are A960E cars and its real cars are not in the vehicle
  list; C-HR front rotor split Japan-built 305mm / Turkey-built 299mm, both
  verified; Tacoma 4th-gen TRD Off-Road 340mm front disc verified; 7A-FE
  Corolla E90 fit removed (7A-FE Corollas were AE94/AE96 in 1992, after E90
  production ended June 1991); Glanza K12B replaced with K12M (Baleno/Glanza
  engines are K12M + K12N Dualjet, no K12B).
- **Still uncertain, left as-is:** ~210 safety-critical remainder (mostly
  single-fit generic struts/shocks/springs/arms/calipers/master cylinders/
  boosters/ABS — needs a shared-OEM-part-number pass, KYB catalogue first);
  18 lumped generic transmission family entries (need splitting into specific
  gearbox codes); ~376 cooling/exhaust/body/interior/electrical multi-fit
  entries (each needs a per-entry shared OEM part-number check); Crown S210
  320mm front disc, Supra A80 NA rear disc 290 vs 315mm, Hilux 2WD bore 59
  vs 60.1mm, RAV4 XA50 strut/shock/caliper, Passo/Glanza/LC300 wheels,
  Lexus hubs, Avanza W100 wheel-pattern trim split.
- **Full report:** `verification-toyota-full-2026-12-03.md` in this same
  folder. After this push, just re-deploy from this repo — no index.html /
  home.js / list.js changes are needed for this pass.
## Changes in this push — Toyota safety-critical verification pass 2 (2026-12-03)

- **Safety-critical verification pass 2 (brakes / suspension / wheels) across
  all 4 Toyota files, the remainder after pass 1.** 54 entries newly verified
  (39 flipped in place on 2+ independent public sources + 15 new verified
  split entries), ~30 corrected, 29 new entries from splits. Totals now:
  Cars 430, SUVs 2,832, Trucks/Vans 380, Lexus 549 — **4,191 entries (435
  verified bolt-on, 3,707 uncertain, 75 swaps)**. In-scope uncertain
  243 → 217 (post-trim baseline was 243, not the 303 the pass-1 report quoted
  — the scope trim deleted 60 in-scope uncertain entries between the passes).
- **Headline corrections:** Prius XW50 front disc is 255mm, not 275mm; Crown
  S180/S200 front disc is 296mm, not 310mm (310mm is the REAR — new verified
  rear entry); Supra A80 Turbo rear disc is 324mm, not 315mm; Corolla E90
  front disc is 238/258mm, never 255mm (255mm is E100/E110 only); Hilux Vigo
  pre-facelift front 297mm / facelift + Revo 319mm; Tacoma 4th-gen base front
  319.2mm / TRD Off-Road 340mm; Sienna 1st-gen front 275mm / 2nd-gen 296mm /
  3rd-gen rear 309mm; Tundra 2nd-gen rear 345mm; Wish 2nd-gen front 275mm
  (same rotor as the Corolla E150 disc); RAV4 XA20 front pads FMSI D862 /
  OEM 04465-42080 verified; CT200h rear 259 vs 279mm resolved — both real,
  by year; LS460 brake sizes split by trim (base RWD 334.8/315mm vs
  L/AWD/Sport/Touring 357.1/335mm); Glanza V wheel is 14in, not 15in; no
  factory 16in SW20 exists (15in staggered); Allion/Premio T260 are 5x100,
  not 5x114.3; Rush bore is 66.6mm, not 60.1mm; lug nuts are a FLAT mag seat,
  not conical; Sequoia shocks KYB 340050/349135 flipped — the 2026-12-02
  reverts to uncertain were errors (the notes already held 2+ sources each).
- **Disputes still open, all left uncertain:** Avanza W100 / 3rd-gen patterns
  (market-dependent); Hilux 2WD bore 59 vs 60.1mm; Crown S210 front 320mm
  (NiBK RN1258V lead); C-HR 305/299mm split; RAV4 XA50 strut/shock/caliper;
  RAV4 XA10 pads D562 vs D570. Pass-3 target: the KYB strut pool (warning:
  KYB 3350026/3350027 are E210 Corolla, NOT E150), calipers / master
  cylinders / boosters / ABS, springs/arms, remaining trucks/vans brakes,
  remaining wheels, Lexus hubs.
- **Full report:** `verification-toyota-safety-critical-pass2-2026-12-03.md`
  in this same folder. After this push, just re-deploy from this repo — no
  index.html / home.js / list.js changes are needed for this pass.

## Changes in this push — Popular extras full verification (2026-12-03)

- **Full parts verification (brakes pass-2 remainder, then Mitsubishi
  engines) across all 5 popular-extras files.** 96 entries newly verified
  on 2+ independent public sources, ~25 corrected. Totals now: Nissan 384,
  Infiniti 152, Mazda 359, Subaru 318, Mitsubishi 261 — **1,474 entries
  (342 verified bolt-on, 1,132 uncertain, 52 swaps)**. Brakes are now
  nearly done (uncertain left: Nissan 7, Infiniti 1, Mazda 16, Subaru 24,
  Mitsubishi 12 — mostly pads/calipers/MC/ABS and multi-model lumps).
- **Headline corrections:** Ascent front is 333mm, not 340mm (340 is the
  STI size; rear 331mm); Raider front is 312mm, not 302mm (the Raider IS a
  Dakota); Crosstrek GP is 294mm, not 277mm (277 came from a pad listing);
  Pathfinder R50 283 vs 300mm resolved by build date (after 12/1998);
  Altima L31 2005–06 3.5L = 320mm (not 296mm); Z32 TT and NA both 280mm
  front; EBC GD7293 is the R50/WD22 rotor, not D22; CX-30 all 2.5 cars =
  295mm front (USA/Canada dispute resolved); Mazdaspeed3 rear 280mm shared
  by ALL BK/BL trims; 4G63-NA loses the Starion (Starion 2.0T is the G63B);
  4B12 note now states the GM Outlander fitment is PHEV-only; Eclipse 2G
  is 5x114.3 all trims; Galant 8G split JDM/EU 4x114.3 vs USDM 5x114.3;
  Outlander GF split 294mm (2.0/2.2/2.4) vs 320mm (3.0, single source).
  **Mitsubishi engines — 14 flips** (4G13/4G15/4G18/4G63/4G63T/4G64,
  4B10/4B11/4B11T/4B12, 6G72/6G73/6G74/6G75).
- **Reconciliation (vehicle-spec pass) done:** 71 strings — Mazda 929
  HE→HD, CX-60 3.3 petrol H3T / diesel T3-VPTS; Triton 6th gen LC/MV;
  Altima L34 ends 2026; Patrol Y61 ends 2024; QX50/QX55 end 2025; Outback
  7th gen chassis BU.
- **Still uncertain, left as-is:** engines for Nissan/Infiniti/Mazda/
  Subaru (228), transmissions (85), cooling (84), exhaust (71), electrical
  (105), suspension (146, no part-number research yet), body/interior
  splits (199/126); single-source brake sizes (QX50/QX55 320mm, Outlander
  GF 3.0 320mm, Montero V60/V80 front, V20 3.5 314mm, Lancer CS Ralliart
  276mm, Mirage CA 236mm); pattern conflicts (B13 SE-R, B14 early, Qashqai
  J10, Tribute 2005–07 278 vs 303mm); Subaru/Mazda pads, calipers, MC, ABS
  need FMSI numbers. **Flagged, not flipped:** Mitsubishi 4G61/4G67 entries
  are likely misattributed (CB Lancer 1.6/1.8 twin-cams are the Orion
  4G92/4G93, not Sirius 4G61/4G67) and 4G69's Outlander CU fitment is
  doubtful; Cube Z11 vs Z12 chassis-code discrepancy flagged for a Step 1
  correction.
- **Full report:** `verification-popular-extras-full-2026-12-03.md` in this
  same folder. After this push, just re-deploy from this repo — no
  index.html / home.js / list.js changes are needed for this pass.

## Changes in this push — Popular extras safety-critical verification pass 1 (2026-12-03)

- **Safety-critical verification pass 1 (brakes / suspension / wheels) across
  all 5 popular-extras parts files.** 111 entries newly verified (89 flipped
  in place on 2+ independent sources agreeing, OEM part numbers + sources
  added to notes, plus 22 new verified entries created by splits), 24
  corrected, ~40 single-source leads recorded on uncertain entries. Totals
  now: 1,443 entries (was 1,407), 246 verified (was 135), 1,197 uncertain
  (was 1,272), 52 swaps unchanged. In-scope uncertain
  (brakes/suspension/wheels): 353 → 278. Per file: Nissan 373 entries / 63
  verified, Infiniti 150 / 29, Mazda 352 / 29, Subaru 318 / 56,
  Mitsubishi 250 / 69. Suspension: 0 flips — all 144 in-scope suspension
  entries stay uncertain (no shared OEM/aftermarket part numbers found in
  public sources, same as the Hyundai pass).
- **Headline corrections:** 370Z base front rotor is 320mm, NOT 324mm; 350Z
  base split 296mm (2003–05) / 320mm (2006–08); SVX bore is 57.1mm, NOT
  56.1mm, and its front rotor is 302mm, NOT 294mm; Hardbody D21 bore is
  100.1mm, NOT 66.1mm; Versa C11 / Cube are 4x114.3, NOT 4x100; RX-8 Sport
  front rotor is 323mm (302mm is the REAR); Miata NA 1.8 front rotor is
  255mm, NOT 235mm (1.6 only); Titan / Armada studs split by generation
  (M12x1.25 to 2015, M14x1.5 from 2016 XD / Y62 onward); 2004 STI is 5x100
  (5x114.3 switch was 2005); Forester went 5x114.3 with the SK (2019), not
  2014; VB WRX front rotor is 315mm, NOT 316mm; ND Miata bore is 54.1mm;
  QX30 is 5x112/66.6/M14x1.5 (Mercedes GLA twin — 3 sources). GT-R R35
  brakes added (CBA 380mm / DBA 390mm) — no R35 brake entry existed before.
- **Verified brake rotor sizes (front mm):** Altima U13/L30 280, L31 296,
  L32/L33/L34 296; Sentra B15 280, B17 280 (+ Nismo/SR Turbo 296), B18 280;
  Maxima J30/A32 280, A33 280 (2000–01) / 296 (2002–03), A35/A36 320;
  Frontier D22 260 (2WD 4-cyl) / 277 (V6+4WD), D40 283 (4-cyl) / 296 (V6);
  Xterra N50 296; Pathfinder R51 296, R52 320; Rogue T32 320; Murano Z50/Z51/
  Z52 320; Titan A60 320 (2004–07) / 350 (2008–15), A61 350; Armada WA60 same
  split, Y62 350; Versa C11 1.8 280; 240SX S13 251 (non-ABS) / 257 (ABS), S14
  257; 350Z Brembo 324, 370Z Akebono 355, Z RZ34 320 / 355 / 380 (Sport /
  Performance / NISMO); G35 base 296 (2003–04) / 320 (2005–07), Brembo 324;
  G37 base 320, Akebono 355; Q50 base 320 (+ Sport/Red Sport 355); Q60 V36
  320, V37 base 320 (+ Red Sport 355); FX S50 320; QX56 JA60 320 (2004–07) /
  350 (2008–10); QX80 350; QX60 L50 320, L51 350; M35/M45 320; M37/Q70 base
  320; I30 280, I35 296; RX-8 Sport 323; Miata NA 1.6 235 / 1.8 255, NB 255 /
  Sport 270, NC 290; RX-7 FC 276, FD 294; Mazda3 BM 2.0 + BP FWD 280, BM 2.5
  + BP AWD/Turbo 295; SVX 302; Evo V–IX Brembo 320, Evo X 350; Outlander CU
  276; Montero 1992–96 3.0 V6 276; Montero Sport 1997–99 276; Triton KA/KB+
  294. Subaru front rotors were already verified in the build (STI 326/340,
  WRX 294/316, Forester/Legacy/Outback 294/316) and were re-confirmed, plus a
  new 277mm entry for non-WRX Imprezas + Crosstrek GP.
- **Still open (left uncertain):** Eclipse 2G base pattern (4x114.3 vs
  5x114.3); Galant 8G pattern (likely a 4-cyl/V6 split, unconfirmed);
  Pathfinder R50 / Xterra WD22 / QX4 rotor conflict (283mm vs 300mm, same
  FMSI D691); Frontier D22 283mm third claim; Crosstrek GP 2013–17 277 vs
  294mm; early Subaru 260 vs 277mm; changeover boundaries Titan/Armada 2007,
  350Z 2006, G35 2004 (verify by VIN). All suspension, plus ~40
  single-source brake leads recorded on entries. Freebuff: just re-deploy
  from the repo — no index/loader changes.

## Changes in this push — General Motors full verification (2026-12-03)

- **Full parts verification (engines/transmissions first, then the brake
  pass) across all 3 GM files.** 506 entries newly verified on 2+
  independent public sources (ENG/TRN pass +480, brake pass +26), ~50
  corrected. Totals now: Chevrolet 1,099, Buick/GMC/Cadillac 1,221,
  Pontiac/Saturn/Oldsmobile 639 — **2,959 entries (1,009 verified bolt-on,
  1,938 uncertain, 12 swaps)**.
- **Headline finding: the "W-body 303mm front rotor family" lead was wrong
  for every one of those 10 cars.** The real families, each confirmed by
  2+ catalogue sources: **267mm** (1990–early-95 W-body), **286mm**
  (late-95–2001; the brakes changed mid-1995, so the 1995 model year is
  split), **278mm** (1997+ Century/Regal/Grand Prix, H-body, G-body,
  pre-2005 U-body, Intrigue), **297mm** (LaCrosse 1st / Grand Prix 7th +
  2005 CSV minivans; rear 270mm), **303mm** (Impala 7th/8th, Monte Carlo
  6th, Lucerne, DTS only), **323mm** (Bonneville GXP). 25 brake entries
  flipped, 1 new verified split entry (Bonneville GXP, 323mm, donors
  STS/CTS performance brakes). Corrections to pass-1 verified entries
  (donors wrong, now fixed, stay verified): Impala 7th had Century 6th
  (278mm) as a donor; Monte Carlo 6th had Grand Prix 7th (297mm); Impala
  8th had LaCrosse 1st + Grand Prix 7th (both 297mm) — replaced with
  Lucerne + DTS (303mm). Three wrong single-source 303mm leads removed
  (LeSabre 8th, Bonneville 9th, Intrigue — all 278mm). Grand Prix GXP and
  LaCrosse Super share the **297mm** rotor with the base cars (6+
  sources). Impala 7th and 8th gen both use 303mm but do NOT share the
  same rotor part number, so they're not listed as donors for each other.
  ENG/TRN pass headline corrections: Cavalier 2.3 Quad 4, Camaro Z/28
  LS7, G8 three-way RPO split, Trax 6AT correction.
- **Reconciliation (vehicle-spec pass) done:** Villager 2nd gen V42→V41,
  Sable/Taurus 3rd gen DN5→DN101, TRN-SABLE-02 deleted, Aura/Sky end 2010,
  Envision 2014–2023, Envista 2023–2026, Corvette C6 7MT removed (4AT
  added), Malibu 2.0T removed.
- **Still uncertain, left as-is:** suspension rears (419 bolt-on
  uncertain) untouched — Delta/Epsilon/Theta/GMT360 rears, GMT900 Bilstein
  24-317825 (single source only), Ion front strut (single-source lead;
  Ray's Ion stays removed as a front donor). Brakes for unresearched
  models: Camaro 3rd gen, Trax/Encore/Envision, Acadia/Enclave 2nd/3rd,
  XT4/XT5/XT6, SRX, CT4, Colorado 3rd, Equinox 4th, Terrain 3rd, Traverse
  3rd, 2500-SUV split candidate; DeVille 9th/Seville 5th, Park Avenue 2nd
  gen, Lumina APV/Silhouette 1st gen (1990–91 unconfirmed), Grand Prix
  GXP + LaCrosse Super rear sizes. Cooling/Exhaust/Electrical twins and
  Body/Interior not covered (left uncertain by design). Caveat: the
  CSV-minivan 297mm flips rest on 2005-model-year catalogue confirmations
  plus platform continuity for 2006–2009 — the entries say so explicitly
  and still ask for a VIN check.
- **Full report:** `verification-gm-full-2026-12-03.md` in this same
  folder. After this push, just re-deploy from this repo — no index.html /
  home.js / list.js changes are needed for this pass.

## Changes in this push — General Motors safety-critical verification pass 1 (2026-12-03)

- **Safety-critical verification pass 1 (brakes / suspension / wheels) across
  all 3 GM parts files.** 411 entries newly verified (355 flipped in place on 2+
  independent sources agreeing, OEM part numbers + sources added to notes, plus
  56 new verified entries created by splits), 43 corrected, 68 single-source leads
  recorded on uncertain entries. Totals now: 2,877 entries (was 2,821), 503
  verified (was 92), 2,362 uncertain (was 2,717), 12 swaps unchanged. In-scope
  uncertain (brakes/suspension/wheels): 1,093 → 738. Per file: Chevrolet 1,069
  entries / 230 verified, Buick/GMC/Cadillac 1,186 / 192,
  Pontiac/Saturn/Oldsmobile 622 / 81. Wheels: 0 uncertain left (was 165).
- **Headline corrections:** Malibu 8th gen is 5x120, not 5x115; Cruze J400 and
  Volt 2nd gen are 5x105, not 5x115; Blazer crossover is 6x120, not 5x115; CTS
  2nd gen (5x120) and Acadia 2nd gen (6x120) were already marked verified and
  were wrong; Grand Am / Achieva / Skylark are 5x100, not 5x115; GMT400
  2WD/4WD wheels split (5x127 vs 6x139.7). CTS 2nd-gen brakes do NOT interchange
  with SRX 2nd gen (Theta Premium); Regal 5th-gen brakes share with Malibu 8th
  gen, not 7th gen; Malibu 7th-gen suspension shares with G6/Aura (Epsilon I),
  not Regal/LaCrosse (Epsilon II); the Saturn Ion front strut differs from
  Cobalt/G5/HHR — Ion removed as a front donor (Ray's own 2005 Ion 2).
- **Verified brake rotor sizes (front/rear mm):** Silverado/Sierra 1500 GMT800
  305/325-or-330 by caliper, GMT900/K2XX 330/345, T1XX 343/345; HD 325/330
  (2001–2010), 355/360 (2011 on); GMT400 1500 front 295 / rear drum 254;
  Camaro 5th SS 355/365, 6th SS 345/339; Corvette C5/C6 base 325/305, C6 Z06
  355/340, C7 Z51 345/338, C8 Z51 345/350; CTS-V 370/365; G8 GXP 355/324;
  Impala 7th 303/278, 8th rear split 278/270 by year, 9th 321/315; Lambda
  325/331; GMT360 305/325; Express/Savana 305/330.
- **Verified suspension (shared part numbers):** W-body Monroe Quick-Strut
  171661 front / OESpectrum 71662 rear; Delta KYB 339084/339085; GMT800
  Bilstein B6 4600 24-065009 front / 24-029056 rear (1500 pickups only);
  GMT360 Monroe 171341; Lambda KYB SR4206 (2007–2012) / SR4532 (2013–2017);
  Epsilon KYB SR4094; Theta KYB SR4197; F-body KYB 341356 front / KG5562 rear.
- **Still open (left uncertain):** 738 safety-critical entries — mostly
  suspension rears and unresearched models (3rd-gen Camaro/Firebird, U-body
  minivans, Trax/Encore/Envision, Acadia/Enclave 2nd/3rd gen, XT4/XT5/XT6, SRX,
  CT4, Colorado 3rd gen, Equinox 4th gen, Terrain 3rd gen, Traverse 3rd gen)
  plus single-source brake leads (W-body 303mm front family, GMT900 front shock
  Bilstein 24-317825, Ion front strut part number) and the 2500-SUV brake split
  candidate. Freebuff: just re-deploy from the repo — no index/loader changes.

## Changes in this push — Ford full verification (2026-12-03)

- **Full parts verification (engines and transmissions first, then the
  safety-critical remainder) across all 3 Ford/Lincoln/Mercury files.** 90
  entries newly verified on 2+ independent public sources, ~40 corrected.
  Totals now: Ford 1,668, Lincoln 359, Mercury 318 — **2,345 entries (402
  verified bolt-on, 1,943 uncertain, 18 swaps)**. Wheels are now nearly
  done (148/150 verified); brakes 236/331. Engines/transmissions barely
  moved (8/389, 6/157) — most engine entries are single-vehicle placeholders
  with no donor to verify.
- **Headline corrections:** E-150 went 8-lug in 2007/2008 — wheel and brake
  entries split (5-lug 1992–2006 at 87.1mm bore / 298mm front; 8-lug
  2007–2014 at 331mm front); the 108mm bore figure is dead; Taurus 5th gen
  front brake is 315mm, not 325mm (pass 1 wrongly filled it with the 6th-gen
  D3 package); Continental FN9 front is 294mm and does NOT share the 2000
  Taurus 276mm front — Taurus donors removed from the FN9 front entry;
  Mariner/Escape 3.0 V6 is two engines (pre-VCT 2005–2008 vs VCT 2009–2011,
  not interchangeable) — split, as is the "4AT" (4F27E for the 2.3, CD4E for
  the 2.0/3.0, "do not swap"); Villager/Quest engines + transmission
  flipped (VG30E / VG33E / RE4F04A — the Villager IS the Quest); Corsair
  thread dispute resolved M12x1.5 (owner's manual); Monterey wheel thread
  corrected M12x1.5 → 1/2"-20; Panther/Explorer/Ranger suspension partNames
  corrected "strut" → shock / torsion-bar (those cars have no struts); VW
  Caddy DSG removed from Transit Connect transmission entries and VW Caddy
  Typ SB removed as an engine donor for the V408 Transit Connect (MQB/VW
  engines, not Ford — the VW-rebadge Transit Connect is the 2024+ 3rd gen);
  Galaxy Mk1 4AT corrected to the VW 01M/AG4 (Mondeo donors removed).
- **Reconciliation (vehicle-spec pass) done:** Navigator generation codes
  fixed on 188 strings (UN173 / U228 / U326 / U554 / U554 — the file had
  Expedition codes on every generation); Taurus 3rd gen DN5 → DN101 (55);
  Sable 3rd gen DN5 → DN101 (12); F-150 9th gen PN96 removed, years
  1992–1996 (52); E-Series is the 4th gen (36); ENG-KA-03 and ENG-RANGER-01
  deleted; ENG-TRANSIT-05 fixed.
- **Still uncertain, left as-is:** suspension is the big remainder (292
  uncertain, only Escape/Mariner front struts verified by part number);
  Nautilus CDX707 wheel pattern (two OEM wheel part numbers, 5x114.3 vs
  5x108, split rule unknown); Taurus 6th gen 2010–12 front rotor 315 vs
  325mm; Panther 1998–2002 rear rotor; Continental 11th AWD front 345 vs
  353mm; Explorer ST Street Pack; Escape 4th front 308 vs 320mm; Kuga 1st
  variants; Electrical/Cooling need a Motorcraft part-number spot-check
  pass; exhaust sets need per-variant checks (wheelbase differences).
  Coverage gaps: Mercury Marauder still has no parts entries at all,
  Fusion JU2 has no brake entry, 2008 Mariner 2nd-gen CD4E has no
  transmission entry.
- **Full report:** `verification-ford-full-2026-12-03.md` in this same
  folder. After this push, just re-deploy from this repo — no index.html /
  home.js / list.js changes are needed for this pass.

## Changes in this push — Ford safety-critical verification pass 1 (2026-12-03)

- **Safety-critical verification pass 1 (brakes / suspension / wheels) in
  `ford-parts-data.js`, `lincoln-parts-data.js`, `mercury-parts-data.js`.**
  280 entries newly verified (253 flipped in place on 2+ independent
  sources agreeing, OEM part numbers + sources added to notes, plus 27 new
  verified entries created by splits), 19 corrected, 19 net new entries
  from splits. Totals now: 2,317 entries (was 2,298), 312 verified (was
  32), 437 uncertain in-scope (was 698), 18 swaps unchanged. Ford 1,653
  entries (214 verified), Lincoln 353 (58 verified), Mercury 311
  (40 verified). Wheels 101/104 Ford, 22/24 Lincoln, 20/21 Mercury
  verified; brakes 111/210 Ford, 36/50 Lincoln, 18/44 Mercury verified;
  suspension almost all still uncertain (only 4 flips — Escape/Mariner
  front struts by OEM part number 6L8Z/8L8Z).
- **Headline corrections:** F-150 8th/9th gen and Bronco 5th gen centre
  bore is 87.1mm, not 108mm; Super Duty bore is 124.9mm, not 125.1mm,
  and 2008+ thread is M14x1.5, not M14x2.0; Edge 2nd gen (2015–2024) is
  5x108 / 63.4mm / M14x1.5, not 5x114.3 / M12x1.5 (all three fields were
  wrong); MKX 1st gen is 70.5mm bore / 1/2"-20, not 63.4mm / M12x1.5;
  MKX/Nautilus CD4, Continental 11th gen and Maverick threads are
  M14x1.5, not M12x1.5; MKS thread is M12x1.5, not 1/2"-20; Villager
  thread is M12x1.25, not M12x1.5; Puma crossover (2019+) is 5x108, not
  4x108 (the 4x108 Puma was the 1997–2002 coupe); Expedition 2nd-gen rear
  rotor is 342mm, not 348mm; F-150 13th-gen rear is 336mm, not 348mm;
  Edge 1st-gen rear is 302mm, not 330mm; Panther (Crown Victoria / Town
  Car / Grand Marquis) 2003 redesign shrank the front rotor 316 → 305mm
  and grew the rear 285 → 295mm — all three models' brake entries split
  into 1998–2002 and 2003–2011 halves.
- **Brake rotor diameters now filled in where sources agree:** Mustang
  SN95/S197/S550, F-150 10th–14th (308/334, 330/348, 330-350/348, 350/336,
  350/336-350), Super Duty (331/326, 347/340, 363/363), Explorer 2nd–6th
  (286/285, 305/300, 305/301, 325/330 base + 352/345 HD, 345/320 base +
  363/350 Street Pack), Expedition 1st–4th (308/334 + mid-2002 split to
  330/342, 330/342, 350/342, 350/336), Focus Mk1–Mk3, Fiesta Mk6/Mk7,
  Fusion 1st/2nd, Edge 1st (320/302) + 2nd (345/316 AWD), Taurus 6th
  (325/330 std, 352/345 SHO/PI), Flex/MKS/MKT (same two D3 packages),
  LS/Thunderbird 11th (300/288, OEM PNs), Windstar 2nd (282/284),
  Freestar/Monterey (293/316 — rear bigger than front is correct),
  Maverick (325/302 — NOT the Escape 4th-gen 308/302), Transit V363
  (308/308), Mondeo Mk4/Mk5, Galaxy/S-Max, C-Max 2nd, Ranger T6/P703 +
  Bronco 6th (311/308), Mountaineer 1st–3rd, Mariner 1st/2nd, Milan,
  Navigator 1st–5th, Aviator 1st (305/300) + 2nd (345/350 gas, 363 hybrid
  front — Ford factory tech specs), Continental 11th (316/316 base),
  MKX 1st (320/302) + CD4 (345/316), MKZ 1st (299/280) + 2nd (300/302–316),
  MKC (300/320, 280). Splits: Edge 1st-gen wheels, Escape/Kuga 2nd-gen
  wheels/brakes/suspension, E-Series wheels, Escape 1st-gen brakes and
  struts early (2001–2004) / late (2005–2007), Explorer 5th-gen HD brakes.
- **Still open (left uncertain):** E-150 centre bore 87.1 vs 108mm; Nautilus
  CDX707 pattern 5x108 (US) vs 5x114.3 (global listings); Corsair thread
  M12x1.5 vs M14x1.5; Edge 2011–2014 thread M14x1.5 vs 1/2"-20;
  Continental 11th-gen AWD front 345 vs 353mm; Explorer ST Street Pack
  363/350 vs standard ST 345/320; Escape 4th-gen front 308mm vs EBC
  320mm; Kuga 1st-gen 320mm front / 302mm rear variants; pre-2003 Panther
  1992–1997 brakes; Focus Mk4, Nautilus CDX707, E-Series and Transit
  Connect brakes; Monterey, B-Max and Mondeo China wheels; most suspension
  (no part-number evidence beyond the Escape/Mariner struts). Marauder has
  no parts entries at all (only a swap) — its Panther brakes cannot be
  attached without a new vehicle slice. Freebuff: just re-deploy from the
  repo — no index/loader changes.

## Changes in this push — BYD / SAIC / Geely full verification (2026-12-03)

- **Full parts verification across the BYD/SAIC/Geely file.** 16 entries
  newly verified on 2+ independent public sources. Totals now: **955
  entries (74 verified bolt-on, 875 uncertain, 6 swaps)**.
- **Headline corrections: 4G18 split** — the F3's 1.6 Mitsubishi 4G18 vs
  the EC7's 1.8, which is Geely's JL4G18, a different block; **476ZQB vs
  476ZQD split** (Song Pro base 1.5T 160hp = 476ZQB; Song Plus/Pro II 185hp
  = 476ZQD); 473QE (Qin 1st gen DM removed, Qin Pro added); 488QA G6
  removed (Valeo: G6 = 476ZQA + 483QB only); 4G15 4th-gen Emgrand removed
  (JLC-4G15B/BHE15-AFD); all four year-as-code names fixed ("2021 engine"
  → BYD472QA, etc.); engine codes found for all 7 DM-i/DM-p singles (Qin
  L 472QC, Han DM-i/p 476ZQC, Seal DM-i 1.5T 476ZQC — all stay uncertain,
  single-model, no donor claimed). Flips include the ZS front strut (KYB
  3340406/3340407) and the Seal DM-i wheel 5x120/64.1 (an Alibaba 5x114.3
  claim was rejected as a single low-quality source).
- **Still uncertain, left as-is:** all 8 pass-1 bore disputes (GS now 4v3
  with a new hub-vs-wheel-bore hypothesis; HS facelift changeover fuzzy;
  Lynk 06 single-source). Transmission/Cooling/Exhaust/Body/Interior/
  Electrical had no flips — generic single-vehicle placeholders with no
  part number/size/donor to verify.
- **Full report:** `verification-byd-saic-geely-full-2026-12-03.md` in
  this same folder. After this push, just re-deploy from this repo — no
  index.html / home.js / list.js changes are needed for this pass.

## Changes in this push — BYD / SAIC / Geely safety-critical verification pass 1 (2026-12-03)

- **Safety-critical verification pass 1 (brakes / suspension / wheels) in
  `byd-saic-geely-parts-data.js`.** 45 entries flipped to verified (2+
  independent sources agreeing, OEM part numbers + sources added to notes),
  dozens corrected, 2 new entries from splits. Totals now: 953 entries (was
  951), 58 verified (was 13), 889 uncertain (was 932), 6 swaps unchanged.
  In-scope uncertain (brakes/suspension/wheels): 347 → 304. Wheels: 34 flips
  (BYD 9, MG 8, Roewe 3, Geely 11, Lynk & Co 3); brakes: 8 front discs;
  suspension: 3 front struts.
- **Headline corrections:** Surui and Qin 1st gen are 5x114.3, not 4x100
  (a 4x100 wheel will not bolt on); Roewe i6 and MG6 2nd gen are 5x100, not
  5x112; Qin L is 5x114.3/60.1, not 5x120 (tirewheelguide single source,
  thread unknown); S6/S7/Tang 1st gen studs are M12x1.5, not M14x1.5; MG ZS
  1st-gen PCD is 5x100 (5x105 and 5x112 both wrong); MG GS 66.6mm bore claim
  had no source and was removed; BYD F3 bore resolved 54.1mm (56.1mm was one
  retailer). Donor lists rebuilt by PCD family; MG RX5 ↔ Roewe RX5
  cross-listed (same AS22 car). 18 partCode renames (old codes survive in
  the correction notes). Hubs stay uncertain throughout — no hub
  part-number evidence was found.
- **Brake rotor diameters now filled in where sources agree:** Tang 2nd gen
  front 299mm, MG HS 1st gen front 312mm, MG GS front 312mm (same part as
  HS), MG ZS 1st gen petrol front 280mm, MG3 1st gen front 257mm, Lynk 01
  front 322mm, Lynk 09 front 322mm (Brembo 09.D251.11 shared with the 01),
  MG6 1st gen front 284mm (1.8 NA + 1.9 diesel; 1.8T 296mm split out as a
  new uncertain entry). Front struts verified: MG RX5 + Roewe RX5 + MG GS
  2.0T share SAIC OE 10331147/10331148 (GS 1.5T uses 10342813/10342814,
  split out as a new uncertain entry).
- **Still open (left uncertain):** BYD S6/S7/Song bore 60.1 vs 64.1mm; BYD
  Surui bore 64.1 vs 60.1mm; MG ZS 1st-gen bore 56.1 vs 57.1mm; MG GS bore
  57.1 vs 56.1mm; MG HS bore split (pre-facelift 66.6 vs facelift 57.1mm,
  eHS itself disputed); MG HS 2nd-gen / Roewe RX5 3rd-gen bore 66.6 vs
  57.1mm (possible market split); Lynk 06 market split (5x108 China vs
  5x114.3 global); BYD Qin L thread unknown; BYD Seal DM-i single-source;
  MG5 2nd-gen front disc 280 vs 300mm; Tang 1st front disc 328mm
  single-source; S6/Surui/MG5 1st/MG7 1st/MG6 2nd front discs still unknown;
  MG GS 1.5T struts single-source; Lynk & Co suspension — no part numbers
  found at all. Freebuff: just re-deploy from the repo — no index/loader
  changes.

## Changes in this push — Stellantis full verification (2026-12-03)

- **Full parts verification (engines and transmissions first, then the
  safety-critical remainder) across all 5 Stellantis files.** 300 entries
  newly verified on 2+ independent public sources (engines/transmissions
  +228, brakes/wheels pass-2 remainder +68, suspension targeted pass +4).
  Totals now: Jeep/Ram 312, Dodge/Chrysler 276, Peugeot/Citroën/DS/Lancia
  245, Fiat/Alfa/Maserati 250, Opel/Vauxhall 272 — **1,355 entries (527
  verified bolt-on, 785 uncertain, 43 swaps)**. Wheels are now fully
  verified (127/127); Engine 160/199, Transmission 78/97, Brake 146/191,
  Suspension 16/156.
- **Headline corrections:** Journey JC and Pacifica RU are **5x127**, not
  5x114.3; Giulia QV and Grecale are **5x110**, not 5x114.3; Combo D is
  **5x98**, not 5x118 (5x118 was the Vivaro pattern, copy-pasted); Frontera
  B is **6x139.7 for all trims** (5x110 alloy entry deleted, steel corrected
  to 15x6.5/100mm bore); Calibra V6 is 15x6, not 16x7; WJ 305mm (was 302),
  WL 353mm (was 350), Dakota ND 312mm + new Durango HB 336mm entry,
  Hellcat split 390mm (2015–20) / new 400mm (2021+, incl. Durango Hellcat);
  LH 297mm, NS 282mm, RS 281mm, 407/C5 283mm, 106/Saxo 247mm, Maserati
  345mm (330mm was the rear size), Astra J 276mm (267mm entry deleted),
  Astra K 300mm, Vectra C 302mm + new Zafira B 308mm entry, Vectra C rear
  278mm, Insignia A rear 292mm, Corsa rear 240mm is Corsa C not D/E,
  Vivaro 305mm is Vivaro A only, 500X 330mm entry deleted as a duplicate of
  the verified 305mm entry, Giulietta/Delta 305mm donor fixes (Bravo/Delta
  are 4x98, Giulietta is 5x110). Suspension targeted pass via Monroe part
  numbers: WK/XK struts 171377L/R, MK struts 172367/172950, WK2/WD struts
  172546L/173077, plus a new WK/XK rear-shock entry (Monroe 32407).
  NV3500 and 6F24 were re-filed from the Dodge file into the Jeep/Ram file
  where they belong (verified there).
- **Reconciliation (vehicle-spec pass) done:** Ypsilon generation codes
  fixed on 31 strings in the PSA file (840/843/846/L21); C5 Aircross C84,
  Grandland A18/P1UO + OV64, Ram 5th gen DJ/D2, Grande Panda 2025–2026.
- **Still uncertain, left as-is:** Body/Interior/Electrical/Cooling/
  Exhaust 0 verified (no part-number cross-references found); suspension
  140/156 still uncertain (MP/BU/500X front struts need a shared
  part-number source; Jeep axles are families, not bolt-on assemblies, need
  splitting by model); Insignia B front 300mm + Zafira C front 300mm
  corrected but single-source. Open disputes: Giulietta 2.0 JTDM front
  305 vs 330mm; Ram HD 353mm confirmed 2003–2008, 2009 by VIN. Not proven:
  PT Cruiser diesels, export VM diesels (XJ/WJ), 2.0 CRD VW, 2.0/2.2
  MultiJet (Jeep), ProMaster EcoDiesel year range (file says 2014–2026,
  Wikipedia says 2014–2017), 6MT-EMP2/ML6 duplication, two PSA ECU entries
  stay uncertain (VIN programming/immobiliser — not bolt-on).
- **Full report:** `verification-stellantis-full-2026-12-03.md` in this
  same folder. After this push, just re-deploy from this repo — no
  index.html / home.js / list.js changes are needed for this pass.

## Changes in this push — Stellantis safety-critical verification pass 1 (2026-12-03)

- **Safety-critical verification pass 1 (brakes / suspension / wheels) across
  all 5 Stellantis parts files.** 209 entries flipped to verified (2+ independent
  sources agreeing, OEM part numbers + sources added to notes): 123 existing
  entries flipped in place + 86 new verified entries created by splits and
  additions. 21 more entries corrected in place but left uncertain (single
  source or platform inference only). Totals now: 1,351 entries (was 1,296),
  227 verified (was 18), 1,081 uncertain (was 1,235), 43 swaps unchanged.
  In-scope uncertain (brakes/suspension/wheels): 401 → 247. Per file:
  jeep-ram 307 entries / 72 verified, dodge-chrysler 276 / 56,
  peugeot-citroen-ds-lancia 245 / 38, fiat-alfa-maserati 251 / 28,
  opel-vauxhall 272 / 33.
- **Headline corrections:** WJ (1999–2004) is 5x127, NOT 5x114.3; stud threads
  were wrong almost everywhere (older Jeeps + JK 1/2"-20, JL/JT/WK2/WL M14x1.5,
  Ram 1500 M14x1.5, LX/LD M14x1.5); Ram HD 8x200 is 3500 dually only (2019+),
  SRW stays 8x165.1, bore 121.3mm; Dakota ND + Durango HB are 5x139.7, NOT
  6x114.3; MK Compass/Patriot are 5x114.3/67.1mm, NOT 5x110; ProMaster/Ducato
  bore 78.1mm / M16x1.5 bolts (84.1mm is the Sprinter bore); ProMaster City /
  Doblo 263 is 5x98, NOT 5x114.3; Insignia is 5x120, NOT 5x115; Giulietta is
  5x110; 308 T7 4x108 / T9 5x108; C5 DC 4x108; K9 5x108; Ram 1500 front rotors
  336/378mm + 352/375mm; WK2/WD 330/350mm; JL rear 328/342/350mm; Astra J
  321mm; Insignia A 296/321mm. One entry deleted: `WHL-4X98-147-156` —
  147/156 were never 4x98 (5x98 across the range). Rule 10 above now carries
  the corrected patterns; where the Step 2 section's trap list below differs,
  rule 10 wins.
- **Still open (left uncertain):** WJ front rotor 302mm; WL front 350 vs
  353mm; Trackhawk front 400mm; Ram HD 353mm + 3500 rear 365mm max-tow;
  KJ front 288mm; ND Dakota front 336mm; ProMaster/Ducato 300mm; Viper
  ZB/VX 355mm OE; Hellcat 390mm; LH 300mm; NS 305mm; Giulia 330mm;
  Giulia QV 360mm; Ghibli/Levante 330mm; Trofeo 380mm; Giulia rear 292mm;
  124 Spider 280mm; Maserati wheels 5x114.3; Giulia QV wheels 5x114.3
  (verify by VIN); RCZ R 380mm; 3008/508 304mm; 407/C5 302mm; Corsa A/B
  236mm; Vectra C 300 vs 302/280; Zafira C 278 vs 321; Vivaro 305mm;
  5x118 (Vivaro/Combo D); Frontera 6x139.7; Insignia bore 67.1 vs 70.3mm;
  Astra K 302mm; Insignia A 296mm; 106/Saxo 266mm; 405 266mm; 406 283mm;
  Delta 305mm / Ypsilon 257mm; 500/Panda 257 vs 240mm base; Pacifica RU
  wheels 5x114.3; JC Journey wheels 5x114.3. Freebuff: just re-deploy from
  the repo — no new pages, no new script tags, no index/loader changes.

## Changes in this push — Hyundai Motor Group full verification (2026-12-03)

- **Full parts verification across both Hyundai/Kia/Genesis files.** 54
  entries newly verified net on 2+ independent public sources (55 flipped,
  minus 1 deleted duplicate), 39 flips + 16 new verified splits. Totals
  now: Hyundai 440, Genesis 108 — **548 entries (228 verified bolt-on,
  303 uncertain, 17 swaps)**.
- **Headline corrections:** Clarus + Forte LD wheels are 4x114.3 not
  5x114.3; Grandeur LX is 5x114.3 not 4x114.3; **no 2.0 GDi Veloster
  exists** — NU-2.0-GDI-G4ND was fiction, corrected to Nu 2.0 MPI (G4NA);
  Genesis 2.5T is G4KR not G4KP; G80 2.2 diesel is D4HC not D4HB;
  Tucson/Sportage 2.0 diesel is D4HD not D4HA; phantom fits removed
  (Sportage NQ5 2.5T, Kona SX2 engines, Kona OS G4FD, Accent LC D4FA,
  Sorento MQ4/Carnival KA4 D4HB → D4HE); **G80 stud thread resolved:
  M12x1.5 lug nuts on all generations** (Dorman 153799 + 3 sources agree);
  G80 DH brake splits were filed as RG3 — four codes renamed; new verified
  splits (G80 RG3 2.5T 345/325, 3.5T 360/345; GV70 standard vs Sport; G90
  HI rear 341mm; NX4/NQ5 325/300; Tucson TL/Sportage QL front strut OE
  54661-D3000). Duplicate WHL-5X114.3-G80-NOCC deleted; "Hyundai Mohave"
  corrected to "Kia Mohave" (Mohave is a Kia).
- **Reconciliation (vehicle-spec pass) done:** 113 G80 generation strings
  remapped; Mohave ends 2024, Palisade ends 2025.
- **Still uncertain, left as-is:** suspension bulk (only TL/QL strut
  verified), G90 HI front 360 vs 375mm, GV80 2.5T rear, D4FE/D4FB +
  G4NC/G4ND splits.
- **Full report:** `verification-hyundai-full-2026-12-03.md` in this same
  folder. After this push, just re-deploy from this repo — no index.html /
  home.js / list.js changes are needed for this pass.

## Changes in this push — Hyundai Motor Group safety-critical verification pass 1 (2026-12-03)

- **Safety-critical verification pass 1 (brakes / suspension / wheels) across
  both Hyundai Motor Group parts files.** 162 entries flipped to verified (2+
  independent sources agreeing, OEM part numbers + sources added to notes), 9
  entries corrected, 46 new entries (42 verified, 4 uncertain). Totals now:
  533 entries (was 488), 174 verified (was 12), 342 uncertain (was 476), 17
  swaps unchanged. In-scope uncertain (brakes/suspension/wheels): 207 → 90.
  Per file: Hyundai 436 entries / 154 verified (107 flips + 35 new verified),
  Genesis 97 / 20 (13 flips + 7 new verified). Suspension: 0 flips — every
  suspension entry is lumped across generations with no part-number research
  in this pass; all stay uncertain.
- **Headline corrections:** Mohave/Borrego wheels are 6x114.3/67.1, NOT 6x139.7
  (the only 6-lug Kia; the old value looks copied from the Terracan);
  Genesis G90/GV70/GV80 studs are M14x1.5, NOT M12x1.5 (G70 stays M12x1.5);
  Veloster N was wrongly listed as a 360mm car (base 330/300mm, Performance
  Package 345/314mm); Terracan/Mohave brakes were lumped into one entry and
  have been split (Terracan 6x139.7, Mohave 6x114.3).
- **Verified brake rotor sizes (front/rear mm):** Sonata YF 300/284; Sonata LF
  base 305, 2.0T/Limited 320/284, Hybrid 300 front; Sonata DN8 305/284;
  Elantra AD base 280/262, Sport 305 front; Elantra MD 280/262; Elantra CN7
  305 front; Forte BD 1.6T/GT 305 front; Kona OS base 280/262, 1.6T 305 front;
  Tucson TL / Sportage QL 305/302; Santa Fe DM/TM + Sorento XM/UM 320/302
  (OEM front disc 51712-2W000); Sorento MQ4 325/305; Palisade LX2 / Telluride
  ON 340/305; Carnival KA4 325/325 (OEM front disc 51712-R0150); Stinger GT
  3.3T Brembo 350/340, 2.0T auto 320/314; Genesis Coupe Brembo 340/330,
  non-Brembo 320/314; N models (Elantra N / i30 N facelift / Kona N) 360/314,
  pre-facelift i30 N 345 front; G70 3.3T Brembo 350/340, 2.0T/2.5T auto
  320/314; G80 RG3 3.3T/5.0 360/330, 3.8 base 345 front; GV80 3.5T 380 front,
  2.5T 360 front.
- **Verified wheels:** house spec 5x114.3/67.1/M12x1.5 across 74 Hyundai
  entries; small cars 4x100/54.1/M12x1.5 (Accent LC/MC/RB/BN7, i10, i20,
  Getz, Venue, Picanto, Rio, Stonic); early 4x114.3/67.1 (Scoupe, Carens RS,
  Optima MS); Sportage JA 5x139.7/95.1; Terracan HP 6x139.7; all Genesis
  5x114.3/67.1 (G70 M12x1.5; G90/GV70/GV80 M14x1.5).
- **Still open (left uncertain):** Accent HC (2017–22) pattern disputed —
  5x114.3 (Element Wheels, US) vs 4x100 (several other sources); verify by
  VIN. Terracan bore 106.1 vs 106.2/106.5mm; Sportage JA bore 95.1 vs 70.6mm
  (one forum thread); G80 stud thread unconfirmed (torque suggests M14);
  Sonata LF Hybrid rear 283 vs 284mm; G70 2.0T rear 314 vs 330mm; G80 RG3 3.8
  rear and GV80 3.5T rear are single-source each. No sources found for:
  Sonata NF brakes, Tucson NX4 / Sportage NQ5 brakes, GV70/G90 brakes,
  Accent RB front rotor, Grandeur/i40/Ioniq brakes, Forte BD base front,
  i30 PD / Seltos / Soul / Niro brakes, and all suspension. Freebuff: just
  re-deploy from the repo — no index/loader changes.

## Changes in this push — Stellantis Step 2: parts for all 257 vehicles (2026-12-03)

- **Five new parts files + five new pages.** `jeep-ram-parts-data.js` (`JEEP_RAM_PARTS`, 277 entries: Engine 38, Transmission 25, Brake 33, Suspension 34, Body 49, Interior 20, Electrical 22, Cooling 18, Exhaust 14, Wheels 24; 13 verified bolt-on, 254 bolt-on-but-uncertain, 10 swaps), `dodge-chrysler-parts-data.js` (`DODGE_CHRYSLER_PARTS`, 262 entries: Engine 40, Transmission 23, Brake 29, Suspension 29, Body 54, Interior 18, Electrical 18, Cooling 17, Exhaust 12, Wheels 22; 4 verified, 249 uncertain, 9 swaps), `peugeot-citroen-ds-lancia-parts-data.js` (`PEUGEOT_CITROEN_DS_LANCIA_PARTS`, 241 entries: Engine 33, Transmission 15, Brake 32, Suspension 31, Body 45, Interior 17, Electrical 18, Cooling 16, Exhaust 11, Wheels 23; 1 verified, 232 uncertain, 8 swaps), `fiat-alfa-maserati-parts-data.js` (`FIAT_ALFA_MASERATI_PARTS`, 249 entries: Engine 50, Transmission 17, Brake 28, Suspension 27, Body 43, Interior 17, Electrical 17, Cooling 16, Exhaust 11, Wheels 23; 0 verified, 241 uncertain, 8 swaps) and `opel-vauxhall-parts-data.js` (`OPEL_VAUXHALL_PARTS`, 267 entries: Engine 36, Transmission 16, Brake 26, Suspension 30, Body 64, Interior 20, Electrical 18, Cooling 18, Exhaust 12, Wheels 27; 0 verified, 259 uncertain, 8 swaps). Total 1,296 entries (18 verified, 1,235 uncertain, 43 swaps). Pages `jeep-ram-parts.html`, `dodge-chrysler-parts.html`, `peugeot-citroen-ds-lancia-parts.html`, `fiat-alfa-maserati-parts.html`, `opel-vauxhall-parts.html` (shared `list.js`, `data-list` on `<body>`). Coverage verified: every one of the 257 vehicle entries (Jeep 20, Ram 13, Dodge 24, Chrysler 21, Peugeot 28, Citroën 22, Opel 38, Fiat 26, Alfa Romeo 12, DS 6, Lancia 6, Maserati 3, Vauxhall 38) is in exactly one parts file. No loader files — Freebuff's rebuild removed per-family loaders.
- **Verified count is wheels/brakes only (18).** Only entries verified against 2+ independent public sources were flipped: Ram 2500/3500 8x165.1 → 8x200 pattern change (2019), Ram 1500 5x139.7 → 6x139.7 (DT 2019+), Astra K 5x105/56.6mm, and a handful of Jeep/Ram and Dodge/Chrysler brake and wheel entries. Everything else is a like-for-like starting entry marked uncertain — a safety-critical verification pass (brakes/suspension/wheels) is the natural next step.
- **Wheel-pattern traps — do not mix:** Ram 2500/3500 is 8x165.1 to 2018 and 8x200 from 2019; Ram 1500 is 5x139.7 to 2018 and 6x139.7 DT 2019+; LX/LD Charger/Challenger/300/Magnum are 5x115, NOT 5x114.3; Fiat/Alfa small cars are 4x98, NOT 4x100 (124 Spider is 4x100 — Mazda MX-5 underneath); PSA small cars are 4x108, NOT 4x100 (a C1 wheel never bolts onto a Toyota Aygo); Corsa A–E are 4x100 but Corsa F is 4x108; Astra J 1.4 is 5x105 while 1.6+ cars are 5x115; Astra K is 5x105, Astra L is 5x108, Insignia is 5x115; Giulia/Stelvio Quadrifoglio are 5x114.3 while standard Giulia/Stelvio are 5x110 — verify by VIN. Live dispute, left uncertain: Giulia/Stelvio Quadrifoglio 5x114.3 vs standard 5x110 (verify by VIN).
- **Brands strictly separate, cross-references only.** Jeep ≠ Ram ≠ Dodge ≠ Chrysler ≠ Peugeot ≠ Citroën ≠ Opel ≠ Vauxhall ≠ DS ≠ Fiat ≠ Alfa Romeo ≠ Lancia ≠ Maserati, never merged. Opel and Vauxhall are twins filed separately (Vauxhall Nova = Opel Corsa A, Cavalier = Vectra A; the Opel twin is named in every Vauxhall entry). Joint-venture twins are filed on one side only with a cross-reference (e.g. Fiat 124 Spider → Mazda MX-5, Ram ProMaster → Fiat Ducato). SRT/Hellcat/Quadrifoglio/OPC/VXR trims are variant-specific.
- **No glass entries** (none verifiable by part number). No parts were invented; every unproven fit is marked uncertain.
- **Freebuff to do:** add jump links to the 5 new pages (`jeep-ram-parts.html`, `dodge-chrysler-parts.html`, `peugeot-citroen-ds-lancia-parts.html`, `fiat-alfa-maserati-parts.html`, `opel-vauxhall-parts.html`) in `index.html` and the family pages, then re-deploy from the repo. No script-tag change is needed for the parts files themselves (each page loads its own data file); the vehicles files `stellantis-vehicles-data.js` and `vauxhall-vehicles-data.js` are already wired in.

## Changes in this push — Popular extras Step 1 + Step 2: Nissan, Infiniti, Mazda, Subaru, Mitsubishi (2026-12-03)

Ray approved adding the four popular-extra makes (Nissan, Mazda, Subaru,
Mitsubishi) on the condition their parts genuinely interchange with other
vehicles — that holds (Nissan-Renault-Mitsubishi alliance, Mazda-Ford
sharing, Subaru-Toyota 86/BRZ, Mitsubishi-Renault/Nissan/Chrysler), so they
are in, with Infiniti as its own separate make from Nissan. Step 1 vehicle
lists + Step 2 parts, all in this push: 231 vehicles (Nissan 72, Infiniti
25, Mazda 50, Subaru 43, Mitsubishi 41) and 1,407 parts entries (135
verified bolt-on, 1,272 uncertain, 52 swaps). New files:
`nissan-vehicles-data.js`, `infiniti-vehicles-data.js`,
`mazda-vehicles-data.js`, `subaru-vehicles-data.js`,
`mitsubishi-vehicles-data.js` + 5 master lists +
`nissan-parts-data.js`, `infiniti-parts-data.js`, `mazda-parts-data.js`,
`subaru-parts-data.js`, `mitsubishi-parts-data.js` + 5 pages. Coverage
231/231 verified at merge (Subaru Outback 7th gen 2026 has no chassis code
yet — its fits string is "Subaru Outback 7th gen 2026-2026", verify by VIN).
Mostly unverified starting lists — do not show uncertain donors as
confirmed. Freebuff: add the 5 new `-vehicles-data.js` script tags to
`index.html`, add jump links to the 5 new pages, then re-deploy.

## Changes in this push — Honda full verification (2026-12-03)

- **Full parts verification (engines/transmissions first, then the
  safety-critical remainder, including the Honda safety pass 2 that never
  happened) across all 9 Honda/Acura files.** 16 entries newly verified
  on 2+ independent public sources, ~25 corrected. Totals now: **3,344
  entries (1,031 verified bolt-on, 2,158 uncertain, 157 swaps)**.
- **Headline corrections:** D16Y8 split OBD2A/OBD2B; B18C1 is Y80 throughout
  (no Y80/S80 year split — S80 is Type R/LS); del Sol is NOT an EG
  front-clip donor (removed from hood/fender/headlight entries); EG rear
  drums split 180/200mm (OEM 42610-SB2-010 / 42610-SR3-000); front hubs
  split 3 ways (38/43/42mm DA); EP3 vs DC5 struts by KYB numbers; Accord
  CY 1.5T front rotor 293mm; KA9 1996–98 rotors 282mm; 9th-gen Accord
  2.4L/Hybrid front strut KYB SR4777/78; **TL/RLX/TLX 5x120 bore dispute
  RESOLVED at 64.1mm** (70.1mm is the rotor-hat centre hole, not the wheel
  bore); R20A→R20A1. Type R wheel entries untouched per Ray's standing
  decision (0 occurrences in the diff).
- **Still uncertain, left as-is:** DE5 bore — RESOLVED 64.1mm (7 sources,
  2026-12-04; 70.1mm is the rotor-hat centre hole, not the wheel bore),
  11th-gen Accord Hybrid rotor 293 vs 312mm, KA9 1999–2004
  rotors, 9th-gen V6 strut, CR-V Gen 2/Element struts.
- **Full report:** `verification-honda-full-2026-12-03.md` in this same
  folder. After this push, just re-deploy from this repo — no index.html /
  home.js / list.js changes are needed for this pass.

## Changes in this push — 17 Hondas removed + leftover extras as own makes (2026-12-03)

- **Honda main list: 115 → 98 entries.** Stepwgn (6), Amaze (3), Brio (2), Insight (2), BR-V (2), CR-Z (1) and Elevate (1) — 17 entries with no parts at all — removed from `data.js` (the live Honda/Acura vehicles file) and `honda-master-list.md`, per Ray's rule: no parts means not needed unless it works as a donor. Honda now 98 entries, 34 nameplates, 27 uncertain.
- **5 engine entries wired as donors, all `uncertain: true`** (same engine code / long block only — verify by VIN/part number, NOT a verified complete-engine bolt-on): Amaze 1st gen + Brio 1st gen → City L13Z1; BR-V 1st gen → City L15Z1; BR-V 2nd gen → Fit/City L15ZF; Amaze 1st gen + BR-V 1st gen → City/Fit N15A1 diesel; Stepwgn 4th gen → CR-V R20A. Insight/CR-Z/Elevate and Stepwgn K20A/K24A were NOT wired (no matching entry, or a different hybrid/engine variant). Parts-file entry counts unchanged (`crv-data.js` 421, `fit-data.js` 212).
- **Leftover extras added as their OWN separate makes, never combined:** Oldsmobile 12 → 16 (Eighty Eight 9th-gen tail + 10th gen, Ninety-Eight 12th gen, Cutlass 8th gen 1997–99), Pontiac 22 → 23 (G5 1st gen, Cobalt twin), Vauxhall NEW as its own brand — 38 entries cloned 1:1 from Opel (Corsa A filed as Nova, Vectra A as Cavalier; Opel twin named in every entry; pure-EV versions excluded). `vauxhall-vehicles-data.js` + `vauxhall-master-list.md` are new files. Opel entries untouched.
- **All-makes total now: 1,269 − 17 + 4 + 1 + 38 = 1,295 vehicles.** Type R wheel entries untouched per Ray's standing decision.
- **Freebuff to do:** add the `vauxhall-vehicles-data.js` script tag to `index.html` and re-deploy from the repo. No new parts pages in this push.

## Changes in this push — Hyundai Motor Group Step 2: parts for ALL Hyundai, Kia and Genesis models (2026-12-03)

- **Two new parts files + two new pages.** `hyundai-parts-data.js` (`HYUNDAI_PARTS`, 400 entries: Engine 58, Transmission 20, Brake 37, Suspension 33, Body 46, Interior 26, Electrical 22, Cooling 19, Exhaust 19, Wheels 120; 12 verified bolt-on, 376 bolt-on-but-uncertain, 12 swaps) and `genesis-parts-data.js` (`GENESIS_PARTS`, 88 entries: Engine 14, Transmission 5, Brake 9, Suspension 9, Body 12, Interior 9, Electrical 7, Cooling 7, Exhaust 5, Wheels 11; 0 verified, 83 bolt-on-but-uncertain, 5 swaps). Pages `hyundai-parts.html` / `genesis-parts.html` (shared `list.js`, `data-list` on `<body>`). Coverage verified: every one of the 131 vehicle entries (Hyundai 64, Kia 56, Genesis 11) is in exactly one parts file. No loader files — Freebuff's rebuild removed per-family loaders. (Data files + pages landed in commit b7eae724; this push restores the FREEBUFF.md entry, which a concurrent GM push overwrote.)
- **Only 12 verified, all wheels** (2+ independent public sources agreeing on pattern+bore+stud): Sorento BL 5x139.7/95.3mm/M12x1.5, and the early 4x114.3/67.1mm cars (Accent X2/X3, Elantra J1/J2/XD, Sonata Y2/Y3/EF, Tiburon RD/GK, Matrix). Everything else is a like-for-like starting entry marked uncertain — a safety-critical verification pass (brakes/suspension/wheels) is the natural next step.
- **Wheel-pattern traps — do not mix:** Elantra 4x114.3 → 5x114.3 at the HD (2007); Sonata 4x114.3 → 5x114.3 at the NF (2006); Accent X3 4x114.3 → LC onward 4x100; Sorento BL 5x139.7 → XM onward 5x114.3; Sportage JA 5x139.7 → JE/KM onward 5x114.3; Terracan is 6x139.7; Mohave/Borrego is 6x114.3/67.1 — corrected in the 2026-12-03 verification pass, it was wrongly filed as 6x139.7 (the only 6-lug Kia). Hyundai/Kia use studs + nuts, NOT wheel bolts. Live disputes, all left uncertain: Sportage JA bore 95.1mm (2 sources) vs 70.6mm (one forum thread), Terracan bore 106.1 vs 106.2/106.5mm, Accent HC (2017–22) pattern 5x114.3 vs 4x100 (verify by VIN). Patterns NOT verified in public sources (verify by VIN): Grandeur LX/XG, Kia Pride, Clarus, K3 BL7, early Forte LD.
- **Brands strictly separate, cross-references only.** Hyundai ≠ Kia ≠ Genesis, never merged. Genesis is RWD — Hyundai/Kia engines (Lambda/Theta/Smartstream) are donors only, never direct fits (different sump/mounts). N models are variant-specific (360mm brakes, N suspension/exhaust do not fit base cars). Genesis Coupe BK stays under Hyundai.
- **Brake rotor diameters now verified** for most models — see "Changes in this push — Hyundai Motor Group safety-critical verification pass 1" above. Trim varies; check by VIN where an entry is still marked uncertain. No glass entries (none verifiable by part number).
- **Freebuff to do:** add jump links to `hyundai-parts.html` and `genesis-parts.html` in `index.html` and the family pages, then re-deploy from the repo. No script-tag change is needed for the parts files themselves (each page loads its own); the vehicles file `hyundai-vehicles-data.js` is already wired in.

## Changes in this push — General Motors Step 2: parts for all 232 vehicles (2026-12-03)

- **Three new parts files + three new pages.** `chevrolet-parts-data.js` (`CHEVROLET_PARTS`, 1,037 entries: Engine 89, Transmission 85, Brake 170, Suspension 170, Body 85, Interior 85, Electrical 85, Cooling 85, Exhaust 85, Wheels 98; 39 verified bolt-on, 994 bolt-on-but-uncertain, 4 swaps), `buick-gmc-cadillac-parts-data.js` (`BUICK_GMC_CADILLAC_PARTS`, 1,166 entries: Engine 100, Transmission 96, Brake 192, Suspension 192, Body 96, Interior 96, Electrical 96, Cooling 96, Exhaust 96, Wheels 106; 35 verified, 1,127 uncertain, 4 swaps) and `pontiac-saturn-oldsmobile-parts-data.js` (`PONTIAC_SATURN_OLDSMOBILE_PARTS`, 618 entries: Engine 55, Transmission 51, Brake 102, Suspension 102, Body 51, Interior 51, Electrical 51, Cooling 51, Exhaust 51, Wheels 53; 18 verified, 596 uncertain, 4 swaps). Total 2,821 entries (92 verified, 2,717 uncertain, 12 swaps). Pages `chevrolet-parts.html`, `buick-gmc-cadillac-parts.html`, `pontiac-saturn-oldsmobile-parts.html` (shared `list.js`, `data-list` on `<body>`). Coverage verified: every one of the 232 vehicle entries (Chevrolet 85, Buick 32, GMC 29, Cadillac 35, Pontiac 23, Saturn 12, Oldsmobile 16) is in exactly one parts file. No loader file — Freebuff's rebuild removed per-family loaders.
- **Verified count is wheels only (92).** Only wheel entries were verified against 2+ independent fitment sources: half-ton trucks/SUVs 6x139.7/78.1mm/M14x1.5, W-body 5x115/70.3mm/M12x1.5, Corvette C5–C7 5x120.65/70.3mm/M12x1.5 and C8 5x120/66.9mm/M14x1.5, Camaro 5th/6th gen 5x120/66.9mm/M14x1.5, Equinox/Terrain 2nd gen 5x120/66.9mm/M14x1.5, Lambda 6x132/74.5mm/M14x1.5, C1XX 6x120/66.9mm/M14x1.5, Delta/Epsilon 5-lug 5x110/65.1mm/M12x1.5, GMT360 6x127/78.1mm/M12x1.5, Colorado/Canyon 2nd gen 6x120/66.9mm/M14x1.5, Cruze 1st gen/Sonic/Trax 1st gen/Encore 5x105/56.6mm/M12x1.5. Everything else is a like-for-like starting entry marked uncertain. Rotor diameters are not stated anywhere — verify by VIN / OEM part number.
- **Wheel-pattern traps — do not mix:** Delta base cars are 4x100 but SS/Red Line 5-lug cars are 5x110 (two wheel entries per Cobalt/G5/Ion); Equinox 2nd gen is 5x120 while 1st/3rd/4th gen are 5x115; Silverado/Sierra 1500 is 6x139.7 but HD is 8x165.1 (to 2010) / 8x180 (from 2011); GMT400 pickups are 5x127 but GMT400 SUVs are 6x139.7; Colorado changed pattern three times (6x139.7 → 6x120 → 6x139.7); C8 Corvette is 5x120 but C5–C7 are 5x120.65; Vibe is 5x100 (Toyota Matrix pattern). Live disputes, all left uncertain: Impala 9th gen / CTS 3rd gen / XTS / LaCrosse 2nd gen 5x120 vs 5x115; Regal 5th gen 5x120 vs 5x115; Lambda bore 74.5 vs 78.1mm; Colorado bores (see rule 6).
- **Brands strictly separate, cross-references only.** Chevrolet ≠ Buick ≠ GMC ≠ Cadillac ≠ Pontiac ≠ Saturn ≠ Oldsmobile, never merged. Silverado/Sierra are twins but brand-separate. Vibe = Toyota Matrix and City Express = Nissan NV200 are named in notes only (neither twin is in the site's vehicle lists). Vue 1st-gen 3.5 V6 is a Honda J35 — genuine cross-make case, stated in the engine entry.
- **Freebuff to do:** add jump links to the 3 new pages (`chevrolet-parts.html`, `buick-gmc-cadillac-parts.html`, `pontiac-saturn-oldsmobile-parts.html`) in `index.html` and the family pages, then re-deploy from the repo. No script-tag change is needed for the parts files themselves (each page loads its own data file); the vehicles file `gm-vehicles-data.js` is already wired in.

## Changes in this push — BYD / SAIC / Geely Step 2: parts for all 60 vehicles (2026-12-03)

- **One new parts file + one new page.** `byd-saic-geely-parts-data.js` (`BYD_SAIC_GEELY_PARTS`, 951 entries: Engine 101, Transmission 130, Brake 120, Suspension 120, Body 120, Interior 60, Electrical 60, Cooling 60, Exhaust 60, Wheels 120; 13 verified bolt-on, 932 bolt-on-but-uncertain, 6 swaps) and `byd-saic-geely-parts.html` (shared `list.js`, `data-list="BYD_SAIC_GEELY_PARTS"`). Coverage verified: every one of the 60 vehicle entries (BYD 19, MG 15, Roewe 5, Geely 14, Lynk & Co 7) is in exactly one parts file. No loader file — Freebuff's rebuild removed per-family loaders.
- **Thin verified count is honest, not a bug.** Public English-language parts data for these makes is thin, so almost everything is a like-for-like starting entry marked uncertain. Only 13 wheel entries are verified (2+ independent fitment sources agreeing on pattern+bore+stud): BYD Qin Pro 5x114.3/64.1/M12x1.5, BYD Tang 2nd gen + Song Pro + Song Plus 5x120/64.1/M14x1.5, MG3 1st gen 4x100/56.1/M12x1.5, MG6 1st gen 5x100/56.1/M14x1.5, MG ZS 2nd gen 5x112/57.1/M14x1.5, Geely Emgrand EC7 + Boyue 1st gen + Coolray 5x114.3 (EC7/Coolray 54.1mm bore, Boyue 60.1mm, M12x1.5), Lynk & Co 01/03/05 5x108/63.4/M14x1.5.
- **Wheel-pattern traps — do not mix:** BYD F3 family is 4x100 but Tang/Song/Han are 5x120 and Qin Pro is 5x114.3; Geely CMA cars (Boyue L, Xingyue, Xingyue L, Preface, Lynk & Co 01/02/03/05/08/09) are 5x108/63.4/M14x1.5 while BMA Geelys (Coolray, Icon, Boyue Cool) are 5x114.3/54.1/M12x1.5; MG/Roewe SAIC cars are mostly 5x112 except MG3 1st gen (4x100) and MG6/MG7 1st gen + MG GT (5x100, Rover 75 family). Live disputes, all left uncertain: BYD F3 bore 54.1 vs 56.1mm, MG ZS 1st-gen petrol 5x105 vs 5x112, Roewe RX5 bore 66.6mm (1st gen) vs 57.1mm (3rd gen).
- **Brands strictly separate, cross-references only.** BYD ≠ MG ≠ Roewe ≠ Geely ≠ Lynk & Co, never merged. Same-engine-code entries spanning MG and Roewe (e.g. 15E4E, 20L4E) are one SAIC engine family with a cross-reference, not a merged entry. MG RX5 is the Roewe RX5 rebadge — filed under both makes as separate entries, never merged. Volvo (XC40/XC90) appears only as a platform note on CMA/SPA entries, never as a fitment.
- **Freebuff to do:** add a jump link to `byd-saic-geely-parts.html` in `index.html` and the family pages, then re-deploy from the repo. No script-tag change is needed for the parts file itself (the page loads it); the vehicles file `byd-saic-geely-vehicles-data.js` is already wired in.

## Changes in this push — Ford Step 2 (2026-12-03)

- **Ford parts added (Step 2, all 146 vehicles).** 3 new data files, 2,298
  entries total: `ford-parts-data.js` (1,638: 28 verified, 1,610 uncertain,
  8 swaps), `lincoln-parts-data.js` (351: 2 verified, 349 uncertain, 5 swaps),
  `mercury-parts-data.js` (309: 2 verified, 307 uncertain, 5 swaps).
  Coverage verified at merge: every one of the 146 vehicle entries appears in
  exactly one parts file's `fitsVehicles`, and every `fitsVehicles` and
  `donorVehicles` string matches a real vehicle entry (or a named joint-venture
  twin: Nissan Quest, Mazda MX-6, Fiat 500/Panda, VW Sharan/Caddy, Amarok).
  0 duplicate partCodes per file, 0 swaps with `boltOn: true`.
- **Pages use the shared renderer.** The 3 new pages (`ford-parts.html`,
  `lincoln-parts.html`, `mercury-parts.html`) follow the current pattern:
  `data-list` on `<body>`, own `-data.js` first, shared `list.js` second.
  There are NO per-family loader files — do not add any.
  Freebuff: add jump links to the 3 new pages in `index.html` and in each family
  page's jumps section (the new pages already link to all 20 family pages),
  then re-deploy.
- **How the files were built:** per model family, one entry per distinct engine
  string and per distinct transmission string (grouped across the generations
  that share it); per generation, like-for-like starting entries for brakes,
  suspension, wheels, body, interior, electrical, cooling and exhaust. Donors
  come only from the platform-twin map (Panther, CD3/CD4, C1/C2, D3/D4, T6 and
  the rest), limited to generations whose years overlap; body/interior entries
  are like-for-like only. No rotor diameters are stated anywhere — they vary by
  trim and must be checked by VIN (same call as the Toyota SUVs Step 2 file).
- **Verified is deliberately low (32 of 2,298)** — same conservative policy as
  Honda/Toyota/VW: verified only where 2+ independent sources agree. The 32
  verified entries are all wheels: Panther 5x114.3/70.5 (Crown Victoria,
  Grand Marquis, Town Car), F-150 5x135/6x135/87.1, Mustang 5x114.3/70.5,
  Focus 4x108/5x108/63.4, Fiesta 4x108/63.4, Explorer 5x114.3/70.5 and
  5x114.3/63.4 (1991–2019), US Ranger 5x114.3/70.5. A safety-critical
  verification pass (brakes/suspension/wheels) is the natural next step.
- **Safety-critical traps in these files (do not "fix" them away):** Panther
  studs are 1/2"-20, not M12x1.5, and 2003+ Panther cars need higher-offset
  wheels to clear the revised front brakes; F-150 stud thread changed
  M14x2.0 → M14x1.5 in 2015 (pattern and bore unchanged); Explorer bore went
  70.5mm → 63.4mm in 2011 and back to 70.5mm in 2020; Focus changed 4x108 →
  5x108 in 2012; Fusion changed 5x114.3 → 5x108 in 2013; MKZ changed 5x114.3 →
  5x108 in 2013; Galaxy Mk1 is a VW Sharan twin — 5x112 with wheel BOLTS, not
  studs; Transit Connect is 5x108, full Transit is 5x160 (6x180 on dual-rear-wheel
  V363); E-Series splits 5x139.7 (E-150) / 8x165.1 (E-250/E-350); Escape/Kuga
  2nd gen splits 5x114.3 (Escape) / 5x108 (Kuga); Probe bore is 59.6mm (1st gen,
  single source — verify by VIN). SVT/GT500/Raptor/SHO trims are
  variant-specific — bigger brakes, different wheels/studs.


## Changes in this push — Extra makes Step 1: Pontiac, Saturn, Mercury, Oldsmobile (2026-12-03)

- **Ray approved the four extra makes — 67 new entries, 40 nameplates, 8 uncertain, 0 duplicates, 0 pure EVs.** `pontiac-vehicles-data.js` (22 entries, 13 nameplates: Sunfire, Grand Am, Grand Prix, Bonneville, Firebird, G6, G8, GTO, Vibe, Torrent, Aztek, Montana, Solstice; 1 uncertain), `saturn-vehicles-data.js` (12 entries, 9 nameplates: S-Series, L-Series, Ion, Aura, Vue, Outlook, Relay, Sky, Astra; 2 uncertain), `mercury-vehicles-data.js` (21 entries, 10 nameplates: Grand Marquis, Sable, Mountaineer, Mariner, Milan, Mystique, Cougar, Monterey, Tracer, Villager; 5 uncertain), `oldsmobile-vehicles-data.js` (12 entries, 8 nameplates: Cutlass Supreme, Cutlass Ciera, Achieva, Alero, Aurora, Intrigue, Bravada, Silhouette; 0 uncertain). Plus the 4 matching master lists. All-makes totals now: 1,202 + 67 = **1,269 vehicles**. No parts yet for these 4 makes — Step 2 (parts) comes later, make by make.
- **Saturn Ion 2 is in the list and correct.** Ray owns a 2005 Saturn Ion 2: Ion 1st gen 2003–2007, Delta (GMX357), Ion 2 trim is the 2.2 Ecotec L61, 140 hp. Correction recorded in the file: the 2005 Ion 2 automatic is the GM 4T45-E 4-speed, NOT the Aisin — the Aisin 5-speed auto (sedan) and VTi CVT (Quad Coupe) were 2003–2004 only and both were dropped for 2005. Manual is the Getrag F23 5-speed.
- **Brands kept strictly separate.** Pontiac/Saturn/Oldsmobile are GM-platform cars but filed as their own makes, never merged into Chevrolet/Buick/GMC; Mercury is its own make, never merged into Ford/Lincoln. GM/Ford twins are named in each entry's notes only (e.g. Grand Marquis → Crown Victoria, G8 → Chevrolet SS, Ion → Cobalt/HHR, Bravada → TrailBlazer/Envoy).
- **Left out on purpose:** Saturn EV1 (pure EV, out of scope). UPDATE 2026-12-03: the items formerly left out here are now IN — Oldsmobile Eighty Eight, Ninety-Eight and the 1997–1999 Cutlass (4 entries), Pontiac G5 (1 entry), and Vauxhall as its own picker brand (38 entries). See the newest "Changes in this push" section at the top.
- **Freebuff: add the 4 new `-vehicles-data.js` script tags to `index.html` and re-deploy.** No parts pages exist yet for these 4 makes, so there are no jump links to add until Step 2.

## Changes in this push — All-makes vehicle lists, Step 1 complete (2026-12-03)

- **Vehicle lists are now DONE for every make in scope — 1,202 vehicles
  total.** This push adds the last 5 vehicle files (716 entries, 362
  nameplates, 103 uncertain, 0 duplicates, 0 pure EVs): `hyundai-vehicles-data.js`
  (131 entries, 50 nameplates: Hyundai 64, Kia 56, Genesis 11; 9 uncertain),
  `gm-vehicles-data.js` (181 entries, 91 nameplates: Chevrolet 85, Buick 32,
  GMC 29, Cadillac 35; 1 uncertain), `stellantis-vehicles-data.js` (219 entries,
  119 nameplates, 12 brands: Jeep 20, Ram 13, Dodge 24, Chrysler 21, Peugeot 28,
  Citroën 22, Opel 38, Fiat 26, Alfa Romeo 12, DS 6, Lancia 6, Maserati 3;
  22 uncertain), `ford-vehicles-data.js` (125 entries, 50 nameplates: Ford 101,
  Lincoln 24; 28 uncertain), `byd-saic-geely-vehicles-data.js` (60 entries,
  52 nameplates: BYD 19, MG 15, Roewe 5, Geely 14, Lynk & Co 7; 43 uncertain).
  Plus the 5 matching master lists. All-makes totals now: Honda 115 + Toyota
  212 + VW Group 159 + these 716 = **1,202 vehicles**. No parts yet for these
  5 groups — Step 2 (parts) comes later, make by make.
- **Brands kept strictly separate, same as Honda/Toyota/VW.** Genesis is its
  own brand (Hyundai Genesis sedans filed as G80/G90 predecessors, not under
  Hyundai); Silverado/Sierra, Tahoe/Yukon, Equinox/Terrain kept separate by
  brand; Vauxhall filed once under Opel with its twin named in the notes
  (duplicating would add ~38 identical entries — if Vauxhall is wanted as its
  own picker brand, the Opel entries clone mechanically); DS and Lancia
  included trimmed (DS 3/4/5/7, Ypsilon/Delta only); Maserati trimmed to
  Ghibli/Levante/Grecale only.
- **Open extras — DECIDED 2026-12-03, added in the extras push above:**
  Pontiac + Saturn, Mercury and Oldsmobile were approved by Ray and are
  now in the repo as their own Step 1 files (67 entries). Vauxhall as its
  own picker brand is still open (~38 Opel clones).
- **Uncertain flags — do not "fix" them away:** 43 of the 60 BYD/SAIC/Geely
  entries are uncertain ONLY because BYD and Geely do not publish VW-style
  chassis codes — years and engines on those entries are sourced; Step 2
  verification by VIN/EPC can clear most of them. Ford has 28 uncertain
  (20 entries have no verified chassis code, left blank, never invented).
  One GM uncertain: Buick LaCrosse 3rd gen end year (US ended MY2019, China
  ran to 2023 — verify by VIN for Chinese cars).
- **Merge fix in this push:** the Hyundai file originally had no browser
  export and the GM/Ford files used `module.exports` (throws in a script
  tag). All 5 files now declare their array on `window` exactly like the
  VW/Toyota/Honda files — verified by loading each file in Node.
- **Freebuff: add the 5 new `-vehicles-data.js` script tags to `index.html`
  and re-deploy.** No parts pages exist yet for these 5 groups, so there are
  no jump links to add until Step 2.

## Changes in this push — VW Group full verification (2026-12-03)

- **Full parts verification (engines and transmissions first, then the
  safety-critical remainder) across all 4 VW Group files.** 211 entries
  newly verified on 2+ independent public sources (175 direct flips + 32
  verified split halves + 4 verified new Porsche brake entries), ~30
  corrected. Totals now: VW 417, Audi 401, Skoda/SEAT/Cupra 666, Porsche
  330 — **1,814 entries (650 verified bolt-on, 1,144 uncertain, 52
  swaps)**. NOTE: this table and total were still on safety-critical
  pass-1 counts (1,783 / 363) — they now jump straight to the
  full-verification counts, via pass 2 (1,787 / 439) and the vehicle-spec
  reconciliation (1,791 / 439).
- **Headline corrections:** VW 0C8-8AT is an **Aisin** AL1000, NOT ZF —
  corrected, Q7/Cayenne 9YA donors removed (ZF 8HP cars), then flipped,
  with the Aisin/ZF Cayenne 8-speed split into separate entries; **MQB A0
  base front disc is 276mm, not 288mm** (Febi + Brembo + Zimmermann; entry
  renamed BRK-FRT-MQBA0-276 and flipped — 288mm was PQ25); **S8 D5
  ceramic resolved 420/370mm** (400mm is aftermarket); **991.2 Carrera S
  rear 330mm** (new verified entry, OE 9P1 615 602); **981 Spyder rear
  330mm** (new verified entry); **955 Turbo S 380/358mm** (two new verified
  entries); **Q7 4M rear 350mm** (330mm base-trim claim still open);
  **TPMS is a market split** (EU 433 MHz / US 315 MHz). **Deletes:** VW
  01J-CVT (Multitronic is Audi-only; Passat never had it) and Skoda
  16TDI-MQBEVO (Octavia NX never had a 1.6 TDI). 19 splits (VE vs PD 1.9
  TDI, twin-charged vs turbo-only 1.4 EA111, Gen4 vs Gen5 Haldex, Aisin vs
  ZF Cayenne 8-speed, S vs RS 4.0 TFSI, etc.), 6 new entries including the
  **A8 D5 60 TFSI e** (uncertain), and the global **PO536 → 9YA** typo fix
  (9 occurrences). 10 VW bumpers had wrong cross-model donors removed
  (A3/Leon bumpers don't fit a Golf, etc.); all stay uncertain.
- **Still uncertain, left as-is:** mostly suspension needing PR-code
  splits, Skoda's generic per-platform template entries (no specific OE
  numbers), all Body/Interior (model-specific panels), generic
  Electrical/Cooling/Exhaust, single-model parts (499 entries have zero
  donors), and PHEV/CNG systems. Open disputes: Touareg R50/W12 365mm
  (may actually be 368mm), MQB Evo 306mm, Q7 4M rear 330mm base-trim claim,
  Taos brake conflict, CT1 sizes, Polo AW base 256mm, STRUT-PQ34-FRONT
  (1 source only), BRK-DISC-385-D3/380-D4 (1 source each).
- **Full report:** `verification-vw-full-2026-12-03.md` in this same
  folder. After this push, just re-deploy from this repo — no index.html /
  home.js / list.js changes are needed for this pass.

## Changes in this push — VW Group safety-critical verification pass 1 (2026-12-03)

- **Safety-critical verification pass 1 (brakes / suspension / wheels) across
  all 4 VW Group parts files.** 211 entries flipped to verified (2+ independent
  sources agreeing, OEM part numbers + sources added to notes), dozens of
  entries corrected (wrong rotor diameters, bolt patterns, bores and donors),
  entries. Totals now: 1,783 entries (was 1,687), 363 verified (was 123),
  1,368 uncertain (was 1,512), 52 swaps unchanged. In-scope uncertain
  (brakes/suspension/wheels): 430 → 286. Per file: VW 403 entries / 61 verified
  (48 flips), Audi 390 / 133 (72 flips + 12 new verified), Skoda/SEAT/Cupra 667
  / 96 (50 flips), Porsche 323 / 73 (41 flips + 18 new verified).
- **Disputes resolved:** Touareg 7L is a TRIM SPLIT — R5 = 5x120/65.1mm, all
  other 7L engines = 5x130/71.6mm; Touareg CR was wrong in the file — it is
  5x112/66.6mm, not 5x130; Amarok NF confirmed 6x139.7/93.1mm (Ranger-shared);
  Fabia PJ is 5x100, NOT 5x112; Octavia RS NX front brake is 340mm, NOT 357mm;
  old Ibiza 021A is 4x98, NOT 4x100; Macan 5x112/66.6mm/M14x1.5 confirmed
  against multiple sources; Q7 4M/Q8 bore 66.6mm confirmed (second source);
  A1 GB is 5x100, NOT 5x112; RS4 B9 / RS6 C8 bore is 66.6mm, NOT 57.1mm.
- **Headline corrections:** 981 brakes were wrong throughout (base 315mm, S/GTS
  330mm, GT4 380/380); 986 base front is 298mm not 288mm; Macan base front is
  345mm (2014–18) / 350mm (2019+), not 330mm (330mm is the rear); Cayenne 958
  base 350mm / S 360mm / Turbo 390mm; Panamera 970 base/S 360mm (330mm is the
  rear), Turbo/GTS 390mm; Transporter T5/T6 small brake is 308mm not 300mm and
  the rear is coil-sprung, not leaf-sprung; S4 B8 rear is 300mm not 330mm;
  RS6 C7 steel front is 390mm not 400mm; MQB brake ladder verified (front
  288/312/340mm, rear 272/300/310mm with OE numbers); 996/986 front-end and
  996/997.1 brake sharing confirmed.
- **Still open (left uncertain):** 992 GT3 double-wishbone vs 991 GT3 struts do
  NOT interchange; Macan↔Q5 brake/strut sharing unproven; Q7 4M rear 330 vs
  350mm by trim; S8 D5 ceramic front 420 vs 400mm; RS 1Z 2.0 TDI 170 front
  (288 vs 312mm — verify by PR 1ZN); MQB Evo base cars may use a 306mm front
  disc, not 288mm; Touareg 7L R5 308mm brake and 365mm R50/W12 disc
  (single-source each). Freebuff: just re-deploy from the repo — no
  index/loader changes.

## Changes in this push — Volkswagen Group Step 2 (2026-12-03)

- **VW Group parts added (Step 2, all 159 vehicles).** 4 new data files, 1,687
  entries total: `vw-parts-data.js` (359: 13 verified, 334 uncertain, 12 swaps),
  `audi-parts-data.js` (378: 50 verified, 308 uncertain, 20 swaps),
  `skoda-seat-cupra-parts-data.js` (648: 46 verified, 592 uncertain, 10 swaps),
  `porsche-parts-data.js` (302: 14 verified, 278 uncertain, 10 swaps).
  Coverage verified at merge: every one of the 159 vehicle entries appears in
  exactly one parts file's `fitsVehicles`, and every `fitsVehicles` string
  matches a real vehicle entry. 0 duplicate partCodes per file, 0 swaps with
  `boltOn: true`. 6 engine/gearbox partCodes (e.g. `2.0-TDI-EA189`, `DQ250-6DSG`)
  appear in both `vw-parts-data.js` and `audi-parts-data.js` — same shared part
  listed in two family files, as with the Honda files; each page loads only its
  own array, so this does not break rendering.
- **Pages use the shared renderer.** The 4 new pages (`vw-parts.html`,
  `audi-parts.html`, `skoda-seat-cupra-parts.html`, `porsche-parts.html`) follow
  the current pattern: `data-list` on `<body>`, own `-data.js` first, shared
  `list.js` second. There are NO per-family loader files — do not add any.
  Freebuff: add jump links to the 4 new pages in `index.html` and in each family
  page's jumps section (the new pages already link to all 17 family pages),
  then re-deploy.
- **Safety-critical traps in these files (do not "fix" them away):** Macan is
  5x112 / 66.6mm / M14x1.5 — the one Porsche that is NOT 5x130 / 71.6mm; Touareg
  7L is a TRIM SPLIT — R5 = 5x120/65.1mm, all other 7L engines = 5x130/71.6mm
  (resolved in verification pass 1); Touareg CR is 5x112/66.6mm, NOT 5x130;
  Amarok NF is 6x139.7/93.1mm (Ranger-shared, confirmed); Fabia PJ (4th gen)
  is 5x100, NOT 5x112; Octavia RS NX front brake is 340mm, NOT 357mm; old
  Ibiza 021A is 4x98, NOT 4x100; Q7 4M and Q8 are 5x112 but 66.6mm bore, NOT
  57.1mm; Q7 4L is 5x130 / 71.6mm; A3 8L / TT 8N / A1 8X are 5x100, 5x112 from
  A3 8P onward (A1 GB is 5x100, NOT 5x112); RS4 B9 / RS6 C8 bore is 66.6mm, NOT
  57.1mm; 911 generations do NOT share most parts — 996/997.1 brakes verified
  shared, 991 vs 992 very little. R8 is NOT in the vehicle list (Step 1 has no
  R8 entry) — it appears only as a swap note; if it is wanted, Step 1 needs an
  R8 entry first.
- **Verified is deliberately low (363 of 1,783 after verification pass 1, was
  123 of 1,687)** — same conservative policy as Honda/Toyota: verified only
  where 2+ independent sources agree. 286 safety-critical entries remain
  uncertain (mostly suspension and lumped brake entries needing splits).

## Changes in this push — Volkswagen Group Step 1 (2026-12-03)

- **VW Group vehicle list added (Step 1, vehicles only — no parts yet).**
  `vw-vehicles-data.js` (159 entries, 61 nameplates, 24 uncertain) + `vw-master-list.md`.
  Makes kept strictly separate: Volkswagen 57, Audi 39, Skoda 20, SEAT 21, Cupra 4,
  Porsche 18. Trimmed scope per the approved cut list (~159 vs ~215–230 worldwide).
  Cupra Terramar (2024–) added at merge — mainstream MQB Evo SUV, fits the trimmed
  rule, chassis code KP verify-by-VIN. Bentley / Lamborghini / Bugatti excluded
  (donor notes only). Freebuff: add the `vw-vehicles-data.js` script tag to
  `index.html` (declares `window.VW_VEHICLES`, same pattern as the Toyota file);
  no VW parts pages exist yet — those come with Step 2.

## Changes in this push — scope trim (2026-12-03)

- **Main vehicle lists cut to cars people actually drive.** Ray approved the
  double-checked cut list (`vehicle-scope-cut-list.md` in the project
  workspace). Vehicles: 499 → 327 (Honda 183 → 115, Toyota 316 → 212).
  Parts: 8,226 → 7,497 (Honda 3,544 → 3,334, Toyota 4,682 → 4,163).
  CUT vehicles (Honda 28, Toyota 15) are gone from the vehicle files and
  their parts entries are deleted. DONOR ONLY vehicles (Honda 40, Toyota 89)
  are gone from the vehicle files but their names stay inside the parts
  entries of the popular cars they donate to. BORDERLINE vehicles (Honda 31,
  Toyota 34) stay in the main lists untouched.
- **Verified count correction — read this, the old estimate was wrong.**
  Verified bolt-on is 1,396, not ~1,479: 73 verified entries were donor-solo
  (their only vehicles were cut/donor-only cars — e.g. Torneo/Avancier/
  Inspire body panels, Alphard engines, Fortuner brake rotors, Altezza
  struts) and were deleted under Ray's rule, and 10 verified Lexus entries
  were flipped to uncertain when Celsior/Soarer donors were wired in (below).
  Swaps 240 → 232. The table above is the re-counted truth.
- **Celsior / Soarer donor links wired in.** Toyota Celsior UCF20 = Lexus
  LS400 2nd gen and UCF30 = LS430 3rd gen; Toyota Soarer Z40 = Lexus SC430
  2nd gen (identities verified from Wikipedia, JDM Buy Sell, Ate Up With
  Motor). 15 entries in `lexus-data.js` now list the Celsior/Soarer as
  donors; the 10 that were verified were flipped to uncertain because the
  donor fit itself was not verified by OEM part number (strut entries also
  note Celsior C-spec grades had air suspension, so strut fit varies by
  grade). The `SWP-WHL-5X120` warning entry was NOT given a Celsior donor —
  it is a NOT-BOLT-ON warning, not a fit.
- **Type R wheel entries untouched**, per Ray's standing decision: do NOT
  change WHEEL-FK8TR-20, WHEEL-FL5TR-19, or WHEEL-DE5TS-19 in
  `remaining-data.js`.
- **Known quirks from this trim:** `SWAP-ISUZU-PASS` in `pilot-data.js` now
  has an empty `fitsVehicles` (its 1st/2nd-gen Passport recipients were cut;
  the kept 3rd/4th-gen Passports remain as donors) — it may not display
  under Conversions until its recipients are re-pointed. `honda-master-list.md`
  and `toyota-master-list.md` in this folder still list the cut vehicles and
  are stale until updated. `platformSharedWith` in the vehicle files still
  names some cut/donor vehicles (descriptive field, not a fitment claim).
- **After this push, just re-deploy from this repo.** No `index.html`,
  `home.js`, `list.js`, page, or loader changes are needed for this push.
  Do not re-add deleted loader files.

## Changes in this push — full audit, two passes (2026-12-03)

- **All 15 data files re-pushed with audit corrections** (see
  `audit-full-2026-12-03.md` in this folder for the per-file, per-pass list).
  Pass 1 checked every checkable claim against public web sources and forums;
  Pass 2 re-verified every Pass 1 fix and flip from scratch and reverted the
  ones that did not survive. Headline numbers: 8,226 parts entries total
  (Honda 3,544 + Toyota 4,682), 1,479 verified bolt-on, 6,537 uncertain,
  240 swaps. The four Toyota files are now the POST-verification-pass-1
  versions again — Freebuff's rebuild had reverted them to the pre-pass
  versions (the 219 verified flips were missing from the live site, e.g. FJ
  Cruiser front rotor was back to the wrong 338mm). That revert is fixed by
  this push; the warning below is removed.
- **Vehicles:** `data.js` is now 183 entries — N-Van JJ1/JJ2 (2018+) and
  Vamos HM1/HM2 (1999–2018) added (they were already in the Kei parts file
  but missing from the vehicle list), and Inspire split into 6th gen
  (CV4/CV6, 2018–2023) + 7th gen (CY, 2023–2026). Accord 11th-gen
  `platformSharedWith` fixed to Inspire 7th gen.
- `list.js`: clicking a search result now works — part rows pre-rendered by an
  active search filter are bound like any other row (previously the click did
  nothing on all 13 family pages). Uncertain entries now show their donors
  under "Candidate donors — not confirmed" (side panel and inline detail),
  and part rows for uncertain entries carry an "unverified" tag.
- `home.js`: on narrow screens (<900px) tapping a generation row now navigates
  to that model's family parts page instead of opening an inline detail that
  went nowhere useful; wide screens still show the generation in the side
  panel. The `PAGES` map key `UX` is now quoted like every other key.
- `FREEBUFF.md` (this file): rewritten for the current `list.js` + `home.js`
  architecture and re-counted from the files in this folder after the audit.
  The old version described per-family loaders and `app.js`, which no longer
  exist.
- The two Toyota verification reports are now in this folder (see below),
  plus the full audit report `audit-full-2026-12-03.md`.

## Toyota safety-critical verification pass 1 (2026-12-02) — done, re-pushed in the 2026-12-03 audit push

- Brakes/Suspension/Wheels only, all 4 Toyota files. 219 entries flipped net to
  verified on 2+ independent public sources; ~104 corrected. In-scope uncertain
  466 → 303. Entry totals after the pass: Cars 493, SUVs 3,216, Trucks/Vans 468,
  Lexus 532 (4,709 total — Lexus grew by splits of wrong multi-generation
  groupings; Cars +1 from the GR Supra rotor split; Trucks +1 new Sienta wheel).
- Biggest corrections in this pass: FJ Cruiser front rotor is 319mm, not 338mm
  (338mm needs 4Runner calipers); RAV4 Prime brake pads are D1324, standard
  RAV4 XA50 pads are D2076 — never mix them; Grand Highlander and Century SUV
  are 5x120, not 5x114.3 (no 17in GH wheel, no 21in Century SUV wheel); LC200
  front rotor 340mm (2008–2015) / 354mm (2016–2021), not 338mm; GR Supra 2.0 =
  330mm front, 3.0 = 348mm front, bore 66.5mm (the old 340mm/60.1mm entry was
  split); Supra A80 Turbo front rotor is 323mm (315mm is the rear disc); TX/LM
  AH40 are 5x120/M14x1.5; CT200h is 5x100/54.1; LC500 front rotors are 400mm;
  LiteAce S400 is 5x114.3, not 4x100; 1st-gen Sienta is 4x100, not 5x100.
- Full report: `verification-toyota-safety-critical-2026-12-02.md` in this same
  folder (Lexus detail: `verification-lexus-safety-critical-2026-12-02.md`).
- Still uncertain after the pass (303 safety-critical entries, mostly
  Suspension — springs, links, LCAs, rear shocks — and lumped brake entries
  that need splitting). Disputes left open: Avanza W100 pattern, Sienta 3rd-gen
  wheel size, Coaster bore 106.1 vs 110.1mm, Avanza 3rd-gen pattern, Pixis
  4x100 vs 4x110, LS460 brake-size trim boundary, GX550/LX600 rear 335 vs 320mm.
- **Re-pushed in the 2026-12-03 audit push** (this push also carries the audit
  Pass 2 corrections on top: 2 reverts, 1 wording fix, 6 SUV flips reverted —
  see `audit-full-2026-12-03.md`). After this push, just re-deploy from this
  repo — no index.html / home.js / list.js changes are needed for that pass.

## Corrections already applied in earlier pushes (2026-12-02)

- `data.js`: Odyssey North America 5th gen (RL6) engine corrected J35Y6 → J35Y7.
  Note: the Honda vehicle list has 54 uncertain entries, not 55 — the old
  count included a header comment line.
- `accord-data.js`: updated 1,251 → 1,260 entries (Inspire 6th-gen split into
  6th/7th gen, CL1 platform error fixed in 13 entries, ATTS claim removed, RLX
  removed from the e-CVT entry). WHL-5X120-UB5 was flipped to uncertain in the
  double-check, then back to verified in verification pass 1 and re-verified
  in the 2026-12-03 audit (Pass 2, 5 sources): the whole TLX 2nd gen is 5x120,
  and base 2.0T studs are M14x1.5, not M12x1.5.
- New families added: Pilot/MDX/Odyssey, CR-V/HR-V/Element, Fit/Jazz, S2000/NSX, Kei.
- `brakes-data.js` and `remaining-data.js` unchanged in this push.

## Toyota Step 1 — vehicle list only (2026-12-02)

- `toyota-vehicles-data.js` — array `TOYOTA_VEHICLES`, 316 entries (269 Toyota +
  47 Lexus), 129 nameplates (111 Toyota, 18 Lexus), 85 uncertain. Scope:
  1990–2026, worldwide, Toyota + Lexus, no pure EVs. Hybrids / plug-in hybrids
  with a petrol engine are included.
- **Vehicle list only — no parts fitment yet.** This file lists vehicles, not
  parts. Do not show parts interchange from it. Load it alongside
  `data.js` / `HONDA_VEHICLES` (the Honda vehicle list) when the site needs a
  Toyota/Lexus vehicle picker; Toyota parts files come later.
- Master research list: `toyota-master-list.md` in this same folder.
- Rules that carry over: **Toyota and Lexus stay strictly separate** (same as
  Honda/Acura — cross-references only, never merged). **Scion is listed under
  Toyota**, never as a separate make. **No pure EVs.** Uncertain entries
  (`uncertain: true`, 85 of them) must be verified by VIN before publishing
  any fitment — same rule as Honda rule 2 above.

## Toyota Step 2 — parts for all Toyota + Lexus models (2026-12-02)

- `toyota-cars-data.js` — array `TOYOTA_CARS_PARTS`, 493 entries (106 verified,
  367 uncertain, 22 swaps). Cars, hatchbacks, coupes, sports cars, kei cars.
  Page: `toyota-cars.html` + shared `list.js`.
- `toyota-suvs-data.js` — array `TOYOTA_SUVS_PARTS`, 3,184 entries (91 verified,
  3,093 uncertain, 26 swaps). SUVs & crossovers. Page: `toyota-suvs.html` +
  shared `list.js`. (32 bogus diesel-particulate-filter entries deleted in the
  2026-12-03 audit — the DPF template had been applied to petrol/hybrid-only
  models.)
- `toyota-trucks-vans-data.js` — array `TOYOTA_TRUCKS_VANS_PARTS`, 468 entries
  (78 verified, 374 uncertain, 16 swaps). Trucks, vans & MPVs. Page:
  `toyota-trucks-vans.html` + shared `list.js`.
- `lexus-data.js` — array `LEXUS_PARTS`, 537 entries (151 verified, 368 uncertain,
  18 swaps). Lexus only, labelled Lexus throughout. Page: `lexus.html` +
  shared `list.js`.
- **Safety-critical traps in these files (do not "fix" them away):** GR Supra is
  5x112 / 66.6mm (BMW pattern); LC100/LC200 + Sequoia XK60 are 5x150, not
  6x139.7; Tundra pattern changed twice (6x139.7 → 5x150 → 6x139.7, bores
  differ); Hiace H300 is 6x130; LS went 5x114.3 → 5x120 at the 2007 LS 460;
  LX pattern is not constant (6x139.7 → 5x150 → 6x139.7); 86/GR86 bore is
  56.1mm. Avanza 3rd-gen pattern is 5x100 / 54.1mm — RESOLVED 2026-12-05
   (see WHL-5X100-AVANZA-3G). Most brake rotor diameters are deliberately unstated ("measure
  the rotor") — a verification pass is still needed; do not guess them.
  (That verification pass is the one described above — done, and re-pushed
  in the 2026-12-03 audit push.)

## Still to do on the Freebuff side

- After this push, re-deploy from this repo so the live site picks up the fixed
  `list.js` / `home.js` and this rewritten `FREEBUFF.md`. Then run the search
  test in `freebuff-search-test-plan-2026-12-02.md` (in the project workspace):
  1999 Civic Si front brakes → 262mm rotor; 2017 Civic Type R FK8 wheel →
  5x120 only; 2004 Acura TSX K24A2 → TSX + Euro Accord CL9, never the US Accord.
  The live-site search test has not been reported yet — run it and confirm.
- The full audit report (`audit-full-2026-12-03.md`) lists what is still
  uncertain or unfixable per file: 5,897 uncertain entries remain after the
  2026-12-03 scope trim (was 6,537 before the trim), 47 Honda
  vehicles still have zero parts coverage (Stepwgn, Stream, Insight, CR-Z,
  Brio/Amaze, WR-V/BR-V, RDX 3rd gen, ZDX 1st gen and others — needs a new
  parts slice or an explicit out-of-scope decision), and 217 Toyota
  safety-critical entries are still uncertain after verification pass 2 (mostly
  suspension and the KYB strut pool).

## Redesign — new layout (2026-12-03, Ray approved)

Ray approved a redesigned homepage layout. The working prototype is in this
folder: `redesign-prototype.html` (open it in a browser and use it), and the
full instructions are in `REDESIGN-HANDOFF.md` — read that file before
rebuilding anything.

Short version: the homepage becomes a 3-step finder — 1) pick your car (make /
model / generation + a spec plate with bolt pattern, bore, studs, rotor size),
2) pick the part from big category tiles, 3) donor cards with "Verified
bolt-on" (green) or "Check first" (amber) badges, swaps in their own separate
section. Make picker shows the top 8 first with a "See all 41 makes" expander
and a filter box; makes with no data yet show a clean coming-soon placeholder
and never break the finder. Dark garage look, orange accent, big tap targets,
phone first.

**Layout change only.** Do not touch any `*-data.js` file. The live finder
must read from the real data files in this folder (see the table above), NOT
from the prototype's embedded sample data. The must-not-break rules in
`REDESIGN-HANDOFF.md` §8 still apply — especially: search results must be
live working buttons, uncertain is never shown as confirmed, swaps are never
shown as bolt-on, Honda/Acura and Toyota/Lexus stay separate, bolt patterns
never mix, and the Type R wheel entries stay as-is.

After rebuilding the homepage: re-deploy, then run the 5 search tests in
`freebuff-search-test-plan-2026-12-02.md` on the live site.

## Header + menu — new design (2026-12-04, Ray approved)

Ray approved a header and hamburger-menu addition to the redesign. The working prototype is in this folder: `header-menu-prototype.html` (open it in a browser and use it), and the full instructions are in `REDESIGN-HANDOFF.md` ("Header + menu handoff (2026-12-04)") — read that section before building anything.

Short version: a sticky header on every page — hamburger button top-left, main INTERCHANGE logo bigger and centred, logo taps back to the main finder page. The hamburger opens a slide-in menu with three entries, each its own page: Browse Categories, Junkyard Favorites, Site Roadmap. The main finder page from Step 1 down is UNCHANGED from the approved 2026-12-03 redesign. The Browse by make / roadmap tiles / Junkyard favourites sections come OFF the bottom of the main page — they live in the menu only. The "How to read a result" legend stays under the finder. Roadmap counts come from the live data (the prototype shows 5,603 verified; the live figure is now 5,605) — never ship a stale count.

**Layout change only.** Do not touch any `*-data.js` file. The live header/menu/finder must read from the real data files in this folder, NOT from the prototype's embedded sample data. Keep the window-export fix working (commit 433d463a — the 7 parts files that hand their data to `window`). The must-not-break rules in `REDESIGN-HANDOFF.md` §8 still apply.

After building: re-deploy, then check on a phone — pinned header, drawer opens, all three menu pages work, logo returns home from every page, main page bottom is clean, and a Jeep/Ram search works end to end.

## Pre-launch fix list (2026-12-04)

Ray is holding the launch-post link until the site is solid — no false information, no buttons that don't work. The pre-launch data audit (69 errors fixed, all in verified entries; 10 of 12 open disputes resolved) and the live-site check are both done. The full fix list for Freebuff is in this folder: `prelaunch-freebuff-fix-list-2026-12-04.md` — read it and apply sections 1–5, then re-deploy.

- **BLOCKER — search matches part text, not the make name.** Searching "Ram" lands on a 2021–2026 Honda Civic; "Ford" lands on a VW Amarok. When the query matches a make name, rank that make's cars first — a make-name query must never land on another make's car. (Search code in `home.js` / `list.js`.) Must be fixed before launch.
- **Two "Popular pulls" buttons land on 0-donor results.** "FJ Cruiser front rotor" is CORRECT data (338mm rotor needs 4Runner calipers — no rotor-only donor exists). Do NOT add a false donor. "Accord wheels" is a real data gap (Accord wheel entries have no donors yet — donors must be verified one by one, never invented). Fix now: swap both buttons for parts that have donors. Also change the search-box placeholder example "FJ Cruiser rotor" — it leads to the same 0-donor result.
- **One label for unverified entries.** The finder says "CHECK FIRST", list pages say "UNVERIFIED" for the same entries. Use one label everywhere — suggested: "CHECK FIRST".
- **Roadmap wording vs the finder.** The Roadmap says swaps are "documented in their own guide, not mixed into the finder", but finder results show a "SWAP — NOT BOLT-ON" section. Either link the swaps guide from the Roadmap or reword the line.
- **Small stuff:** Ford dropdown lists both "Escape" and "Escape / Kuga" (confirm or merge); "Check by VIN" placeholders on spec plates; confirm the stray "Browse all makes" link is gone.
- Data fixes in this push (69 errors): Honda 4, Toyota/Lexus 36, Ford 10, GM 19 (incl. Saturn Ion base 4-lug front rotor 256mm, not 296mm — Ray's own 2005 Ion 2). Disputes resolved: DE5 hub split (FL5/DE5 44200-T60-A01, FK8 44200-TGH-A11), Sienta 3G 5x100, Hilux 60.1mm, GX/LX rear 335mm, Touareg R50/W12 368mm, Q7 4M rear split, Cube Z12 (not Z11), 4G61/4G67 attribution, Eclipse 2G base 5x114.3. The three Type R wheel entries (`WHEEL-FK8TR-20`, `WHEEL-FL5TR-19`, `WHEEL-DE5TS-19`) are UNTOUCHED per Ray.
- Counts after this push: 19,537 entries / 5,631 verified / 13,475 bolt-on uncertain / 431 swaps. Files changed: 22 data files + this file + `prelaunch-freebuff-fix-list-2026-12-04.md` (new).
- Freebuff: apply the site-code fixes in the fix list, then re-deploy so the live site picks up the new data and the fixes. No index/home/list changes from Muse in this push.

## Changes in this push — Mitsubishi + Pixis to picker, Avanza/Coaster resolved (2026-12-05)

Ray approved adding the two scope items "as long as they have parts" — both have parts, so both went in. The two open wheel disputes from the pre-launch audit are resolved in the same push.

- **Mitsubishi to the picker (3 generations, all with parts):** Mirage 3rd gen (C50) 1988–1992, Lancer 3rd gen (C58A/C68A) 1989–1992, Galant 6th gen (E35A) 1989–1992 — added to `mitsubishi-vehicles-data.js` + `mitsubishi-master-list.md` (41 → 44 vehicles). This un-dormants the corrected 4G61/4G67 engine entries in `mitsubishi-parts-data.js` (their fits now resolve; 0 unresolved fits in the file). Master-list Lancer CB/CD + Mirage CA rows corrected (4G61/4G67 removed — the 1.6/1.8 there are 4G92/4G93 per the 2026-12-04 audit). Lancer ordinal follows the file's Mirage-based numbering (CB/CD = 4th gen), so C58A/C68A = 3rd gen — Wikipedia's Lancer article counts the same car 5th gen; use chassis codes, not the ordinal.
- **Toyota Pixis to the picker (2 generations, both with parts):** Pixis Truck 1st gen (S201/S211) 2011–2014 + Pixis Van 1st gen (S321/S331) 2011–2021 — added to `toyota-vehicles-data.js` + `toyota-master-list.md` (212 → 214 vehicles). New verified wheel `WHL-4X100-PIXIS` (12x4 steel, 4x100/54.1mm, M12x1.5, ET40) in `toyota-trucks-vans-data.js`, no donor (the only other Toyota 4x100/54.1 wheel, Sienta 1st gen, is a different size/offset). Pixis Truck 2nd gen (S500) and Pixis Van 2nd gen (S700) NOT added — out of scope for this push (S700 wheel spec unconfirmed).
- **Correction in the same files:** Pixis Truck 1st-gen auto is a 3-speed (3AT), not 4AT — fixed in the vehicle entry, the master list, and `4AT-KEI-SMALL` (Truck removed from its fits, entry renamed "Pixis Van / Probox / Sienta"). Van stays 4AT.
- **Avanza W100 RESOLVED — 5x100 / 54.1mm, M12x1.5, ET45, whole 2021–2026 run:** `WHL-5X114-AVANZA-3G` renamed `WHL-5X100-AVANZA-3G`, flipped to verified. Sources: AvtoReference, FitmentX, size-tire.com + Veloz twin cross-check. The 5x114.3/60.1 claim was a single self-contradictory TireWheelGuide page — rejected, do not re-add. 4x114.3 aggregator rows are the Gen II facelift, not the W100. `FRONT-DISC-AVANZA-3G` note updated (stays uncertain — rotor diameters per generation still unverified).
- **Coaster RESOLVED — 5x203.2 / 146mm bore, both generations, no split:** two new verified wheels in `toyota-trucks-vans-data.js` — `WHL-5X203-COASTER-175` (17.5x6.0, 4th gen XZB60/GDB60) + `WHL-5X203-COASTER-16` (5.5x16, 3rd gen BB40/HZB50). The 6x139.7/110.1 claim is rejected (its sources cite fabricated chassis codes). Wheel-nut thread size NOT established — do not state one. Dyna is a likely donor but needs a second source — not listed. **Coaster itself stays donor-only** (not promoted to the picker — Ray's 2026-12-03 trim decision; the two wheel entries are in the parts file but not finder-reachable until/unless he approves promoting it).
- Counts after this push: 19,540 entries / 5,635 verified / 13,474 bolt-on uncertain / 431 swaps / 1,531 vehicles. Files changed: 6 data files + this file (7 paths).
- Freebuff: re-deploy only — no index/home/list changes from Muse in this push. The two new Pixis/Mitsubishi vehicles should appear in the picker; the Avanza and Coaster wheel entries show their resolved specs.

## Specs enrichment pilot — vehicle specs for the adaptive spec plate (2026-12-05)

Ray approved adding full spec data to all 1,531 vehicles so the step-1 spec plate can show real numbers for every system (engine hp/torque/displacement, transmission, suspension/ride height, wheels, brakes). This push is the PILOT: 16 vehicles, schema defined, method proven. Full report: `specs-pilot-report-2026-12-05.md`.

- **Schema:** one new optional `specs` object per vehicle entry (see `specs-schema-2026-12-05.md` in the workspace). All existing fields untouched — the loader needs zero changes; unknown fields are ignored. Nothing invented: unverifiable specs are omitted, disputes flagged `uncertain: true`.
- **Delta slice (4 vehicles):** Saturn Ion 1st gen (24 engine rows with per-year splits), Chevrolet Cobalt 1st gen, Chevrolet HHR 1st gen, Pontiac G5 — 24 engine rows, 13 transmission rows. Rear drum 230mm verified for Ion/Cobalt/G5 (closes the "diameter not confirmed" gap in BRK-R-ION-1ST-GEN, BRK-R-COBALT-1ST-GEN, BRK-R-G5-1ST-GEN-DELTA — parts-file note updates still to do). Ion ride height left unlisted (sources conflict).
- **Honda slice (12 vehicles):** Civic 4th–11th gen + Acura Integra 2nd–5th gen — 77 engine rows (57 fully verified, 8 flagged uncertain, 12 torque-unlisted, D17A7 hp+torque unlisted). Ride height verified only 4th/5th/6th gen + 9th-gen hatch; rest unlisted, never invented.
- **This push ALSO restores verified 2026-12-03 vehicle-spec corrections the repo lost to a Freebuff sync** (same class of restore as chunk C did for data.js/toyota/mitsubishi/nissan): in `saturn-vehicles-data.js` (Aura + Sky end years 2009 → 2010), `gm-vehicles-data.js` (Cavalier/Corsica/Beretta pre-1990 engine removals, Camaro/Corvette/Malibu/Traverse/Colorado/Blazer/Envision/Envista/Skylark/LaCrosse corrections), `pontiac-vehicles-data.js` (Montana SV6 market-split verification). No Freebuff content is overwritten — the repo copies were the older pre-verification versions; verified against HEAD `99ca977f` before staging.
- **Follow-up needed on the Freebuff side:** the spec plate does not read the new `specs` field yet — it still reads chassis/engines/years + regex from part names/notes. A small plate update is needed to consume `specs` (Muse will hand over the field names). Until then the plate keeps working as today.
- Counts after this push: unchanged — 19,540 entries / 5,635 verified / 13,474 bolt-on uncertain / 431 swaps / 1,531 vehicles (no parts entries added or removed; vehicle counts unchanged). Files changed: 4 vehicle files + this file + pilot report (6 paths).
- Freebuff: re-deploy only — no index/home/list changes from Muse in this push.

## Specs enrichment slice 1 (2026-12-05)

- **What changed:** all 86 remaining Honda/Acura vehicles now carry `specs` (265 engine rows: 216 verified, 49 flagged uncertain) — Honda/Acura is now fully specced (98 entries, 342 engine rows total). In the same push: rear drum 230mm flipped verified on BRK-R-ION-1ST-GEN, BRK-R-COBALT-1ST-GEN, BRK-R-G5-1ST-GEN-DELTA; Cobalt SS Turbo Brembo brake split 315/292mm verified (HHR SS front 315mm verified, HHR SS Brembo rear stays unlisted); Acty 3rd gen gains truck 3AT, Acty 4th gen 4AT -> 3AT.
- **Counts after this push:** unchanged — 19,540 entries / 5,635 verified / 1,531 vehicles (no parts entries added or removed). Files changed: data.js + 2 parts files + this file + slice-1 report (5 paths).
- **Follow-ups recorded in the slice-1 report, NOT changed here:** MDX 3rd-gen 5x114.3/5x120 split needs parts-file entries; Legend rear rotor 282mm has no entry yet; smaller notes (5th-gen Accord V6 wheels, rear drum 220mm CG/CM/CB/CD, N-Box disc, Acty/Vamos transmission entry).
- Freebuff: re-deploy only — no index/home/list changes from Muse in this push. (The live site's spec plate still needs the update to consume `specs` — that's in the held site-update package, not this push.)

## Specs enrichment slice 2 (2026-12-05)

- **What changed:** all 214 Toyota/Lexus vehicles now carry `specs` (674 engine rows: 462 verified, 212 uncertain) — Toyota/Lexus is now fully specced, the largest single slice. Hybrid hp normalized to the pilot convention (combined system output) across all 8 research groups; 40 rows changed at apply time. No parts entries touched; no vehicle-entry fields changed.
- **Counts after this push:** unchanged — 19,540 entries / 5,635 verified / 1,531 vehicles (no parts entries added or removed). Files changed: toyota-vehicles-data.js + this file + slice-2 report (3 paths).
- **Headline findings:** LX 600 is 6x139.7, not 5x120; 4Runner 6th-gen hub change (bore 95.1/studs M14x1.5 — 5th-gen wheels do NOT fit); GR Supra A90 wheel + 86/GR86 stud contradictions in the parts file; Crown S180/S200 entry errors (nonexistent 3MZ-FE, 3GR-FXE typo).
- **Follow-ups recorded in the slice-2 report, NOT changed here:** 18 items — entry corrections (Crown S180/S200, LC300 6AT, NX/GX/RX/LM, Noah/Veloz/Mark X, Agya WA-VE, GS/ES/LS gaps) + parts-file corrections (A90/86 wheels, T230 brakes, 4Runner N380 wheel entry, Grand Highlander/Hiace brakes, etc.).
- Freebuff: re-deploy only — no index/home/list changes from Muse in this push. (The live site's spec plate still needs the update to consume `specs` — that's in the held site-update package, not this push.)

## Specs enrichment slice 3 (2026-12-05)

- **What changed:** all 250 remaining GM vehicles now carry `specs` (954 engine rows: 780 verified, 174 uncertain; 511 transmission rows applied) — GM is now fully specced (254 entries incl. the 4 pilot vehicles, 978 engine rows total). No parts entries touched; no vehicle-entry fields changed except the one restore noted below.
- **Counts after this push:** unchanged — 19,540 entries / 5,635 verified / 13,474 uncertain / 431 swaps / 1,531 vehicles (no parts entries added or removed). Files changed: 5 vehicle files + this file + slice-3 report (7 paths).
- **Headline findings:** Vue 2nd-gen front brakes are 296mm, not F321 (parts-file correction owed); Milan Hybrid is 191 hp system output, not 155; DTS front rotor is 323/330mm, not 303mm; Silverado HD 2011–13 wheels are 8x180/124.1; Torrent is 5x115, not 6x115; Vue is 5x115/70.3, not 5x114.3/67.1; HO Quad 4 code is LG0, 2260cc.
- **This push ALSO restores a verified 2026-12-03 vehicle-spec correction the repo lost** (same class of restore as the pilot and chunk C): in `oldsmobile-vehicles-data.js`, Bravada 1st gen chassis code GMT330 (the repo copy still said GMT325) plus the verification header comment. No Freebuff content is overwritten — the repo copy was the older pre-verification version; verified against HEAD `5524e5de` before staging.
- **Follow-ups recorded in the slice-3 report, NOT changed here:** entry corrections (G6 F40 6MT, L-Series AF33 5AT, Vue Green Line, Escalade 2015 6L80, Catera 4AT, Express/Savana 2.8 Duramax + 6.6 gas + 8.1, etc.) + parts-file corrections (Vue brakes, Silverado HD pattern, Sierra rear brakes, DTS rotor, Mountaineer bore conflict).
- Freebuff: re-deploy only — no index/home/list changes from Muse in this push. (The live site's spec plate still needs the update to consume `specs` — that's in the held site-update package, not this push.)

## Specs enrichment slice 4 (2026-12-05)

- **What changed:** all 125 Ford + Lincoln vehicles now carry `specs` (716 engine rows: 634 verified, 82 uncertain; 263 transmission rows applied) — Ford + Lincoln are now fully specced. This push ALSO restores verified 2026-12-03 vehicle corrections the repo lost (same class as the slice-3 Bravada restore): chassis codes incl. Fiesta BE13/BE91/B256, Ka BE146, Puma ECT, Escort CE14, Taurus DN5/DN101, Mustang Fox, Bronco U15, E-Series VN127, Transit VE6/VE83/V184/V185/V347/V348, Aerostar VN1, Continental FN9, Navigator UN173/U228/U326/U554; F-150 9th-gen years corrected to 1992–1996, Ranger 2.0 Lima removed, Transit Mk4 2.0 TDCi removed. No parts entries touched; no Freebuff content overwritten.
- **Counts after this push:** unchanged — 19,540 entries / 5,635 verified / 13,474 uncertain / 431 swaps / 1,531 vehicles (no parts entries added or removed). Files changed: 1 vehicle file + this file + slice-4 report (3 paths).
- **Headline findings:** F-150 8th-gen brakes now established — 298mm front / 280mm rear drums (parts entries can flip verified); Fox Mustang 1990–93 wrongly lists "2.3 Turbo" + "3.8 V6" (never offered then); Transit Mk7 "2.0 EcoBoost" doesn't exist; EcoSport "1.5 EcoBoost" unverifiable in any market; F-150 8th/9th gen wrongly list 7.5 V8 + 7.3 Diesel; MKT "3.5 V6" never existed (NA engine is the 3.7); Aerostar rears are drums throughout (parts file says discs); new brake sizes confirmed for C-Max 1st 278mm, Galaxy 1st 288mm, B-Max 278mm + 229mm drums, S650 320/352/390mm, Corsair 308/302mm, Mark VII 277mm.
- **Follow-ups recorded in the slice-4 report, NOT changed here:** wrong gearbox labels (Fiesta Mk6 6AT, Escort EU 4AT, C-Max 2nd-gen hybrid 6AT, MKZ 6AT), wrong/missing engines, omitted gearboxes (mostly eCVTs on hybrids), parts-file brake flips/corrections (F-150 8th gen, C-Max 1st, Galaxy 1st, B-Max, S650, Corsair, Mark VII, Aerostar).
- Freebuff: re-deploy only — no index/home/list changes from Muse in this push. (The live site's spec plate still needs the update to consume `specs` — that's in the held site-update package, not this push.)

## Specs enrichment slice 5 (2026-12-06)

- **What changed:** all 159 VW Group vehicles now carry `specs` (1,919 engine rows: 1,647 verified, 272 uncertain; 444 transmission rows applied) — VW Group is now fully specced. This push ALSO restores verified 2026-12-03 vehicle corrections the repo lost (same class as the slice-3 Bravada and slice-4 Ford restores): the remote file was the older pre-verification version (24 uncertain vs 6 locally). Restored: Passat B9 Typ CJ (not 3J), Beetle factory code 5C, T-Roc A11/D11, Taos CL, Kodiaq NS7/PS7, Terramar KP VIN-verified, Panamera 972/976, Polo/Golf/Jetta engine lists verified, Amarok 2H + Ford V6 origin, A6/A7/Q3 PHEV corrections. No parts entries touched; no Freebuff content overwritten.
- **Counts after this push:** unchanged — 19,540 entries / 5,635 verified / 13,474 uncertain / 431 swaps / 1,531 vehicles (no parts entries added or removed). Files changed: 1 vehicle file + this file + slice-5 report (3 paths).
- **Headline findings:** Golf Mk4 "2.0 TDI" doesn't exist (arrived with Mk5); Macan entry labels wrong (95B.1 S is supercharged, not turbo); Touareg 7L 3.0 TDI split per VW Newsroom; Q7 4M 55 TFSI is 500 Nm (Wikipedia wrong); New Beetle 2.0 ABA torque 165 Nm (Wikipedia unit error); Passat B9 340mm front brakes confirmed; 9YA Cayenne S rear brakes 330mm, not 365mm; Octavia 4 "1.6 TDI" doesn't exist; A5 B10 bore is 66.6mm.
- **Follow-ups recorded in the slice-5 report, NOT changed here:** wrong engines/gearboxes listed (Golf Mk4 2.0 TDI, Jetta Mk2 4AT, Passat B5 CVT, Octavia 4 1.6 TDI, Roomster 6MT), missing engines/gearboxes (42 dropped transmission rows incl. DQ400e PHEV gearboxes), parts-file flags (BRK-DISC-R-330-S4 name/fitment mismatch, A5 B10 wheel entry missing, 972 brakes, Cupra Ateca brakes, Passat B8 340mm unconfirmed).
- Freebuff: re-deploy only — no index/home/list changes from Muse in this push. (The live site's spec plate still needs the update to consume `specs` — that's in the held site-update package, not this push.)

## Specs enrichment slice 6 (2026-12-06)

- **What changed:** all 130 Hyundai + Kia + Genesis vehicles now carry `specs` (632 engine rows: 356 verified, 276 uncertain; 284 transmission rows applied) — Hyundai Motor Group is now fully specced. No parts entries touched; no vehicle-entry fields changed. (Remote base matched the local base exactly — no lost corrections to restore in this slice.)
- **Counts after this push:** unchanged — 19,540 entries / 5,635 verified / 13,474 uncertain / 431 swaps / 1,531 vehicles (no parts entries added or removed). Files changed: 1 vehicle file + this file + slice-6 report (3 paths).
- **Headline findings:** uncertain share is high (44%) — mostly Korean vs export PS/SAE rating splits, flagged per schema not papered over; Sportage/Sorento hybrid system torque 350 Nm; Elantra CN7 hybrid 139 hp vs 157 PS; Palisade 3.5 V6 277 PS vs 274 hp; G90 front brakes unresolved (345 vs 360 / 360 vs 375 — omitted); Matrix "1.6 CRDi" never existed; Creta GS "1.4" petrol has no real engine; Terracan "2.5 CRDi" is TCI not CRDi.
- **Follow-ups recorded in the slice-6 report, NOT changed here:** ~100 entry corrections; schema gap — the `fuel` enum has no LPG value (K8 3.5 LPi recorded as petrol with a note; same class as the CNG gap in slice 5).
- Freebuff: re-deploy only — no index/home/list changes from Muse in this push. (The live site's spec plate still needs the update to consume `specs` — that's in the held site-update package, not this push.)

## Specs enrichment slice 7 (2026-12-06)

- **What changed:** all 234 popular-extras vehicles now carry `specs` (581 engine rows: 296 verified, 285 uncertain; 453 transmission rows applied) — Nissan (72), Infiniti (25), Mazda (50), Subaru (43) and Mitsubishi (44) are now fully specced. This push ALSO restores verified 2026-12-03 vehicle corrections the repo lost (same class as the slice-3/4/5 restores): Infiniti QX50/QX55 P71A end years corrected to 2025; Mazda CX-50 chassis code VA, CX-60/CX-90 3.3 engine codes H3T/T3-VPTS (not T3/Y3), 929 1st-gen Sentia HD (not 2nd-gen HE); Subaru Outback BU chassis code + FA24F engine, Forester SL 1.8 CB18 engine. Nissan and Mitsubishi files matched the remote base exactly — nothing to restore there. No parts entries touched; no Freebuff content overwritten.
- **Counts after this push:** unchanged — 19,540 entries / 5,635 verified / 13,474 uncertain / 431 swaps / 1,531 vehicles (no parts entries added or removed). Files changed: 5 vehicle files + this file + slice-7 report (7 paths).
- **Headline findings:** VQ35DE tunes span 240–300 hp across cars (per-vehicle rows); QX56 JA60 hp 305/315/320 unresolved; Mazda 58/80 car engine rows uncertain (US/EU/JP rating splits, flagged not papered over); ND hub bore resolved 54.1 mm; RX-8 brakes resolved (303/323 mm front); Subaru EJ20G/K/207 span 220–280 PS under one code, STI GD 5x100 vs 5x114.3 split, BH/SF/SJ/SK/BS brake sizes dispute the parts file (catalogue figures used, flagged); Mitsubishi Evo torque ladder verified (IV 353 → IX 400 Nm), 4N16 three tunes confirmed, 4G61/4G67 attribution honoured.
- **Follow-ups recorded in the slice-7 report, NOT changed here:** entry/part corrections across all five makes (wrong engine labels incl. Qashqai J11 HR12DDT, Tribute CD "A25A-FXS", BT-50 "Y4AT", Premacy CW diesel "RF", CX-30 "P5"; missing engines/gearboxes incl. Outlander PHEV, QX60 VQ35DD, Lancer TC-SST; 8 dropped transmission rows).
- Freebuff: re-deploy only — no index/home/list changes from Muse in this push. (The live site's spec plate still needs the update to consume `specs` — that's in the held site-update package, not this push.)

## Specs enrichment slice 8 (2026-12-06)

- **What changed:** all 219 Stellantis vehicles now carry `specs` (974 engine rows: 749 verified, 225 uncertain; 541 transmission rows applied) — Stellantis is now fully specced. This push ALSO restores verified 2026-12-03 vehicle corrections the repo lost (same class as the slice-3/4/5/7 restores): chassis codes incl. Compass MP, Ram DJ/D2, ProMaster X290, Peugeot S1/M24/T1/A7/D60/D70/D2/P64/M49/M59 — the remote file was the older pre-verification version (22 uncertain vs 1 locally, same 219 entries). No parts entries touched; no Freebuff content overwritten.
- **Counts after this push:** unchanged — 19,540 entries / 5,635 verified / 13,474 uncertain / 431 swaps / 1,531 vehicles (no parts entries added or removed). Files changed: 1 vehicle file + this file + slice-8 report (3 paths).
- **Headline findings:** TRX 702 hp confirmed; 3.6 Pentastar tunes span 283–305 hp across cars (per-vehicle rows); DS 4 wheel PCD 4x108 vs 5x108 (facelift change); HYbrid4 combined torque 500 vs 450 Nm; Xantia 2.1 TD torque 235/250/255 Nm; Levante Trofeo V8 580 PS (EU) vs 590 hp SAE (NA); six new brake sizes found (WJ rear 305, WK rear 320, Ram BR/HD rear drums, Dakota 1st-gen front 289, Dakota 2nd-gen rear drum 279) — live only in the patch for now.
- **Follow-ups recorded in the slice-8 report, NOT changed here:** entry corrections incl. Wagoneer "3.6 Pentastar" never offered, WL missing 2.0 Hurricane, 300M "2.7 V6" never existed, 200 UF yearEnd 2017 wrong, Stilo bogus "1.4", Zafira C "2.0 Turbo" never existed; 16 dropped transmission rows (gearboxes the entries omit); schema gap — the `fuel` enum has no LPG/CNG value (Ram HD CNG, Ypsilon LPG/CNG, Multipla CNG, Mokka LPG, Combo CNG recorded as petrol with notes).
- Freebuff: re-deploy only — no index/home/list changes from Muse in this push. (The adaptive spec plate was already applied by Freebuff's site-update commits on 2026-12-06; this push only adds the Stellantis spec data for it to read.)

## Specs enrichment slice 9 (2026-12-06)

- **What changed:** all 38 Vauxhall vehicles now carry `specs` (202 engine rows: 172 verified, 30 uncertain; 100 transmission rows applied) — Vauxhall is now fully specced. This push ALSO restores verified vehicle corrections the repo lost (same class as the slice-3 Bravada and slice-4/5/7/8 restores): Grandland 1st gen chassis codes A18/P1UO (remote wrongly said "X" — that was the name suffix, not a code), Grandland 2nd gen chassis OV64, Calibra chassis C89. No parts entries touched; no Freebuff content overwritten.
- **Counts after this push:** unchanged — 19,540 entries / 5,635 verified / 13,474 uncertain / 431 swaps / 1,531 vehicles (no parts entries added or removed). Files changed: 1 vehicle file + this file + slice-9 report (3 paths).
- **Headline findings:** Insignia B wheels are 5x115/70.3mm, NOT 5x120/67.1mm as the parts file says "verified" — flagged as a parts-file correction, NOT changed here; Grandland 1 brakes verified 304/268mm; Grandland 2 PHEV uses a 7-speed e-DCT (entry "8AT" is wrong); Astra L PHEV has three system outputs by year/trim (180/195/225 PS); Cavalier Turbo gearbox is the F28 6-speed.
- **Follow-ups recorded in the slice-9 report, NOT changed here:** entry corrections (missing engines/gearboxes incl. Astra H 1.6 Turbo, Astra K 1.4T CVT, Astra L e-DCT7, Corsa D 1.4 Turbo, Corsa E VXR 1.6, Meriva A VXR 1.6T, Grandland 1 1.6 Diesel + 1.2 Hybrid; "OPC" notes where UK cars were GSi/VXR); parts-file correction WHL-ALLOY-5X120-INSIGNIA-B; schema gap — the `fuel` enum has no LPG/CNG value (same gap as slices 5, 6 and 8).
- Freebuff: re-deploy only — no index/home/list changes from Muse in this push. (The adaptive spec plate was already applied by Freebuff's site-update commits on 2026-12-06; the spec data refreshes through the data files.)

## Specs enrichment slice 10 (2026-12-06)

- **What changed:** all 60 BYD / SAIC / Geely vehicles now carry `specs` (149 engine rows: 110 verified, 39 uncertain; 127 transmission rows applied) — BYD, SAIC and Geely are now fully specced, and the specs rollout is COMPLETE: all 1,531 vehicles specced (7,167 engine rows: 5,511 verified, 1,656 uncertain; 3,379 transmission rows). This push ALSO restores verified 2026-12-03 vehicle corrections the repo lost (same class as slices 3/4/5/7/8/9): chassis codes incl. Qin Pro HA5H, Qin L HA3H, Song Pro SA2, Song Plus SA3, Tang ST, Seal HX, Emgrand FE-3, Borui GC9, Boyue NL-3/NL-3B, Xingyue FY11, Xingyue L KX11, Haoyue VX11, Lynk 06 BX11, Lynk 09 EX11, Lynk 08 DX11 (remote wrongly says CX21); G6 end year 2018 with 2.4 removed, Borui 2.0 removed, Haoyue 2.0T removed + end year 2025, Tang DM-i engine BYD476ZQC (remote typo BYD486ZQC). No parts entries touched; no Freebuff content overwritten.
- **Counts after this push:** unchanged — 19,540 entries / 5,635 verified / 13,474 uncertain / 431 swaps / 1,531 vehicles (no parts entries added or removed). Files changed: 1 vehicle file + this file + slice-10 report (3 paths).
- **Headline findings:** thinnest documentation of any slice — brakes verified on only 9/60 cars, ride height on 26/60; Qin DM system 299 hp/440 Nm vs 295/479; Xingyue L 2.0T HEV doesn't exist (real hybrid is 1.5T, 245 PS/540 Nm); MG5 1.5T torque 250 vs 275 Nm; D5X system output by analogy — uncertain.
- **Follow-ups recorded in the slice-10 report, NOT changed here:** 34 entry corrections (missing engines/gearboxes, wrong codes); schema gap — the `fuel` enum has no LPG/CNG value (recorded as petrol with notes, same as slices 5/6/8/9).
- Freebuff: re-deploy only — no index/home/list changes from Muse in this push. The spec plate already consumes `specs` (applied by the site update on 2026-12-06); a final data refresh after this push picks up the last 60 cars' specs.

## Fixes pass (2026-12-06) — verified corrections from the specs rollout

Ray approved "do everything that needs fixed". 805 changes across 44 data
files (local commits `03540c5` + `6545f79` + report `20f5930`), all from the
flagged-correction lists in the pilot + specs slices 1–10 reports. Full
report: `fixes-report-2026-12-06.md` in this same folder.

- **Insignia B wheel (safety-critical):** `WHL-ALLOY-5X120-INSIGNIA-B` was
  Insignia A data — corrected to `WHL-ALLOY-5X115-INSIGNIA-B` (5x115/70.3mm/
  M12x1.5, uncertain; GSi trim disputed, VIN check owed); new hub
  `SUS-HUB-F-5X115-INSIGNIA-B`; A hub narrowed to Insignia A only.
  Insignia A stays 5x120/67.1mm.
- **Odyssey 2005+ corrected to 5x120/M14x1.5 (USDM)** — wheels, rotors,
  pads, calipers, hubs, spares, SWAP entries, vehicle lines; all renamed
  entries stay uncertain. (JDM RB-series stays 5x114.3 — that split explains
  the earlier "do not flip" note.) MDX 3rd-gen split 5x114.3 (2014–16) /
  5x120 (2017–20). Supra A90 wheels 66.5mm/M14x1.25.
- **Accord/TSX/TL wheels:** 23 entries gained verified donors (92 donor
  strings). **Fuel enum:** D11 + schema gain `lpg`/`cng`; 19 specs rows
  re-tagged.
- **Brakes:** Vue 296mm, DTS 323/330mm, Silverado HD 8x180, F-150 8th-gen
  298/280mm, Mark VII 277mm, Corsair 308/302, C-Max 278mm, Galaxy 288mm,
  S650 320/352/390, Alero/Cutlass 278mm; 6 new verified Jeep/Ram brake
  entries. **Phantom engines/gearboxes removed** (F-150 7.5/7.3, Wagoneer
  3.6, 300M 2.7, Xingyue L 2.0T HEV, MG5 1.8, Golf 2.0 TDI, and more).
  Lynk 08 `(CX21)` → `(DX11)` (32 refs). Tribute hybrid code fixed.
- **Counts after this pass (true recount, 36-file set): 19,552 entries /
  5,654 verified / 13,467 bolt-on uncertain / 431 swaps / 1,531 vehicles**
  (was 19,540 / 5,638 / 13,471 / 431). Header Counts lines recounted where
  counts changed. Counting note: the two Honda Civic/Integra files
  (`brakes-suspension`, `engines-transmissions`) don't end in `-parts.js` —
  a `*-parts.js` glob misses 150 entries.
- **Left flagged, NOT fixed:** ~150 single-sourced / VIN-check items (see the
  report §4), Insignia GSi dispute, 4 Ray decisions, flex-fuel/E85 enum gap,
  s3–s4 dropped specs rows need re-adding. Villager V42→V41 partCode renames
  deliberately NOT applied (stable keys per Dec-3 verification).
- **Also fixed in this file:** the stale "DE5 bore still uncertain" line now
  reads resolved 64.1mm (7 sources, 2026-12-04).

- **Pull guides pilot (2026-12-07): Honda/Acura BRAKE entries now carry a `pull` object** — tools, socket sizes (socketsMm), per-fastener torque in Nm (torqueNm, whole Nm; lb-ft figure in the row note), removal time (timeMin), difficulty 1–5, notes, sources, uncertain flag. 220 of 225 bolt-on Honda brake entries covered; 682 torque rows (512 verified / 170 uncertain). Schema decision D13. Site totals unchanged: 19,563 entries / 5,672 verified / 13,460 uncertain / 431 swaps / 1,531 vehicles.
  - Headline corrections baked into the guides: 8th/9th-gen Accord front spindle nut 328 Nm (not 245); Gen 5 CR-V front bracket 101 lb-ft (not 80).
  - NOTE: the loader does not display `pull` yet — a separate display prompt covers showing sockets/tools/torque/time/difficulty on part cards. Do not invent tools or torques for entries without a `pull` object.

- **Pull guides Brakes category COMPLETE (2026-12-08): BRAKE entries for ALL makes now carry `pull` objects** — 2,249 of 2,300 Brake entries (28 swaps out of scope; 23 uncovered where no public torque source exists — omitted, never invented). 5,991 torque rows, uncertain rows flagged. Includes 27 lug-nut corrections found during Wheels research (Grand Highlander 103→140 Nm per owner's manuals; Equinox and Safari 190→140 Nm verified; Camaro 190 Nm verified; Chevy G-van/Vandura split 1500 140 Nm verified / HD 190 Nm uncertain) and 7 Infiniti lug-only flag fixes (uncertain→false per D13). The pull-guide display is already live — this is a data refresh only, no display rebuild. Site totals unchanged: 19,563 entries / 5,672 verified / 13,460 uncertain / 431 swaps / 1,531 vehicles. Next: Wheels (research done, applies pending), then Suspension → Engine → Transmission → Cooling → Exhaust → Electrical → Body → Interior.

- **Pull guides rollout COMPLETE (2026-12-08): all 10 categories now carry `pull` objects** — 15,400 of 19,132 bolt-on entries (80.5%), 25,709 torque rows (8,555 verified / 17,154 uncertain), uncertain rows flagged. Coverage: Brake 99%, Wheels 96%, Interior 85%, Body 84%, Electrical 83%, Exhaust 82%, Cooling 82%, Transmission 71%, Engine 65%, Suspension 53%. Uncovered 3,732 entries have no public torque source (BYD/SAIC/Geely, too-new Toyota SUV generations, 2020+ generally) — omitted, never invented; do not invent tools or torques for entries without a `pull` object. SRS/airbag safety warnings included in Interior guides. Display already live — data refresh only. Site totals unchanged: 19,563 entries / 5,672 verified / 13,460 uncertain / 431 swaps / 1,531 vehicles.

- **Pre-90s expansion slice 1 (2026-12-08): Honda/Acura + Toyota 1970–1989 merged into existing files** — site scope is now **1970–2026**. Honda/Acura vehicles 98 → 117 (+19: Civic 1st–4th head, Accord 1st–3rd, Prelude 1st–3rd head, CR-X 1st/2nd head, City 1st/2nd head, N600/Z600, Honda + Acura Integra 1st, Acura Legend 1st head); Toyota vehicles 214 → 265 (+51: Corolla E20–E90 head, Corona, Celica, Supra Mk1–Mk3 head, MR2 AW11, Cressida, Crown, Camry V10/V20 head, Tercel, Starlet, Hilux, Land Cruiser/Prado, 4Runner 1st, Hiace, Van; Lexus has no pre-1990 cars). Boundary head entries sit beside their live 1990+ tails in the same generation lists — one picker list per model, no parallel pre-90s arrays. Corolla E20 wheel split stated explicitly: 4x110 (KE/K-engined) vs 4x114.3 (TE/T-engined).
  - Parts: Honda draft 171 entries → 166 added + 5 folded into live tail entries; Toyota draft 460 → 450 added + 10 folded. Draft partCodes remapped to live conventions (PRE90/P90 tags removed). Verified/uncertain/swap flags preserved exactly — no flips during merge; pre-90s entries are mostly CHECK FIRST until the safety-critical verification pass, and have no pull guides yet (do not invent tools/torques for them).
  - **New site totals (array-parse recount, 36-file set): 20,179 entries / 5,696 verified / 14,029 bolt-on uncertain / 454 swaps / 1,601 vehicles** (was 19,563 / 5,672 / 13,460 / 431 / 1,531). Delta explained: +631 draft parts − 15 folded into existing entries = +616 entries; +37 draft verified − 13 verified folds = +24 verified.
  - The Durango/Aspen Two-Mode Hybrid note (385 hp = combined system output, 345 hp engine-only) was already pushed in commit 4681e44d and rides this same Freebuff data refresh.
  - Data refresh only: picker/search/stats/spec plate already wired. Update displayed scope/stats to 1970–2026 and the totals above. GM/Ford pre-90s vehicle drafts exist locally but are NOT in this push (parts not built yet — no empty cars in the picker).

- **Pre-90s slice 2 (GM + Ford families 1970–1989) merged 2026-12-08** (Ray approved; standing fixes latitude):
  - Vehicles +235: GM draft 153 distributed to gm-vehicles-data.js (Chevrolet/Buick/GMC/Cadillac), pontiac-vehicles-data.js, oldsmobile-vehicles-data.js; Ford draft 80 to ford-vehicles-data.js (Ford/Lincoln) and mercury-vehicles-data.js; plus Honda tails Prelude 3rd gen 1990–91 and Acura Legend 1st gen 1990 in data.js beside their head entries. Boundary heads sit beside live tails, one generation list per model. Headers scope 1970–2026 (Pontiac 1970–2010).
  - Parts: GM draft 1,424 distributed by primary make into chevrolet-parts-data.js / buick-gmc-cadillac-parts-data.js / pontiac-saturn-oldsmobile-parts-data.js (0 folds — draft entries are platform-grouped, live tails per-vehicle, none genuinely the same single part); Ford draft 812 → 801 added + 11 verified wheel entries folded into verified live tails (ford/lincoln/mercury parts data). P90 codes remapped, 0 collisions after 2 descriptive renames vs other makes' live codes. Flags preserved exactly, no flips; pre-90s entries mostly CHECK FIRST, no pull guides yet (do not invent tools/torques; imperial socketsIn field exists in schema for later).
  - Fixes folded in: GM vehicle wheel conflicts corrected to sourced values (Grand Prix/Colonnade 5x120.65; downsized B-body civilian sedan 5x120.65 vs wagon/9C1/HD 5x127; S-10 4WD 6x139.7; L/N-body 5x100/57.1; LUV pattern unclaimed, measure the truck; Safari Olds 307 LV2 with 305 claim flagged). Live Mazda fixes verified 2+ sources: B-Series tail chassis BF→UF and wheels 5x114.3→6x139.7/M12x1.5 (centre bore disputed 93.1 vs 108mm — omitted, flagged uncertain), 323 BG launched 1989 note corrected, RX-7 FC tail NA 13B added; mazda-parts-data.js aligned (+1 WHEEL-6X139-BS-UF uncertain entry).
  - **New site totals (array-parse recount, 36-file set): 22,405 entries / 5,725 verified / 16,194 bolt-on uncertain / 486 swaps / 1,836 vehicles** (was 20,179 / 5,696 / 14,029 / 454 / 1,601).
  - Data refresh only: update displayed stats to the totals above; scope stays 1970–2026. Slice-3 drafts (Stellantis US incl. Plymouth/AMC, Nissan/Datsun/Infiniti, Mazda vehicles) exist locally, NOT in this push.
- PRE-90S SLICE 3 (2026-12-08): Stellantis US + Datsun/Nissan/Infiniti + Mazda 1970–1989 merged into existing files. Vehicles +142 (Stellantis US 82: Jeep/Dodge/Chrysler/Ram + Plymouth 16 and AMC 5 as NEW MAKES in picker; Datsun 22 NEW MAKE pre-1984 + Nissan 16 + Infiniti 2 incl. first Q45 G50/M30 F31; Mazda 20). Parts +1,646 after 21 folds into live tails (Stellantis draft 976, Nissan draft 450, Mazda draft 241). Dakota relabelled Ram→Dodge all years (badge-correct; 2011 final year Ram Dakota noted) — picker shows Dakota under Dodge. Wheel-conflict fixes in vehicle specs (early L/K-body 4x100, S-body minivan split, J-Series 5x139.7, Sentra B11 disputed) all uncertain/measure. Flags preserved, no flips; pre-90s mostly CHECK FIRST, no pull guides yet — do not invent.
  - NEW MAKES IN PICKER: Plymouth, AMC, Datsun must appear as their own makes (entries carry make:"Plymouth"/"AMC" in stellantis-vehicles-data.js, make:"Datsun" in nissan-vehicles-data.js). Makes in picker 50→53. Generation options from vehicle files exactly, nothing regrouped.
  - **New site totals (array-parse recount): 24,051 entries / 5,771 verified / 17,754 bolt-on uncertain / 526 swaps / 1,978 vehicles** (was 22,405 / 5,725 / 16,194 / 486 / 1,836). Update displayed stats; scope 1970–2026.
- PRE-90S SLICE 4 (2026-12-09): VW Group 1970–1989 merged into existing files (vw-vehicles-data.js, vw-parts-data.js, audi-parts-data.js, porsche-parts-data.js, skoda-seat-cupra-parts-data.js). Vehicles +49: Volkswagen 20 (air-cooled Beetle/Ghia/T2/T3/Type 3/Type 4 tail, Golf/Jetta/Passat/Polo/Scirocco heads, Corrado, Caddy Mk1), Audi 10 (80 B1/B2/B3, 100/200 C1/C2/C3, Quattro, Coupe B2/B3, V8), Skoda 4 (rear-engined 100/110, Estelle, Rapid, Favorit), SEAT 3 (Ibiza/Malaga/Marbella Mk1), Porsche 8 (911 F/G-series, 912E, 914, 924, 928, 944, 964 head), plus 4 BACKFILL generations that started after 1989 and had no live entry: Audi 80/90 B4 (Typ 8C) 1991–1995 (S2/RS2 Avant are trims; standard cars 4x108, S2/RS2 5x112), Audi Cabriolet B4 (Typ 8G) 1991–2000 (FWD only, no quattro ever), Audi 100 C4 (Typ 4A) 1990–1994 (all 5x112; the live Audi A6 1st gen (C4) 1994–1997 is its facelift/rename successor — keep both, no year overlap), Porsche 968 1st gen 1991–1995. Head years clipped to 1989 where a live tail exists (Golf/Jetta Mk2, Passat B3, Polo Mk2, Scirocco Mk2, Ibiza Mk1, 911 964); extended whole past 1989 where none does (Corrado to 1995, Favorit to 1995, 928 to 1995, etc.) — generation options from the vehicle file exactly, nothing regrouped, no years lost or duplicated.
  - Parts: draft 482 distributed by first-fit make (Volkswagen file 222 added, Audi 89, Porsche 101, Skoda/SEAT/Cupra 62) after 8 flag-matching head entries folded into live tails (WHEEL-4X100-EARLY ×3, G60-1.8, WHL-ALLOY-PREVW, 17D-021A, 5MT-021A, M64-964). P90VW- codes stripped, 0 collisions. Mixed-make entries filed under one make with the other makes in donorVehicles (live architecture); the 12 shared Passat B1/Audi 80 B1 entries split between vw/audi files so neither B1 car is donor-only. Flags preserved exactly, no flips; pre-90s entries mostly CHECK FIRST, no pull guides yet — do not invent tools/torques.
  - Fixes folded in: draft VR6 AAA head fit corrected (Passat B3 VR6 launched 1991 — live verified VR6-2.8-AAA already covers B3 tail/Golf Mk3; kept as uncertain Corrado AAA entry only).
  - **New site totals (array-parse recount, 36-file set): 24,525 entries / 5,777 verified / 18,206 bolt-on uncertain / 542 swaps / 2,027 vehicles** (was 24,051 / 5,771 / 17,754 / 526 / 1,978). Update displayed stats; scope 1970–2026. VW Group now back to 1970.
- PRE-90S SLICE 5 (2026-12-09): Subaru + Mitsubishi + Hyundai/Kia 1970–1989 merged into existing files (subaru-vehicles-data.js, subaru-parts-data.js, mitsubishi-vehicles-data.js, mitsubishi-parts-data.js, hyundai-vehicles-data.js, hyundai-parts-data.js). Vehicles +47: Subaru 11 (360/1000 tails, Leone 1st–3rd, BRAT 1st/2nd, XT, Justy, Rex, Legacy BC/BF head 1989), Mitsubishi 21 (Galant 1st–5th, Galant GTO, Sapporo, Lancer 1st/2nd, Celeste, Mirage 1st/2nd, Cordia, Tredia, Starion head, Eclipse 1G head, Montero 1st, Delica L300, Chariot, L200 1st/2nd), Hyundai 9 (Cortina licence tail, Pony 1st/2nd, Stellar, Excel X1, Accent/Excel X2 head, Sonata Y1/Y2 head, Grandeur 1st), Kia 6 (Brisa, Bongo, Besta, Rio/Pride head, Concord, Capital). Head years clipped to 1989 where a live tail exists (Legacy BC/BF, Eclipse 1G, Starion, Excel X2, Sonata Y2, Pride); extended whole past 1989 where none does (Leone 3rd/Loyale, BRAT 2nd, XT, Justy, Rex, Delica L300, L200 2nd, Stellar, Grandeur 1st, Bongo, Besta, Concord, Capital, etc.) — generation options from the vehicle files exactly, nothing regrouped, no years lost or duplicated. No new makes in the picker.
  - Picker notes for Ray: Hyundai Cortina, Kia Brisa and Kia Bongo stay in the picker — the parts pass found genuine interchange for all three (Ford Cortina licence twin, Mazda Familia basis, Besta/Mazda Bongo family), and the trim rule is no-parts only. Caveats: Cortina lumps Mk2–Mk5 in one entry (parts entries split by Mk; Kent vs Pinto engines do not interchange), Brisa is KR-only with high local content, Bongo is commercial-leaning with the Coach passenger version as its relevance. Split/trim decision is Ray's if he wants it.
  - Parts: draft 535 (Subaru 140, Mitsubishi 251, Hyundai/Kia 144) → 529 added after 6 flag-matching head entries folded into live tails (G54B, 4G63-NA, 4G63T-DSM, 4D56, WHL-4X114.3-ACCENT-X2, SIRIUS-1.8-2.0). P90SUB-/P90MIT-/P90HYK- codes stripped, 12 descriptive renames vs live/cross-draft collisions, 0 collisions after. Flags preserved exactly, no flips; pre-90s entries mostly CHECK FIRST, no pull guides yet — do not invent tools/torques.
  - Fixes folded in (uncertain-flagged, nothing invented): Kia Concord/Capital are FWD Mazda Capella GC (626 2nd gen) licence cars — NOT RWD/live-axle; rear suspension corrected, disputed centre bore omitted (measure). Pride wheel stud M12x1.5 / 59.6mm bore on head and live tail entries (one catalogue lists M10x1.5 — disputed, entry stays uncertain). Bongo/Besta diesel split noted: early S2 (2209cc) vs later R2 (2184cc) vs 2.7 J2. JP launch years: live Galant 6th gen (E35A), Mirage 3rd gen (C50) and Lancer 3rd gen (C58A/C68A) yearStart extended to 1987 (JP production Oct/Sep/Dec 1987 per their entry notes), fits strings updated — no duplicate generations.
  - **New site totals (array-parse recount, 36-file set): 25,054 entries / 5,792 verified / 18,692 bolt-on uncertain / 570 swaps / 2,074 vehicles** (was 24,525 / 5,777 / 18,206 / 542 / 2,027). Update displayed stats; scope 1970–2026. Subaru, Mitsubishi and Hyundai/Kia now back to 1970.
- PRE-90S SLICE 6 (2026-12-09, FINAL SLICE — PRE-90S EXPANSION COMPLETE): Fiat/Alfa Romeo/Lancia + Peugeot/Citroen/Opel/Vauxhall + Talbot/Simca 1970–1989 merged into existing files (stellantis-vehicles-data.js, vauxhall-vehicles-data.js, fiat-alfa-maserati-parts-data.js, peugeot-citroen-ds-lancia-parts-data.js, opel-vauxhall-parts-data.js). Vehicles +128: Fiat 26, Alfa Romeo 15, Lancia 12, Peugeot 13, Citroen 13, Opel 23, Vauxhall 15, Talbot 9, Simca 2. **Talbot and Simca are NEW MAKES in the picker (53 → 55 makes)** — Talbot Samba/Sunbeam/Horizon/Alpine-Solara/Tagora/Matra Rancho/Bagheera/Murena/Express, Simca 1000/1100, filed badge-correct in stellantis-vehicles-data.js (make field carries the make, mirror Plymouth/AMC/Datsun; Talbot/Simca parts live in peugeot-citroen-ds-lancia-parts-data.js, PSA-era filing mirror Datsun-in-Nissan). Plus 9 BACKFILL generations that started after 1989 and had no live entry: Fiat Tempra 1990–1997, Cinquecento 1991–1998, Coupe 1993–2000, Ulysse 1994–2002, Alfa Romeo 155 1992–1998, Lancia Kappa 1994–2001, Zeta 1994–2002, Opel Omega B 1994–2003, Vauxhall Omega 1994–2003. Lancia Y was NOT backfilled — it is already live as Ypsilon 1st gen (840) 1995–2003, same car. Head years clipped to 1989 where a live tail exists (Panda 141, 205, 405, Corsa A/Nova, Vectra A/Cavalier Mk3, Calibra); extended whole past 1989 where none does (Uno, Tipo 160, Ducato 280/290, Alfa 33/75/164/Spider, Delta 831, Thema, Dedra, 505, 309, 605, BX, AX, XM, Kadett E, Omega A, Astra Mk2, Carlton Mk2, Express, etc.) — generation options from the vehicle files exactly, nothing regrouped, no years lost or duplicated. Vauxhall Cavalier Mk3 head is the live Cavalier 1st gen (A) car — head years only, do not duplicate the generation.
  - Parts: draft 1,001 (Fiat/Alfa/Lancia 265, PSA/Opel/Vauxhall 588, Talbot/Simca 148) → 998 added after 3 flag-matching folds (WHL-CORSA-NOVA-VER into live WHL-4X100-CORSA-AB, WHL-CALIBRA-VER into live WHL-ALLOY-4X100-CALIBRA, cross-draft BDY-SEVEL-SHELL folded to one entry). P90FAL-/P90PSA-/P90TAL- codes stripped, 3 descriptive renames vs live/site collisions (WHL-4X98-TIPO160, SWP-MANUAL-CONV-PSA, TRN-SIMCA-1000), 0 collisions after. Flags preserved exactly, no flips; pre-90s entries mostly CHECK FIRST, no pull guides yet — do not invent tools/torques.
  - Fixes folded in (uncertain-flagged, nothing invented): **Peugeot 104 / Talbot Samba wheel stud pattern is DISPUTED** — evidence leans 3x115 (carlsalter PCD list gives 104 = 3x115; Samba shares 104 mechanicals) vs 4x108 4-stud / base 3x98 claim with no direct 104/Samba source found; below the 2-source bar, neither asserted anywhere (vehicle specs, WHL-104-LNA, WHL-SAMBA, brake/swap entries) — show the disputed note and count-studs/measure-PCD warning, do not display a single pattern as fact. 40 plain Talbot Samba/Express/Horizon donor strings resolved to exact vehicle strings.
  - **New site totals (array-parse recount, 36-file set): 26,052 entries / 5,814 verified / 19,632 bolt-on uncertain / 606 swaps / 2,202 vehicles / 55 makes** (was 25,054 / 5,792 / 18,692 / 570 / 2,074 / 53). Update displayed stats; scope 1970–2026. **PRE-90S EXPANSION COMPLETE — every in-scope make now covers 1970–2026 (all 6 slices merged).**

- PRE-90S VERIFICATION + PULL GUIDES (2026-12-09): safety-critical (Brake/Wheels/Suspension) verification pass over pre-1990 entries across all makes: 230 entries flipped uncertain->verified on 2+ independent public sources, 238 correction fields applied (headline: S-10/S-15 4WD wheel was verified-but-wrong 6x139.7, corrected to 5x120.65; Audi 100 C1/C2 4x108 not 4x100; Cougar 1974-76 5x114.3 not 5x127; L-body 4x100 whole run; Senator A/Rekord 5x120 not 5x110). Generic brake/suspension cluster entries mostly stay CHECK FIRST honestly. Pull guides added for pre-90s bolt-on entries, safety first then all categories: +6,183 guides (total 21,583 of 25,446 bolt-on, 84.8%; pre-90s 6,268 of 6,306), torque rows 28,210. SAE socketsIn used on US cars, sourced never converted; unsourced values omitted, uncertain flags preserved. New totals: 26,052 entries / 6,044 verified / 19,402 uncertain / 606 swaps / 2,202 vehicles. Display: pull guides show in finder under donors as before; stats from data.

- FITS-STRING YEAR SWEEP (2026-12-09): after the INT-01 strict-matching fix (year range = hard constraint), generations split at 1989/90 into head/tail vehicle entries lost legit matches where parts strings were written for one half only (e.g. Buick Regal W-body head 1988-89 showed "none yet"). Data-side fix, per-entry guarded: 1,100 uncertain entries had a fits/donor string widened one year across the 1989/90 clip boundary (1990-YYYY -> 1989-YYYY or YYYY-1989 -> YYYY-1990) where make/model/generation match and no narrower scope (head/tail partName, sub-scope years, engine/trim mismatch) blocks it; verified entries were NOT auto-widened (346 incidences held for manual review); 35 single-year strings converted to YYYY-YYYY ranges (26 open-ended YYYY+ strings left alone). Strict-match simulation: 118,666 -> 119,857 vehicle-string pairs restored; wrong-generation matches stay excluded (1988-89 Regal still shows no 1997-2004 supercharged 3.8; Audi 80 B1 clean). Totals unchanged: 26,052 entries / 6,044 verified / 19,402 uncertain / 606 swaps / 2,202 vehicles. Display unchanged; stats from data.

- DATA LEFTOVERS GRIND (2026-12-09): (a) 258 of 346 held verified-entry fits/donor strings widened one year across 1989/90 clip where proven from data (87 left: engine/trim-narrowed or bundle partial-overlap; 1 already resolved); wrong-generation stays out (Regal 1988-89 no supercharged 3.8). (b) Splits: Maxima PU11 4x114.3 vs J30 5x114.3 (wheels+discs), Mazda 626 CB 4x110 / GC+929HB 4x114.3 / 929 Luce 4x120 uncertain, Justy verified / Rex uncertain, Eclipse 4-lug entry deleted (all 1G 5x114.3), Hyundai Pony 4x114.3 (Stellar alone 4x108, moved to Cortina entry), WHEEL-5X114-OLD trimmed (GD tail + B-Series UN out). (c) WHL-4X100-561 was wrong for Mirage C50/Lancer C58 (4x114.3/67.1, 6 sources) - removed, new WHL-4X114-C50 verified, vehicle notes/specs corrected. (d) Ram Van B-series 1994-2003 hole filled: 2 vehicle entries (1994-97, 1998-2003, uncertain; half-ton 5x139.7 not 5x114.3) + Magnum fits + 4 lean parts entries, no pull guides yet. (e) 25 kei YYYY+ fits strings closed to YYYY-2026 (Civic immobiliser warning left open). (f) Insignia GSi stays uncertain: OE discs exist in both 5x115 and 5x120 for GSi, no VIN-level source; evidence appended to entry. New totals: 2,204 vehicles / 26,060 entries / 6,050 verified / 19,404 uncertain bolt-on / 606 swaps. Display unchanged; stats from data.


## Check-first double pass (2026-12-09)
Two-pass verification over all 19,404 CHECK FIRST entries (9 family workers, then fresh-eyes re-verification; 512 verdicts applied, 163 split entries added, 37 phantom/duplicate entries deleted). New totals: 2,204 vehicles / 26,186 entries / 6,248 verified / 19,332 uncertain / 606 swaps. Most remaining CHECK FIRST entries are lumped generic clusters that cannot honestly flip whole — badges stay as data says. Display unchanged; stats from data.


## Cluster-rebuild pilot: Honda/Acura brakes (2026-12-09)
91 CHECK FIRST brake clusters rebuilt into specific entries (rotor size, pad FMSI, caliper, drum) with OEM-PN-proven donors; 120 flips, 36 corrections, 30 left CHECK FIRST with reasons. New totals: 2,204 vehicles / 26,244 entries / 6,367 verified / 19,271 uncertain / 606 swaps. Display unchanged; stats from data, badges as data says.

## Cluster-rebuild rollout: all families (2026-12-09)
Biggest CHECK FIRST lumped clusters rebuilt into specific entries (size/spec/OEM PN) across all 9 family groups, safety-critical first; fresh-eyes review reverted 116 unproven flips (Ford/GM whole-lump flips mostly). Net verified +244 after reverts. New totals: 2,204 vehicles / 26,383 entries / 6,611 verified / 19,166 uncertain / 606 swaps. Display unchanged; stats from data, badges as data says, uncertain stays CHECK FIRST.

## Cluster-rebuild wave 2 (2026-12-10)
Smaller clusters/per-model generics rebuilt into specific entries across all families; fresh-eyes review downgraded 164 claimed verifies to CHECK FIRST and reverted 6 ops; BYD Tang front disc demoted to CHECK FIRST (299 vs 323mm conflict); Ram Van wheel pull guides added, flagged uncertain (socket/torque disputed). New totals: 2,204 vehicles / 26,565 entries / 6,747 verified / 19,212 uncertain / 606 swaps. Display unchanged; stats from data, uncertain stays CHECK FIRST.

## Cluster-rebuild wave 3 (2026-12-11)

Rebuilt smaller CHECK FIRST clusters into specific verified parts across all families; fresh-eyes review re-verified all 178 claimed flips and downgraded 16 to CHECK FIRST, reverted 2 (incl. Honda 10AT "PYRA" code - PYRA is the 6-speed Odyssey transaxle, not the Pilot/Passport 10-speed; Eclipse 4G strut KYB 335057/335058 does not exist - real part is 339041/339042). Net +160 verified. New totals: 2,204 vehicles / 26,623 entries / 6,907 verified / 19,110 uncertain / 606 swaps. Display unchanged; stats from data, uncertain stays CHECK FIRST.

## Delta fuel filter entry + field note (2026-12-19)

One new verified entry added to pontiac-saturn-oldsmobile-parts-data.js: ENG-FUELFILTER-DELTA-33980 — Delta-platform fuel filter (GM 15233471 / 22734980, ACDelco GF824, WIX 33980, Duralast FF4002DL) for Saturn Ion 2003-2007, Chevrolet Cobalt 2005-2010, Pontiac G5 2007-2010 (Pursuit 2005-2006 and G3/G3 Wave 2009-2010 noted). Chevrolet HHR is NOT on this filter — do not add it as a donor. The entry includes a pull guide with a field note from a real 2005 Ion replacement: engine-feed/out side of the filter is a female socket, the line is a plain male tube with a raised bead, remove the old filter's white locking insert and black O-ring from the tube before the new filter clicks on; tools include a quick-disconnect set and 10mm socket.

New totals: 2,204 vehicles / 26,624 entries / 6,908 verified / 19,110 uncertain / 606 swaps / 55 makes in picker.

Refresh the data from the repo files and regenerate all stats from the data — never hand-type counts. Change nothing else: display, layout, generation groupings, year ranges, and make separation (Acura/Honda, Ram/Dodge, etc.) stay exactly as they are. Badges as data says; uncertain stays CHECK FIRST. Verify after refresh: stats read 2,204 / 26,624 / 6,908, and Saturn Ion 1st gen Engine shows the fuel filter entry with its pull guide in the finder.

## Cluster-rebuild wave 4 (2026-12-19)

Rebuilt lumped CHECK FIRST "set" clusters into specific verified parts across Ford, Mercury, Lincoln, Fiat/Alfa/Lancia, Peugeot/Citroën/DS, Nissan, Infiniti, Mazda, Subaru, Mitsubishi, Hyundai, Honda, VW, Skoda/SEAT/Cupra, Porsche, Toyota trucks/vans — Brake/Suspension/Cooling/Electrical first; Body/Interior/Exhaust clusters stay flagged. 207 claimed flips; fresh-eyes review downgraded 17 to CHECK FIRST (thin/single-source evidence) and reverted/fixed 13 (wrong donors removed, e.g. Lancia Beta and Uno out of classic Fiat disc entries, Type 4 disc drilling corrected 5x98 vs 4-hole, Favorit PCD is era-split 4x98 early / 4x100 late, Fusion radiator years narrowed). Net +190 verified.

New totals: 2,204 vehicles / 26,756 entries / 7,098 verified / 19,052 uncertain / 606 swaps / 55 makes in picker.

Refresh data from repo files, regenerate stats from data (never hand-type), change nothing else: display, layout, generation groupings, year ranges, make separation unchanged. Badges as data says; uncertain stays CHECK FIRST; swaps separate, never "Also bolts into." Verify after refresh: stats 2,204 / 26,756 / 7,098; "Ram Van" search still lands on Dodge B-Series Van; Saturn Ion fuel filter entry still present.

## Four coming-soon makes finished: Suzuki, Renault, Dacia, Volvo (2026-12-21)

The last 4 coming-soon makes in the picker now have full vehicle + parts data, same standard as the existing 51 makes (1970–2026, ICE/hybrid only, no pure EVs, direct bolt-on only, swaps separate, verified only on 2+ independent public sources, everything else CHECK FIRST):

- **Suzuki** (`suzuki-vehicles-data.js` SUZUKI_VEHICLES 72 generations / 45 nameplates; `suzuki-parts-data.js` SUZUKI_PARTS 642 entries / 40 verified / 586 uncertain / 16 swaps; page `suzuki-parts.html`). Toyota twins (Baleno/Glanza, Brezza/Urban Cruiser, Across/RAV4, Swace/Corolla Touring) and GM twins (Swift+/Aveo, XL7/Equinox, Equator/Frontier) cross-referenced as donors, never merged. Swift Sport 5x114.3 vs standard Swift 4x100; frame cars 5x139.7.
- **Renault** (`renault-vehicles-data.js` RENAULT_VEHICLES 79 / 47; `renault-parts-data.js` RENAULT_PARTS 689 / 6 verified / 673 uncertain / 10 swaps; page `renault-parts.html`). Renault and Dacia are SEPARATE makes — never merge them. Alpine stays note/donor-only (no Alpine make in picker). Trafic II 5x118 vs Trafic III 5x114.3; Clio mainstream 4x100/60.1 vs RS 5-lug.
- **Dacia** (`dacia-vehicles-data.js` DACIA_VEHICLES 33 / 24; `dacia-parts-data.js` DACIA_PARTS 322 / 6 verified / 308 uncertain / 8 swaps; page `dacia-parts.html`). Separate from Renault. Jogger 4x100/60.1 vs Duster/Bigster 5x114.3/66.1; Solenza bore 57.1mm; 1300/1310 3-stud pattern disputed — show the dispute, do not display one pattern as fact.
- **Volvo** (`volvo-vehicles-data.js` VOLVO_VEHICLES 52 / 37; `volvo-parts-data.js` VOLVO_PARTS 606 / 29 verified / 565 uncertain / 12 swaps; page `volvo-parts.html`). Volvo is its OWN make — not under Geely, not under Ford. Ford/Mazda-era and Mitsubishi NedCar twins cross-referenced. XC90 I bore 67.1mm unique; early 850 4x108 vs late 5x108 changeover year disputed — count the lugs, do not publish a year split.

Cross-make donor wiring also landed in existing files (donor/note additions only, entry counts in those files unchanged): toyota-cars-data.js, toyota-suvs-data.js, nissan-parts-data.js, chevrolet-parts-data.js, pontiac-saturn-oldsmobile-parts-data.js, ford-parts-data.js, mazda-parts-data.js, mitsubishi-parts-data.js, byd-saic-geely-parts-data.js, opel-vauxhall-parts-data.js. Candidate donors are marked candidate in notes and must not display as confirmed.

**New site totals (array-parse recount, 40 parts files): 2,440 vehicles / 55 makes — ALL 55 now with full parts lists, zero coming-soon / 1,164 nameplates / 29,015 entries / 7,179 verified / 21,184 uncertain / 652 swaps** (was 2,204 / 51+4 coming-soon / 1,011 / 26,756 / 7,098 / 19,052 / 606).

Picker/display: Suzuki, Renault, Dacia and Volvo tiles lose their coming-soon state and become pickable exactly like the other 51 makes; load the 4 new `-vehicles-data.js` and 4 new `-parts-data.js` files in the finder; generation options come from the vehicle files exactly — nothing regrouped, no years shifted, make separation unchanged (Renault ≠ Dacia, Volvo its own make). Regenerate all stats from the data, never hand-type counts. Badges as data says; uncertain stays CHECK FIRST; swaps separate, never "Also bolts into." Verify after refresh: stats 2,440 / 29,015 / 7,179; each of Suzuki/Renault/Dacia/Volvo pickable end-to-end (car → part → donors with pull guides); "Ram Van" search still lands on Dodge B-Series Van; Saturn Ion fuel filter entry still present.


## Archive pass: no-donor generics + Body/Interior/Exhaust CHECK FIRST (2026-12-21)

Ray's call: the CHECK FIRST pile was bloating the list with entries that name no donor car and carry no specific size/OEM number/code — they tell a visitor nothing about interchange. Body/interior don't bolt onto another car outside the same model/badge twin, and exhaust is cut-and-weld fabrication, not bolt-on. So, archived (moved out of the loaded data, NOT deleted — restorable local archive, not loaded by the site):

- **ALL uncertain Body (4,395), Interior (2,791) and Exhaust (1,934) entries**, including the 508/476/532 that named donors. Verified Body/Interior/Exhaust entries STAY (badge-twin verified fits are real), swaps stay.
- **Other categories: no-donor generic CHECK FIRST entries only** (5,883). Kept: every verified entry, every donor-named CHECK FIRST entry, every swap, and 2,577 no-donor entries that are specific (concrete size/dimension, bolt pattern/thread, OEM/aftermarket part number, rating, or engine/transmission code).
- 4 picker vehicles would have dropped to zero parts and had their most specific entry kept: Dacia 500 Lastun, Vauxhall Victor FD/FE, Volvo 66, Volvo V40 Cross Country.

| Category | Before | Archived | After |
|---|---|---|---|
| Engine | 3,346 | 716 | 2,630 |
| Transmission | 1,817 | 553 | 1,264 |
| Brake | 3,745 | 668 | 3,077 |
| Suspension | 3,245 | 1,229 | 2,016 |
| Body | 4,872 | 4,395 | 477 |
| Interior | 2,940 | 2,791 | 149 |
| Electrical | 2,837 | 1,443 | 1,394 |
| Cooling | 2,342 | 1,228 | 1,114 |
| Exhaust | 1,986 | 1,934 | 52 |
| Wheels | 1,885 | 46 | 1,839 |

**New site totals (array-parse recount, 40 parts files): 2,440 vehicles / 55 makes all with parts lists / 1,164 nameplates / 14,012 entries / 7,179 verified / 6,181 uncertain / 652 swaps** (was 29,015 / 7,179 / 21,184 / 652; 15,003 archived). Verified and swap counts are UNCHANGED — nothing verified was touched.

Display: refresh data from the repo files and regenerate all stats from the data — never hand-type counts. Category tiles for Body/Interior/Exhaust will now show only verified entries (plus swaps under Conversions) and may be empty for many cars; that is intended, do not backfill or invent entries. Change nothing else: layout, generation groupings, year ranges, make separation (Renault ≠ Dacia, Volvo its own make, Acura/Honda, Ram/Dodge) stay exactly as they are. Badges as data says; uncertain stays CHECK FIRST; swaps separate, never "Also bolts into." Verify after refresh: stats 2,440 / 14,012 / 7,179; Suzuki/Renault/Dacia/Volvo still pickable end-to-end; "Ram Van" search still lands on Dodge B-Series Van; Saturn Ion fuel filter entry still present with pull guide; 1988–89 Regal still clean (no supercharged 3.8).


## Home-garage design (2026-12-22)

Design/structure change only — NO parts data changes. Counts stay exactly: 2,440 vehicles / 55 makes all with parts lists / 14,012 entries / 7,179 verified / 6,181 uncertain / 652 swaps. Header stats exactly: "2,440 cars in the main list • 14,012 parts entries • 7,179 verified bolt-ons • 55 makes in the picker · all 55 with parts lists".

- **Structure:** finder is NOT embedded/mixed into the homepage. Homepage has one big visible toolbox-red "FIND PARTS" button above the fold leading to a dedicated finder page. Reverse lookup stays reachable.
- **Background:** `assets/concrete-bg.css` --concrete-bg variable (approved 50-year-old garage floor, one big detailed foundation-shift crack down the middle) fixed behind homepage AND finder page, light dark veil, crack visible. No CSS/SVG concrete substitute, no grid/seams/metal plates.
- **Text:** all text directly on the concrete with no card/button/label behind it is 100% white (#FFFFFF, full opacity), including headline accent words. Text on colored backgrounds keeps its colors.
- **Look:** home-garage mechanic, mixed colors, not pro shop, not one accent: toolbox-red button, amber highlights on colored surfaces, shop-towel blue reverse lookup, olive verified stamps, cardboard/masking-tape labels, handwritten marker notes, cyan only on selected picks/tiny details. No orange theme, no all-cyan theme.
- **Layout:** donor example as taped-up pegboard, stats as color-coded parts bins, popular pulls as peg-hook cards in different colors, proof swaps as cream index cards taped to the wall, finder search like a notepad.
- Nothing hard to find; phone usability first. Make separation, generations, year ranges, badges, CHECK FIRST, swaps-separate all unchanged. Verify after: stats exact, all 55 makes pickable, Ram Van search, Ion fuel filter (2 verified donors), Civic EK Body/Interior/Exhaust clean, 1988-89 Regal Engine only 3.1 V6.


## OEM part-number cross-reference + "while you're there" (2026-12-22)

Roadmap items 2 and 3. Three NEW data files, no existing entry changed. Counts unchanged: 2,440 vehicles / 55 makes all with parts lists / 14,012 entries / 7,179 verified / 6,181 uncertain / 652 swaps. Header stats exactly: "2,440 cars in the main list • 14,012 parts entries • 7,179 verified bolt-ons • 55 makes in the picker · all 55 with parts lists".

- **`oem-part-number-xref-1.js` + `oem-part-number-xref-2.js`** (`window.OEM_PART_NUMBER_XREF_1/2`, load both, merge `numbers`): 4,864 unique OEM/aftermarket/pad-shape part numbers, 8,022 number→entry matches, covering 3,132 of 14,012 entries (Brake 1,427/3,077, Suspension 823/2,016, Electrical 373/1,394, Cooling 259/1,114, Wheels 164/1,839, Transmission 44/1,264, Engine 25/2,630, Exhaust 11/52, Body 3/477, Interior 3/149). ONLY numbers already stated in the parts data — none invented. Search: normalize query (uppercase, strip spaces/dashes/dots/slashes), match `searchKeys`; hit shows number, kind/brand, entry (resolve partName/fitsVehicles/donorVehicles from the match's partCode + file), badge as data says (verified / CHECK FIRST / swap — swaps never bolt-on), and every car it bolts onto. Several entries per number stay separate, never merged. Top search bar must accept e.g. `33980`, `WIX 33980`, `45251-SR3-A00`, `D1103`. Part view shows a "Part numbers" line when the entry is in the xref.
- **`while-youre-there.js`** (`window.WHILE_YOURE_THERE`): 89 rules (Brake 10, Suspension 10, Wheels 5, Engine 14, Electrical 13, Cooling 7, Transmission 10, Exhaust 5, Interior 6, Body 9) + a fallback for all 10 categories. Coverage vs 14,012 entries: 13,058 match a specific rule, 954 use their category fallback, 0 uncovered. Part view shows a section titled exactly "While you're there" below donors/pull guide: first rule in the part's category whose match keyword is in the partName, else categoryFallback. Show grab part + why, note word for word. Suggestion list only — no badges, no added torque/spec advice.

Design unchanged: big toolbox-red FIND PARTS button above fold, dedicated finder page (not embedded on homepage), cracked-concrete background, bare text 100% white, mixed home-garage colors. Make separation/generations/years/badges unchanged; all 55 makes pickable, no "Coming soon". Roadmap page: mark OEM part-number cross-reference and "while you're there" done in existing layout; remaining items (engine swaps section, VIN lookup, junkyards near you, known issues per part) untouched. Verify after: stats exact; `33980` → Ion/Cobalt/G5 fuel filter verified, HHR not a donor; `45251-SR3-A00` → Civic EG/EK front rotor verified; Ram Van → Dodge B-Series Van 1998–2003; Civic EK Body/Interior/Exhaust clean; "While you're there" shows on parts in all 10 categories.


## Full 2-pass fixes (2026-12-22)

Ray: "fix everything" from the full 2-pass check. Data corrections only + search-card fix; design unchanged.

**New site totals (array-parse recount, 40 parts files): 2,440 vehicles / 55 makes all with parts lists / 1,164 nameplates / 13,887 entries / 7,005 verified / 6,230 uncertain / 652 swaps** (was 14,012 / 7,179 / 6,181 / 652). Header stats exactly: "2,440 cars in the main list • 13,887 parts entries • 7,005 verified bolt-ons • 55 makes in the picker · all 55 with parts lists". Regenerate from data, never hand-type.

What changed in data:
- Wrong verified split/downgraded: Audi 1.8T transverse vs longitudinal (both CHECK FIRST, cross-layout explicitly NOT bolt-on); Expedition wheels split M12x1.75 1997-1999 / M14x2.0 2000-2002 (2004 F-150 donor = Heritage only); Ion rear narrowed to shock (springs CHECK FIRST); Sierra GMT800 brakes split 305mm rear-disc / 330mm rear-drum, engines split 1500 / HD; BRZ pads base-brakes-only, BRZ strut generation-mixing warning; 1ZZ alternator Prizm donor removed (own CHECK FIRST entry).
- 8 badge conflicts harmonised to CHECK FIRST everywhere (K24A4, LFA1, L15B, L15ZF, ENG-2ZRFXE, ENG-VQ40DE, 3S-GE); Suzuki ENG-M20AFXS deleted as phantom (Swace never had the 2.0; vehicle spec fixed too).
- 30 qualified "candidate only" donor strings on verified entries: confirmed with specs or stripped to notes as unconfirmed candidates. 2 duplicate U-body rear-rotor entries deleted. WHL-4X108-B2 moved VW→Audi file with Audi fits. SWAP-ISUZU-PASS recipients/donors un-inverted. Dacia swaps all "SWAP - NOT BOLT-ON:" prefixed. RAMVAN pull difficulty numeric. VW swap code donors expanded to full vehicle strings. Generic partCodes renamed make-specific (ZF-8HP, SWAP-AIRRIDE, SWAP-MANUAL-CONV).
- DE5 centre bore settled 64.1mm (70.1 was a single retailer page); FK8/FL5/DE5 cross-donors added, all stay CHECK FIRST for clearance. Regal: 1988 = 2.8 LB6 only, 1989 = 2.8 + 3.1 LH0, 3.1 entry renamed 1989-1996 and CHECK FIRST, new 2.8 LB6 CHECK FIRST entry; no 3.8 before 1990, no supercharged 3.8 in generation.
- 107 no-spec verified audit (worked as ~195 with identical twins): Audi brake specs added (MC bore/OE, EPB split B8/C7, hose length), EK/CR-V/Tacoma specs + Acura EL donors added; 35 Electrical/Cooling zero-donor entries downgraded CHECK FIRST (stay shown); 130 zero-donor Body/Interior/Exhaust verified entries downgraded and archived under the 2026-12-21 archive rule (restorable, originals preserved in local archive; archive total now 15,133). Mitsubishi Raider bed/bumper Dakota donor claims removed as wrong (sheetmetal differs).
- Licensed-database (Hollander) citations stripped from all notes (22 parts + 10 vehicle entries) per free-public-sources rule.
- OEM xref patched: 4,880 numbers / 8,034 matches / 3,145 entries with numbers (orphan matches to deleted rotors dropped, new stated numbers added). While-you're-there rules unchanged.

Display/search fixes for Freebuff:
- Search result card donor count must count fitsVehicles + donorVehicles the same way the part view does (known quirk: searching `33980` card said "DONOR CARS (0)" while part view shows Cobalt + G5). Fix the card count; do not change the data.
- Split entries (Expedition M12/M14, Sierra 305/330/HD) share a generation fits string — always show the full partName (year/trim split is in the name) so users pick the right one.
- Badges as data says; CHECK FIRST stays CHECK FIRST; swaps separate, never "Also bolts into". Make separation/generations/years unchanged; all 55 makes pickable, no "Coming soon". Design unchanged: big toolbox-red FIND PARTS above fold, dedicated finder, cracked concrete, white bare text, mixed home-garage colors.
- Verify after refresh: stats 2,440 / 13,887 / 7,005 / 55; `33980` card donor count = 2 and part view Cobalt+G5 verified, HHR not a donor; `45251-SR3-A00` Civic rotor verified; Ram Van → Dodge B-Series Van 1998–2003; Civic EK Body/Interior/Exhaust clean (local data 7/12/3 entries incl. swaps — report what finder shows); Regal 1988-89 engine entries 2.8 LB6 + 3.1, no supercharged 3.8; Dacia swaps labelled SWAP; roadmap counts updated.


## Generation-label matching fix + footer links (2026-12-22)

Finder matching bug (EK/EG mixing), root-caused 2026-12-22. No parts-data files change; counts unchanged: 2,440 vehicles / 55 makes all with parts lists / 13,887 entries / 7,005 verified / 6,230 uncertain / 652 swaps. Header stats exactly: "2,440 cars in the main list • 13,887 parts entries • 7,005 verified bolt-ons • 55 makes in the picker · all 55 with parts lists".

- **Bug:** INT-01 rule (year-range overlap is the sole gate when a range exists) leaks neighbouring generations through shared boundary years in the vehicle data (988 of 2,440 generations overlap a same-model neighbour; e.g. Civic 5th gen 1991-1995 / 6th gen 1995-2000, fits strings EG 1992-1995 / EK 1996-2000). Live symptom: Civic EK Body/Interior/Exhaust showed 15/17/2 bolt-on vs exact EK 6/8/1. Site-wide simulation: 13,171 of 41,495 bolt-on entry-shows (31.7%) contaminated, 11,936 provably different-generation by their own fits label; 1,007 generations affected. Same class as INT-01 — residual of its spec, not a regression.
- **Fix (matcher only, do NOT change vehicle years/groupings):** keep make/model word-boundary + year-overlap rules; ADD generation-label veto — a fits/donor string containing a generation label (`Nth gen` / `MkN`) different from the picked generation's core label (parenthetical stripped, head/tail slices share a core) does not match, even if years overlap. Exemption: string also contains the picked generation's core/chassis token as a whole word (non-numbered generations like W-body). Non-numbered picked generations (Passat NMS) veto numbered-label strings without their core token. No-label strings and no-year-range fallback unchanged. Entry shows if any fits string passes. Apply everywhere generation matching happens (finder lists, category counts, search-by-car, reverse lookup, popular pulls, donor matching if used). Simulated effect: contaminated bolt-on shows 13,171 -> 1,261 (-90.4%), cost 35 exact shows (head/tail/regional year mismatches); residual is the no-label class, phase-2 chassis veto not yet specified.
- **Footer:** homepage + finder footer "Full lists:" line appends `· <a href="suzuki-parts.html">Suzuki</a> · <a href="renault-parts.html">Renault</a> · <a href="dacia-parts.html">Dacia</a> · <a href="volvo-parts.html">Volvo</a>`; same four links in every footer/jump-link list site-wide. List pages already exist.
- Design/badges/swaps-separate/make-separation unchanged. Category counts per car dropping where contamination is removed is the fix working. Verify after: stats exact; Civic EK Body/Interior/Exhaust bolt-on 6/8/1 (+swaps 1/4/2), EG 9/11/2; Passat NMS no longer shows EU B7/B8 catalogue; `33980` card donor count 2, HHR not a donor; Ram Van -> Dodge B-Series Van 1998-2003; footer four links open list pages; all 55 makes pickable.
