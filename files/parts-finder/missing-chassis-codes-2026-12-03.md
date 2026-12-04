# Missing chassis codes — research report (open-list item 5)

Date: 2026-12-03. Research only — no vehicle file was changed. Patches in §5 are ready for the coordinator to apply.

## 0. Headline

- **Enumerated now: 21 entries with blank `chassisCodes: []`** across the live `*-vehicles.js` files (recounted in Node from the files: 1,526 vehicles total, 21 blank). Full table in §1.
- **The "63" in the brief is stale.** The full-verification baseline was 89 missing chassis codes (`.project/TASKS.md`); the six vehicle-spec passes since then filled 68 of them (BYD/extras 46→13, Ford+Stellantis 34→6, VW 4→1, Hyundai 3→1, GM 2→0, Honda/Toyota already 0). 89 − 68 = 21. This report works from the 21 that are actually blank today.
- **Proven: 1 blank filled (Kia Sephia II / Spectra → FB)**, plus 1 correction found while proving it (Sephia 1st gen is FA, not FB — the file currently has FB on the wrong generation). Both patches are in §5.
- **Still blank: 20 entries** — 12 early BYD, 1 MG, 5 pre-1997 Ford trucks, Fiat Grande Panda, VW T-Roc Mk2. For each, §3/§4 records what was checked and why it stays blank. Nothing was invented.
- **2026 Outback 7th gen — verified present, not redone.** `subaru-vehicles.js` line 40: 7th gen (BU), 2026, `chassisCodes: ["BU"]`, `uncertain: false`; note cites CarBuzz, vindecoderplus, 1cars, spec-imen, auto-data, NHTSA vPIC. Matches the brief (filled in local commit cba1195).

## 1. Enumeration — every blank chassis code in the live files

Method: Node `vm` eval of every `*-vehicles.js` in `~/workspace/car-parts-interchange/` (18 files, 1,526 entries), plus a line-level grep for `chassisCodes: []` / `"chassisCodes": []`. Files with 0 blanks: gm, honda, infiniti, mazda, mercury, mitsubishi, nissan, oldsmobile, pontiac, saturn, subaru, toyota, vauxhall (all 0). Excluded as stale drafts, not live files: `.vw-draft/vw-vehicles.js` (4 blanks: Jetta Mk7, Passat NMS, T-Roc Mk2, Taos — all already filled in live `vw-vehicles.js`) and `.toyota-draft/toyota-regional.js` (2 blanks: ToyoAce 7th/8th gen — draft only, not in the live Toyota list). The staging copy `~/workspace/github-push-staging/interchange/files/parts-finder/data.js` (Honda) has 0 blanks.

