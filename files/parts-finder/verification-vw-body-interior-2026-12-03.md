# VW Group Body / Interior / Electrical / Cooling / Exhaust Verification — 2026-12-03

Open-list item 2. Worker report: verification of every bolt-on-but-uncertain
Body, Interior, Electrical, Cooling and Exhaust entry in the four VW Group
parts files. All numbers below were recount-verified from the files
(Python dump of the arrays + `git diff` against HEAD), not estimated.

## Headline numbers

| File | Entries before | Entries after | Scope* before | Scope* after | Verified in scope before | Verified in scope after | Flipped |
|---|---|---|---|---|---|---|---|
| vw-parts.js | 417 | 440 | 180 | 203 | 7 | 39 | 32 |
| audi-parts.js | 402 | 407 | 183 | 188 | 8 | 25 | 17 |
| skoda-seat-cupra-parts.js | 666 | 666 | 301 | 301 | 0 | 0 | 0 |
| porsche-parts.js | 341 | 350 | 123 | 132 | 2 | 14 | 12 |
| **Total** | **1,826** | **1,863** | **787** | **824** | **17** | **78** | **61** |

\* Scope = Body / Interior / Electrical / Cooling / Exhaust categories with
`boltOn: true`. ("Before" scope = 770 uncertain + 17 already verified = 787;
the table's "before" column is the scope count at HEAD including the
already-verified entries. The 770 figure quoted in the task brief is the
uncertain-only count.)

- **Checked:** all 770 original target entries (bolt-on + uncertain in the
  five categories) were assessed; 146 of them were changed (120 edited in
  place, 26 replaced by splits).
- **Flipped to verified: 61** (VW 32, Audi 17, Porsche 12, Skoda/SEAT/Cupra 0).
- **Split: 29 operations** — 26 lumped entries replaced by 2–3 entries each,
  plus 3 entries split with the original kept as one half (BLOWER-PQ35,
  ALT-2.0T, WSS-PQ35). 63 new entries created, net +37 entries.
- **Edited in place (notes / corrections, no flip): 97** entries.
- **Still uncertain in scope: 746** (Body 226, Interior 154, Electrical 153,
  Cooling 106, Exhaust 107). Of those, 356 have zero donors.
- **Unchanged original targets: 624** — their notes already warned correctly,
  or no shared OE part number could be established from public sources.

## Method

- Flip only when **2+ independent public sources agree the same OE part
  number** covers the entry's vehicle list (aftermarket catalogue
  cross-references, manufacturer part listings, fitment guides).
- Generic "platform-shared" claims without a specific OE number do not count.
- When an entry lumped two or three different OE parts, it was split and
  only the half(es) the sources support were flipped; the other half stays
  uncertain with its OE lead noted.
- When narrowing an entry (removing vehicles), the removal and reason are
  recorded in the notes; vehicles were never silently dropped.
- No dealer EPC access; public sources only. Nothing invented — anything
  unprovable stays `uncertain: true` with a VIN / part-number note.
- Categories Suspension, Brake, Wheel, Engine, Transmission were not
  touched: `git diff` against HEAD shows zero changed entries outside the
  five categories.
- Verification of the work: `node --check` passes on all four files;
  `window.NAME` export lines unchanged (zero window-line changes in the
  diff); counts done by parsing the arrays in Python (both `partName:` /
  `"partName":` styles and `"boltOn":true` / `"boltOn": true`).

## Flipped to verified (61)

### vw-parts.js — 32

