# Hyundai Suspension Verification — 2026-12-03

Verification worker, open-list item 1 (suspension). Scope: Hyundai Motor Group
suspension entries in `hyundai-parts.js` and `genesis-parts.js` only.
Method: shared OEM part numbers (KYB / Monroe / Hyundai-Kia OE strut, shock and
strut-mount numbers, catalogue cross-references). An entry was flipped to
verified only when 2+ independent public sources agreed. No dealer EPC;
public sources only. No fitment or part number was invented.

## Counts (recounted from the files, not estimated)

| | Before | After |
|---|---|---|
| `hyundai-parts.js` total entries | 440 | **455** |
| Hyundai suspension entries | 34 | **49** |
| Hyundai suspension verified | 1 | **16** |
| Hyundai suspension bolt-on uncertain | 33 | 33 |
| Hyundai verified bolt-on (all categories) | 187 | **202** |
| Hyundai bolt-on uncertain (all categories) | 241 | 241 |
| `genesis-parts.js` total entries | 106 | 106 (untouched) |
| Genesis suspension entries | 9 | 9 |
| Genesis suspension verified | 0 | 0 |

Entries checked: **42** bolt-on uncertain suspension entries (33 Hyundai + 9 Genesis).
Flipped to verified: **15 new split entries** (all Hyundai/Kia). Genesis: 0 flips.
`node --check` passes on both files. The `window.HYUNDAI_PARTS` /
`window.GENESIS_PARTS` export line appended by the coordinator is still the
last line of each file and was preserved through all edits.

## Flipped to verified — 15 new split entries

All in `hyundai-parts.js`, `boltOn: true`, `uncertain: false`, each with OE +
aftermarket numbers and sources in its notes. (The 16th verified suspension
entry is the pre-existing `SUS-FRONT-STRUT-TL-QL`, Tucson TL / Sportage QL,
OE 54661-D3000, from the full pass.)

### Front struts (11)
| Code | Cars | Part numbers |
|---|---|---|
| `SUS-FRONT-STRUT-YF-TF-HG-VG` | Sonata YF / Optima TF / Grandeur HG / Cadenza VG | KYB 3340198 (RH) / 3340199 (LH); also KYB 3340219 / 3340220 for YF/TF; OE 54661-2T010 / 54651-2T020, OE family 54651-2T430. Sources: AUTODOC OE pages, FinditParts, FRSport, shockabsorbers.ca, onlinecarparts, xhshock |
| `SUS-FRONT-STRUT-JM-JE` | Tucson JM / Sportage JE | KYB Strut-Plus SR4219 / SR4220; Monroe 172219 / 172220. Sources: 1A Auto, AutoZone, completestruts |
| `SUS-FRONT-STRUT-LM-SL` | Tucson LM (ix35) / Sportage SL | KYB 339402 (RH) / 339403 (LH), superseding 334978 (LH); OE Hyundai 54651-2S100/2S150/2S660, Kia 54651-3W500/3W550/3W600; Strut-Plus SR4631/SR4632; Monroe 172723. Sources: partshawk, eBay, 1A Auto |
| `SUS-FRONT-STRUT-RB-UB` | Accent RB / Rio UB | KYB 338106 (RH) / 338107 (LH); Strut-Plus SR4574/SR4575; Monroe 172706/172707; OE 54660-1W000 / 54661-1W000. Sources: 1A Auto, NAUTO Express, Rolan, onlinecarparts |
| `SUS-FRONT-STRUT-HC-YB` | Accent HC / Rio YB | KYB 3338086 (RH) / 3338087 (LH). Sources: EPEC, shockabsorbers.ca, PartsGeek, SBX, PMD, Raptor, Skidbillies, Garage99. Rear shocks KYB 3430076/3430110 + Monroe 5575 also shared (1A Auto) |
| `SUS-FRONT-STRUT-MC-JB` | Accent MC / Rio JB, 1.6L | Monroe 72297 / 72298; Summit loaded SUM-SA11135/36; KYB 3330052/3330053. Sources: Summit Racing, Trodo, PartsGeek. NOTE: KYB's US catalogue splits 3330050/51 (Rio) vs 3330052/53 (Accent) — verify KYB number by VIN |
| `SUS-FRONT-STRUT-XD-RD` | Elantra XD / Tiburon RD / Elantra J2 (Lantra) | KYB 333205 (RH) / 333206 (LH); OE 54661-2D000 / 54661-2D100. Sources: Spareto, AUTODOC, Bilstein 22-047335 cross-ref, Cars245/Optimal |
| `SUS-FRONT-STRUT-CM-XM` | Santa Fe CM facelift (2010–2012) / Sorento XM (2011–2013) | KYB 3340121 (RH) / 3340122 (LH); OE Hyundai 54660-0W500/0W550/0W600/0W650, Kia 54660-1U300/1U400/1U500/1U600; Monroe 72712/72713. Sources: JEGS, 1A Auto, PartsPass. Pre-facelift CM (2006–2009) uses a different strut |
| `SUS-FRONT-STRUT-DM-XM` | Santa Fe DM (2013–2018, incl. Sport/XL) / Sorento XM (2014–2015) | KYB 3340194 (RH) / 3340195 (LH); OE 54661-4Z200 (Santa Fe DM) / 54661-1U701 (Sorento XM). Sources: WheelFlip, Throwdown, ShockSurplus, Throtl, FinditParts, A-Premium, Autoplicity |
| `SUS-FRONT-STRUT-TM-MQ4` | Santa Fe TM (2021–2023) / Sorento MQ4 (2021–2023), FWD 2.5L, excl. plug-in hybrids | KYB 3350127 (RH) / 3350128 (LH). Sources: EPEC, FRSport, Raptor, shockabsorbers.ca, SBX, StandardAutoPart |
| `SUS-FRONT-STRUT-TM-ON-LX2` | Santa Fe TM (2019–2020) / Telluride ON (2020–2025) / Palisade LX2 facelift (2023–2025), excl. X-Line/X-Pro | KYB 3350110 (RH) / 3350111 (LH); mount KYB SM5962 also shared. Sources: Elite Performance, Daring Racing, shockabsorbers.ca, SBX, StandardAutoPart, Throwdown. Palisade 2019–2022 uses a different strut — verify by VIN |