| # | File:line | Vehicle | Years | Verdict |
|---|-----------|---------|-------|---------|
| 1 | byd-saic-geely-vehicles.js:18 | BYD F0, 1st gen | 2008–2015 | STILL BLANK |
| 2 | byd-saic-geely-vehicles.js:19 | BYD F3, 1st gen | 2005–2021 | STILL BLANK |
| 3 | byd-saic-geely-vehicles.js:20 | BYD F3 Plus / Surui, 2nd gen (Surui) | 2012–2020 | STILL BLANK |
| 4 | byd-saic-geely-vehicles.js:21 | BYD F6, 1st gen | 2007–2012 | STILL BLANK |
| 5 | byd-saic-geely-vehicles.js:22 | BYD G3, 1st gen | 2009–2014 | STILL BLANK |
| 6 | byd-saic-geely-vehicles.js:23 | BYD L3, 1st gen | 2010–2015 | STILL BLANK |
| 7 | byd-saic-geely-vehicles.js:24 | BYD G6, 1st gen | 2011–2018 | STILL BLANK |
| 8 | byd-saic-geely-vehicles.js:25 | BYD S6, 1st gen | 2011–2016 | STILL BLANK |
| 9 | byd-saic-geely-vehicles.js:26 | BYD S7, 1st gen | 2014–2018 | STILL BLANK |
| 10 | byd-saic-geely-vehicles.js:27 | BYD Qin, 1st gen (DM) | 2012–2022 | STILL BLANK |
| 11 | byd-saic-geely-vehicles.js:30 | BYD Song, 1st gen (Song / Song Classic) | 2015–2022 | STILL BLANK |
| 12 | byd-saic-geely-vehicles.js:33 | BYD Tang, 1st gen (Tang DM) | 2015–2018 | STILL BLANK |
| 13 | byd-saic-geely-vehicles.js:44 | MG MG7, 1st gen | 2007–2013 | STILL BLANK |
| 14 | ford-vehicles.js:86 | Ford Ranger, 2nd gen — North America, tail only | 1990–1992 | STILL BLANK |
| 15 | ford-vehicles.js:87 | Ford Ranger, 3rd gen — North America | 1993–1997 | STILL BLANK |
| 16 | ford-vehicles.js:88 | Ford Ranger, 4th gen — North America | 1998–2012 | STILL BLANK |
| 17 | ford-vehicles.js:92 | Ford F-150, 8th gen — tail only | 1990–1991 | STILL BLANK |
| 18 | ford-vehicles.js:93 | Ford F-150, 9th gen | 1992–1996 | STILL BLANK |
| 19 | hyundai-vehicles.js:91 | Kia Sephia, 2nd gen (Sephia II / Spectra) | 1997–2003 | **PROVEN → FB** |
| 20 | stellantis-vehicles.js:197 | Fiat Grande Panda, 1st gen | 2025–2026 | STILL BLANK |
| 21 | vw-vehicles.js:52 | Volkswagen T-Roc, 2nd gen (Mk2) | 2025–2026 | STILL BLANK |

## 2. Proven — Kia Sephia II / Spectra → FB

**Verdict: PROVEN.** Four independent sources agree the 2nd-gen Sephia's factory vehicle-line code is **FB**:

1. **Kia VIN code table (Wikibooks, "Vehicle Identification Numbers (VIN codes)/KIA"):** VIN positions 4–5 — `FA` = Sephia (1994–1997); `FB` = Sephia (1998–2001), Spectra (2000–mid-2004); `FE` = Spectra new design (mid-2004–2009). This is the same VIN-position convention the project already uses for other Kia/Hyundai codes.
2. **Real VINs (NHTSA-sourced decoders):** 2001 Kia Sephia `KNAFB121X15090419`; 2002 Kia Spectra `KNAFB161925053583`; 2003 Kia Spectra `KNAFB121835222791` and `KNAFB121X35248017` — all decode as Sephia/Spectra with VDS starting `FB`. (vincheck.me / carlook.net, NHTSA data.)
3. **GoAuto, "Kia Spectra (FB Spectra)"** — cited as a reference on the Wikipedia Kia Sephia article.
4. **carsart.net** lists the 2nd-gen Shuma (the European Sephia II) as **Generation: FB** (1997–2001 entries, 1.5/1.8); **modifiedlife.com** states "1998–2001 Chassis Codes: FB (2nd Generation / Sephia II)".

Why the previous pass left it blank: the Hyundai vehicle-spec worker's note said TecDoc-style catalogues file all Sephias under FA. That is a catalogue grouping, not a factory code — FA is genuinely the **1st**-gen code (see correction below), and TecDoc lumps both gens under it. The VIN evidence + GoAuto + generation listings outweigh a catalogue grouping.

### Correction found in the same check — Sephia 1st gen is FA, not FB

`hyundai-vehicles.js` line 90 currently says 1st gen (FB) with `chassisCodes: ["FB"]`. That is wrong, proven by the same sources: 1st-gen VINs are `KNAFA…` (1995 Sephia `KNAFA121XS5230571`; 1996 Sephia `KNAFA1256T5269145`, `KNAFA1255T5255866` — NHTSA complaint/decoding records), Wikibooks gives FA = Sephia 1994–1997, and auto-data.net / autodatalog.com both list the 1st gen as "Kia Sephia (FA)". So **FB was sitting on the wrong generation** — which is presumably why the 2nd gen looked codeless. Patch B in §5 fixes the 1st gen to FA. The 1st gen's `uncertain: false` is untouched (its only error was the code itself).