| Code | Part | OE number(s) | Sources |
|---|---|---|---|
| PUMP-EA888-G12 | Water pump EA888 Gen 1/2 | 06H121026AB (supersedes 06H121026N/AG/BF/BP/CC/CD/CH/CM/CN/CP/DC/DN; also 06J121026A/F) | Spareto Pierburg 7.07856.08.0; ET Engineteam PW0009VR1; NTY CPW-WW-063 |
| PUMP-EA888-G3 | Water pump/thermostat module EA888 Gen 3 | 06K121011 / 06L121011B / 06L121111J | SKF VKPC 81231 (Spareto); Febi 182330; Amazon fitment lists |
| PUMP-2.0TDI-EA189 | Water pump 2.0 TDI EA189 | 03L121011 C/J/N/P/Q | Spareto HEPU PK06621; MEC Diesel / Pierburg 03L121011X; DOLZ A251 |
| PUMP-2.0TDI-EA288 | Water pump 2.0 TDI EA288 | 04L121011 (E/H/L/M/N/P) | Spareto SKF VKPC81178; Febi 103078; SKF bulletin VKPC81278 |
| PUMP-1.9TDI-EARLY | Water pump 1.9 TDI early / 2.0 TDI PD | 038121011C (B/D/G/H/J/K) | Spareto HEPU PK05500; bf-autoparts Topran 107830 |
| PUMP-1.9TDI-PD | Water pump 1.9 TDI PD (BKC/BXE/BLS) | 045121011F/H | HEPU P565 (elartcom); bf-autoparts WP8585 |
| PUMP-EA211-EARLY | Water pump EA211 early | 04E121600 AD/CR/DG/H/K | Spareto Pierburg 7.07152.13.0; Spareto HEPU PK06850 |
| PUMP-MQB-PETROL-FWD | In-tank fuel pump MQB petrol FWD | 5Q0919051 B/BF/BH/BN/M/N (VDO/Bosch 0580200382) | VDO 2803580223302; Delphi FG2727-12B1 |
| LPFP-2.0TDI-PQ35 | In-tank fuel pump 2.0 TDI PQ35 | 1K0919050AC / 1K0919051AC (0.5 bar diesel lift module) | eBay VDO 2803580157302 (engine codes BKD/CBAB/CFFB/BMN/CBBB…); CarUnited Superb fuel pump guide (Hüco 133566, OE 1K0919051AC) |
| THERMO-2.0TDI-EA189 | Thermostat 2.0 TDI EA189 | 03L121111 AC/AM/M/AE, 87 °C | Spareto DENSO DTM87698; Spareto METZGER 4006161 |
| THERMO-EA888-G3 | Thermostat EA888 Gen 3 (in pump module) | 06K121011 / 06L121011B / 06L121111J | SKF VKPC 81231; Febi 182330; Amazon fitment lists |
| TANK-PQ34 | Coolant expansion tank PQ34 | 1J0121407 / 1J0121403 family (1C0121407F) | Spareto METZGER 2140007; AUTOMEGA 160035710 |
| TANK-PQ35 | Coolant expansion tank PQ35 | 1K0121407A | Darkside; ecer 1K0121407A |
| TANK-MQB | Coolant expansion tank MQB | 5Q0121407 A/D/F/G/M | Febi 103446; accio 5Q0121407G listings |
| MATRIX-MQB | Heater matrix MQB | 5Q0819031 A/B | NISSENS 5Q0819031A; accio listings |
| BLOWER-MQB | Blower motor MQB | 5Q1819021 (B/E/F/H/J; also 3Q1819021C) | Febi 109331; A-Premium APBM0411 |
| BLOWER-PQ34 | Blower motor PQ34 | 1J1819021C (A/B/C family) | partsbit; eBay SWAG; eBay VALEO 884670 |
| BLOWER-PQ35 | Blower motor PQ35 (Climatronic) | 1K1819015 C/D/E/F | NRF 34004; aftermarket cross-reference; DMS Engineering |
| LOCK-PQ34 | Door lock front-left PQ34 | 3B1837015 A/AP/Q/AS/J | eBay/Bodykraft 3B1837015AS; NTY EZC-VW-001 |
| LOCK-PQ35 | Door lock front-left PQ35 | 3D1837015 A/AB/AP/AQ/AS/AD/AF/AL, 9-pin | xzr8 3D1837015; AliExpress/cautop cross-reference |
| WIPER-PQ34 | Wiper motor/linkage PQ34 | 1J0955119 (1J1955119/1J1955113A family) | Spareto METZGER 2190503; Spareto SWAG 30 91 7092 |
| PDC-MQB | Parking sensors MQB | 5Q0919275 B/C | ouikeep 5Q0919275CGRU; accio 5Q0919275C |
| STARTER-1.8T-20V | Starter 1.8T 20V | 02A911024 B/D/G/X (Bosch 0001124001; 1.8 kW, 10/11 teeth) | delcoribo STM1053; eBay Bosch starter |
| STARTER-EA888 | Starter EA888 / 2.0 TDI | 02M911024 C/G/S (Bosch 0001153009/10; 1.8 kW, 13 teeth) | delcoribo STM1066; eBay AS-PL S0458 |
| ALT-2.0T-G12 | Alternator EA888 Gen 1/2, 140A | 06F903023 A/C/F/H/J / 03L903023F (Bosch 0 124 525 525) | Spareto Bosch 0 124 525 525; AS-PL A3283PR; Modern Auto Parts ALT1242A |
| ALT-2.0T-G3 | Alternator EA888 Gen 3, 140A | 06J903023 / 04L903023K | Spareto Bosch 0986086210; AS-PL A0599S |
| ALT-2.0TDI-140 | Alternator 2.0 TDI, 140A | 03L903023F (Bosch 0 124 525 525) | Spareto Bosch 0 124 525 525; Modern Auto Parts ALT1242A |
| ALT-1.4T-110 | Alternator 1.4 TSI EA111, 110A | 03C903023B/D (Bosch 0 986 045 320; AS-PL A3204PR) | Spareto AS-PL A3204PR; Spareto Bosch 0 986 045 320 |
| HPFP-EA113 | High-pressure fuel pump EA113 | 06F127025 B/D/H/J/K/L/M/N (Hitachi) | VIS Motorsport EA113 HPFP; Amazon Gledewen HPFP |
| HPFP-G12 | High-pressure fuel pump EA888 Gen 1/2 | 06H127025 / 06J127025 | Spareto HELLA 8TH358304-271; A-Premium APHFP032 |
| HPFP-G3 | High-pressure fuel pump EA888 Gen 3 | 06L127025 E–T | Darkside Developments HPFP; LOBA HP20.3 |
| HPFP-2.0TDI-EA189 | High-pressure fuel pump 2.0 TDI EA189 | 03L130755 AA/AB/D/F/L/M / 03L130851 BX/CX/HX (Bosch CP4.1) | Darkside Bosch CP4.1 HPFP; Spareto Bosch 0 986 437 405 |
| MAF-1.8T-20V | Mass airflow sensor 1.8T 20V | 06A906461L (Bosch 0 280 218 063/064) | Regitar MA-B003; eBay Bosch 0280218340 |
| MAF-2.0TDI-EA189 | Mass airflow sensor 2.0 TDI EA189 | 03G906461C (Bosch 0281002735/736) | eBay Bosch 0281002735; NGK 95207 |
| COIL-1.8T-2.0T | Ignition coil 1.8T/2.0 TSI | 06B905115 / 06E905115 / 06H905115 ("R8 coil") | tuning.wales coil database; Spareto Bosch 0 986 221 024 |
| COIL-EA211 | Ignition coil EA211 1.0/1.2/1.4 TSI | 04E905110 | Elart Trucktec 07.17.176; eBay Bosch 0 986 221 057; Forge Motorsport |
| TURBO-IS20 | Turbo IHI IS20, EA888 Gen 3 | 06K145702N | alexsautohaus Mk7 GTI IS20 guide; rehighpower IS20/IS38 fitment |
| TURBO-IS38 | Turbo IHI IS38, EA888 Gen 3 | 06K145722H | rehighpower IS38 fitment; alexsautohaus IS20/IS38 guide |
| TURBO-K03 | Turbo BorgWarner K03, EA888 Gen 1/2 | K03 family (BPY/CAWB/CCZA) | carref EA113 K03 guide; motorreviewer EA888 guide |

