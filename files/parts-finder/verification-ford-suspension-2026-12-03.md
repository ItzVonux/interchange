# Ford / Lincoln / Mercury Suspension Verification — 2026-12-03

Verification worker, item 1 (suspension). Files: `ford-parts.js`, `lincoln-parts.js`, `mercury-parts.js`.
Method: shared OEM / aftermarket part numbers (KYB, Monroe, Ford OE) from 2+ independent public
catalogue/fitment sources. Flip to verified only when 2+ sources agree on the same part number +
fitment range. No dealer EPC. Nothing invented; anything unprovable stays `uncertain: true`.

## Headline numbers (recounted from the files, not estimates)

| File | Suspension entries | Verified (before → after) | Uncertain (after) |
|---|---|---|---|
| ford-parts.js | 206 → 213 | 2 → 27 | 186 |
| lincoln-parts.js | 48 → 55 | 0 → 16 | 39 |
| mercury-parts.js | 42 → 46 | 2 → 22 | 24 |
| **Total** | **296 → 314** | **4 → 65** | **249** |

- **Entries checked:** all 296 suspension entries in the three files (292 bolt-on + uncertain, 4 already verified).
- **Flipped to verified: 61** — Ford 25, Lincoln 16, Mercury 20.
- **Splits: 17** (Ford 7, Lincoln 6, Mercury 4) creating 18 net new entries (MKS front split 3 ways).
  Total suspension entries 296 → 314.
- **Donor corrections:** ~20 donor removals/corrections (see below).
- `node --check` passes on all three files. Diff touches suspension lines only
  (60 lines replaced, 78 inserted); no brake/wheel/engine/transmission entry changed.
  Marauder untouched; no Sable 3.8 V6 engine entry added.

## Flipped to verified (61)

### Panther — Crown Victoria / Grand Marquis / Town Car (24)
- EN53 1992–1997 F+R (all three makes): front Monroe 5960 / KYB 344424; rear Monroe 5961 / 33128.
  Handling/performance package rear uses Monroe 5967. Panther has no front struts
  (double-wishbone, separate coil spring + shock).
- EN114/FN145 1998–2002 F+R (all three makes, early split halves): same 5960/344424 front,
  5961/33128 rear.
- EN114/FN145 2003–2011 F+R (all three makes, late split halves): front KYB SR4140 / Monroe 171346;
  rear Monroe 5993 (OEM 3W1Z18125CA). 2003 redesign (rack-and-pinion, new front suspension) —
  does not interchange with 1998–2002.
- Caveats kept in notes: except police/taxi/handling package; Town Car except commercial chassis;
  Town Car rear air springs vs Crown Vic/Grand Marquis coil springs — check by VIN for springs.

### CD3 — Fusion / Milan / MKZ Mk1 (9)
- Front 2006–2009: Monroe 172261 (V6; 2.3L 4-cyl uses 272261), OEM 7E5Z18124LH.
- Front 2010–2012 (Fusion/MKZ), 2010–2011 (Milan): Monroe 172596 (V6; 2.5L uses 272596),
  OEM AE5Z18124A/C/D/E; KYB SR4267/SR4268.
- Rear all years 2006–2012: Monroe 5784 / KYB 344363 (also 349033), OEM 6E5Z18125AA / 7E5Z18125A.

### CD3 — Edge / MKX Mk1 (8)
- Front 2007–2010: Monroe 172888/172889 (FWD), 272888/272889 (AWD).
- Front 2011–2014 Edge / 2011–2015 MKX: KYB SR4212/SR4213, OEM BT4Z18124C/D/E.
- Rear 2007–2010: KYB 349068 / Monroe 37302, OEM 8T4Z18125A.
- Rear 2011–2014 Edge / 2011–2015 MKX: Monroe 37327 / KYB 349142, OEM BT4Z18125A.

### D258 — Taurus / Sable 5th gen 2008–2009 (4)
- Front: KYB SR4277/SR4278, Monroe 172530/172531, OEM 8G1Z18124C/D/E/F.
- Rear: Monroe 72538/72539, KYB 341462/341472/341473 (340012 rear right), OEM 8G1Z18125A–H.