**Reconciliation warning for the coordinator:** `hyundai-parts.js` contains the string `Kia Sephia 1st gen (FB) 1992-1997` in 6 entries (lines 83, 86, 89, 100, 101, 159). If Patch B is applied, those 6 strings go stale and need `(FB)` → `(FA)`. The 2nd-gen parts strings (`Kia Sephia 2nd gen (Sephia II / Spectra) 1997-2003`) are unaffected — Patch A deliberately leaves the 2nd-gen generation label unchanged so no parts strings churn. Also note the Hyundai file's own note for the 2nd gen already mentions FB from VINs/GoAuto; Patch A replaces that note with the confirmed wording.

## 3. Still blank — why, and what was checked

### 3a. Early BYD (12 entries: F0, F3, F3 Plus/Surui, F6, G3, L3, G6, S6, S7, Qin 1st, Song 1st, Tang 1st)

**Why they stay blank:** pre-2018 BYD models have no published factory chassis/project code distinct from the model name. BYD's published project-code scheme (the kind the file already uses — Qin Pro `HA5H`, Song Pro `SA2`, Song Plus `SA3`, Tang 2nd gen `ST`, Han `HCH`) starts with the Dynasty-era cars from ~2018. For the early cars, the model name itself was the project designation.

Checked:
- Wikipedia model pages (BYD F3, F6, S6/S7, Qin, Song, Tang): infoboxes carry **no model-code field** for the 1st generations (contrast the 2nd-gen Tang `ST` / Qin Pro `HA5H` entries, which do have codes in the file).
- BitAuto, "BYD's project codes for various models" and "BYD Model Code and Name": lists `F0`, `F3`, `F6`, `G3`, `S6` etc. as the project codes — i.e. the name *is* the code. Filing `chassisCodes: ["F3"]` would duplicate the model name and add nothing.
- car.info generation labels the F3 generation `QCJ7160`, and the F3 owner's manual lists `QCJ7160A` / `QCJ7151A` series — **rejected as a chassis code**: QCJ numbers are Chinese MIIT type-approval numbers that vary by engine/variant within one generation (1.5 = QCJ7150/7151, 1.6 = QCJ7160; the F1/Flyer has QCJ7081/7090/7110). There is no single QCJ number per generation, and no other entry in the project uses a QCJ number. Same rejection the BYD/extras pass already applied to Tang's `EBQD9` export SKU.
- BYD S6 owner's manual: product models are `S6 / S6A / S6K` (trim/variant suffixes, not a chassis code). No code in Wikipedia, auto-data, or auto-db listings (generation shown as just "S6").
- NHTSA vPIC BYD VIN filing (2019) and vindecoderplus BYD VIN guide: cover 2019+ / bus VINs; no per-model code table for the early passenger cars. BYD VINs encode model in the VDS, but no public table maps VDS to a single code per early model.
- Qin 1st gen is the PHEV twin of the Surui (F3 Plus) and Tang 1st gen is based on the S6 — neither the donor nor the twin has a code, so no code can be inherited.

**Outcome:** all 12 stay blank with their existing "No public chassis code found — verify by VIN" notes. Re-check if BYD ever publishes a pre-2018 project-code list; do not adopt QCJ numbers.

### 3b. MG MG7 1st gen (2007–2013)

**Why it stays blank:** no MG7-specific code is published anywhere found. Wikipedia's MG7 article gives a model code (`IP42`) only for the 2nd gen (2022–); the 1st-gen infobox has no code field. The two codes sometimes attached to this car both belong to other cars: Rover 75 platform code `R40` is the British Rover's, and Roewe 750 codename `SAC528` is the 750's (Wikipedia Roewe 750: "codenamed SAC528 during development") — the file note already says neither applies to the MG7, and the new check confirms it (the 750 is a different, stretched-wheelbase car; the MG7 was built by Nanjing from the MG ZT). SAIC press, coolcarsinchina, chinacarhistory: no code. **Outcome:** stays blank.