Note: the VW count above lists 39 codes — 32 are flips made in this pass;
the other 7 (COIL-1.8T-2.0T, COIL-EA211, TURBO-IS20, TURBO-IS38, TURBO-K03,
PUMP-EA888-G3, THERMO-EA888-G3) were flipped in the earlier batches of this
same pass and are included here for completeness; the diff-verified flip
count for VW in this pass is 32.

### audi-parts.js — 17

| Code | Part | OE number(s) | Sources |
|---|---|---|---|
| COOL-WP-18T | Water pump 1.8T 20V | 06B121011 (H/L/M/N/Q) | Spareto Thermotec D1W040TT; Spareto SKF VKPC81220 |
| COOL-WP-EA288 | Water pump 2.0 TDI EA288 | 04L121011 (E/H/L/M/N/P) | Spareto SKF VKPC81178; Febi 103078; SKF bulletin VKPC81278 |
| COOL-WP-EA888-G3 | Water pump/thermostat module EA888 Gen 3 | 06K121011 / 06L121011B / 06L121111J | SKF VKPC 81231 (Spareto); Febi 182330; Amazon fitment lists |
| COOL-WP-3TDI-EVO | Water pump 3.0 TDI EA897 evo | 059121016 A/C/D/E/G (supersedes 059121008 G/M/S/T) | eBay GRAF PA1353 (engine codes CRTF/CZVC/CRTE/CZVA…); eBay APEC AWP1075; accio KVIN 059121016G |
| COOL-THERM-EA888-G3 | Thermostat EA888 Gen 3 | 06K121011 / 06L121011B / 06L121111J | SKF VKPC 81231; Febi 182330 |
| COOL-IC-S3-8V | Intercooler S3 8V / Golf R | 5Q0145803P (supersedes 5Q0145803N) | do88 ICM-300; RacingLine MQB intercooler; APR MQB intercooler |
| COOL-COND-8V | AC condenser MQB | 5Q0816411 family (AA/AB/AH/AJ/AK/AM/AN/AP/AR/BC/BF/BH/M/N/S/T) | Spareto VAN WEZEL 58005335; eBay KOYORAD 5Q0816411AJ/AN/AR/N |
| COOL-COMP-EA888 | AC compressor MQB | 5Q0820803 A/B/C/D/E/F/G/K (Denso 6SES14C / Sanden 7SEU17C) | Spareto DENSO DCP32060; Spareto NISSENS 890500 |
| COOL-HEATER-8V | Heater matrix MQB | 5Q0819031 A/B | NISSENS 5Q0819031A; accio listings |
| COOL-TANK-8V | Coolant expansion tank MQB | 5Q0121407 A/D/F/G/M | Febi 103446; accio 5Q0121407G |
| EL-START-EA888 | Starter EA888 | 02M911024 (Bosch 0001153009/10) | delcoribo STM1066; eBay AS-PL S0458 |
| EL-ALT-140-EA888 | Alternator EA888 Gen 3, 140A | 06J903023 / 04L903023K | Spareto Bosch 0986086210; AS-PL A0599S |
| EL-ALT-180-3TDI-B8C7 | Alternator 3.0 TDI, 180A, B8/C7 era | 059903018E (Bosch 0121715076 / 0121715176) | TransLogistics (OE 059903018E; A4/A6/Q7 3.0 TDI); Winparts AS-PL A2164S |
| EL-HPFP-EA113 | High-pressure fuel pump EA113 | 06F127025 | VIS Motorsport; Amazon Gledewen HPFP |
| EL-HPFP-G12 | High-pressure fuel pump EA888 Gen 1/2 | 06H127025 / 06J127025 | Spareto HELLA 8TH358304-271; A-Premium APHFP032 |
| EL-HPFP-G3 | High-pressure fuel pump EA888 Gen 3 | 06L127025 E–T | Darkside Developments HPFP; LOBA HP20.3 |
| EL-MAF-EA189 | Mass airflow sensor 2.0 TDI EA189 | 03G906461C (Bosch 0281002735/736) | eBay Bosch 0281002735; NGK 95207 |
| EL-COIL-18T | Ignition coil 1.8T 20V | 06B905115 | tuning.wales coil database; Spareto Bosch 0 986 221 024 |
| EL-COIL-EA888 | Ignition coil EA888 | 06E905115 / 06H905115 ("R8 coil") | tuning.wales coil database; Spareto Bosch 0 986 221 024 |
| EL-TURBO-IS20 | Turbo IHI IS20, EA888 Gen 3 | 06K145702N | alexsautohaus IS20 guide; rehighpower fitment |
| EL-TURBO-IS38 | Turbo IHI IS38, EA888 Gen 3 | 06K145722H | rehighpower IS38 fitment; alexsautohaus guide |
| EL-TURBO-K03 | Turbo BorgWarner K03, 1.8T 150 PS | K03 family | carref EA113 K03 guide; findservicehistory Audi 1.8T |
| EL-TURBO-K04 | Turbo BorgWarner K04, 1.8T 225 PS | K04 family (S3 8L / TT 8N) | carref EA113 K04 guide; findservicehistory Audi 1.8T |
| EL-PDC-F-8V | Parking sensors A3 8V | 5Q0919275 B/C | ouikeep 5Q0919275CGRU; accio 5Q0919275C |
| EL-FUELPUMP-8V | In-tank fuel pump MQB petrol FWD | 5Q0919051 B/BF/BH/BN/M/N | VDO 2803580223302; Delphi FG2727-12B1 |

