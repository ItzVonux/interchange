# Flagged entries — Sable 3.8 Essex + LaCrosse 3rd-gen rear brake (BD180390E)
Date: 2026-12-03. Worker: open-list item 6. Local commit only — NOT pushed.

## 1. Sable 3.8 Essex V6 — verdict: FLAG WAS STALE, coverage already existed

**Finding:** `ENG-SABLE-01` (3.0 Vulcan) was never missing a companion entry. The 3.8
Essex already had its own entry, **`ENG-SABLE-05` — "3.8 V6 engine (Sable)"**, in
`mercury-parts.js` since the Ford Step 2 commit `bcde819`. It was already in the
committed file before this task started, with the correct fits/donor lists. No new
entry was needed and none was created (a duplicate would have been wrong).

**Verification of ENG-SABLE-05 (2+ sources, all agreeing):**
- Fits "Sable 1st gen — tail only 1990-1991" + "Sable 2nd gen (DN5) 1992-1995":
  the 3.8 Essex was added as a Sable option in 1988 and carried through 1995,
  dropped for the 1996 3rd gen. Sources: Wikipedia "Ford Essex V6 engine
  (Canadian)" applications list (1988–1995 Ford Taurus and Mercury Sable);
  Consumer Guide 1990–95 Mercury Sable (3.0 standard, 3.8 optional, both 140 hp);
  SuperMotors Sable history ("For 1988 the 3.8L Essex V6 arrived as an option…
  The 3.0L Vulcan and 3.8L Essex V6s carried over" to 1992–1995); MotorGrail.
- Donors "Ford Taurus 1st gen tail / 2nd gen (DN5)" + "Lincoln Continental 9th
  gen — tail only 1990-1994": same applications list (1988–1995 Taurus,
  1988–1994 Continental); Consumer Guide 1990–94 Lincoln Continental (3.8 V6,
  140 hp rising to 155/160 hp); Sports Car Market (1988–1994 Continental, sole
  engine 3.8 Essex V6).
- Trim: optional on GS/LS (and the 1995 LTS); 3.0 Vulcan standard. 140 hp /
  215 lb-ft for the Sable/Taurus version.

**What changed in `mercury-parts.js` (note + name only, no fits/donor change):**
- `partName`: "3.8 V6 engine (Sable)" → **"3.8 V6 Essex engine (Sable)"**
  (matches the file's own convention: ENG-SABLE-02 "Duratec", ENG-SABLE-03
  "Vulcan").
- `notes`: now names the Essex engine, the optional-trim/140 hp/215 lb-ft facts,
  the 1996 drop, the sources above, and a caution that the Continental 1991–1994
  used a higher-output 3.8 (155–160 hp, different heads) — match the engine code,
  verify by VIN.
- `uncertain` stays **true**: the engine-option fitment is verified, but
  long-block interchange across the listed years is not proven by part number,
  and the file keeps all engine entries uncertain. No flip.

**Stays uncertain / open:** long-block interchange across 1990–1995 by part
number; whether the high-output Continental heads affect the long block.
**Minor inconsistency noticed, not changed (out of scope):** ENG-SABLE-01 is
named "3.0 V6 engine (Sable)" while ENG-SABLE-03 is "3.0 V6 Vulcan engine
(Sable)" — ENG-SABLE-01's 3.0 is also a Vulcan.

## 2. LaCrosse 3rd-gen rear brake, Wagner BD180390E — verdict: MISATTRIBUTED, corrected

**Finding:** BD180390E is **not** the LaCrosse 3rd-gen (P2XX, 2017–2023) rear
rotor. The note in `BRK-R-LACROSSE-3RD-GEN-P2XX` ("rear rotor 315mm per Wagner
BD180390E, covers 2010-2017 LaCrosse") was wrong and has been corrected.

**Evidence:**
- BD180390E is the **2nd-gen (Epsilon II) 315mm vented** rear rotor: this
  project's own GM pass-1 verification already cites it as the 315mm rear for
  LaCrosse 2010–2016 (entries BRK-F/R-LACROSSE-2ND-GEN-EPSILON-II, verified,
  with Detroit Axle kit + AutoShack as co-sources). Brembo 09.A972.11, the
  same 315mm vented application, lists LaCrosse 2011–2016 only.
- The 3rd-gen rear rotor is **288mm (11.3 in) solid**, not 315mm vented:
  GM's own 2018 LaCrosse product guide (pressroom.chevrolet.com /
  pressroom.cadillac.com PDF) — "11.3 / 288 solid" rear for both the 2.5 eAssist
  and the 3.6 V6; auto-data.net LaCrosse III 3.6 V6 2017–2019 — rear disc
  288mm; thecarconnection 2018 and 2019 specs — rear 11.3 in. A 315mm vented
  rotor cannot be a 288mm solid rotor, so BD180390E does not fit any 3rd-gen car.