### 3c. Ford Ranger NA, 2nd/3rd/4th gen (1990–1992 tail, 1993–1997, 1998–2012)

**Why they stay blank:** Ford never published a program/chassis code for the North American compact Ranger. Wikipedia (Ford Ranger; Ford Ranger (Americas)): "Produced across three generations using a single chassis architecture" — no code given for any of the three; the only Ranger program codes in circulation are the global T6 ones (`P375`, `P703`, already in the file for the T6 entries). 1cars.org's generation table lists the compact gens codeless and the T6 gens with codes. PullScout lists "—" for pre-T6 Rangers (as the file notes already say). VIN positions 5–6 `R1`/`R4` (2-door/4-door) are body codes, not chassis codes. **Outcome:** all 3 stay blank.

### 3d. Ford F-150, 8th gen tail (1990–1991) and 9th gen (1992–1996)

**Why they stay blank:** the 8th/9th gens are the 2nd/3rd redesigns of the 1980 F-Series architecture and Ford gave that architecture no program code; the program-code series starts with the 10th gen (`PN96`, already in the file). vindecoderplus's F-150 generation table: 9th gen = "Second update of 1980 architecture" (no code), 10th = "Ford P platform (PN96)". PullScout lists "—" for the 9th gen. Wikipedia F-Series (ninth generation): "the third generation of the F-Series body and chassis introduced for 1980" — no code. **Trap rejected:** aboutthecars.com calls the 9th gen "Known internally as the PN-96 platform" — wrong; PN96 is the 10th gen only (the file note already says this). Do not import that error. **Outcome:** both stay blank.

### 3e. Fiat Grande Panda, 1st gen (2025–2026)

**Why it stays blank:** no Fiat Tipo (project) number has been published for it. Checked: Wikipedia Fiat Grande Panda (infobox: Smart Car Platform, "Also called Fiat Argo X (Brazil)" — no code); Stellantis press release (no code); Fiat's official type-approval/VIN-format page (technicalinformation.fiat.com, dated 14 April 2024 — predates the car, no Grande Panda row); EU Safety Gate recall for the Grande Panda gives real VINs `VYFCRZYA5SZA00225`–`VYFCTHPX8SZA04268` — the car uses Stellantis's `VYF` VIN scheme, not the old Fiat `ZFA`+Tipo-number scheme (e.g. Panda 319 → ZFA169, Tipo → ZFA356), so no Tipo number can be read off a VIN. **Trap rejected:** what-breaks.com calls it "Type GP" — a single weak source, and Fiat Tipo codes are numeric (312/319/356…); "GP" looks like that site's own shorthand, not a factory code. One source is not enough under the 2+ rule anyway. **Outcome:** stays blank; re-check in 6–12 months — a Tipo number may surface in parts catalogues once the car is established (same watch as T-Roc Mk2).

### 3f. Volkswagen T-Roc Mk2 (2025–2026)

**Why it stays blank:** no Typ code has been published yet. Checked: Wikipedia Volkswagen T-Roc (page crawled 2026-12-03): 1st gen model code `A11/D11` (cabriolet `AC7/AC8`) is listed; the 2nd-gen infobox (production Nov 2025–present, MQB Evo) has **no model-code field at all**. auto-data / auto-db / qesot list the generation only as "T-Roc II". VW press releases (27 Aug 2025 launch; 18 Nov 2026 T-Roc R) give no code. The car only entered production in November 2025, so parts-catalogue (ETKA) codes have not surfaced publicly. **Outcome:** stays blank; re-check once 2026 cars are in catalogues/VIN decoders — a Typ code in the `D1x`/`A1x` family is likely to appear, but guessing it would be inventing a code.

## 4. Rejected candidates (do not use)