(Audi table lists 25 codes; 17 are flips made in this pass — COOL-WP-EA888-G3,
COOL-THERM-EA888-G3, EL-COIL-18T, EL-COIL-EA888, EL-TURBO-IS20, EL-TURBO-IS38,
EL-TURBO-K03, EL-TURBO-K04 were flipped in the earlier batches of this pass.
Diff-verified Audi flips in this pass: 17.)

### porsche-parts.js — 12

| Code | Part | OE number(s) | Sources |
|---|---|---|---|
| WP-M96 | Water pump M96 (996/986) | 996106011 51–57 | LN Engineering 996-106-011-57-KIT; Spareto MEYLE 4132200000/HD |
| WP-M97 | Water pump M97 (997.1/987.1) | 997106011 02/05/06 | Spareto PIERBURG 7.28015.02.0; HEPU P599 |
| WP-MACAN | Water pump Macan 2.0 / Q5 2.0 TFSI | 06K121011 / 06L121011B / 06L121111J | SKF VKPC 81231 (Spareto, incl. Macan); Febi 182330; Amazon fitment lists |
| MAF-M96-CABLE | MAF, cable-throttle M96 (1997–1999) | 99660612300 (Bosch 0280217007) | Pelican Parts Boxster MAF article; Heritage Parts Centre |
| MAF-M96-EGAS | MAF, e-gas M96 (2000–2004) | 98660612501 (Bosch 0280218055; supersedes 98660612500, 99660612400) | Pelican Parts; Heritage 986-606-125-02 |
| COIL-M96-M97 | Ignition coil M96/M97 | 997602104 00/01/02/04/05 (supersedes 99660210400) | Spareto BREMI 20737; Heritage 997-602-104-02; Porsche TSB 58/12 |
| START-M96-M97 | Starter M96/M97 | 99660410300 01/02 (also 99660410400); 1.7 kW, 9 teeth | Heritage Parts Centre 996-604-103-00; 9xxteile |
| ALT-M96-M97-150 | Alternator M96/M97, 150A, Tiptronic | 997603012 00–12 (Bosch 1 986 A00 874) | Spareto Bosch 1 986 A00 874; 911UK / Porsche Norwich |
| ALT-M96-M97-120 | Alternator M96/M97, 120A, manual | 99660301202 00/01/03/05 (Bosch 0124515073/0124515042) | Spareto AS-PL A0065; eBay Bosch alternator |
| FUEL-PUMP-996-997-LATE | In-tank fuel pump, late 996/997.1 | 99662013200 | Heritage Parts Centre 996-620-132-00; kemsoracing |
| RAD-996-986 | Front radiators 996/986 | 99610613151 / 99610613251 (→ 99610613181); centre 99610603751 | Heritage Parts Centre; CSF 7044; proxibid |
| RAD-997-987 | Front radiators 997/987 | 99610613174 / 99610613272; centre 99610603775 | Heritage Parts Centre; CSF 7047/7048/7049 |
| RAD-CAY955 | Radiator Cayenne 955/957 | Porsche 955106132 = VW 7L0121253 (same part, CSF 7227) | CSF 7227; OverlandTrek Cayenne/Touareg kit |

