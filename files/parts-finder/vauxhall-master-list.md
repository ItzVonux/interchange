# Vauxhall — Master Vehicle List for Car Parts Interchange
## Step 1 — Vauxhall (its own brand, separate from Opel and every other make)

**Scope:** 1990–2026, TRIMMED, Vauxhall only. Vauxhall is Opel with a different badge for the UK and Ireland: every entry here is the Vauxhall-badged twin of an Opel entry in `stellantis-vehicles.js` / `stellantis-master-list.md` — same generations, years, chassis codes and engines, make changed to Vauxhall. The Opel twin is named in every entry's notes. No pure electric vehicles (the Corsa-e, Mokka-e, Astra Electric, Grandland Electric, Combo-e and Vivaro-e are excluded; their ICE/hybrid twins stay).
**Interchange definition:** Direct bolt-on only — no modifications. A shared platform or engine family is a *candidate donor only*. It does **not** prove a given part bolts on. Verify by chassis code, engine code, trim, market, and production date / VIN before listing any part as interchangeable. A Vauxhall part and its Opel twin's part are the same part — but that still has to be checked against the part number, not assumed from the badge.
**Year convention:** Production years and model years differ by up to a year. Both are given where sources distinguish them.
**Uncertainty:** Items marked `[uncertain]` could not be verified from the sources checked. Do not use them as a fitment claim without a VIN / EPC check.

## Vauxhall labelling — read first

**Vauxhall is kept strictly separate in this file.**

- Every model is tagged with **Make: Vauxhall**.
- No model is listed under Opel, even where it is the same car with a different badge (e.g. Corsa = Opel Corsa, Astra = Opel Astra — these are cross-references, not merged entries).
- Where parts/platforms interchange between makes, that is noted as a **cross-reference**, not by merging the models into one make entry.
- **Two Vauxhall names differ from Opel:** the Corsa A (1990–1993) was sold as the **Vauxhall Nova**, and the Vectra A (1990–1995) was sold as the **Vauxhall Cavalier**. Every other model keeps the Opel name. If you own a Nova or a Cavalier, look under those names — not Corsa or Vectra.
- **Opel OPC performance trims were sold as VXR by Vauxhall** (e.g. Corsa OPC = Corsa VXR, Astra OPC = Astra VXR). Trims are filed as in the Opel source (OPC); the VXR name is the same car.
- **Nova is not a Corsa, and Cavalier is not a Vectra, in the picker** — they are separate model names in this file even though they share a generation code (A) with the Opel car. Their parts come from the same Opel twin, named in the notes.

## Summary

- **Year span:** 1990–2026
- **Total nameplates covered:** 15 — Nova, Corsa, Astra, Cavalier, Vectra, Insignia, Mokka, Grandland, Zafira, Meriva, Combo, Vivaro, Frontera, Tigra, Calibra
- **Total model-generations covered:** 38 entries, of which **2 are marked uncertain**
- **Cloned from Opel:** all 38 entries are the Vauxhall twins of the 38 Opel entries in the Stellantis list. No Opel entry was left out — every Opel model in scope had a Vauxhall twin. (Opel models with no Vauxhall twin, e.g. the Adam, Cascada, Karl/Viva and Antara, were already excluded from the Opel list itself, so there was nothing to clone.)
- **Excluded:** pure EVs (see above) and the models in §5 (Adam, Cascada, Karl/Viva, Antara, Omega, Signum as a separate model, Crossland, Zafira Life as a separate model — same exclusions as the Opel list)

### The biggest shared-platform families — where most bolt-on interchange will come from

These are the families to build Step 2 (parts) around first. Shared platform ≠ interchangeable part — use them only to know where to look.

- **SCCS / Gamma (small cars):** Nova/Corsa, Tigra, Meriva, Combo → Fiat Grande Punto.
- **Delta II / Epsilon (mid-size):** Astra, Vectra, Insignia → Chevrolet Cruze, Buick Regal / Verano, Saab 9-3.
- **CMP / EMP2 (PSA small and mid-size):** Corsa F, Mokka B, Astra L, Grandland → Peugeot 208 / 308 / 2008 / 3008, Citroën C3 / C4 / C5 Aircross, DS 3 / DS 4 / DS 7.
- **K9 vans:** Combo E → Peugeot Partner, Citroën Berlingo, Fiat Doblo, Toyota ProAce City.
- **Renault joint-venture vans:** Vivaro A/B → Renault Trafic, Nissan Primastar / NV300.
- **Isuzu MU (SUVs):** Frontera → Isuzu MU, Honda Passport.