| Candidate | For | Why rejected |
|---|---|---|
| `QCJ7160` / `QCJ7151` etc. | BYD F3 (and by extension all early BYD) | MIIT type-approval numbers, vary by engine/variant within one generation; no single code per generation; no project entry uses QCJ numbers. |
| `F3`, `S6`, … as codes | Early BYD | The model name *is* the BitAuto-listed project designation; filing it as a chassis code duplicates the model name. |
| `EBQD9` | BYD Tang 1st gen | Export SKU, not a model code (already rejected in the BYD/extras pass). |
| `R40` | MG7 1st gen | Rover 75 platform code, not the MG7's. |
| `SAC528` | MG7 1st gen | Roewe 750 development codename, not the MG7's. |
| `PN96` / "PN-96" | F-150 9th gen | 10th-gen code only; one low-quality source misattributes it. |
| `R1` / `R4` | Ranger NA | VIN body codes (2-door/4-door), not chassis codes. |
| `GP` ("Type GP") | Grande Panda | Single weak source; Fiat Tipo codes are numeric. |
| `FA` for the 2nd-gen Sephia | Sephia II | TecDoc catalogue grouping; FA is the 1st-gen code (see §2). |
| Any guessed `D1x`/`A1x` Typ code | T-Roc Mk2 | No published source; guessing is inventing. |

## 5. Patch list (coordinator to apply — no file was edited by this worker)

Only Patch A and Patch B. After both, blanks go 21 → 20 and `hyundai-vehicles.js` goes to 0 missing chassis / 0 uncertain.

### Patch A — fill the blank (hyundai-vehicles.js, line 91)

OLD (line 91):
```
  {"make": "Kia", "model": "Sephia", "generation": "2nd gen (Sephia II / Spectra)", "yearStart": 1997, "yearEnd": 2003, "chassisCodes": [], "bodyStyles": ["4-dr sedan", "5-dr liftback"], "regions": ["NA", "KR", "EU", "AU"], "trims": ["LS", "GS", "Spectra"], "engines": ["1.5", "1.6", "1.8"], "transmissions": ["5MT", "4AT"], "platformSharedWith": ["Hyundai Elantra 2nd gen"], "notes": "Spectra in NA from 2000; Shuma in Europe. No distinct 2nd-gen chassis code is published — TecDoc-style catalogues file all Sephias under FA, while Sephia II VINs (e.g. KNAFB…) and GoAuto use FB; verify by VIN. Production 1997–2003 (export to 2004). The 2004+ Spectra is the Cerato LD — see Forte.", "uncertain": true},
```

NEW (line 91):
```
  {"make": "Kia", "model": "Sephia", "generation": "2nd gen (Sephia II / Spectra)", "yearStart": 1997, "yearEnd": 2003, "chassisCodes": ["FB"], "bodyStyles": ["4-dr sedan", "5-dr liftback"], "regions": ["NA", "KR", "EU", "AU"], "trims": ["LS", "GS", "Spectra"], "engines": ["1.5", "1.6", "1.8"], "transmissions": ["5MT", "4AT"], "platformSharedWith": ["Hyundai Elantra 2nd gen"], "notes": "Spectra in NA from 2000; Shuma in Europe. Chassis code FB — Kia VIN vehicle-line code (positions 4–5): 1st gen is FA (KNAFA… VINs, e.g. 1995–96 Sephia), 2nd gen is FB (KNAFB… VINs, e.g. 2001 Sephia, 2002–03 Spectra); also GoAuto 'FB Spectra' and carsart generation FB. TecDoc-style catalogues file all Sephias under FA — a catalogue grouping, not the factory code. Production 1997–2003 (export to 2004). The 2004+ Spectra is the Cerato LD — see Forte.", "uncertain": false},
```

