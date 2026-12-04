# Mercury Marauder parts slice — 2026-12-03

Open-list item 4. Parts built for the 2003–2004 Mercury Marauder (Panther, EN114)
in `mercury-parts.js` only. No other data file was touched.

## ⚠️ Flag: the Marauder is NOT in the vehicle list

**`mercury-vehicles.js` contains no Marauder entry at all** — 21 entries, 10
nameplates, no Marauder. The task premise ("the Marauder vehicle exists in the
vehicle list") is wrong. The parts entries below use the fitsVehicles label
`Mercury Marauder (EN114) 2003-2004`, consistent with the file's naming style,
but a Step 1 vehicle entry still needs adding to `mercury-vehicles.js`
(2003–2004, EN114, Panther, 4.6 DOHC V8, 4AT, Grand Marquis twin) by whoever
owns the vehicle layer — that was out of scope for this slice, which was
`mercury-parts.js` only. Until that entry exists, the site picker cannot show
the Marauder even though it now has parts.

## Counts

- **17 entries added** (file 336 → 353 entries, verified by Python + `node` eval)
- **9 verified** (`uncertain: false`), **8 uncertain** (`uncertain: true`)
- 0 swaps added (the pre-existing `SWAP-MARAUDER-GRANDMARQUIS` entry —
  DOHC V8 into a Grand Marquis is not bolt-on — was left untouched)

| Category | Added | Verified | Uncertain |
|---|---:|---:|---:|
| Engine | 1 | 1 | 0 |
| Transmission | 3 | 3 | 0 |
| Brake | 2 | 2 | 0 |
| Suspension | 2 | 0 | 2 |
| Wheels | 1 | 1 | 0 |
| Cooling | 1 | 1 | 0 |
| Electrical | 2 | 1 | 1 |
| Body | 2 | 0 | 2 |
| Interior | 1 | 0 | 1 |
| Exhaust | 2 | 0 | 2 |
| **Total** | **17** | **9** | **8** |

File totals after the slice: 353 entries, 115 verified bolt-on, 238 bolt-on
but uncertain, 5 swaps. The header counts line was updated; it was already
stale before this slice (said 318, actual pre-slice count was 336 — the
item-2 body/interior work had added entries without updating it).

`node --check` passes. `window.MERCURY_PARTS` export line untouched.
Only `mercury-parts.js` and this report were committed locally; nothing pushed.

## Headline shared part numbers (verified)

- **Engine — 4.6 DOHC 32V, 302 hp:** long block shared with the 2003–2004
  Mustang Mach 1 and 2003–2005 Lincoln Aviator (same high-flow heads as the
  2003–2004 SVT Cobra). Sources: Wikipedia "Mercury Marauder" + "Ford Mustang
  Mach 1", HotCars, ClassicCars journal. Intake/exhaust/ECU/wiring are
  Marauder-specific and must transfer.
- **Transmission — 4R70W (2003) / 4R75W (2004):** year split confirmed by
  Wikipedia, riotmindstudios Panther transmission chart, Sports Car Market,
  MotorGrail, Conceptcarz. Same-year Panther donors only — the 2003 P71
  already ran the 4R75W.
- **Rear axle — 3.55 limited-slip (8.8 in):** shared with the Crown Victoria
  Police Interceptor 2003–2004, plus the aluminium driveshaft (Wikipedia,
  ClassicCars journal, Jalopnik).
- **Front brakes — 305mm (12.01") vented, twin-piston; rear — 295mm (11.61")
  vented, single-piston:** the 2003–2011 Panther brakes, NOT the pre-2003
  316/285mm set. Sources: Power Stop kit for the 2004 Marauder (front
  305.1mm / rear 294.9mm, FMSI D932 rear pads, 70.6mm centre hole), Brembo
  09.8872.11 (305.2mm front, fits Marauder 2003–2004), PartsGeek Autopart
  Premium (12.01"/11.61"), 2003 overview (12.0"/11.6"), Wilwood kits group
  the Marauder with 2003–2011 CV/TC/GM.
- **Wheels — 5x114.3 / 70.5mm bore / 1/2"-20, 18x8, +50mm offset:**
  Element Wheels, ANKUSI wheel-fitment dataset (18x8J ET50),
  mercurymarauder.net (+50 offset). Tyres 235/50R18 front, 245/55R18 rear.
- **Cooling fan — TYC 621290, OE 3W1Z-8C607-BD, Dorman 620-120:** fits
  CV/TC/GM 2003–2005 **plus Marauder 2003–2004**; radiator core shared
  1998–2005.
- **Starter — Motorcraft F3LY-11002-A / F7LZ-11002-BA / F7UZ-11002-AA,
  1.4 kW PMGR, 12-tooth:** AEagle AECST105XLX explicitly lists "Marauder
  2003-2004 4.6L V8"; Motorcity Reman Panther range 1992–2011.

## Deliberately NOT claimed as a donor (and why)

- **SOHC 4.6 engine from CV/Grand Marquis/Town Car** — the Marauder engine is
  a DOHC 32V aluminium-block unit, architecturally different from the SOHC
  2V cast-iron Panther engine. No Panther engine donor.
- **Mach 1 intake manifold / exhaust manifolds** — the long block is shared,
  but intake-manifold part-number equality with the Mach 1 is NOT confirmed
  (an ICT Billet spacer fits Cobra/Mach 1/Marauder, which suggests the same
  bolt pattern, not a shared part number). Exhaust manifolds are unconfirmed
  (different chassis/routing). Both flagged open in the engine entry.
- **Grand Marquis shocks (Monroe 5960 front / 5961 rear)** — Marauder
  factory shocks are Tokico nitrogen monotube units. Rear shocks are
  Marauder-specific: **Monroe 5995 (NAPA NS 5995)** vs Grand Marquis
  **NS 5994** — different part numbers, not claimed interchangeable.
  No verified aftermarket front-shock cross-reference was found.
- **Grand Marquis front springs** — the Marauder uses **P71 front springs**
  (Jalopnik; Curbside Classic), so the front-suspension donor is the
  Police Interceptor 2003–2004, springs only.
- **Crown Victoria rear air springs** — CV never had factory rear air
  springs (coils). Rear-suspension donors are Town Car + Grand Marquis
  (air-spring cars only), air springs only.
- **Civilian Panther rear axles** — taller ratios (2.73/3.27), open diff.
  Only the P71 3.55 LSD donates.
- **Alternator** — the 135A 6G Panther unit (Lester 8315/8472) is the likely
  unit but no source found lists the Marauder against it, so the entry has
  **no donors at all** rather than a guessed one.
- **Cat-back exhaust, mufflers, tailpipes** — Marauder dual exhaust is
  Marauder-only. Only the catalytic converters are shared (see below).
- **Body panels / lamps / interior** — Marauder-specific (black grille,
  Cibie fog lamps, monochrome bumpers, bucket seats, console shifter,
  Marauder gauges + AutoMeter oil/volt gauges). No donors claimed.
  The bonnet/wings are *reported* to be Grand Marquis parts (mercuryclub,
  single source) but that is not confirmed by part number, so it is noted,
  not claimed. Same for the Jalopnik claim that the tail lamps came from
  the Crown Victoria (single source, not claimed).
- **Catalytic converters for the 2003 Marauder** — MagnaFlow 454000/454001
  (OE 3W1Z-5E212-GB) fitment lists include the **2004** Marauder only; the
  2003 car is not listed anywhere found, so the cat entry stays uncertain.

## Source conflicts found (recorded, not resolved by vote)

- **Brake sizes:** crownvicsetc.com lists 12.4" front / 11.1" rear for the
  Marauder — those are the pre-2003 Panther sizes. Three other sources
  (Power Stop, Brembo, PartsGeek + the 2003 overview) agree on 305/295mm.
  The crownvicsetc figures were treated as an error on that page and noted
  in the brake entries.
- **2004 transmission:** riotmindstudios' own Marauder data-sheet page calls
  the 2004 box a **4R75E**; Wikipedia, Sports Car Market, MotorGrail,
  Conceptcarz and riotmindstudios' own Panther transmission chart all say
  **4R75W**. The 4R75E arrived in 2005 with electronic throttle. Went with
  4R75W; the discrepancy is noted in the entry.
- **Wheel lug thread:** Element Wheels lists a 12x1.5mm lug thread for the
  Marauder — wrong for a Panther; the studs are 1/2"-20 (per the file's
  existing Panther wheel verification). Noted in the wheel entry.
