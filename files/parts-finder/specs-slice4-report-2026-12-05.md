# Specs enrichment — slice 4 report (2026-12-05)

## What this slice did

All **125 Ford + Lincoln vehicles** now carry `specs` objects — every entry in
`ford-vehicles.js` (Ford 101, Lincoln 24). Local commit **`55f567e`** (1 file,
126 insertions / 125 deletions = 125 changed lines + 1 header line).
**Not pushed** — staged separately, awaiting Ray's approval.

Note on the count: the rollout plan said "Ford family (147 vehicles)" — that
figure counted Mercury (22), which slice 3 already specced. Slice 4 is the
125 vehicles in `ford-vehicles.js`; Ford + Lincoln are now fully specced.

Schema is decision D11 (`specs-schema-2026-12-05.md`). Hybrid hp = combined
system output (pilot convention). No parts entries touched. Entry counts
unchanged.

## Totals (this slice — the whole Ford file, 125 entries)

| | This slice |
|---|---|
| Engine rows | **716** (634 verified / 82 uncertain) |
| Transmission rows (patch) | 299 |
| Transmission rows (applied) | **263** (36 dropped, see below) |
| Vehicles with wheels specs | 125 |
| Vehicles with brakes specs | 118 |
| Vehicles with suspension specs | 125 |
| Vehicles with ride height | 36 |

Per-group engine rows (verified / uncertain) and transmission rows (patch):
small cars 133 (117/16), 39; sedans 103 (89/14), 52; Mustang + MPVs 140
(130/10), 56; SUVs 92 (86/6), 43; trucks 134 (121/13), 41; vans 46 (32/14),
25; Lincoln cars 38 (31/7), 24; Lincoln SUVs 30 (29/1), 19.

## How it was built

Eight research workers in parallel, one per group (patch JSON + research
report each, research only, no file edits), then a coordinator apply run:
`~/workspace/car-parts-interchange/.scratch/apply-specs-slice4.py` (adapted
from the slice-3 script). Patches in `.scratch/specs-slice4-*.json`;
per-group reports `specs-slice4-*-research.md`. Backup of the pre-slice file:
`.scratch/backup/ford-vehicles.js.bak-specs-slice4` (sha256 verified identical
to the file at git HEAD before applying).

### Hybrid normalization (coordinator fix, same class as slices 2–3)