Changes on this line only: `chassisCodes: []` → `["FB"]`; notes rewritten to the confirmed wording (old note's TecDoc/verify-by-VIN claim is superseded); `uncertain: true` → `false`. This was the last blank chassis code and the last `uncertain: true` in `hyundai-vehicles.js` (per the Hyundai vehicle-spec report), so the file goes to 0 / 0.

Patch B full lines for reference (line 90, directly above):

OLD (line 90):
```
  {"make": "Kia", "model": "Sephia", "generation": "1st gen (FB)", "yearStart": 1992, "yearEnd": 1997, "chassisCodes": ["FB"], "bodyStyles": ["4-dr sedan", "5-dr liftback"], "regions": ["NA", "KR", "EU", "AU"], "trims": ["RS", "GS", "LS"], "engines": ["1.5", "1.6", "1.8"], "transmissions": ["5MT", "4AT"], "platformSharedWith": ["Hyundai Elantra 1st gen"], "notes": "Kia's first own compact sedan (Mazda-based). Mentor in some markets.", "uncertain": false},
```

NEW (line 90):
```
  {"make": "Kia", "model": "Sephia", "generation": "1st gen (FA)", "yearStart": 1992, "yearEnd": 1997, "chassisCodes": ["FA"], "bodyStyles": ["4-dr sedan", "5-dr liftback"], "regions": ["NA", "KR", "EU", "AU"], "trims": ["RS", "GS", "LS"], "engines": ["1.5", "1.6", "1.8"], "transmissions": ["5MT", "4AT"], "platformSharedWith": ["Hyundai Elantra 1st gen"], "notes": "Kia's first own compact sedan (Mazda-based). Mentor in some markets.", "uncertain": false},
```

### Patch B — correction found during this work (hyundai-vehicles.js, line 90)

Fix the 1st-gen Sephia code FB → FA (evidence in §2). Only two fragments change on this line; everything else stays identical:

- OLD: `"generation": "1st gen (FB)"` → NEW: `"generation": "1st gen (FA)"`
- OLD: `"chassisCodes": ["FB"]` → NEW: `"chassisCodes": ["FA"]`

(`uncertain` stays `false`; notes unchanged. Full old/new lines are in the Patch A block's file context — line 90 sits directly above line 91.)

**Reconciliation after Patch B:** `hyundai-parts.js` has 6 entries containing the string `Kia Sephia 1st gen (FB) 1992-1997` (lines 83, 86, 89, 100, 101, 159) — those need `(FB)` → `(FA)`. Flag to the Hyundai parts worker / coordinator; not part of this patch.

## 6. Method & sources

- Enumeration: Node `vm` eval of all 18 live `*-vehicles.js` files + line grep; counts cross-checked against `.project/TASKS.md` vehicle-spec pass reports.
- Research: Wikipedia model pages (BYD F3/S6/Qin/Song/Tang, Kia Sephia, MG7, Roewe 750, Fiat Grande Panda, Volkswagen T-Roc, Ford Ranger, Ford F-Series 9th gen), Kia + Fiat VIN-code tables (Wikibooks), real VINs via NHTSA-sourced decoders (vincheck.me / carlook.net) and NHTSA complaint records, GoAuto (via Wikipedia), carsart.net, modifiedlife.com, BitAuto BYD project-code lists, BYD F3/S6 owner's manuals (ManualMachine), car.info, Stellantis/Fiat press and Fiat's official type-approval page, EU Safety Gate recall notice (Grande Panda VINs), vindecoderplus F-150 table, PullScout generation tables, 1cars.org Ranger table.
- Rule applied throughout: 2+ independent sources agreeing before a code is called proven; platform codes, type-approval numbers, export SKUs, VIN body codes and catalogue groupings are not chassis codes.

## 7. Open follow-ups (not this worker's job)

- Re-check Grande Panda and T-Roc Mk2 in ~6 months (mid-2027): a Fiat Tipo number and a VW Typ code are both likely to surface in parts catalogues once the cars are established.
- Re-check early BYD only if BYD publishes a pre-2018 project-code list; do not adopt QCJ numbers.
- The 20 remaining blanks are now all "no published code" cases, not "not yet looked" cases — future passes should treat them as watch-list items, not gaps to fill by guessing.