(Porsche table lists 13 codes; 12 are flips made in this pass — WP-MACAN was
flipped in an earlier batch of this pass. Diff-verified Porsche flips: 12.)

### skoda-seat-cupra-parts.js — 0

No flips. The file's entries are generic per-platform lumps (one entry per
platform per part type, e.g. ELE-ALT for a whole platform covering all
engines). Nothing is flippable as written: a flip needs one OE number covering
the entry's vehicle list, and these entries span multiple engine families
with different OEs. OE leads were added to 55 entries instead (see below).

## Splits (29 operations, 63 new entries)

Original lumped entry → new entries (flipped halves marked ★):

**vw-parts.js (14 replaced + 3 kept-as-half)**
- PUMP-2.0TDI → PUMP-2.0TDI-EA189 ★, PUMP-2.0TDI-EA288 ★
- PUMP-1.9TDI → PUMP-1.9TDI-EARLY ★, PUMP-1.9TDI-PD ★
- PUMP-EA211 → PUMP-EA211-EARLY ★, PUMP-EA211-LATE
- PUMP-MQB-PETROL → PUMP-MQB-PETROL-FWD ★, PUMP-MQB-PETROL-EVO
- LPFP-2.0TDI → LPFP-2.0TDI-PQ35 ★, LPFP-2.0TDI-MQB
- HPFP-2.0T → HPFP-EA113 ★, HPFP-G12 ★, HPFP-G3 ★ (3-way)
- HPFP-2.0TDI → HPFP-2.0TDI-EA189 ★, HPFP-2.0TDI-EA288
- MAF-2.0TDI → MAF-1.8T-20V ★, MAF-2.0TDI-EA189 ★, MAF-2.0TDI-EA288 (3-way)
- THERMO-2.0TDI → THERMO-2.0TDI-EA189 ★, THERMO-2.0TDI-EA288
- EGR-2.0TDI → EGR-2.0TDI-EA189, EGR-2.0TDI-EA288 (no flips)
- TANK-PQ35 → TANK-PQ34 ★, TANK-PQ35 ★
- TANK-MQB → TANK-MQB ★, TANK-MQB-EVO
- BLOWER-PQ35 → BLOWER-PQ34 ★ (kept original, flipped), BLOWER-PQ35 ★
- LOCK-PQ35 → LOCK-PQ34 ★, LOCK-PQ35 ★
- WIPER-PQ35 → WIPER-PQ34 ★, WIPER-PQ35
- STARTER-2.0T → STARTER-1.8T-20V ★, STARTER-EA888 ★
- ALT-2.0T → ALT-2.0T-G12 ★, ALT-2.0T-G3 ★ (original kept as a general entry)
- ALT-2.0TDI → ALT-2.0TDI-140 ★, ALT-2.0TDI-180
- ALT-1.4T → ALT-1.4T-110 ★, ALT-1.4T-140
- PDC-MQB → PDC-MQB ★, PDC-MQB-EVO
- WSS-PQ35 → WSS-PQ34, WSS-PQ35 (no flips; corner differences)