---

## Nova

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (A) — tail only | 1990–1993 | A | 3-dr hatch, 5-dr hatch | UK, IE | 1.0, 1.2, 1.3, 1.4, 1.6, 1.5 D, 1.5 TD | Tail of Corsa A only, 1990-1993 (launched 1982). Opel twin: Opel Corsa (A) — same car, Opel badge for continental Europe. GSi is the 1.6 (100 hp) flagship. |

## Corsa

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 2nd gen (B) | 1993–2000 | B | 3-dr hatch, 5-dr hatch | UK, IE | 1.0, 1.2, 1.4, 1.6, 1.5 D, 1.5 TD, 1.7 D | Opel twin: Opel Corsa (B) — same car, Opel badge for continental Europe. GSi is the 1.6 16V (109 hp). Also sold as Chevrolet Corsa in Latin America — cross-group donor note. |
| 3rd gen (C) | 2000–2006 | C | 3-dr hatch, 5-dr hatch | UK, IE | 1.0, 1.2, 1.4, 1.8, 1.3 CDTI, 1.7 CDTI | Opel twin: Opel Corsa (C) — same car, Opel badge for continental Europe. Gamma platform shared with Meriva A and Combo C. |
| 4th gen (D) | 2006–2014 | D | 3-dr hatch, 5-dr hatch | UK, IE | 1.0, 1.2, 1.4, 1.6 Turbo, 1.3 CDTI, 1.7 CDTI | Opel twin: Opel Corsa (D) — same car, Opel badge for continental Europe. SCCS platform shared with the Fiat Grande Punto (joint GM/Fiat project). OPC is the 1.6 turbo (192 hp). |
| 5th gen (E) | 2014–2019 | E | 3-dr hatch, 5-dr hatch | UK, IE | 1.0 Turbo, 1.2, 1.4, 1.4 Turbo, 1.3 CDTI | Opel twin: Opel Corsa (E) — same car, Opel badge for continental Europe. Heavy rework of the Corsa D (same SCCS platform). OPC is the 1.4 turbo (207 hp). |
| 6th gen (F) | 2019–2026 | F | 5-dr hatch | UK, IE | 1.2, 1.2 Turbo, 1.2 Hybrid, 1.5 Diesel | Opel twin: Opel Corsa (F) — same car, Opel badge for continental Europe. First Vauxhall on a PSA platform (CMP) after the 2017 takeover. Corsa-e pure EV is EXCLUDED. Hybrid (48V mild hybrid) from 2023. |