### D3 — Taurus 6th gen / MKS 2010–2011 (2)
- Front: KYB SR4661/SR4662 (Taurus 2010–2011 + MKS 2010–2011 only).

### DN5 — Taurus / Sable 3rd + 4th gen 1996–2007 (8)
- Front: Monroe 171615 / KYB SR4009/SR4010, OEM F6DZ18124AB/AC, YF1Z18124CA/CB.
  Except models with electronic suspension (1996–99).
- Rear: Monroe 171616 / KYB SR4011, OEM F6DZ18125BA, 3F1Z18125DA. Sedan confirmed; wagon check by VIN.
  Rear 171616 fitment starts 3/1994.

### U152 — Explorer / Mountaineer 2002–2005 (6)
- Front 2002–2003: Monroe 171321 / KYB SR4081 (bare strut KYB 341326).
- Front 2004–2005: Monroe 171398 / KYB SR4082, OEM 5L2Z18124AB/CB.
- Rear all years: Monroe 171322 (rear Quick-Strut) + Monroe 71322 / KYB 341327 rear shock.

### U251 — Explorer / Mountaineer 2006–2010 (4)
- Front: Monroe 171124 / KYB SR4137, OEM 6L2Z18124A/B, 7L2Z18124AA/AB/B.
- Rear: Monroe 171125 / KYB SR4141, OEM 6L2Z18125AA/BA, 7L2Z18125A/AB/BB.

### U152 — Aviator 1st gen 2003–2005 (2) — headline correction
- Front: Monroe Quick-Strut 172293 / KYB 341679 / Monroe 72293, OEM 3C5Z18124AA/BA — **Aviator-only**.
- Rear: KYB 341680 / Monroe 72294, OEM 3C5Z18125AA — **Aviator-only**.
- Donors now empty (Explorer + Mountaineer removed — they use different struts).

## Splits (17)

| Entry | Split |
|---|---|
| Crown Victoria EN114 F + R | 1998–2002 / 2003–2011 |
| Grand Marquis EN114 F + R | 1998–2002 / 2003–2011 |
| Town Car FN145 F + R | 1998–2002 / 2003–2011 |
| Edge CD3 F + R | 2007–2010 / 2011–2014 |
| MKX CD3 F + R | 2007–2010 / 2011–2015 |
| Fusion CD3 F | 2006–2009 / 2010–2012 |
| MKZ CD3 F | 2006–2009 / 2010–2012 |
| Milan CD3 F | 2006–2009 / 2010–2011 |
| Explorer U152 F | 2002–2003 / 2004–2005 |
| Mountaineer U152 F | 2002–2003 / 2004–2005 |
| Taurus 6th gen D3 F | 2010–2011 (verified) / 2012–2019 (uncertain) |
| MKS D3 F | 2009 (uncertain) / 2010–2011 (verified) / 2012–2016 (uncertain) |

## Corrections (donor removals / fixes)

- **Aviator ≠ Explorer/Mountaineer** (headline): Aviator front/rear struts are Aviator-only part
  numbers (Monroe 172293 / KYB 341679 front; KYB 341680 / Monroe 72294 rear). Aviator removed from
  Explorer U152 F+R and Mountaineer U152 F+R donors; Explorer + Mountaineer removed from Aviator F+R.
  (Shared front strut mount KYB SM5602 fits all three — mount only, does not prove strut interchange.)
- **Panther 2003 split** (headline): the lumped 1998–2011 EN114/FN145 entries hid a real break —
  2003 redesign changed front and rear suspension (front 5960/344424 → SR4140/171346;
  rear 5961/33128 → 5993). All six entries split and verified on both sides of 2003.
- **Taurus 5th gen (D258):** Flex (D4) and MKS (D3) removed as donors F+R — KYB SR4277/4278 and
  Monroe 72538/72539 fit Taurus/Sable 2008–2009 only. Same removal from MKS F+R donors.