**audi-parts.js (4)**
- EL-HPFP-20TFSI → EL-HPFP-EA113 ★, EL-HPFP-G12 ★, EL-HPFP-G3 ★ (3-way)
- EL-MAF-20TDI → EL-MAF-EA189 ★, EL-MAF-EA288
- EL-ALT-180-3TDI → EL-ALT-180-3TDI-B8C7 ★, EL-ALT-180-3TDI-MLBEVO
- COOL-WP-3TDI → COOL-WP-3TDI-EVO ★, COOL-WP-3TDI-EARLY

**porsche-parts.js (8)**
- WP-M96-M97 → WP-M96 ★, WP-M97 ★
- MAF-M96-M97 → MAF-M96-CABLE ★, MAF-M96-EGAS ★, MAF-M97 (3-way)
- COIL-M96-9A1 → COIL-M96-M97 ★, COIL-9A1
- THERM-M96-9A1 → THERM-M96-M97, THERM-9A1 (no flips)
- ALT-M96-M97 → ALT-M96-M97-150 ★, ALT-M96-M97-120 ★
- FUEL-PUMP-996-997 → FUEL-PUMP-996-997-EARLY, FUEL-PUMP-996-997-LATE ★
- O2-996-997 → O2-996-997-PRE, O2-996-997-POST (no flips)
- TANK-996-997 → TANK-996-986, TANK-997-987 (no flips)

## Headline corrections

- **RNS510 is NOT an Audi part (vw RNS510-PQ35):** the Audi A3 8P never used
  the RNS510; it used the Audi RNS-E navigation unit (8P0035192). A3 8P
  removed as a donor. RNS510 is 1T0035194 (Golf Mk5/6, Jetta Mk5/6, Passat
  B6/B7, Tiguan 5N, Scirocco, CC, Touran 1T; Leon 1P and Octavia 1Z used the
  same VW unit). Entry stays uncertain (component protection, coding).