## Astra

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (F) | 1991–1998 | F | 3-dr hatch, 5-dr hatch, 4-dr sedan, 5-dr wagon, 2-dr convertible | UK, IE | 1.4, 1.6, 1.8, 2.0, 1.7 D, 1.7 TD | Opel twin: Opel Astra (F) — same car, Opel badge for continental Europe. Kadett successor. Convertible by Bertone. Classic version continued to 2002 in some markets — filed here. |
| 2nd gen (G) | 1998–2004 | G | 3-dr hatch, 5-dr hatch, 4-dr sedan, 5-dr wagon, 2-dr convertible, 2-dr coupe | UK, IE | 1.2, 1.4, 1.6, 1.8, 2.0, 2.2, 1.7 DTI, 2.0 DTI, 2.2 DTI | Opel twin: Opel Astra (G) — same car, Opel badge for continental Europe. Coupe/convertible by Bertone. OPC is the 2.0 turbo (200 hp). Classic version continued to 2009 in some markets — filed here. |
| 3rd gen (H) | 2004–2009 | H | 3-dr hatch, 5-dr hatch, 4-dr sedan, 5-dr wagon, 2-dr convertible | UK, IE | 1.4, 1.6, 1.8, 2.0 Turbo, 1.3 CDTI, 1.7 CDTI, 1.9 CDTI | Opel twin: Opel Astra (H) — same car, Opel badge for continental Europe. TwinTop is the folding-hardtop convertible. OPC is the 2.0 turbo (240 hp). Also sold as Saturn Astra in North America (2008-2009) — cross-group donor note. |
| 4th gen (J) | 2009–2015 | J | 3-dr hatch, 5-dr hatch, 4-dr sedan, 5-dr wagon | UK, IE | 1.4, 1.4 Turbo, 1.6, 1.6 Turbo, 2.0 Turbo, 1.3 CDTI, 1.7 CDTI, 2.0 CDTI | Opel twin: Opel Astra (J) — same car, Opel badge for continental Europe. GTC is the 3-door coupe. OPC is the 2.0 turbo (280 hp). GM Delta II platform — shares with the Chevrolet Cruze (GM-era donor, see GM file). |
| 5th gen (K) | 2015–2021 | K | 5-dr hatch, 5-dr wagon | UK, IE | 1.0 Turbo, 1.2 Turbo, 1.4, 1.4 Turbo, 1.6, 1.6 CDTI, 1.5 CDTI | Opel twin: Opel Astra (K) — same car, Opel badge for continental Europe. Last GM-platform Astra. GSi is the 1.6 turbo (200 hp). Buick Verano is the same car in China — cross-group donor note. |
| 6th gen (L) | 2021–2026 | L | 5-dr hatch, 5-dr wagon | UK, IE | 1.2 Turbo, 1.2 Hybrid, 1.5 Diesel, 1.6 PHEV | Opel twin: Opel Astra (L) — same car, Opel badge for continental Europe. First Astra on a PSA platform (EMP2 V3) after the 2017 takeover. GSe/PHEV in scope — petrol engine. Astra Electric pure EV is EXCLUDED. Facelift Jan 2026. |

## Cavalier

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (A) — tail only | 1990–1995 | A | 4-dr sedan, 5-dr hatch | UK, IE | 1.4, 1.6, 1.8, 2.0, 2.5 V6, 1.7 TD | Tail of Vectra A only, 1990-1995 (launched 1988). Opel twin: Opel Vectra (A) — same car, Opel badge for continental Europe. Turbo 4x4 is the 2.0 turbo (204 hp). |

## Vectra

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 2nd gen (B) | 1995–2002 | B | 4-dr sedan, 5-dr hatch, 5-dr wagon | UK, IE | 1.6, 1.8, 2.0, 2.2, 2.5 V6, 2.6 V6, 1.7 TD, 2.0 DTI, 2.2 DTI | Opel twin: Opel Vectra (B) — same car, Opel badge for continental Europe. GM2900 platform shared with Saab 9-3/9-5 — cross-group donor note (Saab not in scope). |
| 3rd gen (C) | 2002–2008 | C | 4-dr sedan, 5-dr hatch, 5-dr wagon | UK, IE | 1.6, 1.8, 2.0 Turbo, 2.2, 2.8 V6 Turbo, 3.2 V6, 1.9 CDTI, 2.0 DTI, 2.2 DTI, 3.0 CDTI V6 | Opel twin: Opel Vectra (C) — same car, Opel badge for continental Europe. GM Epsilon platform shared with the Saab 9-3. OPC is the 2.8 V6 turbo (255-280 hp). Signum is the long-wheelbase hatch variant — filed here. |

## Insignia

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (A) | 2008–2017 | A | 4-dr sedan, 5-dr hatch, 5-dr wagon | UK, IE | 1.4 Turbo, 1.6, 1.6 Turbo, 1.8, 2.0 Turbo, 2.8 V6 Turbo, 1.6 CDTI, 2.0 CDTI, 2.0 BiTurbo CDTI | Opel twin: Opel Insignia (A) — same car, Opel badge for continental Europe. GM Epsilon II platform — shares with the Buick Regal / Chevrolet Malibu (GM-era donor, see GM file). OPC is the 2.8 V6 turbo (325 hp). |
| 2nd gen (B) | 2017–2022 | B | 5-dr liftback, 5-dr wagon | UK, IE | 1.5 Turbo, 1.6 Turbo, 2.0 Turbo, 1.5 Diesel, 1.6 Diesel, 2.0 Diesel, 2.0 BiTurbo Diesel | Opel twin: Opel Insignia (B) — same car, Opel badge for continental Europe. Last Insignia; no successor. GSi is the 2.0 turbo (260 hp). Buick Regal is the same car — cross-group donor note. |