### Rear shock (1)
| Code | Cars | Part numbers |
|---|---|---|
| `SUS-REAR-SHOCK-AD-BD` | Elantra AD / i30 PD (Elantra GT) / Forte BD | KYB 3430060; OE Hyundai 55310-F2710 / 55310-G3700; Monroe 5562. Sources: ShockSurplus, Summit, FinditParts, 1A Auto, SBX. Rear shock ONLY — the AD/BD front struts do not interchange |

### Strut top mounts (3, component-level — mount only, not the strut)
| Code | Cars | Part numbers |
|---|---|---|
| `SUS-STRUT-MOUNT-HD-FD-ED` | Elantra HD / i30 FD / Ceed ED | KYB SM5668; OE 54610-2H000/2H200/2H300, 54612-2C000. Sources: Spareto, buycarparts, auto-doc.ie, PartsforCars, MAXGEAR 72-3262, TEDGUM |
| `SUS-STRUT-MOUNT-GD-YD-PS` | i30 GD (Elantra GT) / Forte YD / Soul PS | KYB SM5862. Sources: Advance Auto Parts, SBX, Wheelflip, StreetDriven |
| `SUS-STRUT-MOUNT-DN8-DL3` | Sonata DN8 / K5 DL3 | KYB SM5963. Sources: JEGS, ModInJapan, Raptor Racing |

Each parent lumped entry now carries a "Verified split:" pointer to the new
entry code(s), following the TL-QL precedent.

## Corrections applied to existing entries (11 entries edited, notes/fits only)

1. **Elantra CN7 / Forte BD / Forte K4 rear suspension — the headline correction.**
   `SUS-REAR-MULTILINK-COMPACT` wrongly listed whole generations as multi-link.
   In fact the CN7 base 2.0L trims have a **torsion-beam** rear; only the CN7
   Hybrid, N Line and N are multi-link (sources: Gates Hyundai spec table,
   Lakeland Hyundai, KDMCarMods). Forte BD base and K4 base are likewise
   torsion beam (GT/GT-Line only are multi-link). CN7, BD and K4 were removed
   from the multi-link entry and added (base trims) to
   `SUS-REAR-BEAM-COMPACT`, with trim notes. Both entries stay uncertain.
2. **Soul removed from the compact-SUV front-strut entry.**
   `SUS-FRONT-STRUT-COMPACT-SUV` wrongly included Soul AM/PS/SK3. Soul is a
   small/compact car, not a Tucson-platform SUV — Soul PS shares its strut top
   mount with i30 GD / Forte YD (KYB SM5862 evidence). Soul removed;
   Soul front struts remain unverified. Creta was NOT removed: the only
   evidence (Monroe MK516 mount, Trodo, single source) is not enough.
3. **Header counts were stale** — `hyundai-parts.js` said 436 entries /
   Suspension 33; the file actually parsed to 440 / 34 before this pass.
   Header now reads the recounted values (455 entries, Suspension 49,
   verified bolt-on 202, bolt-on uncertain 241, swaps 12).
