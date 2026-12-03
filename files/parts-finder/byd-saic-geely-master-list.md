# BYD + SAIC + Geely — Master Vehicle List for Car Parts Interchange
## Step 1 — BYD, SAIC (MG + Roewe) and Geely (Geely + Lynk & Co) as separate makes

**Scope:** 1990–2026, TRIMMED, BYD + SAIC + Geely only, excluding pure electric vehicles. Hybrids and plug-in hybrids with a petrol engine are included; pure BEVs are excluded (see §5). Trimmed per the approved scope trim 2026-12-03 (`vehicle-scope-cut-list.md` §6, Option A — Ray's decision: keep all three, trimmed): mainstream models sold in North America or Europe, or genuinely mainstream in a big market, or cars people actually search parts for. Single-market oddities, ultra-low-volume variants and badge jobs nobody searches for are excluded from the main list; where a popular car can take parts from an excluded car, it is noted as a donor-only candidate in the notes, not as a main-list entry.
**Interchange definition:** Direct bolt-on only — no modifications. A shared platform or engine family is a *candidate donor only*. It does **not** prove a given part bolts on. Verify by chassis code, engine code, trim, market, and production date / VIN before listing any part as interchangeable.
**Year convention:** Production years; North American model years (MY) differ by up to a year. Both are given where sources distinguish them.
**Uncertainty:** Items marked `[uncertain]` could not be verified from the sources checked. Do not use them as a fitment claim without a VIN / EPC check. In this file most `[uncertain]` flags mean one specific thing: **no public chassis/model code was found in this pass** — the years and engines are sourced, the code is not. A handful also have a disputed year boundary, which the entry note says in plain words.

## Brand labelling — read first

**The five makes are kept strictly separate in this file.**

- Every model is tagged with its correct **Make: BYD, MG, Roewe, Geely or Lynk & Co**.
- No model is listed under the wrong make, even where it is a rebadged group car (e.g. MG RX5 = Roewe RX5, MG 5 (Philippines) = Roewe i5, Proton X70 = Geely Boyue — these are cross-references, not merged entries).
- **SAIC** is the parent company, not a make in this file. Its global brand is **MG**; its China brand is **Roewe**. SAIC-GM and SAIC-VW joint-venture cars are NOT built here — they are rebadged GM/VW cars already covered elsewhere. Wuling and Baojun are NOT in this file (China-only, see §5).
- **Geely** is the parent holding company, not a make in this file. Its makes here are **Geely** (core brand) and **Lynk & Co**. **Volvo is NOT under Geely** — Volvo Cars is a separate make with its own huge ICE history and is NOT filed here (it stays a popular extra only, out of scope). **Zeekr is NOT in this file** (pure EV). Proton is NOT in scope, but Proton rebadges of Geely cars (X70 = Boyue, X50 = Coolray, S70 = Emgrand) are noted as cross-references. Lotus is NOT in this file.
- **BYD** ended petrol-only car production in March 2022 (announced 3–4 April 2022) — the first traditional maker to do so. Since then every BYD is BEV or PHEV. The in-scope BYD window is therefore 2005–2022 ICE models plus PHEV versions (DM / DM-i) to 2026. Denza, Fangchengbao and Yangwang are NOT in this file.
- **Joint-venture twins / rebadges are filed on one side only, with a cross-ref note** — e.g. Roewe RX5 is filed under Roewe, and the MG RX5 entry cross-refs it; the Philippine MG 5 is filed under Roewe i5, and the MG5 / GT entry cross-refs it.
- GT / Trophy / Pro / Plus / DM-i / DM-p are trims or powertrain variants throughout, never separate models — except where a name change marks a genuinely different car (MG GT 2014 vs MG GT 2021, Lynk & Co 02 2018 vs 02 2024 — see the traps in §4).

## Summary

- **Year span:** 1990–2026 (36 years; earliest entry in this file is BYD F3, 2005 — none of these three groups sold cars before 2005 in scope)
- **Total nameplates covered:** 52 — BYD 18, MG 10, Roewe 4, Geely 13, Lynk & Co 7
- **Total model-generations covered:** 60 entries (BYD 19, MG 15, Roewe 5, Geely 14, Lynk & Co 7), of which **43 are marked uncertain** — almost all solely because no public chassis/model code was found in this pass (see the uncertainty note above); only 5 have a genuinely disputed year boundary (BYD F6, G3, G6; Geely Emgrand 2nd gen; Roewe RX5 Max)
- **Trimmed vs worldwide-complete:** ~60 entries vs ~110–125 worldwide-complete (saving ~50–65 entries, per the cut list's estimate)
- **Excluded:** pure EVs and the models in §5 (China-only SAIC brands, Denza/Fangchengbao/Yangwang, Zeekr, Volvo, Lotus, Proton as a make)

### The biggest shared-platform families — where most bolt-on interchange will come from

These are the families to build Step 2 (parts) around first. Shared platform ≠ interchangeable part — use them only to know where to look.

- **BYD F3 family:** F3 / F3R / G3 / L3 / F3 Plus (Surui) / Qin 1st gen — one platform, petrol and PHEV. The Qin is the PHEV twin of the Surui.
- **BYD Dynasty SUVs:** S6 → Tang 1st gen (PHEV version of the S6); Song / Song Pro / Song Plus — one compact-SUV family, petrol to 2022 then DM-i PHEV.
- **SAIC Blue Core (MG / Roewe):** MG ZS / MG HS / MG GS / Roewe RX5 / Roewe i5 / i6 / MG6 — shared 1.5T (15E4E/15C4E) and 1.0T (10E4E) engines and SAIC transmissions across both badges. The RX5 is the donor hub.
- **Geely BMA (small cars):** Coolray/Binyue / Icon / Boyue Cool / Lynk & Co 06 — 1.5T three-cylinder family.
- **Geely/Volvo CMA (mid-size):** Xingyue/Tugella / Xingyue L/Monjaro / Boyue L / Preface/Xingrui / Lynk & Co 01/02/03/05/08 — Volvo-derived 2.0T and 1.5T engines. Volvo XC40/XC90 share these platforms but are NOT in scope — cross-ref only, never file Volvo parts here.
- **Lynk & Co CMA:** 01 / 02 / 03 / 05 share the CMA platform and Volvo-derived engines; 09 is on Volvo SPA; 08 is the first CMA Evo PHEV.

---

# Part 1 — BYD

## F0

City car (A-segment). BYD's first city car.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen | 2008–2015 | — | 5-dr hatch | CN | 1.0 BYD371QA | **[uncertain]** No public chassis code found. 1.0 triple, 50 kW. |

## F3

Compact sedan — BYD's first own-design car, China's best-selling budget sedan of its era.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen | 2005–2021 | — | 4-dr sedan, 5-dr hatch (F3R) | CN, APAC, ME, SA, RU, EG | 1.5 4G15S, 1.6 4G18, 1.8 BYD483QA, 1.5 BYD473QD/QE/QF, 1.5T BYD476ZQA | **[uncertain]** No public chassis code found. Early cars used Mitsubishi 4G engines; BYD's own 1.5 from 2011. Facelifts 2014, 2016; F3 Classic to 2021. F3DM (2008) was the world's first mass-produced PHEV — filed under Qin. |
| 2nd gen (F3 Plus / Surui) | 2012–2020 | — | 4-dr sedan | CN | 1.5 BYD473QE, 1.5T BYD476ZQA | **[uncertain]** No public chassis code found. Premium F3; 2015 facelift sometimes counted as a 3rd-gen F3. Qin 1st gen is the PHEV version of this car. |

## F6 / G3 / L3 / G6

F3-platform sedans, one family slot each. The F6/G6 are the larger (Accord-sized) sedans.

| Model / Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| F6 1st gen | 2007–2012 | — | 4-dr sedan | CN | 2.0 BYD483QB, 2.4 4G69 | **[uncertain]** End year unverified; no public chassis code found. |
| G3 1st gen | 2009–2014 | — | 4-dr sedan, 5-dr hatch (G3R) | CN | 1.5 BYD473QE, 1.8 BYD483QA | **[uncertain]** End year unverified; no public chassis code found. F3-based upmarket sedan. |
| L3 1st gen | 2010–2015 | — | 4-dr sedan | CN, APAC, ME, SA | 1.5 BYD473QE, 1.8 BYD483QA | **[uncertain]** No public chassis code found. Export-market F3 (New F3 in several markets). |
| G6 1st gen | 2011–2015 | — | 4-dr sedan | CN | 1.5T BYD476ZQA, 2.0 BYD483QB, 2.4 BYD488QA | **[uncertain]** Years and end year unverified; no public chassis code found. F6 successor. |

## S6 / S7

BYD's first SUVs. The Tang 1st gen is the PHEV version of the S6.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| S6 1st gen | 2011–2016 | — | 5-dr SUV | CN, APAC, ME, SA, EU | 1.5T BYD476ZQA, 2.0 BYD483QB, 2.4 BYD488QA, 2.4 4G69 | **[uncertain]** No public chassis code found. Production Apr 2011–May 2016 (China); also assembled in Iran from 2017. 1.5T added 2014. |
| S7 1st gen | 2014–2018 | — | 5-dr SUV | CN | 1.5T BYD476ZQA, 2.0T BYD487ZQA | **[uncertain]** Years unverified; no public chassis code found. S6 facelift/successor, 7-seat option. |

## Qin

Dynasty compact/mid-size sedans. PHEV throughout; pure-EV Qin versions are excluded.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (DM) | 2012–2022 | — | 4-dr sedan | CN, SA | 1.5T BYD476ZQA (DM PHEV), 1.5 BYD473QE (petrol, 2019–2022) | **[uncertain]** No public chassis code found. DM PHEV 2012–2019 (deliveries from Dec 2013); updated petrol Qin 2019–2022. Qin EV300/EV pure-EV versions EXCLUDED. |
| 2nd gen (Qin Pro / Qin Plus DM-i) | 2018–2026 | — | 4-dr sedan | CN, APAC, ME, SA, EU | 1.5T BYD476ZQA (petrol, Pro 2018–2021), 1.5T BYD476ZQA (DM PHEV), 1.5 DM-i (Qin Plus, from 2021) | **[uncertain]** No public chassis code found. Qin Pro Sep 2018–Mar 2021, renamed Qin Plus Mar 2021 with DM-i PHEV. |
| Qin L DM-i 1st gen | 2024–2026 | — | 4-dr sedan | CN | 1.5 DM-i 5.0 (PHEV) | **[uncertain]** No public chassis code found. Larger mid-size Qin, Mar 2024 — first DM-i 5.0 car. Qin L EV (2025) is a different car, EXCLUDED. |

## Song

BYD's best-selling nameplate — compact SUVs. Petrol to March 2022, then PHEV only.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| Song 1st gen (Song Classic) | 2015–2022 | — | 5-dr SUV | CN, EG (as S5) | 1.5T BYD476ZQA, 2.0T BYD487ZQA, 1.5T DM (Song DM PHEV, from 2017) | **[uncertain]** No public chassis code found. Debut Apr 2015, on sale Oct 2015; Dragon Face facelift 2018. EV300/EV400 pure-EV versions EXCLUDED. |
| Song Pro DM-i 1st gen | 2019–2026 | — | 5-dr SUV | CN, APAC, SA | 1.5T (petrol, to 2022), 1.5T DM (PHEV), 1.5 DM-i (PHEV, from 2021) | **[uncertain]** No public chassis code found. Slightly larger Song. |
| Song Plus DM-i / Seal U 1st gen | 2020–2026 | — | 5-dr SUV | CN, APAC, EU, AU, ME, SA | 1.5 DM-i (PHEV), 1.5T (petrol, to 2022) | **[uncertain]** No public chassis code found. Exported as Seal U (Europe) / Sealion 6 (Australia). Song family sold 478,811 in China in 2022 — China's top SUV. EV version EXCLUDED. |

## Tang

Mid-size 7-seat SUV. PHEV throughout (petrol-only version of gen 2 to 2021).

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (Tang DM) | 2015–2018 | — | 5-dr SUV | CN | 2.0T BYD487ZQA (DM PHEV) | **[uncertain]** No public chassis code found. PHEV only, based on the S6. 2.0T + two 110 kW motors, 371 kW system. World's top-selling PHEV in 2016. |
| 2nd gen (Tang DM-i / DM-p) | 2018–2026 | — | 5-dr SUV | CN, EU, APAC, ME, SA, AU | 2.0T BYD487ZQA (petrol, to 2021), 2.0T BYD487ZQA (DM PHEV), 1.5T BYD486ZQC (DM-i PHEV, from 2021) | **[uncertain]** No public chassis code found. Debut Apr 2018; 2021 facelift added DM-i. Tang EV EXCLUDED. |

## Han

Flagship full-size Dynasty sedan. PHEV only in this file.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (Han DM-i / DM-p) | 2020–2026 | HCH | 4-dr sedan | CN, EU, APAC, ME | 1.5T DM-i (PHEV), 1.5T DM-p (PHEV) | On sale Jul 2020; 2024 facelift. Han EV (code HCE) is a pure EV, EXCLUDED. DM-i = efficiency, DM-p = performance. |

## Seal DM-i

Ocean-series mid-size PHEV sedan. Not the Seal EV.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (Seal DM-i) | 2023–2026 | — | 4-dr sedan | CN, APAC, ME, SA | 1.5 DM-i (PHEV), 1.5T DM-i (PHEV) | **[uncertain]** No public chassis code found. DM-i 5.0 from 2024. Seal EV is a different powertrain, EXCLUDED. |

---

# Part 2 — MG (SAIC)

## MG3

Subcompact hatch — MG's volume car in the UK/Europe/Australia.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (ZP11) | 2011–2024 | ZP11 | 5-dr hatch | UK, EU, CN, AU, TH | 1.3, 1.5 15S4C | UK from 2013, assembled at Longbridge to 2016; Thailand from 2015. Facelift 2018. Not the 2008 MG3 SW (Rover Streetwise rebadge — excluded). |
| 2nd gen (3rd gen per MG counting) | 2024–2026 | — | 5-dr hatch | UK, EU, AU, APAC | 1.5 Hybrid+ (full hybrid, petrol engine) | **[uncertain]** No public chassis code found. All-new MG3, 1.5 full hybrid, 194 PS. MG counts it as 3rd gen (counting the 2008 MG3 SW). |

## MG5 / GT

Compact saloon — the nameplate with the most traps in this file. Read the notes.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| MG5 1st gen | 2012–2018 | — | 5-dr hatch, 4-dr sedan | CN, UK, TH | 1.5 15S4U, 1.8 | **[uncertain]** No public chassis code found. 1.8 engine unverified in this pass. |
| MG5 / GT 2nd gen | 2020–2026 | — | 4-dr sedan | CN, APAC, ME, SA, AU, TH | 1.5, 1.5T | **[uncertain]** No public chassis code found. Petrol saloon, 4,675 mm. Sold as MG GT in the Gulf, Philippines and Latin America, and as MG 5 in Thailand. NOT the Philippine MG 5 — that is a rebadged Roewe i5 (see Roewe i5). MG5 EV estate (Roewe Ei5) is pure EV, EXCLUDED. |
| MG GT 1st gen (Ruixing) | 2014–2019 | — | 4-dr sedan | CN, TH, APAC | 1.4T, 1.5 15S4C | **[uncertain]** No public chassis code found. Ruixing — the 2014 MG GT. NOT the same car as the 2021 MG GT (= MG5 2nd gen above). Do not merge. |

## MG6

Mid-size saloon/fastback. Gen 1 is Rover-derived; gen 2 is a clean-sheet SAIC car, China-only.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen | 2010–2016 | — | 5-dr fastback (GT), 4-dr sedan (Magnette) | CN, UK, TH | 1.8, 1.8T (K-series N-series) | **[uncertain]** No public chassis code found. Rover 75-era underpinnings (Roewe 550). UK GT + Magnette, 2011–2016. |
| 2nd gen | 2017–2026 | — | 5-dr fastback, 4-dr sedan | CN, TH | 1.0T 10E4E, 1.5T 15C4E | **[uncertain]** No public chassis code found. China-only from 2017. MG6 Pro facelift from 2021. eMG6 PHEV filed here. |

## MG7

Large saloon, two generations, two completely different cars.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen | 2007–2013 | — | 4-dr sedan | CN | 1.8T N-series, 2.5 NV6 V6 | **[uncertain]** No public chassis code found. Rover 75 / MG ZT-derived. 7L long-wheelbase version also sold. |
| 2nd gen (IP42) | 2022–2026 | IP42 | 5-dr fastback sedan | CN, ME, MX, VN | 1.5T 15FDE, 2.0T 20A4E | All-new fastback sports saloon, unveiled Aug 2022. 2.0T uses a 9-speed ZF automatic. Export from 2024. |

## MG ZS

Small SUV — MG's volume SUV in the UK/Europe/Australia.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (ZS11) | 2017–2024 | — | 5-dr SUV | UK, EU, CN, AU, APAC, ME, SA | 1.0T 10E4E, 1.3T, 1.5 15S4C | **[uncertain]** No public chassis code found. Also sold as ZS / ZST / ZX / Astor (India). Facelift 2019 (ZST). ZS EV pure-electric version EXCLUDED. |
| 2nd gen | 2024–2026 | — | 5-dr SUV | UK, EU, AU, APAC, ME | 1.5 Hybrid+ (full hybrid, petrol engine) | **[uncertain]** No public chassis code found. All-new ZS, hybrid only in Europe (same Hybrid+ system as the new MG3). Pure-petrol ZS continues in some markets — filed here, verify by VIN. ZS EV is a different pure-EV car, EXCLUDED. |

## MG GS / HS

MG's mid-size SUVs. GS first, HS its successor.

| Model / Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| MG GS 1st gen (Ruiteng) | 2015–2019 | — | 5-dr SUV | CN, UK, AU, APAC, ME | 1.5T 15E4E, 2.0T 20L4E | **[uncertain]** No public chassis code found. MG's first SUV. UK 2016–2019. Replaced by the HS. |
| MG HS 1st gen | 2018–2024 | — | 5-dr SUV | UK, EU, CN, AU, APAC, ME, SA | 1.5T 15E4E, 2.0T 20L4E, 1.5T eHS (PHEV) | **[uncertain]** No public chassis code found. Also Linghang in China (facelift). eHS is the PHEV version. |
| MG HS 2nd gen | 2024–2026 | — | 5-dr SUV | UK, EU, AU, APAC, ME | 1.5T, 1.5T PHEV | **[uncertain]** No public chassis code found. All-new HS, 1.5T petrol and 1.5T PHEV (272 PS system). |

## MG RX5

Roewe RX5 sold as an MG outside China — same car, different badge.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (AS22 rebadge) | 2018–2026 | AS22 | 5-dr SUV | ME, APAC, MX, SA | 1.5T 15E4E, 2.0T 20L4E | Roewe RX5 as an MG (Middle East and Philippines from Feb 2018; also Mexico, Cambodia, Iran, South America). Petrol only as an MG. Cross-ref to Roewe RX5 — never merge the brands. 2024 facelift filed here. |

---

# Part 3 — Roewe (SAIC)

Roewe is SAIC's China brand. Kept in the main list only where genuinely widely sold (RX5, i5, i6) — the rest of Roewe (Wuling/Baojun-style China-only lines, 750/550/350/950, RX3/RX8/RX9, iMAX8, Marvel X) is excluded; see §5. Outside China, most Roewe-derived cars are sold as MGs — see the cross-refs.

## RX5

Compact SUV — SAIC's "internet car" and the donor hub for MG GS/HS/RX5.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (AS22) | 2016–2022 | AS22 | 5-dr SUV | CN | 1.5T 15E4E, 2.0T 20L4E, 1.5T eRX5 (PHEV) | Unveiled 9 Jun 2016 (Alibaba YunOS), deliveries from Aug 2016. RX5 Plus is the Apr 2020 facelift — filed here. ERX5 pure-EV version EXCLUDED. |
| RX5 Max 1st gen (AS28) | 2019–2022 | AS28 | 5-dr SUV | CN | 1.5T 15E4E, 2.0T 20L4E, 1.5T eMax (PHEV) | **[uncertain]** End year unverified. Bigger, more upmarket RX5 sold alongside the RX5 Plus (Roewe Max concept, Shanghai 2019). |
| 3rd gen (AS33) | 2022–2026 | AS33 | 5-dr SUV | CN | 1.5T 15FDE, 1.5T D5X (PHEV, from 2024) | All-new RX5, Mar 2022. eRX5 PHEV replaced by the D5X hybrid version in 2024. |

## i5 / i6

Compact/mid-size sedans — the Roewe side of the MG5/MG6 family.

| Model / Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| i5 1st gen | 2018–2026 | — | 4-dr sedan | CN, APAC | 1.5 15S4C, 1.5T 15C4E, 1.0T 10E4E | **[uncertain]** No public chassis code found. ~150,000 sold in China in 2019. Facelift mid-2022. The wagon is the Ei5 — pure EV, EXCLUDED. Sold as MG 5 in the Philippines — same car, cross-ref. |
| i6 / i6 Max 1st gen | 2017–2024 | — | 4-dr sedan | CN | 1.0T 10E4E, 1.5T 15E4E, 1.6, 1.5T ei6 (PHEV) | **[uncertain]** No public chassis code found. Replaced the Roewe 550; closely related to the MG6 2nd gen. i6 Max (1.5T, 178 hp) from 2020; production due to end 2024. ER6 pure-EV version EXCLUDED. |

---

# Part 4 — Geely (core brand)

## Emgrand

Compact sedan — Geely's core car, from premium-brand launch car to volume sedan.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| EC7 1st gen | 2009–2014 | — | 4-dr sedan, 5-dr hatch (EC7-RV) | CN, EU, APAC, ME, ZA, EG, RU | 1.5 4G15, 1.8 4G18 | **[uncertain]** No public chassis code found. Launch car of the Emgrand premium brand (Jul 2009); first Chinese-designed car with 4 Euro NCAP stars. Assembled in Egypt, Russia and Iran. |
| 2nd gen (2014–2021) | 2014–2021 | — | 4-dr sedan | CN, APAC, ME, EG | 1.3T, 1.5, 1.8 | **[uncertain]** No public chassis code found. 2014 car with the new Geely Earth emblem; 3rd-gen sedan May 2018 on the same platform, 2019 facelift, 2021 Emgrand Up — all filed here; the generation split is disputed. |
| 4th gen (SS11) | 2021–2026 | SS11 | 4-dr sedan | CN, APAC, ME, EG, MY (as Proton S70) | 1.5 BHE15, 1.5 4G15 | All-new Emgrand, launched Aug 2021. 1.5 was the last in China to use Mitsubishi's 4G15; from 2023 the Volvo-derived BHE15. Methanol-hybrid taxi version (2022) filed here. Proton S70 is the Malaysian twin. |

## Borui / Emgrand GT

Flagship sedan on a Volvo co-developed platform.

| Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 1st gen (GC9) | 2015–2021 | — | 4-dr sedan | CN | 1.8T, 2.0, 2.4, 1.5T (Borui GE PHEV) | **[uncertain]** End year unverified; no public chassis code found. Borui GE (2018) added a 1.5T PHEV. |

## Boyue / Atlas

Compact SUV — Geely's core SUV, with three different cars sharing the Boyue name. Do not merge them.

| Model / Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| Boyue / Atlas 1st gen | 2016–2022 | — | 5-dr SUV | CN, APAC, ME, SA, MY (as Proton X70) | 1.8T, 2.0 | **[uncertain]** No public chassis code found. Proton X70 (Malaysia) is the same car. |
| Boyue Pro / Azkarra 2nd gen | 2019–2023 | — | 5-dr SUV | CN, APAC, ME, SA | 1.5T, 1.8T, 1.5T 48V mild hybrid | **[uncertain]** End year unverified; no public chassis code found. Sold abroad as Azkarra (also Atlas Pro). |
| Boyue L / Atlas 3rd gen (FX11) | 2022–2026 | FX11 | 5-dr SUV | CN, APAC, ME, SA | 1.5T, 2.0T | CMA platform (Starray export name; Atlas in some markets). A different car from the BMA-based Boyue Cool below. |
| Boyue Cool / Cityray 1st gen (SX21) | 2023–2026 | SX21 | 5-dr SUV | CN, APAC, ME, EU | 1.5T | BMA platform, exported as Cityray (later Galaxy Cityray). Smaller/cheaper than the Boyue L. |

## Coolray / Binyue, Icon, Haoyue

BMA small SUVs and the 7-seat Haoyue.

| Model / Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| Coolray / Binyue 1st gen (SX11) | 2018–2026 | SX11 | 5-dr SUV | CN, APAC, ME, SA, ZA, MY (as Proton X50) | 1.0T, 1.4T, 1.5T, 1.5T PHEV | Geely's first BMA crossover. Proton X50 (Malaysia) and BelGee X50 (Belarus) are the same car. Binyue L facelift filed here. |
| Icon 1st gen (SX12) | 2020–2026 | SX12 | 5-dr SUV | CN, APAC | 1.5T | BMA subcompact SUV, concept shown 2018. Cowboy is an off-road-styled Icon variant — filed here. |
| Haoyue / Okavango 1st gen | 2020–2026 | — | 5-dr SUV (7-seat) | CN, APAC, ME, SA, ZA | 1.8T, 2.0T | **[uncertain]** No public chassis code found. Seven-seat mid-size SUV (Okavango export name). Volvo-derived 2.0T on higher trims. |

## Xingyue / Preface

CMA cars — Volvo-derived engines, Volvo-shared platform, Geely badges.

| Model / Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| Xingyue / Tugella 1st gen | 2019–2026 | — | 5-dr coupe SUV | CN, APAC, ME, SA, RU | 1.5T, 2.0T | **[uncertain]** No public chassis code found. CMA coupe-SUV, Volvo-derived 2.0T. Tugella export name. |
| Xingyue L / Monjaro 1st gen | 2021–2026 | — | 5-dr SUV | CN, APAC, ME, SA, RU | 2.0T, 2.0T HEV | **[uncertain]** No public chassis code found. Flagship CMA crossover (Monjaro export name). Hi-X hybrid filed here. |
| Preface / Xingrui 1st gen (FS11) | 2020–2026 | FS11 | 4-dr sedan | CN, APAC, ME, SA | 2.0T, 1.5T HEV | CMA mid-size sedan (Xingrui in China, Preface abroad), Volvo-derived 2.0T. Xingrui L Plus (2nd gen, 2026) is out of window as a separate generation — verify by VIN before splitting. |

---

# Part 5 — Lynk & Co

Geely Holding's near-premium brand (Geely + Volvo joint venture, founded 2016). CMA platform throughout (except 09 on SPA, 08 on CMA Evo). Volvo XC40/XC90 share these platforms but Volvo is NOT in scope — cross-ref only.

| Model / Generation | Years | Chassis | Bodies | Regions | Main engines | Notes |
|---|---|---|---|---|---|---|
| 01 1st gen (CX11) | 2017–2026 | CX11 | 5-dr SUV | CN, EU, APAC, ME | 1.5T HEV, 1.5T PHEV, 2.0T | First Lynk & Co car and first CMA car (Aug 2017). Same Taizhou line as the Volvo XC40. Europe from 2020 as HEV/PHEV only (subscription model). 2022 restyle filed here. |
| 02 1st gen (CC11) | 2018–2023 | CC11 | 5-dr crossover hatchback | CN, EU | 1.5T, 2.0T | Crossover hatchback. WARNING: the name was reused in 2024 for a completely different fully-electric European hatchback — that car is pure EV, EXCLUDED, and is NOT this entry. |
| 03 1st gen (CS11) | 2018–2026 | CS11 | 4-dr sedan | CN, APAC, ME | 1.5T, 2.0T | Sports sedan, debut Chengdu Sep 2018. 03+ (2019, 2.0T 257 PS) and 03+ Cyan Edition (2021, AWD, 265 PS) are trims. WTCR winner with Cyan Racing. |
| 05 1st gen (DCY11) | 2019–2026 | DCY11 | 5-dr coupe SUV | CN, APAC, ME | 1.5T, 2.0T | Coupe-SUV sister of the 01. Code DCY11 per CMA platform listing — verify by VIN. |
| 06 1st gen | 2020–2026 | — | 5-dr SUV | CN, APAC, ME | 1.5T, 1.5T PHEV | **[uncertain]** No public chassis code found. Small BMA SUV. |
| 09 1st gen | 2021–2026 | — | 5-dr SUV (7-seat) | CN, APAC, ME | 2.0T, 2.0T PHEV | **[uncertain]** No public chassis code found. Full-size 7-seat SUV on Volvo SPA (shares it with the XC90). |
| 08 1st gen (CX21) | 2023–2026 | CX21 | 5-dr SUV | CN, EU, APAC, ME | 1.5T EM-P (PHEV) | Mid-size PHEV SUV on CMA Evo. Heads the European Lynk & Co line-up from 2025. Still a petrol-engine PHEV — in scope. |

---

## §5 — Excluded from the main list (do not create entries)

### Pure EVs — out of scope for the whole site
- **BYD:** Atto 3 / Yuan Plus, Dolphin, Seal EV, Han EV, Qin EV / Qin Plus EV, Qin L EV, Song EV, Tang EV, e6, e2/e3, Seagull, Denza (all), Yangwang (all), Fangchengbao (all EV/PHEV-only brands — see below).
- **MG:** MG4 EV, MG5 EV / EP / ES (Roewe Ei5), ZS EV, MGS5 EV, MGS6 EV, Cyberster, MG Comet/Binguo/Windsor (Wuling/Baojun rebadges, India).
- **Roewe:** ERX5, Ei5, ER6, Marvel X, D6/D7 EV versions.
- **Geely:** Geometry A/C, Galaxy E5/E8 (EV), Emgrand GSe.
- **Lynk & Co:** 02 (2024 European EV — different car from the 2018 02), Z10, Z20, 10 EV, 20.

### BYD sub-brands — excluded as makes
- **Denza, Fangchengbao, Yangwang** — EV/PHEV-only premium brands. No ICE history in scope; do not file their cars under BYD.

### SAIC — excluded brands and models
- **Wuling, Baojun** — China-only brands (Hongguang is China's best-selling MPV but China-only; Baojun is China-only). No NA/EU parts-search volume.
- **Roewe 750 / 550 / 350 / 360 / 950, RX3 / RX8 / RX9, iMAX8, Marvel X, D7, D5X, RX9** — China-only Roewe lines with no export/MG twin in scope. Donor-only candidates at most: RX3 → MG ZS (same 1.5/1.0T engines), RX8 → MG RX8 (export MG, low volume), iMAX8 → MG (no MG twin — cut).
- **SAIC-GM and SAIC-VW joint ventures** — rebadged GM/VW cars already covered under GM/VW Group. Do not double-build.
- **MG Rover-era cars (pre-SAIC):** MG ZR / ZS / ZT (2001–2005), MG F / TF (1995–2011, tail to 2011), MG 550/750 (2008–2014, Roewe-derived) — UK enthusiast cars with real parts demand, but pre-SAIC Rover platforms with no SAIC donor links; excluded from this trimmed slice, flagged for a possible later UK-classics slice. MG3 SW (2008–2011, Rover Streetwise rebadge) — excluded, China-only.
- **MG One (2021–)** — China/Middle East/Mexico SUV, low volume outside China, no UK/EU presence; excluded. **MG 360 (2017–2019)** — China-only sedan; excluded. **MG Hector / VS / Whale / RX8 (export rebadges of Baojun/Roewe)** — India/Middle East rebadges, low volume; excluded.

### Geely — excluded brands and models
- **Zeekr** — pure EV brand (001, 007, 009, 7X, X, Mix). Out, no exceptions.
- **Volvo** — NOT under Geely. Separate make, out of scope for this task; do not file any Volvo here.
- **Lotus, Polestar, Smart, Livan, Farizon** — Geely Holding brands, not Geely Auto; out of scope.
- **Proton as a make** — Malaysian brand, Geely-based since 2017 (X70 = Boyue, X50 = Coolray, S70 = Emgrand). Proton cars are NOT entries; the Geely originals are, with Proton noted as a cross-ref.
- **Geely CK / Free Cruiser (2005–2016), Vision / Yuanjing (2007–2018), GC7, MK / King Kong, Panda (LC), Haoqing, Maple** — early China-only Geelys, low parts-search volume outside China; cut under the trim rule. Donor-only candidate: Vision → Emgrand (shared 1.5/1.8 engines).
- **Geely Jiaji / Okavango MPV (2019–), Binrui (2018–), Emgrand S / GS / GL (2016–2021)** — China-only, low export volume; cut. Emgrand GL/GS are the sedan/hatch siblings of the Emgrand 2nd gen — donor-only candidates to Emgrand entries.
- **Geely Galaxy (Starshine/Cityray/Starship lines, 2023–)** — new-energy sub-brand, mostly EV/PHEV; the PHEV Galaxy models that share Geely platforms are donor-only candidates, not main entries in this slice.
- **Lynk & Co 07 (2024–), 10 (2024–), 900 (2025–), Z10/Z20** — 07 is a China-only PHEV sedan (donor-only candidate to 08/03); 10/900 are new flagships with thin parts history; Z10/Z20 are pure EVs. Excluded from this slice.
- **Lynk & Co 04** — planned hatchback, cancelled by 2020 (name went to an electric scooter). Never built; do not create.

### Donor-only candidates (not in the main list — note only, no entries created)
- **Roewe RX3 → MG ZS** — same SAIC 1.5/1.0T engines and SSA platform; donor inside ZS entries.
- **Roewe 550 → MG6 1st gen** — same Rover-derived platform; donor inside MG6 entries.
- **Geely Vision / Emgrand GL / Emgrand GS → Emgrand** — shared 1.5/1.8 engines; donor inside Emgrand entries.
- **Geely Jiaji → Haoyue** — shared 1.5T/1.8T MPV/SUV running gear; donor inside Haoyue entries.
- **Lynk & Co 07 → Lynk & Co 08 / 03** — CMA Evo PHEV sedan; donor inside 08 entries.
- **BYD Destroyer 05 / Seal 5 DM-i (2022–)** — Ocean PHEV sedan (Chazor/King export names), no longer sold in China; short run, thin history — donor-only candidate to Qin Plus DM-i, not a main entry.
- **BYD Song Max MPV (2017–)** — 1.5T/DM MPV, China-only; donor-only candidate to Song Pro entries.
- **BYD Yuan (2016–2022, petrol) / Yuan Pro** — small SUV, mostly EV after 2022; donor-only candidate to Song entries.

## Open / unverified items

1. **BYD chassis codes** — BYD does not publish VW-style Typ codes; no public chassis code was found for any BYD entry except Han (HCH). All BYD entries except Han are marked uncertain on that basis alone. Identify BYD cars by year + engine code + DM/DM-i badge; verify by VIN.
2. **BYD F6 / G3 / G6 end years** — sources disagree or are silent; marked uncertain.
3. **Geely Emgrand generation split (2014–2021)** — sources split the 2014 car, the 2018 3rd gen and the 2021 Emgrand Up differently; filed as one generation, marked uncertain.
4. **Roewe RX5 Max end year (2022)** — unverified; marked uncertain.
5. **MG5 1st gen 1.8 engine** — listed in parts catalogues but not verified against a second source; marked uncertain.
6. **Lynk & Co 05 code DCY11** — from the CMA platform listing only; verify by VIN.
7. **MG ZS 2nd gen pure-petrol availability** — Europe is hybrid-only; some markets keep a pure-petrol ZS. Filed in the hybrid entry; verify by VIN for non-EU cars.
8. **Geely Xingyue / Xingyue L / Haoyue / Boyue 1st gen / Boyue Pro codes** — internal codes (FY11, KX11, VX11, NL-3) are cited in some catalogues but were not verified in the sources checked; codes left blank rather than guessed.
9. **MG3 2nd gen and MG ZS 2nd gen codes** — launch-year cars (2024); no public code found yet.
10. **2026 end years** — 2026 is the scope cap, not a confirmed end of production, for every entry ending in 2026.