## Mokka

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (A) | 2012–2019 | A | 5-dr SUV | UK, IE | 1.4 Turbo, 1.6, 1.8, 1.4 LPG, 1.6 CDTI, 1.7 CDTI | Opel twin: Opel Mokka (A) — same car, Opel badge for continental Europe. GM Gamma II platform — shares with the Chevrolet Trax / Buick Encore (GM-era donor). Mokka X is the 2016 facelift — same generation. |
| 2nd gen (B) | 2020–2026 | B | 5-dr SUV | UK, IE | 1.2 Turbo, 1.2 Hybrid, 1.5 Diesel | Opel twin: Opel Mokka (B) — same car, Opel badge for continental Europe. CMP platform after the PSA takeover. Mokka-e pure EV is EXCLUDED. Hybrid (48V mild hybrid) from 2024. |

## Grandland

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (X) | 2017–2024 | X | 5-dr SUV | UK, IE | 1.2 Turbo, 1.6 Turbo, 1.6 PHEV, 1.5 Diesel, 2.0 Diesel | Opel twin: Opel Grandland (X) — same car, Opel badge for continental Europe. EMP2 platform. Sold as Grandland X to 2021, then Grandland. Hybrid4 PHEV (300 hp) in scope — petrol engine. |
| 2nd gen | 2024–2026 | — | 5-dr SUV | UK, IE | 1.2 Hybrid, 1.6 PHEV | Opel twin: Opel Grandland 2nd gen — same car, Opel badge for continental Europe. STLA Medium platform. Grandland Electric pure EV is EXCLUDED. Chassis code not verified in this pass — verify by VIN. **[uncertain]** |

## Zafira

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (A) | 1999–2005 | A | 5-dr MPV | UK, IE | 1.6, 1.8, 2.0 Turbo, 2.2, 2.0 DTI, 2.2 DTI | Opel twin: Opel Zafira (A) — same car, Opel badge for continental Europe. 7-seat compact MPV on the Astra G platform. OPC is the 2.0 turbo (200 hp). |
| 2nd gen (B) | 2005–2014 | B | 5-dr MPV | UK, IE | 1.6, 1.8, 2.0 Turbo, 2.2, 1.7 CDTI, 1.9 CDTI | Opel twin: Opel Zafira (B) — same car, Opel badge for continental Europe. 7-seat MPV on the Astra H platform. OPC is the 2.0 turbo (240 hp). |
| 3rd gen (C / Tourer) | 2011–2019 | C | 5-dr MPV | UK, IE | 1.4 Turbo, 1.6, 1.8, 2.0 Turbo, 1.6 CDTI, 2.0 CDTI | Opel twin: Opel Zafira (C / Tourer) — same car, Opel badge for continental Europe. Sold alongside the Zafira B (2011-2014) as the larger, more premium MPV. Last Zafira; replaced by the Zafira Life van (not filed — commercial van, see notes). |

## Meriva

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (A) | 2003–2010 | A | 5-dr MPV | UK, IE | 1.4, 1.6, 1.8, 1.3 CDTI, 1.7 CDTI | Opel twin: Opel Meriva (A) — same car, Opel badge for continental Europe. Small MPV on the Corsa C (Gamma) platform. OPC is the 1.6 turbo (180 hp). |
| 2nd gen (B) | 2010–2017 | B | 5-dr MPV | UK, IE | 1.4, 1.4 Turbo, 1.3 CDTI, 1.6 CDTI, 1.7 CDTI | Opel twin: Opel Meriva (B) — same car, Opel badge for continental Europe. Rear-hinged FlexDoors. SCCS platform shared with the Corsa D. Replaced by the Crossland X (see donor note). |