- C-Max 2nd gen (C344) "2.0 Atkinson" row recorded ENGINE hp (141).
  Normalized to system output **188 hp** (same Atkinson engine as the
  Hybrid/Energi rows; entry's standalone "2.0" label is ambiguous).
- Puma 2nd gen 1.0 EcoBoost Hybrid 170 PS row: figure was already system
  output; the note just lacked the word "system" — note rewritten to say so.
- All other hybrid rows already carried system hp and passed the
  case-insensitive "system" note check (Fusion Hybrid 191, Fusion 2nd
  Hybrid/Energi 188, Mondeo Mk5 Hybrid 187 PS, Mondeo China E-Hybrid 208 PS,
  Puma mHEV 125/155/170 PS, Escape Hybrids, Explorer 3.3 Hybrid, F-150
  PowerBoost, Maverick 2.5 Hybrid, MKZ Hybrids, Corsair PHEV, Aviator PHEV,
  Nautilus Hybrid).

### Transmission-code handling (pilot convention)

Workers used REAL gearbox codes; the apply script rewrote **262 rows** to
"<generic> <real>" (e.g. `6AT 6F35`, `4AT 4R70W`) where the generic label
exists in the entry's list. **36 rows dropped**, all genuine entry gaps
(gearbox the entry omits — listed below, flagged in the per-group reports as
entry corrections). No row was dropped silently.

Drops by group: small cars 3 (Fiesta Mk6 4F27E — entry wrongly says 6AT;
Escort EU Mk5/Mk6 F3A — entry wrongly says 4AT, the EU auto is a 3-speed);
sedans 4 (Mondeo China HF45, Fusion 1st FNR5 + HF35, Fusion 2nd HF35);
Mustang+MPVs 10 (Mustang SN95 T-56, S550 TR-9070, C-Max 1st Durashift CVT,
C-Max 2nd HF35, S-Max 2nd DPS6 + HF35, Galaxy 2nd MTX-75, Galaxy 3rd DPS6 +
6F35 + HF35); SUVs 7 (Escape 1st G5M + eCVT, Escape/Kuga 2nd CD4E +
6DCT250 + AW55-51SN + eCVT, Escape/Kuga 4th HF45); trucks 1 (Ranger P703
6R80); vans 4 (Transit Connect 2nd B6 + IB5 + 6DCT450, Aerostar 5R55E);
Lincoln cars 3 (LS Getrag 221, MKZ 1st eCVT, MKZ 2nd HF35); Lincoln SUVs 4
(MKX/Nautilus 6F35, Nautilus eCVT, Corsair eCVT, Navigator 2nd 6HP26).

### Engine soft-check (slice-2 Crown precedent)

One row matched no entry label and was kept flagged uncertain: Edge 1st gen
EcoBoost 2.0 (entry lists only 3.5/3.7 V6 — the 2.0 EcoBoost was fitted
2012–14 and the entry omits it).

### Apply-script fixes (this slice)

The script initially asserted `dispCc` is required on every engine row; the
Super Duty 5th-gen 6.8 V8 row legitimately omits it (exact cc unverified).
Fixed: missing `dispCc` is a warning, not a failure, and the displacement
soft-check skips rows without it (schema: omit what cannot be verified).
The script's backup handling (only write if none exists) worked as designed
on the re-runs — the genuine pre-slice backup was kept.

## Verification (all passed)

- `node --check` on the edited file: **pass**.
- Deterministic array-parse recount: **125/125 entries have `specs`**;
  engine rows 716 (634 verified / 82 uncertain); transmission rows 263;
  wheels 125; brakes 118; suspension 125; ride height 36.
- Per-group reconciliation against worker reports: engine rows match exactly
  (133 + 103 + 140 + 92 + 134 + 46 + 38 + 30 = 716); transmission rows
  applied 263 = 299 patch rows − 36 drops; drops per group as listed above.
- Diff: exactly 125 changed lines + 1 header line (126 insertions / 125
  deletions). Entry counts unchanged. Every added line carries `specs:` or
  is the header comment — no other changes.
- Backup sha256 == file at git HEAD before applying (genuine pre-slice
  original).

## Specs left unlisted and why

- 7 vehicles have no brakes object (Fiesta Mk3, Ka 2nd gen, Puma crossover,
  Escort Mk5/Mk6 EU, Mondeo China CD542, Probe 1st gen — sizes unestablished
  in the sources checked; parts entries are uncertain there too).
- 11 engine rows have no hp/torqueNm (unpublished/unverified — Fiesta Mk3
  1.0 HCS torque, Focus Mk3 1.6 Ti-VCT 125 PS torque, Mondeo China E-Hybrid
  figures, Crown Vic 1st-gen HO torque, Ranger T6 2.2 TDCi 2015–19 torque,
  Transit Mk3/Mk4 2.0/2.5 torque, Corsair PHEV system torque); kept, flagged
  in the apply warnings, notes explain.
- Ride height on only 36/125 (not in public spec sheets for most — never
  guessed; trucks especially are too trim-dependent for a single figure).
- Wheel offset omitted everywhere (varies by trim; no single published ET).
- 1 engine row has no dispCc (Super Duty 5th-gen 6.8 V8 exact cc unverified).

## Headline disputes and findings (per group — full detail in the research reports)

- **Small cars**: Fiesta Mk6 entry's `6AT` is wrong (autos were 4F27E +
  DPS6 PowerShift); Fiesta Mk7 chassis code `B299` is the Mk6 code (should
  be B479); Escort EU `4AT` is wrong (3-speed F3A); Focus Mk4's "2.0
  EcoBoost ST" is really the 2.0 EcoBlue diesel ST; Escort NA "1.9 GT" is a
  misnomer (1.8 Mazda BP). 16 entry corrections flagged.
- **Sedans**: Mondeo Mk3 brakes 300/280mm and Thunderbird 11th brakes
  300/288mm now established from catalogues (parts entries can be flipped
  toward verified); Taurus 3rd-gen torque dispute (owner's manual vs
  Wikicars); Mondeo China 2.0 output 254 PS vs 238 hp.
- **Mustang + MPVs**: Fox Mustang 1990–93 wrongly lists "2.3 Turbo" and
  "3.8 V6" (both never offered then — no rows created); SN95 omits the 5.0
  V8 (1994–95) and 5.8 Cobra R; C-Max 2nd-gen hybrids use the HF35 eCVT,
  not the listed 6AT; new brake sizes confirmed: C-Max 1st 278mm, Galaxy
  1st 288mm, B-Max 278mm + 229mm rear drums, S650 320/352/390mm front.
- **SUVs**: Escape 3rd-gen rear brakes dispute (parts file 280mm discs vs
  dealer VIN data 254mm drums on base 2.5 cars — unresolved, patch keeps
  parts-file value flagged uncertain); EcoSport "1.5 EcoBoost" unverifiable
  in any market (likely entry error — no row); Edge 1st gen omits the 2.0
  EcoBoost (2012–14).
