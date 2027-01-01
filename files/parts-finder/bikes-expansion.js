// Interchange Garage — motorcycles expansion (live; classic script, var not export)
// Statuses: verified = 2+ independent sources, direct bolt-on; size = verified size match, not a swap;
// spec = verified single-bike spec, no donor yet; trap = proven difference, does NOT bolt on; check = CHECK FIRST.
var BIKES_EXPANSION_META = {
 "scope": "Live expansion data. Statuses: verified|size|spec|trap|check (2026-12-31 double-pass).",
 "yearFloorRecommendation": "1970–now, matching cars, depth weighted 1980+. Rationale: 1970 catches the Japanese superbike era that created modern interchange (CB750 Four, Z1, XS650, GS/KZ families) with real donor pools and cafe/restoration demand; pre-1970 bikes are thinner on the ground, more marque-specific (British twins, early Harleys), worse public data, and parts are scarcer/pricier — poor interchange value per hour. 1970s depth should stay icon-only (the bikes in this file) because year-to-year running changes and market variants make verification slow; 1980+ is where volume, donor availability and spec data quality justify depth. Generation-complete exception: models launched in 1969 as 1970 model years (CB750, XS650) are listed from 1970; do not split a generation at the floor if a 1969 launch bike is mechanically the listed generation — flag it in the generation field instead of silently including/excluding.",
 "waves": [
  "Wave 1 (this file): deepen Honda/Yamaha/Kawasaki/Suzuki — classics 1970s icons + modern volume (supersport, naked, ADV, dual-sport, miniMOTO, cruiser/tourer anchors).",
  "Wave 2: Harley-Davidson (Sportster Ironhead/Evo, Softail, Dyna, Touring — huge US donor pool, but year/trim sprawl needs its own pass), Triumph modern classics + Tiger/Street Triple, BMW R-series boxers + GS, KTM Duke/Adventure/EXC, Ducati Monster/Scrambler/Multistrada.",
  "Wave 3: Aprilia, Moto Guzzi, Royal Enfield (650 twins — high volume, simple), Indian, Victory (orphan-brand donor value), Buell, Husqvarna/GASGAS dirt, Beta/Sherco trials-enduro if demand shows.",
  "Wave 4: pre-1980 depth beyond icons only on demand signals (search/report data), scooters (PCX/ADV/Burgman/Vespa) as a separate category decision for Ray."
 ],
 "verificationRule": "verified = 2+ independent public sources, direct bolt-on; size = verified size match, not a swap; spec = verified single-bike spec, no donor yet; trap = proven difference, does NOT bolt on; check = CHECK FIRST. No fitment invented. Reddit: no usable threads retrieved = no-evidence, never a sole source.",
 "knownGaps": [
  "Starter depth only: 2 CHECK entries/bike + verified spec entries — pilot depth is ~6 entries/bike, so a verification grind per family is still owed before these read as finished.",
  "No Harley/Triumph/BMW/KTM/Ducati bikes yet (Wave 2) — deliberate, see waves.",
  "Several year ranges rest on one strong source (GS550, CB350, Monkey, Shadow, CRF450R, CB650R) — flagged in traps, confirm before publishing counts.",
  "Verified entries are mostly tyre-size/spec interchange, not proven wheel/caliper bolt-ons — carrier/offset/axle proof is the next grind.",
  "Electric motorcycles excluded, matching car scope, until Ray calls it."
 ]
};
var BIKES_EXPANSION_BIKES = [
 {
  "id": "cb750sohc",
  "make": "Honda",
  "model": "CB750 Four (SOHC)",
  "years": "1970–1978",
  "generation": "SOHC K0–K8; 1969 K0 is pre-floor, same family, not listed",
  "subModels": [
   "CB750K",
   "CB750F Super Sport",
   "CB750A Hondamatic"
  ],
  "variants": [
   "K1–K6",
   "K7–K8",
   "F0–F3"
  ],
  "trims": [
   "Standard",
   "Super Sport",
   "Hondamatic"
  ]
 },
 {
  "id": "cb550",
  "make": "Honda",
  "model": "CB550 Four",
  "years": "1974–1978",
  "generation": "SOHC middleweight four",
  "subModels": [
   "CB550K",
   "CB550F Super Sport"
  ],
  "variants": [
   "K0–K4",
   "F0–F1"
  ],
  "trims": [
   "Standard",
   "Super Sport"
  ]
 },
 {
  "id": "cb350twin",
  "make": "Honda",
  "model": "CB350 Twin",
  "years": "1970–1973",
  "generation": "Parallel-twin; production began 1968, pre-floor years not listed",
  "subModels": [
   "CB350",
   "CL350 Scrambler",
   "SL350"
  ],
  "variants": [
   "K0–K5"
  ],
  "trims": [
   "Standard",
   "Scrambler"
  ]
 },
 {
  "id": "grom",
  "make": "Honda",
  "model": "Grom 125 (MSX125)",
  "years": "2014–now",
  "generation": "JC61/JC75 4-speed, JC92 5-speed from 2022 (no 2021 US model)",
  "subModels": [
   "Grom",
   "Grom ABS",
   "Grom SP"
  ],
  "variants": [
   "Gen 1",
   "Gen 2",
   "Gen 3"
  ],
  "trims": [
   "Base",
   "ABS",
   "SP"
  ]
 },
 {
  "id": "monkey125",
  "make": "Honda",
  "model": "Monkey 125",
  "years": "2019–now",
  "generation": "miniMOTO revival",
  "subModels": [
   "Monkey",
   "Monkey ABS"
  ],
  "variants": [
   "4-speed",
   "5-speed (2022+)"
  ],
  "trims": [
   "Base",
   "ABS"
  ]
 },
 {
  "id": "cbr600rr",
  "make": "Honda",
  "model": "CBR600RR",
  "years": "2003–now",
  "generation": "PC37/PC40/PC69 generations; ABS from 2009 in many markets",
  "subModels": [
   "CBR600RR",
   "CBR600RR ABS"
  ],
  "variants": [
   "2003–2006",
   "2007–2012",
   "2013+"
  ],
  "trims": [
   "Base",
   "ABS"
  ]
 },
 {
  "id": "cbr1000rr",
  "make": "Honda",
  "model": "CBR1000RR Fireblade",
  "years": "2004–2019",
  "generation": "Pre-RR-R liter bike (2004–2019 scope)",
  "subModels": [
   "CBR1000RR",
   "CBR1000RR ABS",
   "CBR1000RR SP"
  ],
  "variants": [
   "SC57",
   "SC59",
   "SC77"
  ],
  "trims": [
   "Base",
   "ABS",
   "SP"
  ]
 },
 {
  "id": "crf1000l",
  "make": "Honda",
  "model": "Africa Twin CRF1000L",
  "years": "2016–2019",
  "generation": "998cc parallel twin; ride-by-wire + Adventure Sports from 2018",
  "subModels": [
   "Africa Twin",
   "Africa Twin DCT",
   "Adventure Sports",
   "Adventure Sports DCT"
  ],
  "variants": [
   "2016–2017",
   "2018–2019"
  ],
  "trims": [
   "Manual",
   "DCT"
  ]
 },
 {
  "id": "crf1100l",
  "make": "Honda",
  "model": "Africa Twin CRF1100L",
  "years": "2020–now",
  "generation": "1,084cc, new chassis/electronics vs CRF1000L",
  "subModels": [
   "Africa Twin",
   "Africa Twin DCT",
   "Adventure Sports ES",
   "Adventure Sports ES DCT"
  ],
  "variants": [
   "2020–2023",
   "2024+"
  ],
  "trims": [
   "Manual",
   "DCT",
   "Adventure Sports ES"
  ]
 },
 {
  "id": "xr650l",
  "make": "Honda",
  "model": "XR650L",
  "years": "1993–now",
  "generation": "Air-cooled RFVC single, long unchanged run",
  "subModels": [
   "XR650L"
  ],
  "variants": [
   "1993–now"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "cb650r",
  "make": "Honda",
  "model": "CB650R",
  "years": "2019–now",
  "generation": "Neo Sports Cafe four",
  "subModels": [
   "CB650R"
  ],
  "variants": [
   "2019–2020",
   "2021+"
  ],
  "trims": [
   "Base",
   "E-Clutch (later)"
  ]
 },
 {
  "id": "shadow750",
  "make": "Honda",
  "model": "Shadow 750 (VT750)",
  "years": "2007–now",
  "generation": "Shaft-drive cruiser family (earlier VT750 generations pre-date this entry)",
  "subModels": [
   "Shadow Aero",
   "Shadow Phantom",
   "Shadow Spirit"
  ],
  "variants": [
   "VT750C",
   "VT750C2"
  ],
  "trims": [
   "Aero",
   "Phantom",
   "Spirit"
  ]
 },
 {
  "id": "goldwing1800",
  "make": "Honda",
  "model": "Gold Wing GL1800",
  "years": "2001–now",
  "generation": "Gen 5 2001–2017, Gen 6 2018+ (no 2011 model year)",
  "subModels": [
   "Gold Wing",
   "Gold Wing Tour",
   "Gold Wing Tour DCT"
  ],
  "variants": [
   "2001–2017",
   "2018+"
  ],
  "trims": [
   "Manual",
   "DCT",
   "Airbag (select years)"
  ]
 },
 {
  "id": "crf450r",
  "make": "Honda",
  "model": "CRF450R",
  "years": "2002–now",
  "generation": "Motocross generations change frequently",
  "subModels": [
   "CRF450R",
   "CRF450RWE"
  ],
  "variants": [
   "2002–2008",
   "2009–2016",
   "2017–2020",
   "2021+"
  ],
  "trims": [
   "R",
   "RX",
   "RL",
   "Works Edition"
  ]
 },
 {
  "id": "xs650",
  "make": "Yamaha",
  "model": "XS650",
  "years": "1970–1983",
  "generation": "US years; Special/Special II/Heritage to 1983, other markets to 1985",
  "subModels": [
   "XS-1/XS-2",
   "TX650",
   "XS650 Standard",
   "XS650 Special",
   "Special II",
   "Heritage Special"
  ],
  "variants": [
   "1970–1979 Standard",
   "1978–1983 Special"
  ],
  "trims": [
   "Standard",
   "Special",
   "Special II",
   "Heritage Special"
  ]
 },
 {
  "id": "rd350",
  "make": "Yamaha",
  "model": "RD350",
  "years": "1973–1975",
  "generation": "Air-cooled two-stroke twin; RD400 successor 1976",
  "subModels": [
   "RD350",
   "RD350A",
   "RD350B"
  ],
  "variants": [
   "1973",
   "1974",
   "1975"
  ],
  "trims": [
   "Standard"
  ]
 },
 {
  "id": "yzfr6",
  "make": "Yamaha",
  "model": "YZF-R6",
  "years": "1999–2020",
  "generation": "Street model ended 2020; R6 Race/GYTR track-only after",
  "subModels": [
   "YZF-R6",
   "YZF-R6S (2006–2009 budget sibling)"
  ],
  "variants": [
   "1999–2002",
   "2003–2005",
   "2006–2007",
   "2008–2016",
   "2017–2020"
  ],
  "trims": [
   "Base",
   "R6S"
  ]
 },
 {
  "id": "yzfr1",
  "make": "Yamaha",
  "model": "YZF-R1",
  "years": "1998–now",
  "generation": "Crossplane from 2009; major redesign 2015",
  "subModels": [
   "YZF-R1",
   "YZF-R1M"
  ],
  "variants": [
   "1998–2003",
   "2004–2008",
   "2009–2014",
   "2015+"
  ],
  "trims": [
   "Base",
   "R1M"
  ]
 },
 {
  "id": "mt09",
  "make": "Yamaha",
  "model": "MT-09 (FZ-09)",
  "years": "2014–now",
  "generation": "CP3 triple; 847cc to 2020, 890cc from 2021",
  "subModels": [
   "MT-09",
   "MT-09 SP",
   "MT-09 Y-AMT"
  ],
  "variants": [
   "2014–2016",
   "2017–2020",
   "2021–2023",
   "2024+"
  ],
  "trims": [
   "Base",
   "SP",
   "Y-AMT"
  ]
 },
 {
  "id": "xsr900",
  "make": "Yamaha",
  "model": "XSR900",
  "years": "2016–now",
  "generation": "CP3 retro sibling of MT-09",
  "subModels": [
   "XSR900"
  ],
  "variants": [
   "2016–2021",
   "2022+"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "tenere700",
  "make": "Yamaha",
  "model": "Ténéré 700",
  "years": "2019–now",
  "generation": "CP2 adventure; updated 2025",
  "subModels": [
   "Ténéré 700",
   "Ténéré 700 World Raid (select markets)"
  ],
  "variants": [
   "2019–2024",
   "2025+"
  ],
  "trims": [
   "Base",
   "World Raid"
  ]
 },
 {
  "id": "wr250r",
  "make": "Yamaha",
  "model": "WR250R",
  "years": "2008–2020",
  "generation": "Street-legal dual-sport; WR250X supermoto sibling",
  "subModels": [
   "WR250R",
   "WR250X"
  ],
  "variants": [
   "2008–2020"
  ],
  "trims": [
   "R",
   "X"
  ]
 },
 {
  "id": "vmax",
  "make": "Yamaha",
  "model": "V-Max / VMAX",
  "years": "1985–2020",
  "generation": "Gen 1 1985–2007, Gen 2 2009–2020",
  "subModels": [
   "V-Max 1200",
   "VMAX 1700"
  ],
  "variants": [
   "1985–2007",
   "2009–2020"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "z1kz900",
  "make": "Kawasaki",
  "model": "Z1 / KZ900",
  "years": "1972–1977",
  "generation": "903cc DOHC four; Z1/Z1A/Z1B then KZ900 (US) / Z900 1976–1977",
  "subModels": [
   "Z1",
   "Z1A",
   "Z1B",
   "KZ900",
   "KZ900 LTD"
  ],
  "variants": [
   "1972–1975 Z1",
   "1976–1977 KZ900"
  ],
  "trims": [
   "Standard",
   "LTD"
  ]
 },
 {
  "id": "kz650",
  "make": "Kawasaki",
  "model": "KZ650 (Z650)",
  "years": "1976–1983",
  "generation": "Middleweight DOHC four",
  "subModels": [
   "KZ650",
   "KZ650 SR",
   "KZ650 LTD"
  ],
  "variants": [
   "1976–1983"
  ],
  "trims": [
   "Standard",
   "SR",
   "LTD"
  ]
 },
 {
  "id": "gpz900r",
  "make": "Kawasaki",
  "model": "GPZ900R Ninja 900",
  "years": "1984–2003",
  "generation": "First Ninja; US 1984–1986, Europe to 1993, Japan to 2003",
  "subModels": [
   "GPZ900R",
   "Ninja 900 (US)"
  ],
  "variants": [
   "1984–2003"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "ninja250",
  "make": "Kawasaki",
  "model": "Ninja 250R (EX250)",
  "years": "1986–2012",
  "generation": "US EX250 E/F/J generations",
  "subModels": [
   "EX250E",
   "EX250F",
   "EX250J"
  ],
  "variants": [
   "1986–1987",
   "1988–2007",
   "2008–2012"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "ninja500ex",
  "make": "Kawasaki",
  "model": "Ninja 500R (EX500)",
  "years": "1987–2009",
  "generation": "Parallel-twin sport standard (GPZ500S outside US)",
  "subModels": [
   "EX500",
   "GPZ500S"
  ],
  "variants": [
   "1986–1993",
   "1994–2009"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "zx6r",
  "make": "Kawasaki",
  "model": "Ninja ZX-6R",
  "years": "1995–now",
  "generation": "600/636 supersport generations",
  "subModels": [
   "ZX-6R",
   "ZX-6RR (2003–2006)"
  ],
  "variants": [
   "1995–2002",
   "2003–2006",
   "2007–2012",
   "2013–2018",
   "2019+"
  ],
  "trims": [
   "Base",
   "ABS",
   "KRT Edition"
  ]
 },
 {
  "id": "zx10r",
  "make": "Kawasaki",
  "model": "Ninja ZX-10R",
  "years": "2004–now",
  "generation": "Litre superbike generations",
  "subModels": [
   "ZX-10R",
   "ZX-10RR"
  ],
  "variants": [
   "2004–2005",
   "2006–2007",
   "2008–2010",
   "2011–2015",
   "2016+"
  ],
  "trims": [
   "Base",
   "ABS",
   "RR"
  ]
 },
 {
  "id": "z900",
  "make": "Kawasaki",
  "model": "Z900",
  "years": "2017–now",
  "generation": "Modern naked four — not the 1976 Z900/KZ900",
  "subModels": [
   "Z900",
   "Z900 SE"
  ],
  "variants": [
   "2017–2019",
   "2020+"
  ],
  "trims": [
   "Base",
   "SE"
  ]
 },
 {
  "id": "versys650",
  "make": "Kawasaki",
  "model": "Versys 650",
  "years": "2007–now",
  "generation": "650 twin adventure-tourer",
  "subModels": [
   "Versys 650",
   "Versys 650 LT"
  ],
  "variants": [
   "2007–2009",
   "2010–2014",
   "2015+"
  ],
  "trims": [
   "Base",
   "LT",
   "ABS"
  ]
 },
 {
  "id": "vulcans",
  "make": "Kawasaki",
  "model": "Vulcan S 650",
  "years": "2015–now",
  "generation": "650 twin cruiser, Ergo-Fit adjustable",
  "subModels": [
   "Vulcan S",
   "Vulcan S ABS",
   "Vulcan S Café"
  ],
  "variants": [
   "2015–now"
  ],
  "trims": [
   "Base",
   "ABS",
   "Café"
  ]
 },
 {
  "id": "klr650",
  "make": "Kawasaki",
  "model": "KLR650",
  "years": "1987–now",
  "generation": "Gen 1 1987–2007, Gen 2 2008–2018, Gen 3 2022+ (2019–2021 gap)",
  "subModels": [
   "KLR650",
   "KLR650 Adventure",
   "KLR650 S",
   "KLR650 Traveler"
  ],
  "variants": [
   "1987–2007",
   "2008–2018",
   "2022+"
  ],
  "trims": [
   "Base",
   "ABS",
   "Adventure",
   "S",
   "Traveler"
  ]
 },
 {
  "id": "gs750",
  "make": "Suzuki",
  "model": "GS750",
  "years": "1976–1979",
  "generation": "8-valve DOHC four; E cast-wheel/twin-disc from 1978",
  "subModels": [
   "GS750",
   "GS750E",
   "GS750L"
  ],
  "variants": [
   "1976–1977",
   "1978–1979"
  ],
  "trims": [
   "Standard",
   "E",
   "L"
  ]
 },
 {
  "id": "gs550",
  "make": "Suzuki",
  "model": "GS550",
  "years": "1977–1986",
  "generation": "Middleweight four; years vary by market — CHECK FIRST",
  "subModels": [
   "GS550",
   "GS550E",
   "GS550L",
   "GS550M Katana (select markets)"
  ],
  "variants": [
   "1977–1986"
  ],
  "trims": [
   "Standard",
   "E",
   "L"
  ]
 },
 {
  "id": "gs1000",
  "make": "Suzuki",
  "model": "GS1000",
  "years": "1978–1982",
  "generation": "Flagship GS four",
  "subModels": [
   "GS1000",
   "GS1000E",
   "GS1000S",
   "GS1000L"
  ],
  "variants": [
   "1978–1982"
  ],
  "trims": [
   "Standard",
   "E",
   "S",
   "L"
  ]
 },
 {
  "id": "gsxr1000",
  "make": "Suzuki",
  "model": "GSX-R1000",
  "years": "2001–now",
  "generation": "Litre GSX-R generations; R variant from 2017",
  "subModels": [
   "GSX-R1000",
   "GSX-R1000R"
  ],
  "variants": [
   "2001–2004",
   "2005–2008",
   "2009–2016",
   "2017+"
  ],
  "trims": [
   "Base",
   "R"
  ]
 },
 {
  "id": "hayabusa",
  "make": "Suzuki",
  "model": "Hayabusa GSX1300R",
  "years": "1999–now",
  "generation": "Gen 1 1999–2007, Gen 2 2008–2020, Gen 3 2022+",
  "subModels": [
   "Hayabusa"
  ],
  "variants": [
   "1999–2007",
   "2008–2020",
   "2022+"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "dr650",
  "make": "Suzuki",
  "model": "DR650SE",
  "years": "1996–now",
  "generation": "Long-running air/oil-cooled single, largely unchanged",
  "subModels": [
   "DR650SE",
   "DR650S"
  ],
  "variants": [
   "1996–now"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "gsxs1000",
  "make": "Suzuki",
  "model": "GSX-S1000",
  "years": "2015–now",
  "generation": "GSX-R-derived naked; GT/GX tourers later",
  "subModels": [
   "GSX-S1000",
   "GSX-S1000F",
   "GSX-S1000GT",
   "GSX-S1000GX"
  ],
  "variants": [
   "2015–2020",
   "2021+"
  ],
  "trims": [
   "Base",
   "F",
   "GT",
   "GX"
  ]
 },
 {
  "id": "vstrom1000",
  "make": "Suzuki",
  "model": "V-Strom 1000 (DL1000)",
  "years": "2002–2019",
  "generation": "Replaced by V-Strom 1050 (2020+, separate entry later)",
  "subModels": [
   "DL1000",
   "DL1000 ABS",
   "V-Strom 1000 XT"
  ],
  "variants": [
   "2002–2012",
   "2014–2019"
  ],
  "trims": [
   "Base",
   "XT"
  ]
 },
 {
  "id": "bandit1200",
  "make": "Suzuki",
  "model": "Bandit 1200 (GSF1200)",
  "years": "1996–2005",
  "generation": "Oil-cooled naked four (1996–2005 scope)",
  "subModels": [
   "GSF1200",
   "GSF1200S"
  ],
  "variants": [
   "1996–2000",
   "2001–2005"
  ],
  "trims": [
   "Naked",
   "S faired"
  ]
 }
];
var BIKES_EXPANSION_ENTRIES = [
 {
  "code": "BIKE-137",
  "fits": [
   "cbr600rr",
   "yzfr6",
   "zx6r",
   "yzfr1"
  ],
  "cat": "Tires",
  "part": "Front tire",
  "spec": "120/70ZR-17",
  "status": "check",
  "note": "Same nominal front tire size across these supersport/liter models — size interchange only; load/speed rating and profile still to match. Wheels/rotors are NOT proven interchangeable by this. Demoted to CHECK FIRST 2026-12-31: early sizes under this lump are wrong — R6 1999–2004 front is 120/60; ZX-6R front 120/60, then 120/65, then 120/70 from 2007; rear 160/60, then 170/60, then 180/55. Match your year first.",
  "sources": [
   {
    "label": "Honda 2023 CBR600RR brochure",
    "url": "https://powersports.honda.com/-/media/products/family/cbr600rr/brochures/2023/2023-cbr600rr-brochure.pdf"
   },
   {
    "label": "2024 CBR600RR specs",
    "url": "https://Www.Motorcycle.com/specs/honda/sport/2024/cbr600rr/abs/detail.html"
   },
   {
    "label": "2020 R6 specs",
    "url": "https://www.cycleworld.com/2020-yamaha-yzf-r6-first-look/"
   },
   {
    "label": "2019 ZX-6R specs",
    "url": "https://www.motorcycle.com/specs/kawasaki/sport/2019/ninja-zx-6r/base/detail.html"
   }
  ]
 },
 {
  "code": "BIKE-138",
  "fits": [
   "cbr600rr",
   "yzfr6",
   "zx6r"
  ],
  "cat": "Tires",
  "part": "Rear tire",
  "spec": "180/55ZR-17",
  "status": "check",
  "note": "Same nominal rear tire size — size interchange only, check load/speed rating. R1 rear is wider (190/55) and excluded. Demoted to CHECK FIRST 2026-12-31: early sizes under this lump are wrong — R6 1999–2004 front is 120/60; ZX-6R front 120/60, then 120/65, then 120/70 from 2007; rear 160/60, then 170/60, then 180/55. Match your year first.",
  "sources": [
   {
    "label": "Honda 2023 CBR600RR brochure",
    "url": "https://powersports.honda.com/-/media/products/family/cbr600rr/brochures/2023/2023-cbr600rr-brochure.pdf"
   },
   {
    "label": "2024 CBR600RR specs",
    "url": "https://Www.Motorcycle.com/specs/honda/sport/2024/cbr600rr/abs/detail.html"
   },
   {
    "label": "2020 R6 specs",
    "url": "https://www.cycleworld.com/2020-yamaha-yzf-r6-first-look/"
   },
   {
    "label": "2019 ZX-6R specs",
    "url": "https://www.motorcycle.com/specs/kawasaki/sport/2019/ninja-zx-6r/base/detail.html"
   }
  ]
 },
 {
  "code": "BIKE-139",
  "fits": [
   "yzfr1"
  ],
  "cat": "Tires",
  "part": "Rear tire — single-bike spec, no donor yet (2015+ base R1)",
  "spec": "190/55ZR-17 (2015+ base R1)",
  "status": "spec",
  "note": "Proven for 2015 and 2024 base R1 by two publishers; R1M/earlier generations CHECK FIRST. Verified spec for this bike only — no donor bike proven yet.",
  "sources": [
   {
    "label": "2015 R1 specs",
    "url": "https://www.motorcycle.com/product/compare/18976"
   },
   {
    "label": "2023 R1 specs",
    "url": "https://www.topspeed.com/yamaha/yzf-r1/2023/"
   }
  ]
 },
 {"code":"BIKE-140","fits":["grom"],"cat":"Tires","part":"Front tires — single-bike spec, no donor yet","spec":"120/70-12 front, 130/70-12 rear","status":"spec","note":"Honda spec sheets (2022) and independent guide agree; Monkey sizes differ — not included. Verified spec for this bike only — no donor bike proven yet. ABS vs non-ABS CHECK FIRST. Split front/rear in pass2.","sources":[{"label":"Honda 2022 Grom specs","url":"https://powersports.honda.com/api/custom/downloads/specs?segment=motorcycle&category=minimoto&year=2022&trim=GROM125N"},{"label":"2022 Grom guide","url":"https://ultimatemotorcycling.com/2026/12/24/2022-honda-grom-buyers-guide/"}]},{"code":"BIKE-140-R","fits":["grom"],"cat":"Tires","part":"Rear tires — single-bike spec, no donor yet","spec":"120/70-12 front, 130/70-12 rear","status":"spec","note":"Honda spec sheets (2022) and independent guide agree; Monkey sizes differ — not included. Verified spec for this bike only — no donor bike proven yet. ABS vs non-ABS CHECK FIRST. Split front/rear in pass2.","sources":[{"label":"Honda 2022 Grom specs","url":"https://powersports.honda.com/api/custom/downloads/specs?segment=motorcycle&category=minimoto&year=2022&trim=GROM125N"},{"label":"2022 Grom guide","url":"https://ultimatemotorcycling.com/2026/12/24/2022-honda-grom-buyers-guide/"}]},
 {"code":"BIKE-141","fits":["grom"],"cat":"Brakes","part":"Front brake discs — single-bike spec, no donor yet","spec":"220mm front disc, 190mm rear disc (2022)","status":"spec","note":"Honda 2022 spec sheet; ABS vs non-ABS sensor/ring hardware CHECK FIRST before calling calipers interchangeable. Verified spec for this bike only — no donor bike proven yet. ABS vs non-ABS CHECK FIRST. Split front/rear in pass2.","sources":[{"label":"Honda 2022 Grom specs","url":"https://powersports.honda.com/api/custom/downloads/specs?segment=motorcycle&category=minimoto&year=2022&trim=GROM125N"},{"label":"Grom spec plate","url":"https://tospec.bike/bikes/honda-grom/"}]},{"code":"BIKE-141-R","fits":["grom"],"cat":"Brakes","part":"Rear brake discs — single-bike spec, no donor yet","spec":"220mm front disc, 190mm rear disc (2022)","status":"spec","note":"Honda 2022 spec sheet; ABS vs non-ABS sensor/ring hardware CHECK FIRST before calling calipers interchangeable. Verified spec for this bike only — no donor bike proven yet. ABS vs non-ABS CHECK FIRST. Split front/rear in pass2.","sources":[{"label":"Honda 2022 Grom specs","url":"https://powersports.honda.com/api/custom/downloads/specs?segment=motorcycle&category=minimoto&year=2022&trim=GROM125N"},{"label":"Grom spec plate","url":"https://tospec.bike/bikes/honda-grom/"}]},
 {
  "code": "BIKE-142",
  "fits": [
   "cb750sohc",
   "cb550",
   "gs750"
  ],
  "cat": "Tires",
  "part": "Front tire — size match only (CB750 K0–K6 slice)",
  "spec": "3.25-19 (CB750 K0–K6, CB550, GS750)",
  "status": "size",
  "note": "Same nominal classic front size across the three; tube type, load rating and rim width still to match. CB750 K7/K8 front changed — excluded. Verified size match only: load/speed rating and rim width must match; the wheel/rotor itself does not swap.",
  "sources": [
   {
    "label": "CB750 donor guide",
    "url": "https://caferacerforsale.com/donors/honda-cb750-cafe-racer/"
   },
   {
    "label": "CB550 versions",
    "url": "https://www.octanefiles.com/motorcycles/honda/cb550"
   },
   {
    "label": "Suzuki GS750 archive",
    "url": "https://www.globalsuzuki.com/motorcycle/smgs/digital-archive/2_bike/ss4_036.php"
   }
  ]
 },
 {
  "code": "BIKE-143",
  "fits": [
   "cb750sohc",
   "gs750"
  ],
  "cat": "Tires",
  "part": "Rear tire — size match only (CB750 K0–K6 slice)",
  "spec": "4.00-18 (CB750 K0–K6/F, GS750)",
  "status": "size",
  "note": "Same nominal rear size; CB550 rear is 3.75-18 and CB750 K7/K8 rear is 4.50-17 — both excluded. Verified size match only: load/speed rating and rim width must match; the wheel/rotor itself does not swap.",
  "sources": [
   {
    "label": "CB750 donor guide",
    "url": "https://caferacerforsale.com/donors/honda-cb750-cafe-racer/"
   },
   {
    "label": "Suzuki GS750 archive",
    "url": "https://www.globalsuzuki.com/motorcycle/smgs/digital-archive/2_bike/ss4_036.php"
   },
   {
    "label": "GS750 specs",
    "url": "https://ridesandtracks.com/bike-catalogue/suzuki-gs750/"
   }
  ]
 },
 {
  "code": "BIKE-144",
  "fits": [
   "xs650"
  ],
  "cat": "Wheels",
  "part": "Front + rear wheels",
  "spec": "Wheels swap across XS650 years (discs do not)",
  "status": "check",
  "note": "Wheel interchange across years is documented, but pre/post mid-1977 brake discs differ in offset — swap wheels, keep/match discs to fork generation. Demoted to CHECK FIRST 2026-12-31: single-fit claim; a disc rear wheel into a drum frame needs welded lugs — not bolt-on. Front/rear, brake type and swingarm must match before any swap.",
  "sources": [
   {
    "label": "XS650 production",
    "url": "https://en.wikipedia.org/wiki/Yamaha_XS_650"
   },
   {
    "label": "XS650 history/specs",
    "url": "https://www.cyclechaos.com/wiki/Yamaha_XS650"
   },
   {
    "label": "XS650 disc/fork split",
    "url": "https://motors.gizumo.net/stories/yamaha-xs-650/"
   }
  ]
 },
 {"code":"BIKE-145","fits":["klr650"],"cat":"Tires","part":"Front tires — single-bike spec, no donor yet (2023–2024)","spec":"90/90-21 front, 130/80-17 rear","status":"spec","note":"Same sizes documented Gen 1 through Gen 3 spec sheets; tube type and load rating to match. Verified spec for this bike only — no donor bike proven yet. Split front/rear in pass2.","sources":[{"label":"KLR650 generations","url":"https://en.wikipedia.org/wiki/KLR650"},{"label":"KLR650 history","url":"https://bigmotoadv.com/history/kawasaki-klr650/"},{"label":"KLR650 specs","url":"https://motorbikeera.com/motorcycles/kawasaki-klr650-1987"}]},{"code":"BIKE-145-R","fits":["klr650"],"cat":"Tires","part":"Rear tires — single-bike spec, no donor yet (2023–2024)","spec":"90/90-21 front, 130/80-17 rear","status":"spec","note":"Same sizes documented Gen 1 through Gen 3 spec sheets; tube type and load rating to match. Verified spec for this bike only — no donor bike proven yet. Split front/rear in pass2.","sources":[{"label":"KLR650 generations","url":"https://en.wikipedia.org/wiki/KLR650"},{"label":"KLR650 history","url":"https://bigmotoadv.com/history/kawasaki-klr650/"},{"label":"KLR650 specs","url":"https://motorbikeera.com/motorcycles/kawasaki-klr650-1987"}]},
 {
  "code": "BIKE-146",
  "fits": [
   "cbr600rr"
  ],
  "cat": "Brakes",
  "part": "Front brake discs — single-bike spec, no donor yet (2023–2024)",
  "spec": "Dual 310mm discs, radial-mount calipers (2023–2024)",
  "status": "spec",
  "note": "Honda brochure + independent specs agree on diameter/mount type; carrier offset/bolt pattern vs other 310mm bikes CHECK FIRST. Verified spec for this bike only — no donor bike proven yet.",
  "sources": [
   {
    "label": "Honda 2023 CBR600RR brochure",
    "url": "https://powersports.honda.com/-/media/products/family/cbr600rr/brochures/2023/2023-cbr600rr-brochure.pdf"
   },
   {
    "label": "2024 CBR600RR specs",
    "url": "https://Www.Motorcycle.com/specs/honda/sport/2024/cbr600rr/abs/detail.html"
   }
  ]
 },
 {
  "code": "BIKE-147",
  "fits": [
   "yzfr6"
  ],
  "cat": "Brakes",
  "part": "Front brake discs — single-bike spec, no donor yet (2017–2020)",
  "spec": "Dual 320mm discs, radial-mount calipers (2017–2020)",
  "status": "spec",
  "note": "Cycle World + Motorcycle.com agree; earlier R6 generations use smaller discs — excluded. Verified spec for this bike only — no donor bike proven yet.",
  "sources": [
   {
    "label": "2020 R6 specs",
    "url": "https://www.cycleworld.com/2020-yamaha-yzf-r6-first-look/"
   },
   {
    "label": "2020 R6 specs",
    "url": "https://www.motorcycle.com/specs/yamaha/sport/2020/yzf/r6/detail.html"
   }
  ]
 },
 {
  "code": "BIKE-148",
  "fits": [
   "zx6r"
  ],
  "cat": "Brakes",
  "part": "Front brake discs — single-bike spec, no donor yet (2019)",
  "spec": "Dual 310mm petal discs (2019)",
  "status": "spec",
  "note": "Two spec sources agree on 310mm front; rear disc sources conflict (210 vs 220mm) — rear is CHECK FIRST below. Verified spec for this bike only — no donor bike proven yet.",
  "sources": [
   {
    "label": "2019 ZX-6R specs",
    "url": "https://www.motorcycle.com/specs/kawasaki/sport/2019/ninja-zx-6r/base/detail.html"
   },
   {
    "label": "2019 ZX-6R specs",
    "url": "https://bikez.com/motorcycles/kawasaki_ninja_zx-6r_2019.php"
   }
  ]
 },
 {
  "code": "BIKE-149",
  "fits": [
   "cb750sohc"
  ],
  "cat": "Wheels",
  "part": "Generation trap check: Front wheel",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: K7/K8 rear wheel/tire and gearing differ from K1–K6; F models have rear disc (F0/F1) and twin front discs + Comstars (F2/F3) — match K/F code first. No bolt-on donor is asserted for this front wheel yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "CB750 history/specs",
    "url": "https://en.wikipedia.org/wiki/DOHC_CB750K"
   },
   {
    "label": "CB750 donor guide",
    "url": "https://caferacerforsale.com/donors/honda-cb750-cafe-racer/"
   }
  ]
 },
 {
  "code": "BIKE-150",
  "fits": [
   "cb750sohc"
  ],
  "cat": "Brakes",
  "part": "Generation trap check: Front brake caliper + disc",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: K7/K8 rear wheel/tire and gearing differ from K1–K6; F models have rear disc (F0/F1) and twin front discs + Comstars (F2/F3) — match K/F code first. No bolt-on donor is asserted for this front brake caliper + disc yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "CB750 history/specs",
    "url": "https://en.wikipedia.org/wiki/DOHC_CB750K"
   },
   {
    "label": "CB750 donor guide",
    "url": "https://caferacerforsale.com/donors/honda-cb750-cafe-racer/"
   }
  ]
 },
 {
  "code": "BIKE-151",
  "fits": [
   "cb550"
  ],
  "cat": "Forks",
  "part": "Generation trap check: Front forks",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: K (4-into-4) vs F (4-into-1) exhaust/seat/tank differ; carb change on late K3/K4. No bolt-on donor is asserted for this front forks yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "CB550 production",
    "url": "https://en.wikipedia.org/wiki/Honda_CB550"
   },
   {
    "label": "CB550 versions",
    "url": "https://www.octanefiles.com/motorcycles/honda/cb550"
   }
  ]
 },
 {
  "code": "BIKE-152",
  "fits": [
   "cb550"
  ],
  "cat": "Exhaust",
  "part": "Generation trap check: Exhaust system",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: K (4-into-4) vs F (4-into-1) exhaust/seat/tank differ; carb change on late K3/K4. No bolt-on donor is asserted for this exhaust system yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "CB550 production",
    "url": "https://en.wikipedia.org/wiki/Honda_CB550"
   },
   {
    "label": "CB550 versions",
    "url": "https://www.octanefiles.com/motorcycles/honda/cb550"
   }
  ]
 },
 {
  "code": "BIKE-153",
  "fits": [
   "cb350twin"
  ],
  "cat": "Seats",
  "part": "Generation trap check: Seat",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Do NOT confuse with CB350 Four (different engine) or later India-market CB350; drum vs disc front by year/market. No bolt-on donor is asserted for this seat yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "CB350 production",
    "url": "https://en.wikipedia.org/wiki/Honda_CB350"
   }
  ]
 },
 {
  "code": "BIKE-154",
  "fits": [
   "cb350twin"
  ],
  "cat": "Chain & sprockets",
  "part": "Generation trap check: Chain + sprockets",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Do NOT confuse with CB350 Four (different engine) or later India-market CB350; drum vs disc front by year/market. No bolt-on donor is asserted for this chain + sprockets yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "CB350 production",
    "url": "https://en.wikipedia.org/wiki/Honda_CB350"
   }
  ]
 },
 {
  "code": "BIKE-155",
  "fits": [
   "grom"
  ],
  "cat": "Shocks",
  "part": "Generation trap check: Rear shock(s)",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2022 engine/gearbox change — engine, exhaust and ECU parts do not carry across the 2021/2022 split without part-number proof. No bolt-on donor is asserted for this rear shock(s) yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Honda 2022 Grom specs",
    "url": "https://powersports.honda.com/api/custom/downloads/specs?segment=motorcycle&category=minimoto&year=2022&trim=GROM125N"
   },
   {
    "label": "2022 Grom guide",
    "url": "https://ultimatemotorcycling.com/2026/12/24/2022-honda-grom-buyers-guide/"
   }
  ]
 },
 {
  "code": "BIKE-156",
  "fits": [
   "grom"
  ],
  "cat": "Bars & levers",
  "part": "Generation trap check: Handlebars + levers",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2022 engine/gearbox change — engine, exhaust and ECU parts do not carry across the 2021/2022 split without part-number proof. No bolt-on donor is asserted for this handlebars + levers yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Honda 2022 Grom specs",
    "url": "https://powersports.honda.com/api/custom/downloads/specs?segment=motorcycle&category=minimoto&year=2022&trim=GROM125N"
   },
   {
    "label": "2022 Grom guide",
    "url": "https://ultimatemotorcycling.com/2026/12/24/2022-honda-grom-buyers-guide/"
   }
  ]
 },
 {
  "code": "BIKE-157",
  "fits": [
   "monkey125"
  ],
  "cat": "Wheels",
  "part": "Generation trap check: Front wheel",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Shares miniMOTO family with Grom but wheels/tires/seat/tank differ — do not assume Grom bolt-on. No bolt-on donor is asserted for this front wheel yet — verify by OEM part number, year and sub-model. A karmanauto ECU-clone page previously listed here was removed 2026-12-31 — it was not model-years evidence.",
  "sources": []
 },
 {
  "code": "BIKE-158",
  "fits": [
   "monkey125"
  ],
  "cat": "Brakes",
  "part": "Generation trap check: Front brake caliper + disc",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Shares miniMOTO family with Grom but wheels/tires/seat/tank differ — do not assume Grom bolt-on. No bolt-on donor is asserted for this front brake caliper + disc yet — verify by OEM part number, year and sub-model. A karmanauto ECU-clone page previously listed here was removed 2026-12-31 — it was not model-years evidence.",
  "sources": []
 },
 {
  "code": "BIKE-159",
  "fits": [
   "cbr600rr"
  ],
  "cat": "Forks",
  "part": "Generation trap check: Front forks",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Generation splits change bodywork, forks, wheels and electronics; ABS hardware is its own fitment. No bolt-on donor is asserted for this front forks yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Honda 2023 CBR600RR brochure",
    "url": "https://powersports.honda.com/-/media/products/family/cbr600rr/brochures/2023/2023-cbr600rr-brochure.pdf"
   },
   {
    "label": "2024 CBR600RR specs",
    "url": "https://Www.Motorcycle.com/specs/honda/sport/2024/cbr600rr/abs/detail.html"
   }
  ]
 },
 {
  "code": "BIKE-160",
  "fits": [
   "cbr600rr"
  ],
  "cat": "Exhaust",
  "part": "Generation trap check: Exhaust system",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Generation splits change bodywork, forks, wheels and electronics; ABS hardware is its own fitment. No bolt-on donor is asserted for this exhaust system yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Honda 2023 CBR600RR brochure",
    "url": "https://powersports.honda.com/-/media/products/family/cbr600rr/brochures/2023/2023-cbr600rr-brochure.pdf"
   },
   {
    "label": "2024 CBR600RR specs",
    "url": "https://Www.Motorcycle.com/specs/honda/sport/2024/cbr600rr/abs/detail.html"
   }
  ]
 },
 {
  "code": "BIKE-161",
  "fits": [
   "cbr1000rr"
  ],
  "cat": "Seats",
  "part": "Generation trap check: Seat",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: SC57/SC59/SC77 generation splits; SP suspension/brakes differ from base. No bolt-on donor is asserted for this seat yet — verify by OEM part number, year and sub-model. A karmanauto ECU-clone page previously listed here was removed 2026-12-31 — it was not model-years evidence.",
  "sources": []
 },
 {
  "code": "BIKE-162",
  "fits": [
   "cbr1000rr"
  ],
  "cat": "Chain & sprockets",
  "part": "Generation trap check: Chain + sprockets",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: SC57/SC59/SC77 generation splits; SP suspension/brakes differ from base. No bolt-on donor is asserted for this chain + sprockets yet — verify by OEM part number, year and sub-model. A karmanauto ECU-clone page previously listed here was removed 2026-12-31 — it was not model-years evidence.",
  "sources": []
 },
 {
  "code": "BIKE-163",
  "fits": [
   "crf1000l"
  ],
  "cat": "Shocks",
  "part": "Generation trap check: Rear shock(s)",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2018 throttle-by-wire and Adventure Sports tank/suspension split; DCT vs manual engine/controls differ. No bolt-on donor is asserted for this rear shock(s) yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Africa Twin generations",
    "url": "https://en.wikipedia.org/wiki/Honda_Africa_Twin"
   },
   {
    "label": "Africa Twin parts compatibility",
    "url": "https://suncoastcyclesports.com/africa-twin/"
   }
  ]
 },
 {
  "code": "BIKE-164",
  "fits": [
   "crf1000l"
  ],
  "cat": "Bars & levers",
  "part": "Generation trap check: Handlebars + levers",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2018 throttle-by-wire and Adventure Sports tank/suspension split; DCT vs manual engine/controls differ. No bolt-on donor is asserted for this handlebars + levers yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Africa Twin generations",
    "url": "https://en.wikipedia.org/wiki/Honda_Africa_Twin"
   },
   {
    "label": "Africa Twin parts compatibility",
    "url": "https://suncoastcyclesports.com/africa-twin/"
   }
  ]
 },
 {
  "code": "BIKE-165",
  "fits": [
   "crf1100l"
  ],
  "cat": "Wheels",
  "part": "Generation trap check: Front wheel",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Do not assume CRF1000L bolt-on — engine, frame and electronics all changed for 2020. No bolt-on donor is asserted for this front wheel yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Africa Twin generations",
    "url": "https://en.wikipedia.org/wiki/Honda_Africa_Twin"
   },
   {
    "label": "Africa Twin parts compatibility",
    "url": "https://suncoastcyclesports.com/africa-twin/"
   }
  ]
 },
 {
  "code": "BIKE-166",
  "fits": [
   "crf1100l"
  ],
  "cat": "Brakes",
  "part": "Generation trap check: Front brake caliper + disc",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Do not assume CRF1000L bolt-on — engine, frame and electronics all changed for 2020. No bolt-on donor is asserted for this front brake caliper + disc yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Africa Twin generations",
    "url": "https://en.wikipedia.org/wiki/Honda_Africa_Twin"
   },
   {
    "label": "Africa Twin parts compatibility",
    "url": "https://suncoastcyclesports.com/africa-twin/"
   }
  ]
 },
 {
  "code": "BIKE-167",
  "fits": [
   "xr650l"
  ],
  "cat": "Forks",
  "part": "Generation trap check: Front forks",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: XR650R is a different liquid-cooled bike — name similarity is the trap. No bolt-on donor is asserted for this front forks yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "XR650L years",
    "url": "https://suncoastcyclesports.com/honda-dual-sport-adventure/"
   }
  ]
 },
 {
  "code": "BIKE-168",
  "fits": [
   "xr650l"
  ],
  "cat": "Exhaust",
  "part": "Generation trap check: Exhaust system",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: XR650R is a different liquid-cooled bike — name similarity is the trap. No bolt-on donor is asserted for this exhaust system yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "XR650L years",
    "url": "https://suncoastcyclesports.com/honda-dual-sport-adventure/"
   }
  ]
 },
 {
  "code": "BIKE-169",
  "fits": [
   "cb650r"
  ],
  "cat": "Seats",
  "part": "Generation trap check: Seat",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: CB650F predecessor and CBR650R sibling share family but bodywork/bars/seat differ. No bolt-on donor is asserted for this seat yet — verify by OEM part number, year and sub-model. A karmanauto ECU-clone page previously listed here was removed 2026-12-31 — it was not model-years evidence.",
  "sources": []
 },
 {
  "code": "BIKE-170",
  "fits": [
   "cb650r"
  ],
  "cat": "Chain & sprockets",
  "part": "Generation trap check: Chain + sprockets",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: CB650F predecessor and CBR650R sibling share family but bodywork/bars/seat differ. No bolt-on donor is asserted for this chain + sprockets yet — verify by OEM part number, year and sub-model. A karmanauto ECU-clone page previously listed here was removed 2026-12-31 — it was not model-years evidence.",
  "sources": []
 },
 {
  "code": "BIKE-171",
  "fits": [
   "shadow750"
  ],
  "cat": "Shocks",
  "part": "Generation trap check: Rear shock(s)",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Aero/Phantom/Spirit wheels, fenders, bars and seats differ by sub-model and year. No bolt-on donor is asserted for this rear shock(s) yet — verify by OEM part number, year and sub-model. A karmanauto ECU-clone page previously listed here was removed 2026-12-31 — it was not model-years evidence.",
  "sources": []
 },
 {
  "code": "BIKE-172",
  "fits": [
   "shadow750"
  ],
  "cat": "Bars & levers",
  "part": "Generation trap check: Handlebars + levers",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Aero/Phantom/Spirit wheels, fenders, bars and seats differ by sub-model and year. No bolt-on donor is asserted for this handlebars + levers yet — verify by OEM part number, year and sub-model. A karmanauto ECU-clone page previously listed here was removed 2026-12-31 — it was not model-years evidence.",
  "sources": []
 },
 {
  "code": "BIKE-173",
  "fits": [
   "goldwing1800"
  ],
  "cat": "Wheels",
  "part": "Generation trap check: Front wheel",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Gen 5 vs Gen 6 share almost nothing chassis/body; DCT vs manual controls differ. No bolt-on donor is asserted for this front wheel yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Gold Wing generations",
    "url": "https://en.wikipedia.org/wiki/Honda_Gold_Wing"
   }
  ]
 },
 {
  "code": "BIKE-174",
  "fits": [
   "goldwing1800"
  ],
  "cat": "Brakes",
  "part": "Generation trap check: Front brake caliper + disc",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Gen 5 vs Gen 6 share almost nothing chassis/body; DCT vs manual controls differ. No bolt-on donor is asserted for this front brake caliper + disc yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Gold Wing generations",
    "url": "https://en.wikipedia.org/wiki/Honda_Gold_Wing"
   }
  ]
 },
 {
  "code": "BIKE-175",
  "fits": [
   "crf450r"
  ],
  "cat": "Forks",
  "part": "Generation trap check: Front forks",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: R/RX/RL differ in suspension, gearing, lighting and emissions hardware; generation splits are hard. No bolt-on donor is asserted for this front forks yet — verify by OEM part number, year and sub-model. A karmanauto ECU-clone page previously listed here was removed 2026-12-31 — it was not model-years evidence.",
  "sources": []
 },
 {
  "code": "BIKE-176",
  "fits": [
   "crf450r"
  ],
  "cat": "Exhaust",
  "part": "Generation trap check: Exhaust system",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: R/RX/RL differ in suspension, gearing, lighting and emissions hardware; generation splits are hard. No bolt-on donor is asserted for this exhaust system yet — verify by OEM part number, year and sub-model. A karmanauto ECU-clone page previously listed here was removed 2026-12-31 — it was not model-years evidence.",
  "sources": []
 },
 {
  "code": "BIKE-177",
  "fits": [
   "xs650"
  ],
  "cat": "Seats",
  "part": "Generation trap check: Seat",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Mid-1977 fork/brake redesign (34→35mm); Special rear wheel/tire/seat differ from Standard; points vs TCI ignition split ~1980. No bolt-on donor is asserted for this seat yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "XS650 production",
    "url": "https://en.wikipedia.org/wiki/Yamaha_XS_650"
   },
   {
    "label": "XS650 history/specs",
    "url": "https://www.cyclechaos.com/wiki/Yamaha_XS650"
   }
  ]
 },
 {
  "code": "BIKE-178",
  "fits": [
   "xs650"
  ],
  "cat": "Chain & sprockets",
  "part": "Generation trap check: Chain + sprockets",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Mid-1977 fork/brake redesign (34→35mm); Special rear wheel/tire/seat differ from Standard; points vs TCI ignition split ~1980. No bolt-on donor is asserted for this chain + sprockets yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "XS650 production",
    "url": "https://en.wikipedia.org/wiki/Yamaha_XS_650"
   },
   {
    "label": "XS650 history/specs",
    "url": "https://www.cyclechaos.com/wiki/Yamaha_XS650"
   }
  ]
 },
 {
  "code": "BIKE-179",
  "fits": [
   "rd350"
  ],
  "cat": "Shocks",
  "part": "Generation trap check: Rear shock(s)",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Liquid-cooled RD350LC/YPVS and Indian Rajdoot 350 are separate bikes; two-stroke engine parts are year-sensitive. No bolt-on donor is asserted for this rear shock(s) yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "RD350 production",
    "url": "https://en.wikipedia.org/wiki/Yamaha_RD350"
   },
   {
    "label": "RD350 generations",
    "url": "https://www.octanefiles.com/guides/generations-compared/yamaha-rd350"
   }
  ]
 },
 {
  "code": "BIKE-180",
  "fits": [
   "rd350"
  ],
  "cat": "Bars & levers",
  "part": "Generation trap check: Handlebars + levers",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Liquid-cooled RD350LC/YPVS and Indian Rajdoot 350 are separate bikes; two-stroke engine parts are year-sensitive. No bolt-on donor is asserted for this handlebars + levers yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "RD350 production",
    "url": "https://en.wikipedia.org/wiki/Yamaha_RD350"
   },
   {
    "label": "RD350 generations",
    "url": "https://www.octanefiles.com/guides/generations-compared/yamaha-rd350"
   }
  ]
 },
 {
  "code": "BIKE-181",
  "fits": [
   "yzfr6"
  ],
  "cat": "Wheels",
  "part": "Generation trap check: Front wheel",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: R6S is the earlier-generation bike sold alongside — parts do not automatically cross; 2017 fork/brake/body change. No bolt-on donor is asserted for this front wheel yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "2020 R6 specs",
    "url": "https://www.cycleworld.com/2020-yamaha-yzf-r6-first-look/"
   },
   {
    "label": "2020 R6 specs",
    "url": "https://www.motorcycle.com/specs/yamaha/sport/2020/yzf/r6/detail.html"
   }
  ]
 },
 {
  "code": "BIKE-182",
  "fits": [
   "yzfr6"
  ],
  "cat": "Brakes",
  "part": "Generation trap check: Front brake caliper + disc",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: R6S is the earlier-generation bike sold alongside — parts do not automatically cross; 2017 fork/brake/body change. No bolt-on donor is asserted for this front brake caliper + disc yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "2020 R6 specs",
    "url": "https://www.cycleworld.com/2020-yamaha-yzf-r6-first-look/"
   },
   {
    "label": "2020 R6 specs",
    "url": "https://www.motorcycle.com/specs/yamaha/sport/2020/yzf/r6/detail.html"
   }
  ]
 },
 {
  "code": "BIKE-183",
  "fits": [
   "yzfr1"
  ],
  "cat": "Forks",
  "part": "Generation trap check: Front forks",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: R1M suspension/body/electronics differ; R1S (2016–2018 US) is a de-contented variant — match trim. No bolt-on donor is asserted for this front forks yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "2015 R1 specs",
    "url": "https://www.motorcycle.com/product/compare/18976"
   },
   {
    "label": "2024 R1 specs",
    "url": "https://www.motorcycle.com/specs/yamaha/sport/2024/yzf/r1/detail.html"
   },
   {
    "label": "2023 R1 specs",
    "url": "https://www.topspeed.com/yamaha/yzf-r1/2023/"
   }
  ]
 },
 {
  "code": "BIKE-184",
  "fits": [
   "yzfr1"
  ],
  "cat": "Exhaust",
  "part": "Generation trap check: Exhaust system",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: R1M suspension/body/electronics differ; R1S (2016–2018 US) is a de-contented variant — match trim. No bolt-on donor is asserted for this exhaust system yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "2015 R1 specs",
    "url": "https://www.motorcycle.com/product/compare/18976"
   },
   {
    "label": "2024 R1 specs",
    "url": "https://www.motorcycle.com/specs/yamaha/sport/2024/yzf/r1/detail.html"
   },
   {
    "label": "2023 R1 specs",
    "url": "https://www.topspeed.com/yamaha/yzf-r1/2023/"
   }
  ]
 },
 {
  "code": "BIKE-185",
  "fits": [
   "mt09"
  ],
  "cat": "Seats",
  "part": "Generation trap check: Seat",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2021 engine/frame change is a hard split; SP suspension/brakes differ; FZ-09 is the same bike under US name (2014–2017). No bolt-on donor is asserted for this seat yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "MT-09 versions",
    "url": "https://www.octanefiles.com/guides/versions-compared/yamaha-mt-09"
   },
   {
    "label": "MT generations",
    "url": "https://hooliganstickers.com/pages/yamaha-mt-fz-generations"
   }
  ]
 },
 {
  "code": "BIKE-186",
  "fits": [
   "mt09"
  ],
  "cat": "Chain & sprockets",
  "part": "Generation trap check: Chain + sprockets",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2021 engine/frame change is a hard split; SP suspension/brakes differ; FZ-09 is the same bike under US name (2014–2017). No bolt-on donor is asserted for this chain + sprockets yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "MT-09 versions",
    "url": "https://www.octanefiles.com/guides/versions-compared/yamaha-mt-09"
   },
   {
    "label": "MT generations",
    "url": "https://hooliganstickers.com/pages/yamaha-mt-fz-generations"
   }
  ]
 },
 {
  "code": "BIKE-187",
  "fits": [
   "xsr900"
  ],
  "cat": "Shocks",
  "part": "Generation trap check: Rear shock(s)",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Shares CP3 family with MT-09 but tank/seat/bars/subframe differ — engine-family sharing is not bolt-on proof. No bolt-on donor is asserted for this rear shock(s) yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Yamaha models",
    "url": "https://www.octanefiles.com/motorcycles/yamaha"
   }
  ]
 },
 {
  "code": "BIKE-188",
  "fits": [
   "xsr900"
  ],
  "cat": "Bars & levers",
  "part": "Generation trap check: Handlebars + levers",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Shares CP3 family with MT-09 but tank/seat/bars/subframe differ — engine-family sharing is not bolt-on proof. No bolt-on donor is asserted for this handlebars + levers yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Yamaha models",
    "url": "https://www.octanefiles.com/motorcycles/yamaha"
   }
  ]
 },
 {
  "code": "BIKE-189",
  "fits": [
   "tenere700"
  ],
  "cat": "Wheels",
  "part": "Generation trap check: Front wheel",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: CP2 engine family shared with pilot MT-07/XSR700, chassis/wheels/suspension are T7-specific. No bolt-on donor is asserted for this front wheel yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "MT/Ténéré generations",
    "url": "https://hooliganstickers.com/pages/yamaha-mt-fz-generations"
   },
   {
    "label": "Yamaha 2025 lineup",
    "url": "https://www.yamahamotorsports.com/Blogs.php?action=blogArticle&blog_id=all-new-mt-07"
   }
  ]
 },
 {
  "code": "BIKE-190",
  "fits": [
   "tenere700"
  ],
  "cat": "Brakes",
  "part": "Generation trap check: Front brake caliper + disc",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: CP2 engine family shared with pilot MT-07/XSR700, chassis/wheels/suspension are T7-specific. No bolt-on donor is asserted for this front brake caliper + disc yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "MT/Ténéré generations",
    "url": "https://hooliganstickers.com/pages/yamaha-mt-fz-generations"
   },
   {
    "label": "Yamaha 2025 lineup",
    "url": "https://www.yamahamotorsports.com/Blogs.php?action=blogArticle&blog_id=all-new-mt-07"
   }
  ]
 },
 {
  "code": "BIKE-191",
  "fits": [
   "wr250r"
  ],
  "cat": "Forks",
  "part": "Generation trap check: Front forks",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: WR250F is the competition enduro — different bike; R vs X wheels/brakes differ. No bolt-on donor is asserted for this front forks yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "WR250R years",
    "url": "https://motostarz.com/collections/yamaha-mt-10-fz-10-16-18/products/tst-industries-indicator-adapter-set-for-yamaha-some-kawasaki-models-must-check-fitment-chart-copy"
   }
  ]
 },
 {
  "code": "BIKE-192",
  "fits": [
   "wr250r"
  ],
  "cat": "Exhaust",
  "part": "Generation trap check: Exhaust system",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: WR250F is the competition enduro — different bike; R vs X wheels/brakes differ. No bolt-on donor is asserted for this exhaust system yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "WR250R years",
    "url": "https://motostarz.com/collections/yamaha-mt-10-fz-10-16-18/products/tst-industries-indicator-adapter-set-for-yamaha-some-kawasaki-models-must-check-fitment-chart-copy"
   }
  ]
 },
 {
  "code": "BIKE-193",
  "fits": [
   "vmax"
  ],
  "cat": "Seats",
  "part": "Generation trap check: Seat",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Gen 1 vs Gen 2 share name only for most parts; shaft drive both generations. No bolt-on donor is asserted for this seat yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Yamaha models",
    "url": "https://www.octanefiles.com/motorcycles/yamaha"
   }
  ]
 },
 {
  "code": "BIKE-194",
  "fits": [
   "vmax"
  ],
  "cat": "Chain & sprockets",
  "part": "Generation trap check: Chain + sprockets",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Gen 1 vs Gen 2 share name only for most parts; shaft drive both generations. No bolt-on donor is asserted for this chain + sprockets yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Yamaha models",
    "url": "https://www.octanefiles.com/motorcycles/yamaha"
   }
  ]
 },
 {
  "code": "BIKE-195",
  "fits": [
   "z1kz900"
  ],
  "cat": "Shocks",
  "part": "Generation trap check: Rear shock(s)",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Single vs dual front disc by year/option; LTD wheels/seat/bars differ; KZ1000 (1977+) is the successor, not the same fitment. No bolt-on donor is asserted for this rear shock(s) yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Z1 production",
    "url": "https://en.wikipedia.org/wiki/Kawasaki_Z1"
   },
   {
    "label": "Z1/KZ900 history",
    "url": "https://www.kawguy.com/kawasaki-z1-900-info.html"
   }
  ]
 },
 {
  "code": "BIKE-196",
  "fits": [
   "z1kz900"
  ],
  "cat": "Bars & levers",
  "part": "Generation trap check: Handlebars + levers",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Single vs dual front disc by year/option; LTD wheels/seat/bars differ; KZ1000 (1977+) is the successor, not the same fitment. No bolt-on donor is asserted for this handlebars + levers yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Z1 production",
    "url": "https://en.wikipedia.org/wiki/Kawasaki_Z1"
   },
   {
    "label": "Z1/KZ900 history",
    "url": "https://www.kawguy.com/kawasaki-z1-900-info.html"
   }
  ]
 },
 {
  "code": "BIKE-197",
  "fits": [
   "kz650"
  ],
  "cat": "Wheels",
  "part": "Generation trap check: Front wheel",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Not the modern Z650 twin (2017+, already in pilot) — same name, unrelated bike. No bolt-on donor is asserted for this front wheel yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "KZ650 years",
    "url": "https://www.topspeed.com/universal-japanese-motorcycles-affordable/"
   },
   {
    "label": "Z650/KZ650 history",
    "url": "https://ridesandtracks.com/bike-catalogue/kawasaki-z650-kz650/"
   }
  ]
 },
 {
  "code": "BIKE-198",
  "fits": [
   "kz650"
  ],
  "cat": "Brakes",
  "part": "Generation trap check: Front brake caliper + disc",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Not the modern Z650 twin (2017+, already in pilot) — same name, unrelated bike. No bolt-on donor is asserted for this front brake caliper + disc yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "KZ650 years",
    "url": "https://www.topspeed.com/universal-japanese-motorcycles-affordable/"
   },
   {
    "label": "Z650/KZ650 history",
    "url": "https://ridesandtracks.com/bike-catalogue/kawasaki-z650-kz650/"
   }
  ]
 },
 {
  "code": "BIKE-199",
  "fits": [
   "gpz900r"
  ],
  "cat": "Forks",
  "part": "Generation trap check: Front forks",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Fork/wheel/brake revisions over the long run — match year and market, US bikes are early-spec only. No bolt-on donor is asserted for this front forks yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "GPZ900R production",
    "url": "https://en.wikipedia.org/wiki/Kawasaki_GPZ900R"
   },
   {
    "label": "Ninja history",
    "url": "https://superbikenewbie.com/kawasaki-ninja-history/"
   }
  ]
 },
 {
  "code": "BIKE-200",
  "fits": [
   "gpz900r"
  ],
  "cat": "Exhaust",
  "part": "Generation trap check: Exhaust system",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Fork/wheel/brake revisions over the long run — match year and market, US bikes are early-spec only. No bolt-on donor is asserted for this exhaust system yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "GPZ900R production",
    "url": "https://en.wikipedia.org/wiki/Kawasaki_GPZ900R"
   },
   {
    "label": "Ninja history",
    "url": "https://superbikenewbie.com/kawasaki-ninja-history/"
   }
  ]
 },
 {
  "code": "BIKE-201",
  "fits": [
   "ninja250"
  ],
  "cat": "Seats",
  "part": "Generation trap check: Seat",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2008 redesign changes bodywork/wheels/brakes; Ninja 300 successor is a separate entry later. No bolt-on donor is asserted for this seat yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Kawasaki model codes",
    "url": "https://www.cyclechaos.com/wiki/Kawasaki"
   }
  ]
 },
 {
  "code": "BIKE-202",
  "fits": [
   "ninja250"
  ],
  "cat": "Chain & sprockets",
  "part": "Generation trap check: Chain + sprockets",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2008 redesign changes bodywork/wheels/brakes; Ninja 300 successor is a separate entry later. No bolt-on donor is asserted for this chain + sprockets yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Kawasaki model codes",
    "url": "https://www.cyclechaos.com/wiki/Kawasaki"
   }
  ]
 },
 {
  "code": "BIKE-203",
  "fits": [
   "ninja500ex"
  ],
  "cat": "Shocks",
  "part": "Generation trap check: Rear shock(s)",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 1994 update changed wheels/brakes/forks — pre/post split matters; not the 2024+ Ninja 500 twin. No bolt-on donor is asserted for this rear shock(s) yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Ninja model list",
    "url": "https://en.wikipedia.org/wiki/Kawasaki_Ninja"
   }
  ]
 },
 {
  "code": "BIKE-204",
  "fits": [
   "ninja500ex"
  ],
  "cat": "Bars & levers",
  "part": "Generation trap check: Handlebars + levers",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 1994 update changed wheels/brakes/forks — pre/post split matters; not the 2024+ Ninja 500 twin. No bolt-on donor is asserted for this handlebars + levers yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Ninja model list",
    "url": "https://en.wikipedia.org/wiki/Kawasaki_Ninja"
   }
  ]
 },
 {
  "code": "BIKE-205",
  "fits": [
   "zx6r"
  ],
  "cat": "Wheels",
  "part": "Generation trap check: Front wheel",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 599 vs 636 engine years and ZX-6RR race homologation differ; rear disc size sources conflict (210 vs 220mm) — measure. No bolt-on donor is asserted for this front wheel yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "2019 ZX-6R specs",
    "url": "https://www.motorcycle.com/specs/kawasaki/sport/2019/ninja-zx-6r/base/detail.html"
   },
   {
    "label": "2019 ZX-6R specs",
    "url": "https://bikez.com/motorcycles/kawasaki_ninja_zx-6r_2019.php"
   }
  ]
 },
 {
  "code": "BIKE-206",
  "fits": [
   "zx6r"
  ],
  "cat": "Brakes",
  "part": "Generation trap check: Front brake caliper + disc",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 599 vs 636 engine years and ZX-6RR race homologation differ; rear disc size sources conflict (210 vs 220mm) — measure. No bolt-on donor is asserted for this front brake caliper + disc yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "2019 ZX-6R specs",
    "url": "https://www.motorcycle.com/specs/kawasaki/sport/2019/ninja-zx-6r/base/detail.html"
   },
   {
    "label": "2019 ZX-6R specs",
    "url": "https://bikez.com/motorcycles/kawasaki_ninja_zx-6r_2019.php"
   }
  ]
 },
 {
  "code": "BIKE-207",
  "fits": [
   "zx10r"
  ],
  "cat": "Forks",
  "part": "Generation trap check: Front forks",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Generation splits are hard for chassis/electronics; RR homologation parts differ. No bolt-on donor is asserted for this front forks yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Ninja history",
    "url": "https://superbikenewbie.com/kawasaki-ninja-history/"
   },
   {
    "label": "Ninja model list",
    "url": "https://en.wikipedia.org/wiki/Kawasaki_Ninja"
   }
  ]
 },
 {
  "code": "BIKE-208",
  "fits": [
   "zx10r"
  ],
  "cat": "Exhaust",
  "part": "Generation trap check: Exhaust system",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Generation splits are hard for chassis/electronics; RR homologation parts differ. No bolt-on donor is asserted for this exhaust system yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Ninja history",
    "url": "https://superbikenewbie.com/kawasaki-ninja-history/"
   },
   {
    "label": "Ninja model list",
    "url": "https://en.wikipedia.org/wiki/Kawasaki_Ninja"
   }
  ]
 },
 {
  "code": "BIKE-209",
  "fits": [
   "z900"
  ],
  "cat": "Seats",
  "part": "Generation trap check: Seat",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Name collides with classic Z900; SE suspension/brakes differ; Z900RS bodywork/seat differ. No bolt-on donor is asserted for this seat yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Z series",
    "url": "https://en.wikipedia.org/wiki/Kawasaki_Z_series"
   },
   {
    "label": "Kawasaki models",
    "url": "https://avtospec.com/motorcycles/kawasaki"
   }
  ]
 },
 {
  "code": "BIKE-210",
  "fits": [
   "z900"
  ],
  "cat": "Chain & sprockets",
  "part": "Generation trap check: Chain + sprockets",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Name collides with classic Z900; SE suspension/brakes differ; Z900RS bodywork/seat differ. No bolt-on donor is asserted for this chain + sprockets yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Z series",
    "url": "https://en.wikipedia.org/wiki/Kawasaki_Z_series"
   },
   {
    "label": "Kawasaki models",
    "url": "https://avtospec.com/motorcycles/kawasaki"
   }
  ]
 },
 {
  "code": "BIKE-211",
  "fits": [
   "versys650"
  ],
  "cat": "Shocks",
  "part": "Generation trap check: Rear shock(s)",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Shares 650-twin family with pilot Ninja 650/Z650 and Vulcan S — chassis/body/suspension are model-specific. No bolt-on donor is asserted for this rear shock(s) yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Kawasaki models",
    "url": "https://avtospec.com/motorcycles/kawasaki"
   },
   {
    "label": "Kawasaki model codes",
    "url": "https://www.cyclechaos.com/wiki/Kawasaki"
   }
  ]
 },
 {
  "code": "BIKE-212",
  "fits": [
   "versys650"
  ],
  "cat": "Bars & levers",
  "part": "Generation trap check: Handlebars + levers",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Shares 650-twin family with pilot Ninja 650/Z650 and Vulcan S — chassis/body/suspension are model-specific. No bolt-on donor is asserted for this handlebars + levers yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Kawasaki models",
    "url": "https://avtospec.com/motorcycles/kawasaki"
   },
   {
    "label": "Kawasaki model codes",
    "url": "https://www.cyclechaos.com/wiki/Kawasaki"
   }
  ]
 },
 {
  "code": "BIKE-213",
  "fits": [
   "vulcans"
  ],
  "cat": "Wheels",
  "part": "Generation trap check: Front wheel",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Ergo-Fit seat/bar/peg options mean 'stock' fit varies by bike; 650-twin family sharing is not bolt-on proof. No bolt-on donor is asserted for this front wheel yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Kawasaki models",
    "url": "https://avtospec.com/motorcycles/kawasaki"
   },
   {
    "label": "Kawasaki model codes",
    "url": "https://www.cyclechaos.com/wiki/Kawasaki"
   }
  ]
 },
 {
  "code": "BIKE-214",
  "fits": [
   "vulcans"
  ],
  "cat": "Brakes",
  "part": "Generation trap check: Front brake caliper + disc",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Ergo-Fit seat/bar/peg options mean 'stock' fit varies by bike; 650-twin family sharing is not bolt-on proof. No bolt-on donor is asserted for this front brake caliper + disc yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Kawasaki models",
    "url": "https://avtospec.com/motorcycles/kawasaki"
   },
   {
    "label": "Kawasaki model codes",
    "url": "https://www.cyclechaos.com/wiki/Kawasaki"
   }
  ]
 },
 {
  "code": "BIKE-215",
  "fits": [
   "klr650"
  ],
  "cat": "Forks",
  "part": "Generation trap check: Front forks",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Gen splits change forks (38→41mm), front rotor, bodywork and fueling (carb→EFI 2022); S is lowered. No bolt-on donor is asserted for this front forks yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "KLR650 generations",
    "url": "https://en.wikipedia.org/wiki/KLR650"
   },
   {
    "label": "KLR650 history",
    "url": "https://bigmotoadv.com/history/kawasaki-klr650/"
   }
  ]
 },
 {
  "code": "BIKE-216",
  "fits": [
   "klr650"
  ],
  "cat": "Exhaust",
  "part": "Generation trap check: Exhaust system",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Gen splits change forks (38→41mm), front rotor, bodywork and fueling (carb→EFI 2022); S is lowered. No bolt-on donor is asserted for this exhaust system yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "KLR650 generations",
    "url": "https://en.wikipedia.org/wiki/KLR650"
   },
   {
    "label": "KLR650 history",
    "url": "https://bigmotoadv.com/history/kawasaki-klr650/"
   }
  ]
 },
 {
  "code": "BIKE-217",
  "fits": [
   "gs750"
  ],
  "cat": "Seats",
  "part": "Generation trap check: Seat",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 1978 twin front discs + cast wheels on E; L cruiser trim differs; GSX750 16-valve successor is separate. No bolt-on donor is asserted for this seat yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Suzuki GS750 archive",
    "url": "https://www.globalsuzuki.com/motorcycle/smgs/digital-archive/2_bike/ss4_036.php"
   },
   {
    "label": "GS750 specs",
    "url": "https://ridesandtracks.com/bike-catalogue/suzuki-gs750/"
   }
  ]
 },
 {
  "code": "BIKE-218",
  "fits": [
   "gs750"
  ],
  "cat": "Chain & sprockets",
  "part": "Generation trap check: Chain + sprockets",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 1978 twin front discs + cast wheels on E; L cruiser trim differs; GSX750 16-valve successor is separate. No bolt-on donor is asserted for this chain + sprockets yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Suzuki GS750 archive",
    "url": "https://www.globalsuzuki.com/motorcycle/smgs/digital-archive/2_bike/ss4_036.php"
   },
   {
    "label": "GS750 specs",
    "url": "https://ridesandtracks.com/bike-catalogue/suzuki-gs750/"
   }
  ]
 },
 {
  "code": "BIKE-219",
  "fits": [
   "gs550"
  ],
  "cat": "Shocks",
  "part": "Generation trap check: Rear shock(s)",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Market/year spread is wide and sources disagree — confirm exact year/market before any fitment claim. No bolt-on donor is asserted for this rear shock(s) yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "UJM list",
    "url": "https://www.topspeed.com/universal-japanese-motorcycles-affordable/"
   }
  ]
 },
 {
  "code": "BIKE-220",
  "fits": [
   "gs550"
  ],
  "cat": "Bars & levers",
  "part": "Generation trap check: Handlebars + levers",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Market/year spread is wide and sources disagree — confirm exact year/market before any fitment claim. No bolt-on donor is asserted for this handlebars + levers yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "UJM list",
    "url": "https://www.topspeed.com/universal-japanese-motorcycles-affordable/"
   }
  ]
 },
 {
  "code": "BIKE-221",
  "fits": [
   "gs1000"
  ],
  "cat": "Wheels",
  "part": "Generation trap check: Front wheel",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: E/S/L wheels, brakes and bodywork differ; GS1100 successor overlaps. No bolt-on donor is asserted for this front wheel yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Suzuki fitment list",
    "url": "https://cdnmedia.endeavorsuite.com/images//organizations/bb4b060d-84e7-4872-9710-dadbd9348416/SuzukiMotorcycle.pdf?v=20111221162136"
   }
  ]
 },
 {
  "code": "BIKE-222",
  "fits": [
   "gs1000"
  ],
  "cat": "Brakes",
  "part": "Generation trap check: Front brake caliper + disc",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: E/S/L wheels, brakes and bodywork differ; GS1100 successor overlaps. No bolt-on donor is asserted for this front brake caliper + disc yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Suzuki fitment list",
    "url": "https://cdnmedia.endeavorsuite.com/images//organizations/bb4b060d-84e7-4872-9710-dadbd9348416/SuzukiMotorcycle.pdf?v=20111221162136"
   }
  ]
 },
 {
  "code": "BIKE-223",
  "fits": [
   "gsxr1000"
  ],
  "cat": "Forks",
  "part": "Generation trap check: Front forks",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Generation splits hard; R suspension/electronics differ; pilot GSX-R600/750 sharing must be proven per part. No bolt-on donor is asserted for this front forks yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Suzuki 2024 lineup",
    "url": "https://cycles-cd2.aws-prod.suzuki.com/news/2023/06/suzuki-unveils-next-wave-of-motorcycles-adding-to-a-strong-2024-lineup"
   }
  ]
 },
 {
  "code": "BIKE-224",
  "fits": [
   "gsxr1000"
  ],
  "cat": "Exhaust",
  "part": "Generation trap check: Exhaust system",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Generation splits hard; R suspension/electronics differ; pilot GSX-R600/750 sharing must be proven per part. No bolt-on donor is asserted for this exhaust system yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Suzuki 2024 lineup",
    "url": "https://cycles-cd2.aws-prod.suzuki.com/news/2023/06/suzuki-unveils-next-wave-of-motorcycles-adding-to-a-strong-2024-lineup"
   }
  ]
 },
 {
  "code": "BIKE-225",
  "fits": [
   "hayabusa"
  ],
  "cat": "Seats",
  "part": "Generation trap check: Seat",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2013 Gen 2 brake/ABS change; Gen 3 electronics/body are new — match generation first. No bolt-on donor is asserted for this seat yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Hayabusa generations (Suzuki)",
    "url": "https://www.globalsuzuki.com/motorcycle/smgs/products/2024hayabusa_25thanniversary/"
   },
   {
    "label": "Hayabusa generations",
    "url": "https://www.octanefiles.com/guides/generations-compared/suzuki-hayabusa"
   }
  ]
 },
 {
  "code": "BIKE-226",
  "fits": [
   "hayabusa"
  ],
  "cat": "Chain & sprockets",
  "part": "Generation trap check: Chain + sprockets",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2013 Gen 2 brake/ABS change; Gen 3 electronics/body are new — match generation first. No bolt-on donor is asserted for this chain + sprockets yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Hayabusa generations (Suzuki)",
    "url": "https://www.globalsuzuki.com/motorcycle/smgs/products/2024hayabusa_25thanniversary/"
   },
   {
    "label": "Hayabusa generations",
    "url": "https://www.octanefiles.com/guides/generations-compared/suzuki-hayabusa"
   }
  ]
 },
 {
  "code": "BIKE-227",
  "fits": [
   "dr650"
  ],
  "cat": "Shocks",
  "part": "Generation trap check: Rear shock(s)",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Pre-1996 DR650 is a different generation; pilot DR-Z400 sharing is not assumed. No bolt-on donor is asserted for this rear shock(s) yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "DR650 years",
    "url": "https://www.topspeed.com/10-suzuki-motorcycles-with-proven-longevity/"
   }
  ]
 },
 {
  "code": "BIKE-228",
  "fits": [
   "dr650"
  ],
  "cat": "Bars & levers",
  "part": "Generation trap check: Handlebars + levers",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: Pre-1996 DR650 is a different generation; pilot DR-Z400 sharing is not assumed. No bolt-on donor is asserted for this handlebars + levers yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "DR650 years",
    "url": "https://www.topspeed.com/10-suzuki-motorcycles-with-proven-longevity/"
   }
  ]
 },
 {
  "code": "BIKE-229",
  "fits": [
   "gsxs1000"
  ],
  "cat": "Wheels",
  "part": "Generation trap check: Front wheel",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: F/GT/GX bodywork, bars and luggage differ; 2021 update split. No bolt-on donor is asserted for this front wheel yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "GSX-S1000 years",
    "url": "https://www.topspeed.com/10-suzuki-motorcycles-with-proven-longevity/"
   },
   {
    "label": "Suzuki 2024 lineup",
    "url": "https://cycles-cd2.aws-prod.suzuki.com/news/2023/06/suzuki-unveils-next-wave-of-motorcycles-adding-to-a-strong-2024-lineup"
   }
  ]
 },
 {
  "code": "BIKE-230",
  "fits": [
   "gsxs1000"
  ],
  "cat": "Brakes",
  "part": "Generation trap check: Front brake caliper + disc",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: F/GT/GX bodywork, bars and luggage differ; 2021 update split. No bolt-on donor is asserted for this front brake caliper + disc yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "GSX-S1000 years",
    "url": "https://www.topspeed.com/10-suzuki-motorcycles-with-proven-longevity/"
   },
   {
    "label": "Suzuki 2024 lineup",
    "url": "https://cycles-cd2.aws-prod.suzuki.com/news/2023/06/suzuki-unveils-next-wave-of-motorcycles-adding-to-a-strong-2024-lineup"
   }
  ]
 },
 {
  "code": "BIKE-231",
  "fits": [
   "vstrom1000"
  ],
  "cat": "Forks",
  "part": "Generation trap check: Front forks",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2014 redesign split; pilot V-Strom 650 sharing must be proven per part, not assumed. No bolt-on donor is asserted for this front forks yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Suzuki fitment list",
    "url": "https://cdnmedia.endeavorsuite.com/images//organizations/bb4b060d-84e7-4872-9710-dadbd9348416/SuzukiMotorcycle.pdf?v=20111221162136"
   }
  ]
 },
 {
  "code": "BIKE-232",
  "fits": [
   "vstrom1000"
  ],
  "cat": "Exhaust",
  "part": "Generation trap check: Exhaust system",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2014 redesign split; pilot V-Strom 650 sharing must be proven per part, not assumed. No bolt-on donor is asserted for this exhaust system yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Suzuki fitment list",
    "url": "https://cdnmedia.endeavorsuite.com/images//organizations/bb4b060d-84e7-4872-9710-dadbd9348416/SuzukiMotorcycle.pdf?v=20111221162136"
   }
  ]
 },
 {
  "code": "BIKE-233",
  "fits": [
   "bandit1200"
  ],
  "cat": "Seats",
  "part": "Generation trap check: Seat",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2001 update split; S fairing parts are trim-specific. No bolt-on donor is asserted for this seat yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Bandit fitment",
    "url": "https://www.vividracing.com/store/drivetrain/1360237/kl-master-cylinder-rebuild-kit-suzuki-v-stromintrudercavalcademadura-1983-2008"
   },
   {
    "label": "Suzuki fitment list",
    "url": "https://cdnmedia.endeavorsuite.com/images//organizations/bb4b060d-84e7-4872-9710-dadbd9348416/SuzukiMotorcycle.pdf?v=20111221162136"
   }
  ]
 },
 {
  "code": "BIKE-234",
  "fits": [
   "bandit1200"
  ],
  "cat": "Chain & sprockets",
  "part": "Generation trap check: Chain + sprockets",
  "spec": "No donor asserted — match year/sub-model first, see note",
  "status": "check",
  "note": "CHECK FIRST: 2001 update split; S fairing parts are trim-specific. No bolt-on donor is asserted for this chain + sprockets yet — verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Bandit fitment",
    "url": "https://www.vividracing.com/store/drivetrain/1360237/kl-master-cylinder-rebuild-kit-suzuki-v-stromintrudercavalcademadura-1983-2008"
   },
   {
    "label": "Suzuki fitment list",
    "url": "https://cdnmedia.endeavorsuite.com/images//organizations/bb4b060d-84e7-4872-9710-dadbd9348416/SuzukiMotorcycle.pdf?v=20111221162136"
   }
  ]
 },
 {
  "code": "BIKE-235",
  "fits": [
   "tenere700",
   "mt07",
   "xsr700"
  ],
  "cat": "Exhaust",
  "part": "Exhaust system",
  "spec": "CHECK FIRST — CP2 family, routing differs",
  "status": "check",
  "note": "CHECK FIRST: Ténéré 700 shares the CP2 engine family with pilot MT-07/XSR700, but exhaust routing/mounts are model-specific until part numbers prove otherwise.",
  "sources": [
   {
    "label": "MT/Ténéré generations",
    "url": "https://hooliganstickers.com/pages/yamaha-mt-fz-generations"
   },
   {
    "label": "Yamaha 2025 lineup",
    "url": "https://www.yamahamotorsports.com/Blogs.php?action=blogArticle&blog_id=all-new-mt-07"
   }
  ]
 },
 {
  "code": "BIKE-236",
  "fits": [
   "versys650",
   "vulcans",
   "ninja650",
   "z650"
  ],
  "cat": "Wheels",
  "part": "Front + rear wheels",
  "spec": "CHECK FIRST — 650-twin family, wheels unproven",
  "status": "check",
  "note": "CHECK FIRST: Kawasaki 650-twin family sharing (Versys/Vulcan S + pilot Ninja 650/Z650) does not prove wheel/rotor/spacer interchange — measure axle, disc offset and sprocket carrier.",
  "sources": [
   {
    "label": "Kawasaki models",
    "url": "https://avtospec.com/motorcycles/kawasaki"
   },
   {
    "label": "Kawasaki model codes",
    "url": "https://www.cyclechaos.com/wiki/Kawasaki"
   }
  ]
 },
 {
  "code": "BIKE-237",
  "fits": [
   "zx6r"
  ],
  "cat": "Brakes",
  "part": "Rear brake disc",
  "spec": "CHECK FIRST — sources conflict 210mm vs 220mm",
  "status": "check",
  "note": "CHECK FIRST: 2019 ZX-6R rear disc is listed as both 210mm and 220mm by public spec sources — measure the fitted disc before ordering.",
  "sources": [
   {
    "label": "2019 ZX-6R specs",
    "url": "https://www.motorcycle.com/specs/kawasaki/sport/2019/ninja-zx-6r/base/detail.html"
   },
   {
    "label": "2019 ZX-6R specs",
    "url": "https://bikez.com/motorcycles/kawasaki_ninja_zx-6r_2019.php"
   }
  ]
 },
 {
  "code": "BIKE-238",
  "fits": [
   "crf1000l",
   "crf1100l"
  ],
  "cat": "Seats",
  "part": "Seat",
  "spec": "CHECK FIRST — generation divide 2019/2020",
  "status": "check",
  "note": "CHECK FIRST: CRF1100L is a new chassis vs CRF1000L; seat/tank/body interchange across the divide is unproven.",
  "sources": [
   {
    "label": "Africa Twin generations",
    "url": "https://en.wikipedia.org/wiki/Honda_Africa_Twin"
   },
   {
    "label": "Africa Twin parts compatibility",
    "url": "https://suncoastcyclesports.com/africa-twin/"
   }
  ]
 },
 {
  "code": "BIKE-239",
  "fits": [
   "grom",
   "monkey125"
  ],
  "cat": "Wheels",
  "part": "Front + rear wheels",
  "spec": "CHECK FIRST — miniMOTO siblings, sizes differ",
  "status": "check",
  "note": "CHECK FIRST: Grom and Monkey are miniMOTO siblings but wheel/tire sizes differ — do not swap on family resemblance.",
  "sources": [
   {
    "label": "Honda 2022 Grom specs",
    "url": "https://powersports.honda.com/api/custom/downloads/specs?segment=motorcycle&category=minimoto&year=2022&trim=GROM125N"
   },
   {
    "label": "2022 Grom guide",
    "url": "https://ultimatemotorcycling.com/2026/12/24/2022-honda-grom-buyers-guide/"
   }
  ]
 }
];
var BIKES_EXPANSION = { bikes: BIKES_EXPANSION_BIKES, entries: BIKES_EXPANSION_ENTRIES, meta: BIKES_EXPANSION_META };