## Combo

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 2nd gen (B) | 1993–2001 | B | Panel van, 5-dr MPV | UK, IE | 1.4, 1.6, 1.7 D | Opel twin: Opel Combo (B) — same car, Opel badge for continental Europe. Corsa B-based van. Combo A (1986-1993) is out of scope except its 1990-1993 tail — not split, see notes. |
| 3rd gen (C) | 2001–2011 | C | Panel van, 5-dr MPV | UK, IE | 1.4, 1.6, 1.3 CDTI, 1.7 CDTI | Opel twin: Opel Combo (C) — same car, Opel badge for continental Europe. Corsa C-based van. Tour is the passenger version. |
| 4th gen (D) | 2011–2018 | D | Panel van, 5-dr MPV | UK, IE | 1.4, 1.4 Turbo, 1.3 CDTI, 1.6 CDTI, 2.0 CDTI | Opel twin: Opel Combo (D) — same car, Opel badge for continental Europe. Rebadged Fiat Doblo (263) — GM/Fiat joint venture. Not the same as the later K9 Combo. |
| 5th gen (E / K9) | 2018–2026 | E | Panel van, 5-dr MPV | UK, IE | 1.2 Turbo, 1.5 Diesel | Opel twin: Opel Combo (E / K9) — same car, Opel badge for continental Europe. EMP2 platform (K9 family). Combo-e pure EV is EXCLUDED. Passenger version is the Combo Life. |

## Vivaro

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (A / X83) | 2001–2014 | A | Panel van, Minibus | UK, IE | 1.9 DTI, 2.0, 2.5 CDTI, 2.0 CDTI | Opel twin: Opel Vivaro (A / X83) — same car, Opel badge for continental Europe. Joint venture with Renault/Nissan — same van as the Trafic/Primastar (cross-group donor note, Renault/Nissan not in scope). X83 is the platform code. |
| 2nd gen (B / X82) | 2014–2019 | B | Panel van, Minibus | UK, IE | 1.6 CDTI, 2.0 CDTI | Opel twin: Opel Vivaro (B / X82) — same car, Opel badge for continental Europe. Second-gen Renault joint venture. X82 is the platform code. |
| 3rd gen (C) | 2019–2026 | C | Panel van, Minibus | UK, IE | 1.5 Diesel, 2.0 Diesel | Opel twin: Opel Vivaro (C) — same car, Opel badge for continental Europe. Now a PSA (EMP2) van — same as the Peugeot Expert/Citroen Jumpy. Vivaro-e pure EV is EXCLUDED. Zafira Life is the passenger version — filed here as a body variant. |

## Frontera

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (A) | 1991–1998 | A | 3-dr SUV, 5-dr SUV | UK, IE | 2.0, 2.2, 2.4, 2.8 TD, 2.3 TD | Opel twin: Opel Frontera (A) — same car, Opel badge for continental Europe. Rebadged Isuzu MU (also Honda Passport in the US) — cross-group donor note, Isuzu/Honda not filed here. 4x4 only. |
| 2nd gen (B) | 1998–2004 | B | 3-dr SUV, 5-dr SUV | UK, IE | 2.2, 3.2 V6, 2.2 DTI | Opel twin: Opel Frontera (B) — same car, Opel badge for continental Europe. Rebadged Isuzu MU. 3.2 V6 is the flagship. The Frontera name returned in 2024 on a different car — see the Citroen C3 4th gen note in the Stellantis file. |

## Tigra

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (A) | 1994–2001 | A | 2-dr coupe | UK, IE | 1.4, 1.6 | Opel twin: Opel Tigra (A) — same car, Opel badge for continental Europe. Small coupe on the Corsa B platform. |
| 2nd gen (B / TwinTop) | 2004–2009 | B | 2-dr convertible | UK, IE | 1.4, 1.8, 1.3 CDTI | Opel twin: Opel Tigra (B / TwinTop) — same car, Opel badge for continental Europe. Folding-hardtop convertible on the Corsa C platform. |

## Calibra

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen | 1990–1997 | — | 2-dr coupe | UK, IE | 2.0, 2.0 Turbo, 2.5 V6 | Opel twin: Opel Calibra 1st gen — same car, Opel badge for continental Europe. Coupe on the Vectra A platform. Turbo 4x4 is the 2.0 turbo (204 hp). No chassis code verified in this pass — verify by VIN. **[uncertain]** |

---

## §5 — Excluded from the main list (do not create entries)

