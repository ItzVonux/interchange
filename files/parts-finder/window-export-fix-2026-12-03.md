# Window export fix — 2026-12-03

## The defect (found by the live-site check, 2026-12-03)
The live site's loader (`home.js` lines 691–693) reads each parts file as
`window[NAME]` after loading it. Seven parts files declared their array with
`const NAME = [...]` but never assigned it to `window`, so the loader saw
`undefined` and reported "The parts file for X did not load." Every search
for those makes was broken on the live site. The live homepage stats proved
it: 17,028 parts shown vs 18,993 in the repo — the missing 1,903 entries are
exactly these files. (The remaining 62-entry gap in that subtraction is
unexplained — noted, not chased.)

Affected makes (15): Jeep, Ram, Dodge, Chrysler, Fiat, Alfa Romeo, Maserati,
Peugeot, Citroën, DS, Lancia, Opel, Vauxhall, Hyundai, Kia, Genesis.

## The fix
Appended one line to the end of each file, in the same style as
`toyota-cars-parts.js` / `vw-parts.js`:
`if (typeof window !== "undefined") window.NAME = NAME;`

| File | Array | Entries |
|---|---|---|
| dodge-chrysler-parts.js | DODGE_CHRYSLER_PARTS | 276 |
| fiat-alfa-maserati-parts.js | FIAT_ALFA_MASERATI_PARTS | 250 |
| genesis-parts.js | GENESIS_PARTS | 108 |
| hyundai-parts.js | HYUNDAI_PARTS | 440 |
| jeep-ram-parts.js | JEEP_RAM_PARTS | 312 |
| opel-vauxhall-parts.js | OPEL_VAUXHALL_PARTS | 272 |
| peugeot-citroen-ds-lancia-parts.js | PEUGEOT_CITROEN_DS_LANCIA_PARTS | 245 |
| **Total** | | **1,903** |

## Verification
- Each file's declared array name was checked against the fix before editing;
  all 7 matched, none already had a window export (grep: 0 `window.` refs).
- The other parts files already have window exports (verified by grep,
  including both Honda brakes/engines files) and were NOT touched.
- Entry counts and `boltOn:true` occurrence counts are identical before and
  after in all 7 files — the fix adds no entries and changes none.
- `node --check` passes on all 7 files.
- Local commit `3761241`.

## Push
Staged in `~/workspace/github-push-staging/window-export-fix/` (7 repo-named
`-data.js` files + this report + FREEBUFF.md re-read from repo HEAD
`c91e27b` and edited onto that version). NOT pushed — needs Ray's approval.
Freebuff after the push: re-deploy only. After the re-deploy the live site
should show all 18,993 entries and the 15 affected makes' searches should work.
