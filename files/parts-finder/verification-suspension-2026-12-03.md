# Suspension verification — full roll-up (item 1 of the open list), 2026-12-03

## Result
All 8 make-group workers complete. **408 entries flipped to verified.**
Site totals (recount-verified from the local files, Node, loading every array,
excluding the 8 legacy 11-entry loader stubs):

| | Before item 1 | After | Delta |
|---|---|---|---|
| Parts entries | 18,993 | 19,169 | +176 (splits) |
| Verified bolt-on | 4,945 | 5,353 | **+408** |
| Bolt-on uncertain | 13,616 | 13,384 | −232 |
| Swaps | 432 | 432 | 0 |

## Per-make results (all recount-verified by the coordinator)

| Make-group | Flips | Suspension verified before → after | Suspension uncertain after | Local commit |
|---|---|---|---|---|
| Hyundai/Kia/Genesis | +15 | 1 → 16 | 42 (33 Hyundai + 9 Genesis) | 3fa3ace |
| Ford/Lincoln/Mercury | +61 | 4 → 65 | 249 | 3af0aed |
| BYD/SAIC/Geely + extras | +24 | 11 → 35 | 286 | 1802fac |
| VW Group | +20 | 75 → 95 | 109 | 96dc00c |
| Stellantis | +37 | 16 → 53 | 128 | b7211e6 |
| Honda/Acura | +38 | 62 → 100 | 127 | cd94db0 |
| Toyota/Lexus | +52 | 50 → 102 | 111 | daa537e |
| GM | +161 | 45 → 206 | 258 | ef36afb |
| **Total** | **+408** | **264 → 672** | **1,310** | |

Per-make reports: `verification-{honda,toyota,vw-group,hyundai,gm,ford,stellantis,byd-extras}-suspension-2026-12-03.md`.

## Headline corrections (sample)
- **W-body rear split fixed (GM):** Monte Carlo 5th / Lumina 2nd rear is KYB 335014, not SR4026; Grand Prix 7th front is Grand Prix-only (Monroe 172177 / KYB SR4003).
- **Element ↔ CR-V Gen 2 struts NOT shared (Honda):** CR-V front KYB 331048/49 vs Element 331046/47; rears 341463 vs 344611. Only the mount (SM5403) is shared.
- **Panther 2003 split (Ford):** 1998–2002 vs 2003–2011 struts/shocks are different parts; all six entries split and verified both sides.
- **MLB Evo rear air spring (VW):** NOT 4M0616019/6020AD (pass-2 guess, wrong) — correct OE 4M0 616 001 / 4M0 616 002, air spring + damper, not a strut.
- **Macan PASM vs standard (VW):** OE 95B413031F is the PASM damper; non-PASM is 95B413031D/E (Bilstein B4 19-243160). No Q5 cross-fitment.
- **KYB 3350026/3350027 re-confirmed (Toyota):** E210/XW50, NOT E150.
- **JK/JL shocks do NOT interchange (Stellantis); Ram DS/DT split everywhere; Chrysler 200 UF is 2015–2016 (no 2017).**
- **Elantra CN7 / Forte BD base trims are torsion beam (Hyundai), not multi-link.**
- **Aviator struts are Aviator-only (Ford); 350Z ↔ G35, 370Z ↔ G37/Q60 verified (extras).**

## Method
Shared OEM/aftermarket part numbers (KYB/Monroe/Bilstein/OE), 2+ independent
public sources per flip, part number + sources in the entry notes. Lumped
multi-generation entries split where variants differ. Unprovable entries stay
`uncertain: true` with a VIN/part-number note. Type R wheel entries untouched.
Window export lines (urgent fix, commit 3761241) preserved in all files the
workers touched — verified as the last line of each file after every worker
commit.

## Still uncertain — suspension (1,310 bolt-on uncertain)
Biggest blocks: BYD/SAIC/Geely 117 (no shared part numbers in English public
sources), GM 258, Ford 249, Toyota/Lexus 111 (mostly Lexus air suspension /
AHC/KDSS), VW 109 (Skoda template entries, springs by weight class), Honda
127 (JDM KYB Japan numbers, Gen 6 CR-V, HR-V), Stellantis 128, Hyundai 42,
extras remainder. Springs everywhere need PR-code/weight-class splits before
any spring entry can be verified. Suspension rears and steering racks/hubs
remain the thinnest areas.

## Push
Staged in `~/workspace/github-push-staging/suspension-verification/` (changed
data files repo-named + 8 per-make reports + this roll-up + FREEBUFF.md
re-read from repo HEAD `c91e27b` and edited onto that version). NOT pushed —
needs Ray's approval. **Ordering warning: push the window-export-fix push
FIRST, then re-base this staging's FREEBUFF.md onto the new HEAD before
pushing** — its data files already contain the export lines, so there is no
data conflict, only the doc section to re-base. Freebuff after the push:
re-deploy only.