Same exclusions as the Opel list — these cars were never Vauxhall-badged in scope, or were excluded from the Opel list itself:

- **All pure EVs** — Corsa-e, Mokka-e, Astra Electric, Grandland Electric, Combo-e, Vivaro-e. Their ICE/hybrid twins are in the list.
- **Vauxhall Adam (2013–2019)** — city car, excluded from the Opel list (donor only: same car as the Opel Adam).
- **Vauxhall Cascada (2013–2019)** — convertible, excluded from the Opel list (donor only).
- **Vauxhall Viva / Karl (2015–2019)** — city car, excluded from the Opel list (donor only).
- **Vauxhall Antara (2006–2015)** — SUV, excluded from the Opel list (donor only).
- **Vauxhall Omega (1994–2003)** — executive sedan, excluded from the Opel list (donor only: same car as the Opel Omega / Cadillac Catera). The earlier Omega A was sold in the UK as the Vauxhall Carlton (1986–1994) — also excluded, donor only.
- **Vauxhall Signum** — long-wheelbase Vectra C hatch, filed inside the Vectra 3rd gen entry, not a separate model.
- **Vauxhall Crossland (2017–2024)** — small SUV, excluded from the Opel list (donor only: same car as the Citroën C3 Aircross, which is filed).
- **Vauxhall Zafira Life** — passenger version of the Vivaro C van, filed as a body variant inside the Vivaro 3rd gen entry, not a separate model.
- **Vauxhall Ampera (2012–2015)** — range-extender EV, excluded from the Opel list (donor only: same car as the Chevrolet Volt).
- **Vauxhall Speedster / VX220 (2001–2005)** — low-volume roadster, excluded from the Opel list (donor only).
- **Vauxhall Frontera (2024–2026, new model)** — the Frontera name returned in 2024 on a different car (a Citroën C3-based SUV). It is NOT the Isuzu-based Frontera in this list — see the Citroën C3 4th gen note in the Stellantis file. Not filed here yet; it needs its own entry if Ray wants it.

## §6 — Donor-only candidates (not in the main list — note only, no entries created)

- **Vauxhall Adam → Opel Adam** — same car; the Adam itself is not filed.
- **Vauxhall Cascada → Opel Cascada** — same car; not filed.
- **Vauxhall Antara → Opel Antara / Chevrolet Captiva** — same car; not filed.
- **Vauxhall Omega → Opel Omega / Cadillac Catera** — same car; Cadillac is in the GM file.
- **Vauxhall Crossland → Citroën C3 Aircross** — same car (C3 Aircross is filed in the Stellantis list).
- **Vauxhall Ampera → Chevrolet Volt** — same car; Chevrolet is in the GM file.
- **Opel (continental Europe) → Vauxhall** — every Opel twin is the donor for its Vauxhall entry and vice versa. An Opel Corsa part that bolts on is a Vauxhall Corsa part; check the part number, not the badge.

## §7 — Uncertain entries (2 of 38)

1. **Vauxhall Grandland — 2nd gen (2024–2026)** — Chassis code not verified in this pass — verify by VIN.
2. **Vauxhall Calibra — 1st gen (1990–1997)** — No chassis code verified in this pass — verify by VIN.

## §8 — Could not verify / open items

- Grandland 2nd gen chassis code — see §7.
- Calibra chassis code — see §7.
- Vauxhall Frontera (2024–2026, new C3-based model) — not filed; needs its own entry if Ray wants it (see §5).
- This file is a mechanical clone of the Opel entries in the Stellantis list (same years/chassis/engines, make changed to Vauxhall, regions changed to UK/IE). Any correction to an Opel entry should be checked against its Vauxhall twin here, and vice versa.
- Generation splits, chassis codes and year boundaries are inherited from the Opel source (see `stellantis-master-list.md` §8): Wikipedia model pages, manufacturer histories and platform lists, plus targeted web checks in that pass (Opel Astra L / Corsa F / Mokka B).
- The companion file is `vauxhall-vehicles.js` (`VAUXHALL_VEHICLES`, 38 entries). The tables in this file are generated from that file, so they cannot drift apart.
- The plain-English companion is `vauxhall-simple-guide.md`.