4. **Notes added (no flips):**
   - `SUS-ARB-COMPACT` — front stabiliser LINK is shared, OE 54830-2H100 /
     54830-2H000 / 54830-2H200, KYB KSLF1100, across Elantra HD/MD, i30 FD/GD,
     Ceed ED/JD, Forte YD (Spareto, carparts247, Delphi TC2152). The bars
     themselves differ, so the entry stays uncertain.
   - `SUS-SHOCK-REAR-SMALL` — Accent HC / Rio YB rear shocks KYB 3430076 /
     3430110 + Monroe 5575 listed shared (1A Auto, single source — not
     verified as a split).
   - `SUS-FRONT-STRUT-SMALL` / `SUS-FRONT-STRUT-COMPACT` / `SUS-FRONT-STRUT-MIDSIZE`
     / `SUS-FRONT-STRUT-LARGE-SUV` / `SUS-FRONT-STRUT-GRANDEUR` /
     `SUS-FRONT-STRUT-COUPE` — "Verified split" pointers plus negative
     findings (see below).

## Negative findings — checked, NOT flipped (recorded in entry notes)

- **Forte YD front strut is Forte-only**: KYB 3340061 / 3340062 (2014–2018),
  not Elantra AD — kills any AD/BD front-strut split. Only the rear shock
  (3430060) and the strut mount (SM5862) are shared.
- **Elantra HD front strut is HD-only**: KYB 338022 (2007–2010) — kills any
  HD/FD/ED front-strut split. Only the mount (SM5668) is shared.
- **Accent LC / Rio DC front struts differ**: KYB lists different numbers for
  each (Accent 333497/333498, Rio 333502/333503/333512); different mounts
  (SM5201 vs SM5477). No LC/DC split.
- **Sonata NF / Optima MG front strut inconclusive**: O'Reilly lists several
  KYB numbers for 2006 Sonata (340022, 341476, 349060, SR4502/03) with no
  Optima cross-check found.
- **Sonata LF / Optima JF front strut unresolved**: 1A Auto kit SKA31231 fits
  both but mixes front struts + rear shocks in one kit; no clean KYB front
  number. (KYB also lists some 2015 Sonata LF trims for 3340198 — flagged in
  the YF/TF entry as verify-by-VIN, not included.)
- **Elantra MD / Forte YD / i30 GD front strut unresolved**: no shared KYB
  number found; SR4666 is Elantra MD only.
- **Tucson NX4 / Sportage NQ5**: no shared front-strut number found; KYB
  341394/341395 possibly NQ5 rear shocks, unverified.
- **Kona OS / Seltos**: rear shock KYB 3440114 fits Kona + Niro EV + Seltos
  2025 per HowToo only (single source) — NOT verified; front strut unresolved.
- **Genesis (all 9 entries)**: no verified split found. Stinger CK / G70:
  no KYB front-strut number found (electronically controlled/sport suspension);
  a DC Sports strut tower brace fits both Stinger + G70, but a brace is not a
  strut. All Genesis suspension stays uncertain.
- **Veloster FS/JS, Tiburon GK, Genesis Coupe BK, Grandeur IG / Cadenza YG,
  Carnival, steering racks, hubs, N models, BOF/Mohave**: no shared part
  number found; stay uncertain.
- **i20 PB / KYB 338106**: Rolan lists i20 PB for the RB/UB strut — single
  source only, not added to the RB/UB split; verify by VIN.

## Method notes (traps found, for later passes)

- **1A Auto kit interchange tables mix front-strut and rear-shock part
  numbers** in one kit — never use a kit table as the sole source for a
  specific part.
- **AUTODOC OE-number pages are loose** (e.g. OE 54651-2T430 listed against
  NF through LF) — used only where a second source agreed on the specific
  pairing.
- **KYB number families to not confuse**: 3340198/3340199 = Sonata YF /
  Optima TF / Azera HG / Cadenza VG; 3340194/3340195 = Santa Fe DM / Sorento
  XM; 3340219/3340220 = Sonata YF / Optima TF (OE 54661-2T010); 3340061 /
  3340062 = Forte YD only; 3430060 = rear shock AD/PD/BD (not a strut).

## Still uncertain — what remains

- Hyundai suspension bolt-on uncertain: **33 lumped entries** (unchanged
  count — the lumped parents stay uncertain; only their verified splits were
  carved out as new entries). Biggest remaining gaps: Tucson NX4 / Sportage
  NQ5, Kona / Seltos, Sonata LF / Optima JF, Sonata NF / Optima MG, Elantra
  MD / Forte YD / i30 GD front struts, all rear multi-link families, steering
  racks, hubs, ARBs (bars), MPV/Carnival, BOF/Mohave, N models.
- Genesis suspension: **9 entries, all still uncertain** (see negative
  findings above).
- No non-suspension entry was touched. Diff review: exactly 15 added entries
  + 11 edited entries (notes/fitsVehicles only) + header counts line.

## Files changed

- `hyundai-parts.js` (440 → 455 entries; window export line preserved as
  last line)
- `genesis-parts.js` — no changes (window export line intact, `node --check`
  passes)
- This report: `verification-hyundai-suspension-2026-12-03.md`