- Aftermarket kits agree the 3rd-gen cars share one rear rotor: Power Stop
  K7717 / CRK7717 / KC7717 rear kits cover LaCrosse 2017–2019 as a single kit;
  R1 Concepts kit covers 2018–2019 LaCrosse with 2018–2020 Regal / Equinox /
  Terrain (the shared P2XX/E2XX family, matching the entry's Malibu/Regal donors).

**What changed in `buick-gmc-cadillac-parts.js` (note only):**
- `BRK-R-LACROSSE-3RD-GEN-P2XX`: the wrong lead is replaced with a
  "CORRECTED 2026-12-03" note stating BD180390E is the 2nd-gen 315mm vented
  rotor and does not fit, and giving the correct 288mm solid size with the
  sources above. Fits/donor lists unchanged; `uncertain` stays **true**
  (caliper/bracket/pad interchange with the Malibu/Regal donors is still not
  proven by part number).
- No other entry touched. The BD180390E citations in the **2nd-gen** entries
  (lines 304/305, verified) and the **XTS** lead (line 462) are correct as they
  stand — XTS is Epsilon II throughout, and Brembo 09.A972.11 lists XTS
  2013–2016 & 2018–2019 for the same 315mm vented rotor.

**Stays uncertain / open:** the **2017 model year specifically** — some dealer
spec feeds (Edwards Auto Group 2017 LaCrosse Premium, VIN 1G4ZR5SS5HU159945;
thecarconnection 2017) list the 2017 rear as 12.4 in (315mm). That figure is
identical to the 2nd-gen rotor and conflicts with GM's 2018 guide, auto-data.net
(2017–2019: 288mm) and the single-kit 2017–2019 aftermarket coverage, so it
looks like 2nd-gen carryover data in the dealer feed — but it is flagged in the
entry note: measure or verify a 2017 car by VIN. What would settle it fully:
an OEM rear-rotor part number for a 2017 car vs a 2018 car, or a physical
measurement of a 2017 rear rotor.

**Bonus finding (not edited — out of scope):** the 3rd-gen **front** entry's lead
(eAssist front rotor 300mm per A-Premium APBRR162, single source) is now
corroborated by GM's 2018 product guide (300mm vented front on the 2.5 eAssist,
315mm on the 3.6 V6). Worth folding into BRK-F-LACROSSE-3RD-GEN-P2XX in a
later pass.

## Counts (Python, both `"partName":` / `"partName": ` and `"boltOn":true` styles)
- `mercury-parts.js`: before 353 entries / 115 verified / 238 uncertain;
  after **353 / 115 / 238** (unchanged — note + name only, no entry added).
- `buick-gmc-cadillac-parts.js`: before 1221 entries / 463 verified / 758
  uncertain; after **1221 / 463 / 758** (unchanged — note only, no flip).
- `node --check` passes on both files. Export lines
  (`window.MERCURY_PARTS`, `window.BUICK_GMC_CADILLAC_PARTS`) untouched —
  git diff shows exactly 1 line changed in each file.
- BD180390E occurrences in the GM file: 4 → 5 (the corrected note now names
  the part twice: once as the wrong lead, once as the 2nd-gen part).

## Sources
- Sable/Essex: en.wikipedia.org/wiki/Ford_Essex_V6_engine_(Canadian);
  consumerguide.com/used/1990-95-mercury-sable/;
  supermotors.net/registry/mercury/sable; motorgrail.com/profiles/mercury-sable/;
  consumerguide.com/used/1990-94-lincoln-continental/;
  sportscarmarket.com/mhp/lincoln/continental.
- LaCrosse rear: GM 2018 LaCrosse product guide (pressroom.chevrolet.com /
  pressroom.cadillac.com PDF); auto-data.net LaCrosse III 2017–2019;
  thecarconnection.com specifications 2017/2018/2019; vividracing.com Brembo
  09.A972.11 (315mm vented, LaCrosse 2011–2016) and Power Stop K7717/CRK7717
  (rear kit, LaCrosse 2017–2019); edwardsautogroup.com 2017 LaCrosse Premium
  (dealer feed showing 12.4 in rear — treated as carryover data, see above);
  paulstravelpictures.com Malibu 2016–2023 rear brake guide (ACDelco 18A81999 /
  Raybestos 581999R — donor-family context).

## Note for the coordinator
`mercury-parts.js` was already in the staged item-2/item-4 pushes; this edit
makes those staged copies stale relative to local, as expected — re-stage
before pushing. The pre-existing unrelated modification to
`honda-17-removed-vauxhall-extras-2026-12-03.md` was left alone and is NOT
part of this commit.