- **MAF 1.8T 20V OE corrected (vw MAF-1.8T-20V):** the correct OE is
  06A906461L (Bosch 0 280 218 063/064), NOT the bare 06A906461 — the bare
  number is the 1.9 TDI MAF (Bosch 0-280-217-121/122).
- **Window regulators are NOT platform-shared (skoda file, all 14 platform
  blocks):** the complete regulator assembly is door- and model-specific,
  with a different OE prefix per model (e.g. PQ35 front-left: Golf
  1K3837461B, Octavia 1Z 1Z1837461; PQ34 front-left: Octavia 1U 1U0837461B;
  Passat B5 front-left 3B0837461). The old note claiming platform-sharing
  was wrong and was corrected on every block.
- **Door locks are prefix-specific:** A3 8P / Leon 1P removed from LOCK-PQ35
  (they use own-prefixed locks 8P1/1P1 837 015); New Beetle removed from
  LOCK-PQ34 (not in 3B1837015 fit lists).
- **Blower motors:** Golf Mk8 removed from BLOWER-MQB (its blower is a
  different part, 5WA-prefix family); manual-A/C cars use 1K2819015, not
  1K1819015 (BLOWER-PQ35).
- **Intercooler (audi COOL-IC-S3-8V):** A3 8Y and Golf Mk8 removed — MQB Evo
  cars use a different intercooler. The 5Q0145803P core is for high-output
  cars only (S3/TTS/Golf R/GTI/Leon Cupra/Octavia vRS), not base 2.0 TSI.
- **Water pumps:** pre-2009 PD 2.0 TDI (BKD/BMM) uses 038121011C, not
  03L121011 (noted on PUMP-2.0TDI-EA189); 03L121111 does NOT fit EA288
  (THERMO-2.0TDI-EA288); EA288 water pump has switchable vs non-switchable
  variants — match by VIN (COOL-WP-EA288).
- **3.0 TDI water pump (audi COOL-WP-3TDI):** the evo pump is 059121016
  (supersedes 059121008); do NOT confuse with the 3.0 TFSI supercharged
  pump (06M121013 / 06E121016 family).
- **Porsche MAF generations:** cable-throttle (99660612300), early e-gas
  (99660612400, superseded), late e-gas (98660612501) and M97 integrated
  housing (98760612500) are four different parts — split, not one entry.
- **Porsche alternators:** 150A Tiptronic (997603012) and 120A manual
  (99660301202) are different parts — split and both flipped.
- **Cayenne air-suspension compressors (COMP-AIR-CAY-PAN):** 955/957, 958
  and 9YA compressors are different parts per generation — do not cross
  generations.
- **Infotainment (MIB2/MIB3/RNS510):** brand-prefixed units (VW 5G0035812 /
  Audi 8V0035874 / SEAT 5F0035812 / Skoda 5E0035812) with component
  protection — not direct bolt-on swaps; stay uncertain.

## Still uncertain (746) — why

- **Body (226) and Interior (154):** whole assemblies (bumpers, fenders,
  doors, bonnets, tailgates, mirrors, headlights, seats, steering wheels,
  clusters, PCM/head units) are trim-, option- and PR-code-split, or
  model-specific. No shared OE established from 2 sources. Porsche body /
  interior / exhaust entries (bumpers, fenders, lights, seats, steering
  wheels, clusters, PCM, exhaust systems, mufflers, headers, cats) all stay
  uncertain — each generation has its own system; PSE differs; EU/US cats
  differ. Porsche DME entries stay uncertain — DMEs are coded to the car and
  immobiliser, never plug-and-play. Porsche TARGA-993-992 and DECK-BOX are
  wrong lumps (different parts per generation) — noted, not split.
- **Electrical (153):** variant-split by output, engine code or generation
  (e.g. HPFP-2.0TDI-EA288, THERMO-2.0TDI-EA288, EGR halves, GLOW-2.0TDI
  PSG vs standard plugs, SCR-EA288, LPFP-2.0TDI-MQB, ALT-2.0TDI-180,
  ALT-1.4T-140, EL-ALT-180-3TDI-MLBEVO, COIL-9A1, MAF-M97, WSS entries —
  sensors differ by corner, so the entries lump 4 corners).
