# Redesign Handoff for Freebuff — New Layout (2026-12-03)

**Status:** Ray approved this design on 2026-12-03. The working prototype is in this folder as `redesign-prototype.html` — open it in a browser (phone or desktop) and use it before rebuilding anything. This document is the instruction sheet for rebuilding the live site around it.

**This is a LAYOUT change only.** The live data files in this folder do not change. Do not edit, rename, or re-generate any `*-data.js` file, `data.js`, `toyota-vehicles-data.js`, `list.js`, or `home.js` data or logic except as described below (the home page's markup and styling, and the finder logic in `home.js`, are the parts being rebuilt).

---

## 1. What this replaces

The current homepage (`index.html`) is a browse list: a hero, a search box, then "tap a make, then a model, then a generation to open its parts", with a side panel and a footer of family-page links.

The new homepage is a **3-step finder** — the flow the site was always meant to have:

1. **Pick your car**
2. **Pick the part**
3. **See every car you can pull that part off**

That is the whole page. The family pages (Civic/Integra, Accord, Pilot, CR-V, Fit, S2000, Kei, Toyota cars/SUVs/trucks, Lexus) stay exactly as they are — same URLs, same `list.js` renderer. Only the homepage changes.

## 2. Step 1 — Your car

- **Make picker:** big tap-friendly make buttons. Show the **top 8 first** (Honda, Acura, Toyota, Lexus, Volkswagen, Audi, Hyundai, Ford — the groups with live or imminent data first), then a small **"See all 41 makes"** control that expands the full list. There is a **filter box** so typing a name narrows the list on a phone.
- **Coming-soon makes:** all 41 makes are listed, but only Honda, Acura, Toyota and Lexus have data today. Tapping a make with no data yet must show a **clean "coming soon" placeholder** in the model, part and results steps — never an error, never a blank page, never a broken finder. When that make's data lands, it drops into this exact layout with nothing to redesign.
- **Model + generation pickers** below the make buttons, then a dark **spec plate** for the chosen car showing, in plain sight: **bolt pattern, centre bore, stud size, and front rotor size** (e.g. `5×114.3 · 64.1 mm · M12×1.5 · 262 mm`). The spec plate is the car-guy summary — it must be visible before the user picks a part.

## 3. Step 2 — The part you need

- **Big category tiles**, one tap each: Brakes, Wheels & Hubs, Suspension, Engine (then the exact part within the system). Tiles must be thumb-sized on a phone — this is the main interaction, not a small dropdown.
- A **"Verified only" toggle** that hides check-first results.

## 4. Step 3 — What fits (donor cards)

Each donor is a card showing:

- Donor car (make, model, generation, year range)
- The fit note (what exactly fits, and what to check)
- The exact specs to check (bolt pattern, bore, rotor size)
- A **badge** — exactly one of:
  - **"✓ Verified bolt-on"** (green) — confirmed by two or more independent sources
  - **"Check first"** (amber) — unverified; the user must confirm by VIN or OEM part number
- A short **yard tip** per car (what to grab, what to watch for)

**Swaps live in their own separate section, labelled as conversions. A swap is NEVER shown as a bolt-on fit, and never appears in the donor cards.**

Below the finder, in this order:

- **Legend** — the three labels, in plain words: Verified bolt-on / Check first / Swap (conversion, not bolt-on).
- **Browse by make** — cards per make.
- **On the roadmap** — the coming-soon makes grouped by parent company. First 8 shown, expandable with the same "see more" control.
- **Junkyard favourites** — the pulls people ask about most (in the prototype: FJ Cruiser front rotor, GR Supra wheels, 10th-gen Accord wheels, EK Civic/Integra brakes). Tapping one loads it straight into the finder — this is a shortcut, not a separate page.

## 5. Look and feel

- **Dark garage look, orange accent.** Background near-black, cards dark grey, accent orange `#E85D04` (prototype uses `#F76707` in dark mode). Headings in a condensed bold face (prototype: Barlow Condensed), body in a clean sans (prototype: Barlow), numbers/specs in a monospace face (prototype: JetBrains Mono). If the Google Fonts links cannot load in the live build, fall back to system fonts — do not let the page break over a font.
- **Phone first.** Big tap targets everywhere, full-width buttons on mobile, a sticky mobile bar that appears only after scrolling past Step 2 and hides over the results. No horizontal scrolling at any width.

## 6. What Freebuff must wire up (prototype vs live site)

**The prototype's data is SAMPLE data only.** It has a small embedded list (EK Civic/Integra brakes, FJ Cruiser 319 mm rotor with the 4Runner donor, GR Supra 5×112 wheels with the BMW Z4 donor, 10th-gen Accord wheels, Lexus GX 470) so the layout can be tried. **The live finder must read from the real data files in this folder, not from the prototype's embedded sample list.** Wire it to:

- Vehicles: `data.js` → `window.HONDA_VEHICLES` (115 vehicles, Honda/Acura) and `toyota-vehicles-data.js` → `window.TOYOTA_VEHICLES` (212 vehicles, Toyota/Lexus)
- Parts: the 13 `*-data.js` files (arrays listed in `FREEBUFF.md` — e.g. `HONDA_CIVIC_INTEGRA_BRAKES_SUSPENSION`, `TOYOTA_SUVS_PARTS`, `LEXUS_PARTS`), loaded the same way the family pages load them today (data file first, then the shared script)
- The spec plate values (bolt pattern, bore, studs, rotor size) come from the parts data, not from a hard-coded list

**Adaptations Freebuff will need to make** (the prototype does not do these yet):

- Replace the embedded sample entries with the live arrays above, including the full make/model/generation lists (327 vehicles) and the full parts data (7,497 entries).
- The prototype's make list has **41 makes** (4 live + 37 coming soon). That includes popular extras beyond the project's top-10 groups (Nissan, Mazda, Subaru, Mitsubishi, Volvo, Dacia, etc.). Keep the picker structure exactly as built, but the coming-soon list follows the project scope — the top 10 groups are Toyota, Volkswagen Group, Hyundai Motor Group, General Motors, Stellantis, BYD, SAIC, Ford, Geely, Honda. **DECIDED 2026-12-03: BYD, SAIC and Geely STAY, trimmed (ICE/hybrid only, ~50–65 entries; BYD pre-2022 ICE+PHEV only, SAIC mostly MG, Geely core + Lynk & Co only, Zeekr out, Volvo NOT under Geely). Nissan/Suzuki/Renault stay as popular extras in the picker, NOT in-scope groups — do not promote them.**
- The prototype's keyword search only recognises its sample entries. The live search must search the real vehicle + parts data.
- One chip in the prototype hero ("GR Supra wheels") was not click-tested during the build — verify every jump/pull button works on the live page.

## 7. Files Freebuff needs to touch

| File | Change |
|---|---|
| `index.html` | Rebuild around the 3-step finder, per §§2–5 above. Keep the existing page's script loading (`data.js`, `toyota-vehicles-data.js`) and add the parts-data loading the finder needs. |
| `simple.css` (or a new stylesheet) | The new look: dark garage theme, orange accent, big tiles, donor cards, badges, spec plate, sticky mobile bar. |
| `home.js` | Rebuild the finder logic: make/model/generation pickers, spec plate, category tiles, donor-card rendering, verified-only toggle, coming-soon placeholders, "see more" expanders, junkyard-favourite jumps. |
| `list.js` | **Do not change its behaviour.** Family pages keep using it exactly as today. |
| All `*-data.js`, `data.js`, `toyota-vehicles-data.js` | **Do not touch.** Layout change only. |

## 8. What must NOT break

These are live fixes and rules from the audit (2026-12-03) — the redesign must keep every one of them:

- **Search results must be live, working buttons/links.** The old bug was dead buttons on every family page (fixed in `list.js`/`home.js`). Do not reintroduce it: every result on the homepage and on family pages must be tappable and must go somewhere.
- **Uncertain is never shown as confirmed.** An entry with `uncertain: true` shows the amber "Check first" badge, never the green "Verified bolt-on" badge. No exceptions.
- **Swaps are never shown as bolt-on.** Entries with `boltOn: false` appear only in the separate conversions/swaps section.
- **Honda and Acura stay separate; Toyota and Lexus stay separate.** Every model is tagged with its correct make, cross-references only, never merged.
- **Bolt patterns never mix.** A 5×120 wheel never appears as a donor for a 5×114.3 car, and vice versa. Same for 5×112, 5×150, 6×139.7, 4×100.
- **Type R wheel entries stay as-is.** `WHEEL-FK8TR-20`, `WHEEL-FL5TR-19`, `WHEEL-DE5TS-19` in the Civic/Integra remaining-parts file are deliberately left unverified at Ray's decision — do not "fix" them, do not change their values, do not remove the note in that file's header.
- **The spec plate must not invent numbers.** If a car's bore, stud size or rotor size is not in the data, the plate shows it as unknown / check by VIN — never a guessed value.

## 9. After the rebuild

1. Re-deploy from this repo.
2. Run the 5 search tests in `freebuff-search-test-plan-2026-12-02.md` (in the project workspace, not this folder) on the live site and confirm each one — they are the end-to-end proof the finder works.
3. Check on a phone: top-8 make picker, "see more" expander, a coming-soon make, a verified donor card, a check-first donor card, and a junkyard-favourite pull.

## 10. Reference files in this folder

- `redesign-prototype.html` — the approved working prototype. Open it and use it. (Single self-contained file; its data is sample-only — see §6.)
- `REDESIGN-HANDOFF.md` — this document.
- `FREEBUFF.md` — data-file inventory, load order, and rules (see its redesign entry).
- `audit-full-2026-12-03.md` — the audit report; §8 above is a summary of its must-not-break items.

*Prepared 2026-12-03. Ray approved the prototype (`interchange-new-layout-prototype`, top-8 make picker with "See all 41 makes" expander). Layout only — no data changes in this push.*
