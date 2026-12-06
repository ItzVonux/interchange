# Specs enrichment slice 6 — Hyundai Motor Group (2026-12-06)

## What was done

All **130 Hyundai Motor Group vehicles** now carry `specs` objects (schema D11):
Hyundai 64, Kia 56, Genesis 10 — every entry in `hyundai-vehicles.js`.

- **632 engine rows: 356 verified / 276 uncertain**
- **284 transmission rows applied, 0 dropped, 0 rewritten** (workers used entry generic labels as codes throughout, real codes in notes)
- Wheels on all 130, suspension on all 130, brakes on 98, ride height on 72
- **37 hybrid rows, all combined system output with "System" in the note** — no normalization needed at apply
- No parts entries touched; no existing vehicle fields changed
- Local commit: `41f63f8` (1 file, 131 insertions / 130 deletions)

## Why the uncertain share is high (44%)

Mostly honest market-variant splits, flagged per schema rather than papered over:
PS-vs-SAE rating differences (e.g. Stinger 2.0T 255 hp SAE vs 252 hp metric),
Korea-vs-export tunes (Elantra MD 1.6 GDi 140 PS Korea vs 128–132 PS elsewhere),
and catalogue disagreements on early-90s engines. Nothing was invented;
unverifiable figures were omitted with notes.

## Per-group counts

| Group | Entries | Engine rows | Transm. rows | Report |
|---|---|---|---|---|
| Hyundai small cars | 25 | 101 | 63 | specs-slice6-hyundai-small-cars-research.md |
| Hyundai large sedans | 14 | 87 | 30 | specs-slice6-hyundai-sedans-research.md |
| Hyundai SUVs | 17 | 103 | 41 | specs-slice6-hyundai-suvs-research.md |
| Hyundai sport / MPV / hybrid | 8 | 27 | 19 | specs-slice6-hyundai-sport-research.md |
| Kia small cars | 20 | 105 | 45 | specs-slice6-kia-small-research.md |
| Kia sedans | 10 | 51 | 15 | specs-slice6-kia-sedans-research.md |
| Kia SUVs / MPVs | 26 | 118 | 59 | specs-slice6-kia-suvs-research.md |
| Genesis | 10 | 40 | 12 | specs-slice6-genesis-research.md |
| **Total** | **130** | **632** | **284** | |

## Verification (all pass)

- `node --check` passes on the edited file.
- Array-parse recount: 130 entries, all with `specs`; 632 engine rows (356 verified / 276 uncertain); 284 transmission rows; wheels 130; brakes 98; suspension 130; ride height 72.
- Engine rows reconcile exactly against the 8 worker reports (101+87+103+27+105+51+118+40 = 632).
- Diff vs pre-edit base: exactly 131 insertions / 130 deletions (130 changed lines + 1 header line) — no other changes.
- Backup sha256 == file at git HEAD before applying (genuine pre-slice original).
- Spot checks: Elantra MD has two intentional G4FD rows (petrol 140 PS + hybrid 141 PS system); Ioniq hybrid rows are system output 141 PS with "System" in note; G70 wheels/brakes mirror verified parts entries.
- Repo HEAD at apply time: local `6c50b2c` (slice 5 local commit; slice 5 pushed as `581971d7`).

## Specs left unlisted and why

- 19 apply warnings, all legitimate omissions (rows kept with explanatory notes):
  Elantra J1/J2 early-engine outputs (G4DJ/G4CL/G4CR/G4CM/G4CN/G4GR), Elantra MD
  hybrid system torque (sources disagree 138–141 PS, torque unpublished), Scoupe
  G4DJ, Sonata EF G4GB, Trajet D4EA high-tune torque, Sephia B6D torque,
  Carnival J3 torque, Carens RS Mazda/T8D engines (incl. T8D dispCc), G90 LZ G8AA
  and VI G8BB outputs.
- Brakes omitted on 32 entries (diameters unconfirmed — e.g. Elantra HD front
  257 vs 280mm unresolved; G90 VI/HI fronts unresolved, see below).
- Ride height on only 72/130 (not in public spec sheets or sources disagree —
  never guessed). Wheel offset omitted nearly everywhere (trim-dependent).

## Headline disputes (all flagged uncertain in the JSON)

- **Elantra CN7 hybrid: 139 hp system (US/EU) vs 157 PS (Hyundai Korea facelift catalogue).**
- **Palisade 3.5 V6: 277 PS vs 274 hp; 2.2 diesel 200 PS vs 197 hp.**
- **Sportage/Sorento hybrid system torque is 350 Nm** (Kia Ireland, Wikipedia, RKC) —
  CarsBase's 265 Nm is the engine-alone figure. Same trap for both PHEVs.
- **G90 VI front brakes: 345 vs 360mm** (Power Stop/TRQ/EBC say 360; neofiliac + some
  dealer sheets say 345) — front omitted, rear 314 recorded.
- **G90 HI front brakes: 360 vs 375mm** (Monroney vs EBC/Raybestos) — front omitted,
  rear 341 recorded.