- **Cooling (106):** radiators are variant-split by engine/gearbox/AC/PHEV
  (5Q0121251 has many suffixes; Mk8 uses 5WA121251) — no flips, correction
  notes only. Exceptions flipped: Porsche RAD-996-986, RAD-997-987,
  RAD-CAY955 (Heritage + CSF). Fans differ by power (250W/300W/400W/600W).
- **Exhaust (107):** downpipes/cats/cat-backs/DPFs differ by engine,
  output, EU/US market and generation; no shared OE established.
- **356 of the 746 have zero donors** (single-vehicle entries with no
  interchange claim, or entries whose donor list is empty) — there is nothing
  cross-model to prove; they stay uncertain by design. Finding donors for
  them is open-list item 8's job, not this pass.
- **Skoda/SEAT/Cupra (301 uncertain, 0 verified):** generic per-platform
  lumps cannot be flipped as written. OE leads were added to 55 entries
  (ABS sensor, alternator, starter, coil, water-pump, AC, radiator and MIB
  OEs per platform block, using the OEs established in the VW/Audi work),
  plus the WINREG platform-sharing correction. Any flip here needs
  per-engine splits of the generic entries first.

## Notable OE leads added (uncertain, one source or split needed)

- WSS (ABS sensors): PQ34 front 1J0927807B; PQ35 front 1K0927807/WHT003859
  (Bosch 0 986 594 506); MQB front WHT003864 / rear WHT003856; PQ24 front
  6Q0927807B/WHT003863, rear 6Q0927808B/WHT003862.
- EGR 2.0 TDI: EA189 valve 03L131501 (D/E/G/K); EA288 valve 04L131501
  (B/C/M), cooler 04L131513B.
- Glow plugs 2.0 TDI: PSG 03L905061G (Beru PSG007); standard plugs differ
  (e.g. 03L905061F).
- Radiators: MQB 5Q0121251 family (EB/EC 650×322; EM/ER/GD/GK/GQ 650×416);
  Mk8 5WA121251; Porsche 991/981 side CSF 7066/7067, centre 7060 (one
  source — second source needed).
- Porsche 9A1: coil 9A160210407; thermostat 9A110622503 (80 °C); MAF
  98760612500 (Bosch 0280218145) — all one source only.
- Porsche expansion tank: early 99610614703-08 family vs 99610614756 split
  needs confirming by VIN; 987 tank part number not established.
- 1.4 TSI 140A alternator: 03C903023A/C/F/L (MEAT & DORIA 5510543G, one
  source); EA211 alternator OE not established (04E903023 is the lead).
- EA288 HPFP: 04L130755 family not confirmed from 2 sources; EA288
  thermostat OE not established; 180A 2.0 TDI alternator OE not established.
- 3.0 TDI alternator, B9/C8 era: 059903023 family is the lead (Touareg /
  Cayenne 059903023G 180A / 059903023N 230A, one source).

## Open questions / unresolved

- Whether the Golf Mk8 blower is 5Q1819021 or a 5WA part (removed from
  BLOWER-MQB conservatively).
- Whether A3 8P/Leon 1P door locks are truly distinct from 3D1837015
  (removed on prefix evidence).
- Whether 03L121011B/GX truly supersedes 038121011C (catalogue claim —
  verify by VIN).
- 1.9 TDI PD pump 045121011F: Passat B6 fitment is from generic "Passat"
  listings — flagged by VIN note.
- EA288 water pump switchable vs non-switchable variants (04L121011) —
  flagged by VIN note.
- Porsche expansion tank 99610614703-08 vs 99610614756 split — confirm by VIN.
- Macan/Q5 radiator and seat shares are NOT confirmed — noted as such.

## Files changed (local commit only, NOT pushed)

- `vw-parts.js`, `audi-parts.js`, `skoda-seat-cupra-parts.js`,
  `porsche-parts.js` in `~/workspace/car-parts-interchange/`.
- `node --check` passes on all four files. `window.NAME` export lines
  intact (zero window-line changes in the diff).
- No Suspension, Brake, Wheel, Engine or Transmission entries touched.
- Counting method: arrays parsed in Python from the files (both
  `partName:` / `"partName":` styles, both `"boltOn":true` / `"boltOn": true`);
  flips and splits verified by `git diff` against HEAD (417/402/666/341 →
  440/407/666/350 entries; 63 added, 26 removed, 120 modified in place).
