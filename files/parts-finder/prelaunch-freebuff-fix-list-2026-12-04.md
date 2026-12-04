# Pre-launch fix list for Freebuff — 2026-12-04

**Why this exists:** Ray is holding the site link out of his launch post until
everything is solid — no false information, no buttons that don't work
(2026-12-04 chat). The live-site check (2026-12-04, 11:49–11:54 EST) and the
data accuracy audit (2026-12-04) are both done. This is the combined fix list
for Freebuff, in one place, ready to paste into Freebuff.

**Live site:** https://interchange-7rdudh.freebuff.site
**Data state:** this push includes the audit's data fixes — site totals are now
19,537 entries / 5,631 verified (was 19,522 / 5,605 on the live site).
Freebuff: apply the site-code fixes in sections 1–5 below, then re-deploy to
pick up the new data.

## 1. BLOCKER — search matches part text, not the make name

Reproduced twice on the live site:

- Search **"Ram"** → lands on a 2021–2026 Honda Civic 11th gen (brakes, front
  rotor 312mm).
- Search **"Ford"** → lands on a 2010–2022 Volkswagen Amarok (engine,
  "2.0 TDI Amarok NF (Ford EcoBlue-based)").

Cause (apparent): search matches words inside part descriptions across all
cars and returns the first hit in data order, instead of prioritising the make
name. "Jeep", "Wrangler", "Toyota" and "FJ Cruiser rotor" land correctly, so
this is a ranking defect, not a total failure.

**Fix:** when the query matches a make name, rank that make's cars first —
a make-name query must never land on another make's car. Owner: Freebuff
(search code in home.js / list.js). **Must be fixed before launch.**

## 2. Two "Popular pulls" buttons land on 0-donor results

- **"FJ Cruiser front rotor"** → "0 donors — No other car is listed for this
  part yet". This is CORRECT data, not a data error: the FJ front rotor is
  338mm and needs 4Runner calipers, so there is no rotor-only donor. **Do NOT
  add a false donor to fix the button.** Fix: swap the button for a part that
  has donors.
- **"Accord wheels"** → 0 donors. Verified in the data file
  (`honda-accord-tsx-tl-parts.js`, 2026-12-04): every Accord-generation wheel
  entry has `"donorVehicles":[]` — e.g. `WHL-5X114-CY` (11th gen),
  `WHL-5X114-CV` (10th gen), `WHL-5X114-CR` (9th gen). Only 3 of 23 wheel
  pattern entries in that file list any donor. That is a real data gap:
  5x114.3 / 64.1mm wheels obviously interchange across Honda/Acura, but
  offsets and widths differ by trim, so donors must be verified one by one —
  **do not invent them.** Fix now: swap the button for a part that has donors.
  Data follow-up (separate job, needs a verification pass): fill in Accord
  wheel donors properly.
- Also change the search-box placeholder example **"FJ Cruiser rotor"** — it
  leads to the same 0-donor result. Searching "Toyota" landing on an Urban
  Cruiser result with 0 donors is the same class of problem.

**Fix owner:** Freebuff (swap the two buttons + placeholder). Data gap is
Muse-side, later.

## 3. One label for unverified entries — pick one, use it everywhere

- The 3-step finder labels them **"CHECK FIRST"**.
- Full-list pages label the same entries **"UNVERIFIED"** (e.g. "Front brake
  rotor (C-HR) UNVERIFIED").

**Fix:** use one label everywhere. Suggested: "CHECK FIRST" — it is what the
finder (the main flow) already uses. Owner: Freebuff.

## 4. Roadmap wording vs the finder (minor)

Roadmap says engine swaps are "documented in their own guide, not mixed into
the finder", yet finder results show a "SWAP — NOT BOLT-ON" section (e.g. GR
Supra wheels shows a BMW M2/M4 swap entry). No separate swaps guide page/link
was found on the site.

**Fix:** either link the swaps guide from the Roadmap, or reword the Roadmap
line to match what the finder actually does. Owner: Freebuff.

## 5. Small stuff

- Ford model dropdown lists both **"Escape"** and **"Escape / Kuga"**
  (apparent duplicate — confirm or merge).
- Spec plates show **"Check by VIN"** placeholders for centre bore / front
  rotor on many cars — fine as a placeholder, but it reads as unfinished on
  the cars people check first.
- A **"Browse all makes"** link appeared in the first page view but not later
  views (the working "See all 50 makes" control covers it — just confirm the
  stray link is gone).

## What is NOT in this list

- The 69 data errors the audit fixed (incl. the Saturn Ion 256mm rotor and
  the Toyota 8-speed codes) — those arrive as data files in this same push,
  not as Freebuff work. Freebuff only needs to re-deploy to pick them up.
- The two Step 1 decisions Ray still owes (1988–1992 Mitsubishi generations;
  Toyota Pixis Truck/Van) — asked separately, 2026-12-04.

## How to hand this to Freebuff

Paste this file (or its sections 1–5) into Freebuff with: "Apply these fixes
to the live site, then re-deploy. Section 1 is the launch blocker. The data
fixes arrive via GitHub in this same push — re-deploying picks them up; do not
edit data files by hand."

Sources: `prelaunch-live-site-check-2026-12-04.md`,
`prelaunch-audit-2026-12-04.md`,
`prelaunch-audit-toyota-lexus-2026-12-04.md` (FJ 0-donor note),
`honda-accord-tsx-tl-parts.js` (Accord wheel donor check, 2026-12-04).