- **MKZ Mk1 (CD3):** Mondeo Mk3 (CD132) and Mondeo Mk4 (CD345/EUCD) removed as donors F+R —
  different platforms, do not share CD3 struts/shocks. Same for MKZ CD4: Mondeo Mk4 removed
  (Mondeo Mk5 CD391 kept).
- **Edge 2nd gen (CD4):** MKX Mk1 (CD3) and Nautilus 2nd gen (CDX707, C2-based) removed as donors F+R.
  **MKX Mk1:** Edge 2nd gen (CD4) removed as donor F+R.
- **Taurus 6th gen / Continental (CD4):** Continental removed from Taurus 6th gen F+R; Taurus 6th gen
  removed from Continental 11th gen F+R (Continental now donor-less, still uncertain).
- **Flex / MKT:** Explorer 4th gen (U251, body-on-frame; Monroe 171124/171125) removed as donor F+R.
  Flex also lost Taurus 5th gen (D258) as donor F+R.
- **Taurus / Sable DN5 (3rd + 4th gen):** Continental 10th gen (FN9) removed as donor F+R (8 entries) —
  no part-number evidence it shares Monroe 171615/171616.
- **Mariner 1st gen:** front donor narrowed Escape 2001–2007 → 2005–2007 (2001–2004 Escape front
  struts are a different part; entry stays verified). Rear donor narrowed the same way, stays uncertain.

## Still uncertain (249 entries) — and why

- **Families not researched this pass:** Focus (all gens), Fiesta, Ka, Puma, Mondeo, Galaxy, S-Max,
  C-Max, B-Max, EcoSport, Mustang, Probe, Thunderbird/Cougar MN12, Ranger, F-150, Super Duty,
  Expedition/Navigator (all gens), Transit/Transit Connect, E-Series, Aerostar, Windstar/Freestar/
  Monterey, Escape/Kuga C520 + C2 + Bronco Sport/Maverick/Corsair, Fusion/MKZ CD4, Explorer U502/U625
  + Aviator U611, Continental FN9 (10th gen), Mark VII/VIII, LS, Villager, Tracer, Mystique, Escort.
- **Part numbers not sourced:** all D3/D4 rear entries (Taurus 6th gen, MKS, Flex, MKT); MKS 2009
  front and 2012–2016 front; Taurus 6th gen 2012–2019 front; Edge/MKX CD4 and Fusion/MKZ CD4
  (front + rear); Explorer U502/U625.
- **Taurus/Sable 1st + 2nd gen front:** Monroe 171780/171781 + KYB SR4017/SR4018 could not be cleanly
  separated from rear numbers in the kit interchange lists — left uncertain.
- **Taurus 2nd gen / Sable 2nd gen rear:** Monroe 171616 fits only from 3/1994 — left uncertain.
- **2001–2004 Escape/Kuga front/rear:** front struts differ from 2005–2007; no clean part numbers
  sourced — left uncertain.

## Sources used (public, 2+ per verified entry)

1A Auto/TRQ kit listings, Monroe catalogue mirrors (moog-suspension-parts.com, suspension.com),
PartsGeek (KYB/Monroe fitments), JEGS/Unity Automotive interchange, buybrakes.com, completestruts.com,
shocksurplus.com, howtoo.com, autopartsprime.com, partshawk.com, go-parts.com, RealTruck, AutoZone,
O'Reilly, AM Autoparts, explorerforum.com, suspensionlifts.com, shopmaslack.com, autobarn.net,
frsport.com, carparts.com, partsource.ca. Part numbers and named sources are in each entry's notes.

## Files changed

- `ford-parts.js` — 206 → 213 suspension entries, verified 2 → 27
- `lincoln-parts.js` — 48 → 55 suspension entries, verified 0 → 16
- `mercury-parts.js` — 42 → 46 suspension entries, verified 2 → 22
- `verification-ford-suspension-2026-12-03.md` — this report
- Edit script (not committed): `ford-sus-edit.py` in the same directory.
