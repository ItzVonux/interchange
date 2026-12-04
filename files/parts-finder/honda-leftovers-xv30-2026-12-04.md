# Honda leftovers + Camry XV30 rear-disc split — 2026-12-04

Ray approved applying the two pending fixes. Local commit `1ebd311` (4 files,
16 insertions, 13 deletions). Nothing pushed — staged for Ray's approval.

## Fix 1 — Honda leftovers (from `verification-honda-leftovers-2026-12-03.md`)

### DE5 Type S centre bore = 64.1mm (7 sources agree)
- `honda-civic-integra-remaining-parts.js` header: the stale "DE5 bore is
  reported as 70.1mm vs 64.1mm on FL5, so even 5x120 DE5/FL5 wheels do not
  interchange hub-centrically" is reworded to 64.1mm verified 2026-12-03
  (7 sources agree; the 70.1mm claim rested on false logic). The header also
  now records that the three Type R wheel entries stay as-is per Ray.
- `honda-civic-integra-brakes-suspension.js` header: "DE5 bore is disputed"
  reworded to 64.1mm verified 2026-12-03.
- `FRONT-ROTOR-350-TR` note: "DE5 bore disputed - 64.1mm vs 70.1mm" →
  "FK8/FL5/DE5 bore 64.1mm (DE5 verified 2026-12-03, 7 sources agree)".
- `FRONT-HUB-5X120-TR` note: dispute resolved to 64.1mm (7 sources named).
  **Entry stays `uncertain: true`** — no DE5 hub/bearing OEM part number was
  found in public sources, so the hub/bearing interchange itself is not
  proven by part number. The bore dimension is verified; the part is not.
- `SWAP-WHEEL-DE5-FL5-BORE` **removed** — its premise (the bore mismatch)
  is resolved, so the swap entry is moot.
- Header counts in `honda-civic-integra-remaining-parts.js` refreshed to the
  post-edit array parse (571 entries, 195 verified, 332 bolt-on uncertain,
  44 swaps; Wheels 61 → 60).

### 11th-gen Accord CY front rotor — trim split verified
- `FRONT-ROTOR-312-CY-HYBRID` flipped `uncertain: true` → `false`. Note
  rewritten: Honda's own spec sheet (Honda Newsroom "2023 Honda Accord
  Specifications & Features") states 12.3in front / 11.1in rear for all
  hybrid trims vs 11.5in front for 1.5T LX/EX, corroborated by Honda Info
  Center 2023 + 2024 specs and VIN-based dealer listings. The 293mm hybrid
  listings (TRQ BKA30091, PartsGeek) are catalogue errors. No CY-specific
  OEM front rotor part number was found — 10th-gen numbers were NOT reused.
- `FRONT-ROTOR-293-CY-15T` (already verified) and `REAR-ROTOR-282-CY`
  unchanged.

### NOT touched (Ray's decision D8)
- `WHEEL-FK8TR-20`, `WHEEL-FL5TR-19`, `WHEEL-DE5TS-19` in
  `honda-civic-integra-remaining-parts.js` — verified byte-identical to the
  pre-edit backup. Their notes still say 70.1mm for the DE5 by design; people
  check for themselves.

## Fix 2 — Camry XV30 rear disc (from `section-10-final-checks-2026-12-03.md`)

- `BRK-RDISC-281-XV30` → renamed `BRK-RDISC-281-XV40` (old code recorded in
  the note), part name "Rear brake disc 281mm (Camry XV40/XV50)". Camry XV30
  removed from `fitsVehicles`; all other cars (XV40/XV50 Camry, Avalon XX30/
  XX40, Aurion XV40/XV50) and both Lexus ES donors unchanged. The XV30
  caveat in the note is replaced by a pointer to the new entry.
- New entry `BRK-RDISC-269-XV30`: "Rear brake disc 269mm (Camry XV30)",
  fits Camry XV30 2001–2006, donor Lexus ES 4th gen MCV30 2001–2006
  (BRK-ES-R2), **verified**. Evidence in the note: Brembo 08.A108.11 (269mm,
  fits Camry 2002–2006 + ES300/330); Detroit Axle 296/269 kit for 2002–2006
  Camry; EBC 296/269; OEM 42431-06020.
- `lexus-parts.js` NOT touched — no mirror donor was added to `BRK-ES-R2`
  (left for a later pass if wanted).

## Counts (array parse, LESSONS L10 — never line counts)

| File | Before | After | Delta |
|---|---:|---:|---|
| honda-civic-integra-remaining-parts.js | 572 / 195 / 332 / 45 | 571 / 195 / 332 / 44 | −1 entry, −1 swap |
| honda-civic-integra-brakes-suspension.js | 72 / 55 / 12 / 5 | 72 / 55 / 12 / 5 | 0 |
| honda-accord-tsx-tl-parts.js | 1168 / 404 / 729 / 35 | 1168 / 405 / 728 / 35 | +1 verified, −1 uncertain |
| toyota-cars-parts.js | 462 / 211 / 234 / 17 | 463 / 212 / 234 / 17 | +1 entry, +1 verified |

Columns: entries / verified / bolt-on uncertain / swaps.

**Site-wide: 19,522 entries / 5,605 verified / 13,486 bolt-on uncertain /
431 swaps** (was 19,522 / 5,603 / 13,487 / 432 → entries ±0, verified +2,
uncertain −1, swaps −1).

Verification: all 4 files pass `node --check`; 0 duplicate partCodes in any
of the 4 files; `git diff` inspected line by line — every changed line is an
intended op, no other entries touched. The three forbidden wheel entries are
byte-identical to the pre-edit backup.

## Staging (push NOT made — needs Ray's approval)

Staged in `~/workspace/github-push-staging/honda-leftovers-xv30/` with
manifest `honda-leftovers-xv30-paths.txt`: 4 repo-named data files
(`remaining-data.js`, `brakes-data.js`, `accord-data.js`,
`toyota-cars-data.js`) + this report + `FREEBUFF.md` re-read from the
current repo HEAD and edited onto that version (new section only).
Snapshot is small (4 data files + report, well under the ~5 MiB ceiling
that caused the HTTP 413 on the suspension push — no split needed).