- **Trucks**: F-150 8th-gen brakes now established — front **298mm** / rear
  drums **280mm** (parts entries uncertain with no sizes — can be flipped
  verified); F-150 front rotors for the live-site gap: 298 (8th/9th), 308
  (10th), 330 (11th), 350 (12th/13th/14th); F-150 8th/9th gen wrongly list
  7.5 V8 + 7.3 Diesel (never offered on the F-150); Ranger T6 "2.0
  EcoBoost" is a mislabel (2.0 EcoBlue diesel).
- **Vans**: Transit Mk7 "2.0 EcoBoost" doesn't exist (no such engine in the
  V363 — likely a mislabel of the 2.0 EcoBlue bi-turbo); Aerostar entry
  lists the 2.3 Lima for 1990–97 (1986–87 only); parts-file error flagged:
  BRK-R-AEROSTAR says "rear disc on most trims" — Aerostar rears are drums
  throughout; Connect V408 wheel stud dispute (parts file M12x1.5 vs
  FitmentX M14x1.5 for 2018+ — needs a VIN check).
- **Lincoln cars**: Town Car 2nd gen omits the 1990 5.0 V8; Continental
  11th gen omits the US-market 2.7 twin-turbo and lists the China-only 2.0
  EcoBoost as if general; both MKZ gens list "6AT" only but hybrids use
  eCVTs; Mark VII brakes now sourceable — front 277mm confirmed by 4
  sources (parts file says "no source found").
- **Lincoln SUVs**: MKX/Nautilus CD4 entry lists only 8AT (2016–18 used
  the 6F35 6-speed); Navigator 2nd gen lists only 4AT (2005–06 used the ZF
  6HP26); Nautilus CDX707 + Corsair hybrids use eCVTs, not the listed 8AT;
  MKT entry lists a "3.5 V6" that never existed (NA engine is the 3.7);
  Corsair brakes now established 308mm front / 302mm rear (parts entries
  state no size); Nautilus CDX707 wheels 5x108 / 63.4mm / M14x1.5 verified
  per the audit resolution, not re-litigated.

## Follow-ups (entry/part corrections flagged, NOT applied)

Full lists are in the 8 per-group research reports. The biggest clusters:
wrong gearbox labels (Fiesta Mk6 6AT, Escort EU 4AT, C-Max 2nd-gen hybrid
6AT, MKZ 6AT), wrong/missing engines (Fox Mustang 2.3 Turbo / 3.8 V6,
Transit Mk7 2.0 EcoBoost, EcoSport 1.5 EcoBoost, F-150 8th/9th 7.5 V8 +
7.3 Diesel, MKT 3.5 V6), omitted gearboxes (mostly eCVTs on hybrids and
6-speeds on early runs), and parts-file brake values that can now be flipped
verified (F-150 8th gen 298/280, C-Max 1st 278, Galaxy 1st 288, B-Max
278/229, S650 320/352/390, Corsair 308/302, Mark VII 277) or corrected
(Aerostar rear drums, B-Max rear drums).

## Staging

- Staging dir: `~/workspace/github-push-staging/specs-slice4/` — 3 paths,
  456K total (well under the ~5 MiB limit).
- Manifest: `~/workspace/github-push-staging/specs-slice4-paths.txt` —
  NUL-delimited with trailing NUL.
- Paths: `files/parts-finder/ford-vehicles-data.js` (remote name per the
  established *-vehicles-data.js pattern), `files/parts-finder/FREEBUFF.md`
  (base verified by hash against the HEAD blob `eec34f22…`, slice-4 section
  pure-appended — 57 → 58 headings, 0 lines removed),
  `files/parts-finder/specs-slice4-report-2026-12-05.md`.
- Staged vehicle file sha256 matches local commit `55f567e` exactly;
  `node --check` passes on the staged copy.
- Repo HEAD re-verified as `2155dd81` immediately before staging.
- **One check still open:** the live directory-listing call to confirm the
  remote `ford-vehicles-data.js` blob SHA matches the local pre-edit base
  (`2bcb47e2…`) timed out on its approval card — it was NOT retried. The
  parent agent should re-run that check (or approve a retry) before pushing.
  No sync record written yet (that happens only after a confirmed successful
  push).
- **Do NOT call push-files.** Awaiting Ray's approval, same as slices 1–3.

## Next

Remaining rollout: 1,090 vehicles — VW Group (159) next, then Hyundai Motor
Group (130), popular extras (234), Stellantis (219), Vauxhall (38),
BYD/SAIC/Geely (60). Site totals unchanged by this push: 19,540 entries /
5,635 verified / 1,531 vehicles (no parts entries added or removed).