- **Rear air springs:** aftermarket listings (AUTOSAVER88) cover CV 1992–2010
  as well as TC/GM/Marauder, but that is an aftermarket conversion part —
  factory CVs had coil rear springs, so CV is excluded as a donor.

## Open questions

1. Marauder vehicle entry missing from `mercury-vehicles.js` (see flag above).
2. Alternator part number for the Marauder — likely the 135A 6G
   (Lester 8315/8472), needs a source that lists the Marauder.
3. Intake-manifold part number vs Mach 1 — is the Marauder intake the same
   casting, or Marauder-specific?
4. Exhaust-manifold part numbers vs Mach 1 / Panther.
5. Front-shock aftermarket cross-reference (OE is Tokico monotube; no
   Monroe/KYB number confirmed for the Marauder front).
6. Catalytic converters for the 2003 Marauder (2004 confirmed only).
7. Bonnet/wings and tail-lamp interchange with Grand Marquis / Crown
   Victoria by part number (single-source claims only).
8. Aluminium driveshaft interchange with the P71 is single-source
   (Wikipedia) — needs a part-number check.

## Note on staging

`mercury-parts.js` is also in the already-staged item-2 push. That staging
holds a copy of the file as of item 2; this slice makes that staged copy
stale, as expected — the coordinator will re-stage it. This commit is local
only and does not push.