- **Santa Fe CM brakes: 320/302 (workshop manual) vs 298mm front for 2.7L cars (catalogues)** — verify by VIN.
- **G70 2.0T rating is market-dependent** — US 252 hp vs Genesis AU sheet 179 kW (243 PS).
- **RS4/GV80 3.5T engine code: G6DT vs G6DV** — rows use G6DT, e-SC rows uncertain with verify-by-VIN note.
- **Tiburon GK wheels: parts file says 4x114.3 (followed); Rawrkee claims 5x114.3.**
- **Matrix D4FA power: 102 hp (catalogues) vs 110 hp (parts file DIESEL-1.5-CRDI).**
- **Ioniq rear suspension: torsion beam vs multi-link** — sources split on the same trim/VIN.
- **Optima MS front suspension is double wishbone, not MacPherson** (Wikipedia/CarBuzz agree; UltimateSpecs lists MacPherson — disputed).
- **Mohave 4.6 V8: 337 hp / 438 Nm (US) vs 340 PS brochure vs 361 hp Korea claim; code G8BA vs CarsBase "G8AW".**
- **Telluride 3.8 code: G6DN (auto-db x2) over cartimeline's G6DL.**
- **Rio DC 1.5 CRDi**: entry lists it, but only one weak source claims it; Wikipedia/GAN/Carcose say the DC had no diesel. Row included as D4FA 82 hp, uncertain, with dispute note.
- **Rio Pride 4AT never existed** — 3-speed automatic only. Row kept with explicit warning.
- Same code, different ratings verified per model (not copied): G6DJ 334 PS in BH/VI but 315 PS in DH/HI; G8BE 429 hp in BH/VI but 420 hp in DH/HI; D4HC (G70/DH, 202 PS) vs D4HF (RG3/GV70, 210 PS) vs D6JA I6 (GV80, 278 PS).

## Entry-correction follow-ups (flagged, NOT applied — ~100 items across the 8 reports)

Notable:
- Matrix "1.6 CRDi" never existed — label should be removed (real diesels D3EA 82 hp + D4FA 102 hp).
- Creta GS "1.4" petrol label has no matching real engine (likely duplicate of 1.4 CRDi).
- Terracan "2.5 CRDi" label is wrong (D4BH is TCI, not CRDi).
- Elantra MD "1.8 Hybrid" is wrong (1.6 GDi hybrid, system ~141 PS).
- Forte/Kia: TF label "1.6 Turbo" matches no real TF engine (that's the JF's); DL3 omits the GT's 2.5 Turbo (G4KP, 290 hp) and lists only 8AT while the GT uses 8DCT; Cadenza VG/YG omit 3.3/2.5/3.5/hybrid/LPG variants; K8 omits hybrid 6AT.
- Hyundai: DN8 omits 8DCT/7DCT, 1.5T and 2.0T engines; GN7 omits 6AT (hybrid) and 3.5 LPi; IG omits 3.0 LPi; CN7 lists a 6AT that doesn't exist in NA/KR; PD omits 2.0 GDi (AU base) and 1.6 T-GDi N Line; BC3 omits the i20 N 1.6 Turbo; HC omits the IVT.
- Genesis: G70 IK missing 2.5T (G4KP, 300 hp, 2021+) and 6MT; G90 LZ missing 3.3/3.8 Lambda MPi.
- Kia SUVs: QL 1.7 CRDi + 8AT, NQ5 2.0 MPi + 7DCT/6MT, XM 2.7 LPG + 3.3 GDi + 5MT/5AT, Seltos 1.5 MPi + 1.6 CRDi + 6AT, Mohave 6AT (ZF 6HP26), Carnival KA4 6AT hybrid.
- Gearbox labels wrong: Fiesta-style issues in this slice — Fiesta Mk6 6AT is a Ford issue; here: EF lists 5AT but has CVT, no 5AT; NF lists 6AT but never had one (omits 4AT, 6MT); LX omits 2.5 V6 and 5MT, lists disputed 5AT.
- Parts-file notes: WHL-4X100-SEPHIA-FB fits the FA 1st gen but its code says FB — suggest renaming to WHL-4X100-SEPHIA-FA; BETA-1.8-2.0 lists RD under Beta II codes G4GB/G4GC, but RD ran Beta I G4GM/G4GF; BRK-FRONT-N-360MM lists Kona SX2, which has no N model; GEN-SUS-FRONT-G70 says "multi-link" but the Genesis AU spec sheet says "MacPherson Strut & Multi-link".
- Code corrections recorded: DN8 2.5T is G4KP (not G4NN); IG 3.5 MPi is G6DC (not G6DL); NQ5 2.5 code G4KN over RKC's G4KR.

## Schema gap found

The `fuel` enum has no LPG value, so the K8 3.5 LPi was recorded as petrol with an
explanatory note. Recommend adding `"lpg"` to the schema (parent's call — D11 is
parent-owned, not changed here).

## Files

- Consolidated report: this file (`specs-slice6-report-2026-12-06.md`)
- Per-group research reports: `specs-slice6-*-research.md` (8 files)
- Patch JSONs: `.scratch/specs-slice6-*.json` (8 files)
- Apply script: `.scratch/apply-specs-slice6.py` (with backup at
  `.scratch/backup/hyundai-vehicles.js.bak-specs-slice6`)
- `.project/TASKS.md` appended with the slice-6 entry only.

## Next

Remaining rollout: 710 vehicles — popular extras (234) next, then Stellantis (219),
Vauxhall (38), BYD/SAIC/Geely (60). Site totals unchanged by this push: 19,540
entries / 5,635 verified / 1,531 vehicles (no parts entries added or removed).
