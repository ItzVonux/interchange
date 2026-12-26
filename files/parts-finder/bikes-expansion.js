// Interchange Garage — motorcycles expansion (live; loaded by bikes.html as a classic script — var, not export, fixed 2026-12-26)
// Year floor call: 1970–now, matching cars, depth weighted 1980+. Rationale: 1970 catches the Japanese superbike era that created modern interchange (CB750 Four, Z1, XS650, GS/KZ families) with real donor pools and cafe/restoration demand; pre-1970 bikes are thinner on the ground, more marque-specific (British twins, early Harleys), worse public data, and parts are scarcer/pricier — poor interchange value per hour. 1970s depth should stay icon-only (the bikes in this file) because year-to-year running changes and market variants make verification slow; 1980+ is where volume, donor availability and spec data quality justify depth. Generation-complete exception: models launched in 1969 as 1970 model years (CB750, XS650) are listed from 1970; do not split a generation at the floor if a 1969 launch bike is mechanically the listed generation — flag it in the generation field instead of silently including/excluding.
// Waves: Wave 1 (this file): deepen Honda/Yamaha/Kawasaki/Suzuki — classics 1970s icons + modern volume (supersport, naked, ADV, dual-sport, miniMOTO, cruiser/tourer anchors). | Wave 2: Harley-Davidson (Sportster Ironhead/Evo, Softail, Dyna, Touring — huge US donor pool, but year/trim sprawl needs its own pass), Triumph modern classics + Tiger/Street Triple, BMW R-series boxers + GS, KTM Duke/Adventure/EXC, Ducati Monster/Scrambler/Multistrada. | Wave 3: Aprilia, Moto Guzzi, Royal Enfield (650 twins — high volume, simple), Indian, Victory (orphan-brand donor value), Buell, Husqvarna/GasGas dirt, Beta/Sherco trials-enduro if demand shows. | Wave 4: pre-1980 depth beyond icons only on demand signals (search/report data), scooters (PCX/ADV/Burgman/Vespa) as a separate category decision for Ray.
// Shape matches pilot: bikes {id,make,model,years} + generation/subModels/variants/trims;
// entries {code,fits,cat,part,spec,status,note,sources} with status 'verified'|'check'.
// Codes continue from pilot BIKE-136. Fits may reference pilot ids (mt07, xsr700, ninja650, z650).
var BIKES_EXPANSION_META = {
 "scope": "Supplemental expansion data only \u2014 not pushed, bikes.html untouched. Merge into pilot {bikes,entries} shape at integration.",
 "yearFloorRecommendation": "1970\u2013now, matching cars, depth weighted 1980+. Rationale: 1970 catches the Japanese superbike era that created modern interchange (CB750 Four, Z1, XS650, GS/KZ families) with real donor pools and cafe/restoration demand; pre-1970 bikes are thinner on the ground, more marque-specific (British twins, early Harleys), worse public data, and parts are scarcer/pricier \u2014 poor interchange value per hour. 1970s depth should stay icon-only (the bikes in this file) because year-to-year running changes and market variants make verification slow; 1980+ is where volume, donor availability and spec data quality justify depth. Generation-complete exception: models launched in 1969 as 1970 model years (CB750, XS650) are listed from 1970; do not split a generation at the floor if a 1969 launch bike is mechanically the listed generation \u2014 flag it in the generation field instead of silently including/excluding.",
 "waves": [
  "Wave 1 (this file): deepen Honda/Yamaha/Kawasaki/Suzuki \u2014 classics 1970s icons + modern volume (supersport, naked, ADV, dual-sport, miniMOTO, cruiser/tourer anchors).",
  "Wave 2: Harley-Davidson (Sportster Ironhead/Evo, Softail, Dyna, Touring \u2014 huge US donor pool, but year/trim sprawl needs its own pass), Triumph modern classics + Tiger/Street Triple, BMW R-series boxers + GS, KTM Duke/Adventure/EXC, Ducati Monster/Scrambler/Multistrada.",
  "Wave 3: Aprilia, Moto Guzzi, Royal Enfield (650 twins \u2014 high volume, simple), Indian, Victory (orphan-brand donor value), Buell, Husqvarna/GasGas dirt, Beta/Sherco trials-enduro if demand shows.",
  "Wave 4: pre-1980 depth beyond icons only on demand signals (search/report data), scooters (PCX/ADV/Burgman/Vespa) as a separate category decision for Ray."
 ],
 "verificationRule": "verified = 2+ independent public sources support the stated spec/size; everything else status:'check' with CHECK FIRST in spec+note. No fitment invented. Reddit: no usable threads retrieved in this pass = no-evidence, never a sole source.",
 "knownGaps": [
  "Starter depth only: 2 CHECK entries/bike + verified spec entries \u2014 pilot depth is ~6 entries/bike, so a verification grind per family is still owed before these read as finished.",
  "No Harley/Triumph/BMW/KTM/Ducati bikes yet (Wave 2) \u2014 deliberate, see waves.",
  "Several year ranges rest on one strong source (GS550, CB350, Monkey, Shadow, CRF450R, CB650R) \u2014 flagged in traps, confirm before publishing counts.",
  "Verified entries are mostly tyre-size/spec interchange, not proven wheel/caliper bolt-ons \u2014 carrier/offset/axle proof is the next grind.",
  "Electric motorcycles excluded, matching car scope, until Ray calls it."
 ]
};
var BIKES_EXPANSION_BIKES = [
 {
  "id": "cb750sohc",
  "make": "Honda",
  "model": "CB750 Four (SOHC)",
  "years": "1970\u20131978",
  "generation": "SOHC K0\u2013K8; 1969 K0 is pre-floor, same family, not listed",
  "subModels": [
   "CB750K",
   "CB750F Super Sport",
   "CB750A Hondamatic"
  ],
  "variants": [
   "K1\u2013K6",
   "K7\u2013K8",
   "F0\u2013F3"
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
  "years": "1974\u20131978",
  "generation": "SOHC middleweight four",
  "subModels": [
   "CB550K",
   "CB550F Super Sport"
  ],
  "variants": [
   "K0\u2013K4",
   "F0\u2013F1"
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
  "years": "1970\u20131973",
  "generation": "Parallel-twin; production began 1968, pre-floor years not listed",
  "subModels": [
   "CB350",
   "CL350 Scrambler",
   "SL350"
  ],
  "variants": [
   "K0\u2013K5"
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
  "years": "2014\u2013now",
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
  "years": "2019\u2013now",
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
  "years": "2003\u2013now",
  "generation": "PC37/PC40/PC69 generations; ABS from 2009 in many markets",
  "subModels": [
   "CBR600RR",
   "CBR600RR ABS"
  ],
  "variants": [
   "2003\u20132006",
   "2007\u20132012",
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
  "years": "2004\u20132019",
  "generation": "Pre-RR-R litre bike; RR-R (2020+) is a separate later entry",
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
  "years": "2016\u20132019",
  "generation": "998cc parallel twin; ride-by-wire + Adventure Sports from 2018",
  "subModels": [
   "Africa Twin",
   "Africa Twin DCT",
   "Adventure Sports",
   "Adventure Sports DCT"
  ],
  "variants": [
   "2016\u20132017",
   "2018\u20132019"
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
  "years": "2020\u2013now",
  "generation": "1,084cc, new chassis/electronics vs CRF1000L",
  "subModels": [
   "Africa Twin",
   "Africa Twin DCT",
   "Adventure Sports ES",
   "Adventure Sports ES DCT"
  ],
  "variants": [
   "2020\u20132023",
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
  "years": "1993\u2013now",
  "generation": "Air-cooled RFVC single, long unchanged run",
  "subModels": [
   "XR650L"
  ],
  "variants": [
   "1993\u2013now"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "cb650r",
  "make": "Honda",
  "model": "CB650R",
  "years": "2019\u2013now",
  "generation": "Neo Sports Cafe four",
  "subModels": [
   "CB650R",
   "CBR650R (faired sibling, separate entry later)"
  ],
  "variants": [
   "2019\u20132020",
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
  "years": "2007\u2013now",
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
  "years": "2001\u2013now",
  "generation": "Gen 5 2001\u20132017, Gen 6 2018+ (no 2011 model year)",
  "subModels": [
   "Gold Wing",
   "Gold Wing Tour",
   "Gold Wing Tour DCT"
  ],
  "variants": [
   "2001\u20132017",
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
  "years": "2002\u2013now",
  "generation": "Motocross generations change frequently",
  "subModels": [
   "CRF450R",
   "CRF450RX",
   "CRF450RL",
   "CRF450RWE"
  ],
  "variants": [
   "2002\u20132008",
   "2009\u20132016",
   "2017\u20132020",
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
  "years": "1970\u20131983",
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
   "1970\u20131979 Standard",
   "1978\u20131983 Special"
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
  "years": "1973\u20131975",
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
  "years": "1999\u20132020",
  "generation": "Street model ended 2020; R6 Race/GYTR track-only after",
  "subModels": [
   "YZF-R6",
   "YZF-R6S (2006\u20132009 budget sibling)"
  ],
  "variants": [
   "1999\u20132002",
   "2003\u20132005",
   "2006\u20132007",
   "2008\u20132016",
   "2017\u20132020"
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
  "years": "1998\u2013now",
  "generation": "Crossplane from 2009; major redesign 2015",
  "subModels": [
   "YZF-R1",
   "YZF-R1M"
  ],
  "variants": [
   "1998\u20132003",
   "2004\u20132008",
   "2009\u20132014",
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
  "years": "2014\u2013now",
  "generation": "CP3 triple; 847cc to 2020, 890cc from 2021",
  "subModels": [
   "MT-09",
   "MT-09 SP",
   "MT-09 Y-AMT"
  ],
  "variants": [
   "2014\u20132016",
   "2017\u20132020",
   "2021\u20132023",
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
  "years": "2016\u2013now",
  "generation": "CP3 retro sibling of MT-09",
  "subModels": [
   "XSR900"
  ],
  "variants": [
   "2016\u20132021",
   "2022+"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "tenere700",
  "make": "Yamaha",
  "model": "T\u00e9n\u00e9r\u00e9 700",
  "years": "2019\u2013now",
  "generation": "CP2 adventure; updated 2025",
  "subModels": [
   "T\u00e9n\u00e9r\u00e9 700",
   "T\u00e9n\u00e9r\u00e9 700 World Raid (select markets)"
  ],
  "variants": [
   "2019\u20132024",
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
  "years": "2008\u20132020",
  "generation": "Street-legal dual-sport; WR250X supermoto sibling",
  "subModels": [
   "WR250R",
   "WR250X"
  ],
  "variants": [
   "2008\u20132020"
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
  "years": "1985\u20132020",
  "generation": "Gen 1 1985\u20132007, Gen 2 2009\u20132020",
  "subModels": [
   "V-Max 1200",
   "VMAX 1700"
  ],
  "variants": [
   "1985\u20132007",
   "2009\u20132020"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "z1kz900",
  "make": "Kawasaki",
  "model": "Z1 / KZ900",
  "years": "1972\u20131977",
  "generation": "903cc DOHC four; Z1/Z1A/Z1B then KZ900 (US) / Z900 1976\u20131977",
  "subModels": [
   "Z1",
   "Z1A",
   "Z1B",
   "KZ900",
   "KZ900 LTD"
  ],
  "variants": [
   "1972\u20131975 Z1",
   "1976\u20131977 KZ900"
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
  "years": "1976\u20131983",
  "generation": "Middleweight DOHC four",
  "subModels": [
   "KZ650",
   "KZ650 SR",
   "KZ650 LTD"
  ],
  "variants": [
   "1976\u20131983"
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
  "years": "1984\u20132003",
  "generation": "First Ninja; US 1984\u20131986, Europe to 1993, Japan to 2003",
  "subModels": [
   "GPZ900R",
   "Ninja 900 (US)"
  ],
  "variants": [
   "1984\u20132003"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "ninja250",
  "make": "Kawasaki",
  "model": "Ninja 250R (EX250)",
  "years": "1986\u20132012",
  "generation": "US EX250 E/F/J generations",
  "subModels": [
   "EX250E",
   "EX250F",
   "EX250J"
  ],
  "variants": [
   "1986\u20131987",
   "1988\u20132007",
   "2008\u20132012"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "ninja500ex",
  "make": "Kawasaki",
  "model": "Ninja 500R (EX500)",
  "years": "1986\u20132009",
  "generation": "Parallel-twin sport standard (GPZ500S outside US)",
  "subModels": [
   "EX500",
   "GPZ500S"
  ],
  "variants": [
   "1986\u20131993",
   "1994\u20132009"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "zx6r",
  "make": "Kawasaki",
  "model": "Ninja ZX-6R",
  "years": "1995\u2013now",
  "generation": "600/636 supersport generations",
  "subModels": [
   "ZX-6R",
   "ZX-6RR (2003\u20132006)"
  ],
  "variants": [
   "1995\u20132002",
   "2003\u20132006",
   "2007\u20132012",
   "2013\u20132018",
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
  "years": "2004\u2013now",
  "generation": "Litre superbike generations",
  "subModels": [
   "ZX-10R",
   "ZX-10RR"
  ],
  "variants": [
   "2004\u20132005",
   "2006\u20132007",
   "2008\u20132010",
   "2011\u20132015",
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
  "years": "2017\u2013now",
  "generation": "Modern naked four \u2014 not the 1976 Z900/KZ900",
  "subModels": [
   "Z900",
   "Z900 SE",
   "Z900RS (retro sibling, separate entry later)"
  ],
  "variants": [
   "2017\u20132019",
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
  "years": "2007\u2013now",
  "generation": "650 twin adventure-tourer",
  "subModels": [
   "Versys 650",
   "Versys 650 LT"
  ],
  "variants": [
   "2007\u20132009",
   "2010\u20132014",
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
  "years": "2015\u2013now",
  "generation": "650 twin cruiser, Ergo-Fit adjustable",
  "subModels": [
   "Vulcan S",
   "Vulcan S ABS",
   "Vulcan S Caf\u00e9"
  ],
  "variants": [
   "2015\u2013now"
  ],
  "trims": [
   "Base",
   "ABS",
   "Caf\u00e9"
  ]
 },
 {
  "id": "klr650",
  "make": "Kawasaki",
  "model": "KLR650",
  "years": "1987\u2013now",
  "generation": "Gen 1 1987\u20132007, Gen 2 2008\u20132018, Gen 3 2022+ (2019\u20132021 gap)",
  "subModels": [
   "KLR650",
   "KLR650 Adventure",
   "KLR650 S",
   "KLR650 Traveler"
  ],
  "variants": [
   "1987\u20132007",
   "2008\u20132018",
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
  "years": "1976\u20131979",
  "generation": "8-valve DOHC four; E cast-wheel/twin-disc from 1978",
  "subModels": [
   "GS750",
   "GS750E",
   "GS750L"
  ],
  "variants": [
   "1976\u20131977",
   "1978\u20131979"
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
  "years": "1977\u20131986",
  "generation": "Middleweight four; years vary by market \u2014 CHECK FIRST",
  "subModels": [
   "GS550",
   "GS550E",
   "GS550L",
   "GS550M Katana (select markets)"
  ],
  "variants": [
   "1977\u20131986"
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
  "years": "1978\u20131982",
  "generation": "Flagship GS four",
  "subModels": [
   "GS1000",
   "GS1000E",
   "GS1000S",
   "GS1000L"
  ],
  "variants": [
   "1978\u20131982"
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
  "years": "2001\u2013now",
  "generation": "Litre GSX-R generations; R variant from 2017",
  "subModels": [
   "GSX-R1000",
   "GSX-R1000R"
  ],
  "variants": [
   "2001\u20132004",
   "2005\u20132008",
   "2009\u20132016",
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
  "years": "1999\u2013now",
  "generation": "Gen 1 1999\u20132007, Gen 2 2008\u20132020, Gen 3 2022+",
  "subModels": [
   "Hayabusa"
  ],
  "variants": [
   "1999\u20132007",
   "2008\u20132020",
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
  "years": "1996\u2013now",
  "generation": "Long-running air/oil-cooled single, largely unchanged",
  "subModels": [
   "DR650SE",
   "DR650S"
  ],
  "variants": [
   "1996\u2013now"
  ],
  "trims": [
   "Base"
  ]
 },
 {
  "id": "gsxs1000",
  "make": "Suzuki",
  "model": "GSX-S1000",
  "years": "2015\u2013now",
  "generation": "GSX-R-derived naked; GT/GX tourers later",
  "subModels": [
   "GSX-S1000",
   "GSX-S1000F",
   "GSX-S1000GT",
   "GSX-S1000GX"
  ],
  "variants": [
   "2015\u20132020",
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
  "years": "2002\u20132019",
  "generation": "Replaced by V-Strom 1050 (2020+, separate entry later)",
  "subModels": [
   "DL1000",
   "DL1000 ABS",
   "V-Strom 1000 XT"
  ],
  "variants": [
   "2002\u20132012",
   "2014\u20132019"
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
  "years": "1996\u20132005",
  "generation": "Oil-cooled naked four; Bandit 1250 successor separate",
  "subModels": [
   "GSF1200",
   "GSF1200S"
  ],
  "variants": [
   "1996\u20132000",
   "2001\u20132005"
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
  "status": "verified",
  "note": "Same nominal front tyre size across these supersport/litre models \u2014 size interchange only; load/speed rating and profile still to match. Wheels/rotors are NOT proven interchangeable by this.",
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
  "status": "verified",
  "note": "Same nominal rear tyre size \u2014 size interchange only, check load/speed rating. R1 rear is wider (190/55) and excluded.",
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
  "part": "Rear tire",
  "spec": "190/55ZR-17 (2015+ base R1)",
  "status": "verified",
  "note": "Proven for 2015 and 2024 base R1 by two publishers; R1M/earlier generations CHECK FIRST.",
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
 {
  "code": "BIKE-140",
  "fits": [
   "grom"
  ],
  "cat": "Tires",
  "part": "Front + rear tires",
  "spec": "120/70-12 front, 130/70-12 rear",
  "status": "verified",
  "note": "Honda spec sheets (2022) and independent guide agree; Monkey sizes differ \u2014 not included.",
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
  "code": "BIKE-141",
  "fits": [
   "grom"
  ],
  "cat": "Brakes",
  "part": "Front + rear brake discs",
  "spec": "220mm front disc, 190mm rear disc (2022)",
  "status": "verified",
  "note": "Honda 2022 spec sheet; ABS vs non-ABS sensor/ring hardware CHECK FIRST before calling calipers interchangeable.",
  "sources": [
   {
    "label": "Honda 2022 Grom specs",
    "url": "https://powersports.honda.com/api/custom/downloads/specs?segment=motorcycle&category=minimoto&year=2022&trim=GROM125N"
   },
   {
    "label": "Grom spec plate",
    "url": "https://tospec.bike/bikes/honda-grom/"
   }
  ]
 },
 {
  "code": "BIKE-142",
  "fits": [
   "cb750sohc",
   "cb550",
   "gs750"
  ],
  "cat": "Tires",
  "part": "Front tire",
  "spec": "3.25-19 (CB750 K0\u2013K6, CB550, GS750)",
  "status": "verified",
  "note": "Same nominal classic front size across the three; tube type, load rating and rim width still to match. CB750 K7/K8 front changed \u2014 excluded.",
  "sources": [
   {
    "label": "CB750 history/specs",
    "url": "https://en.wikipedia.org/wiki/DOHC_CB750K"
   },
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
  "part": "Rear tire",
  "spec": "4.00-18 (CB750 K0\u2013K6/F, GS750)",
  "status": "verified",
  "note": "Same nominal rear size; CB550 rear is 3.75-18 and CB750 K7/K8 rear is 4.50-17 \u2014 both excluded.",
  "sources": [
   {
    "label": "CB750 history/specs",
    "url": "https://en.wikipedia.org/wiki/DOHC_CB750K"
   },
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
  "status": "verified",
  "note": "Wheel interchange across years is documented, but pre/post mid-1977 brake discs differ in offset \u2014 swap wheels, keep/match discs to fork generation.",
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
 {
  "code": "BIKE-145",
  "fits": [
   "klr650"
  ],
  "cat": "Tires",
  "part": "Front + rear tires",
  "spec": "90/90-21 front, 130/80-17 rear",
  "status": "verified",
  "note": "Same sizes documented Gen 1 through Gen 3 spec sheets; tube type and load rating to match.",
  "sources": [
   {
    "label": "KLR650 generations",
    "url": "https://en.wikipedia.org/wiki/KLR650"
   },
   {
    "label": "KLR650 history",
    "url": "https://bigmotoadv.com/history/kawasaki-klr650/"
   },
   {
    "label": "KLR650 specs",
    "url": "https://motorbikeera.com/motorcycles/kawasaki-klr650-1987"
   }
  ]
 },
 {
  "code": "BIKE-146",
  "fits": [
   "cbr600rr"
  ],
  "cat": "Brakes",
  "part": "Front brake discs",
  "spec": "Dual 310mm discs, radial-mount calipers (2023\u20132024)",
  "status": "verified",
  "note": "Honda brochure + independent specs agree on diameter/mount type; carrier offset/bolt pattern vs other 310mm bikes CHECK FIRST.",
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
  "part": "Front brake discs",
  "spec": "Dual 320mm discs, radial-mount calipers (2017\u20132020)",
  "status": "verified",
  "note": "Cycle World + Motorcycle.com agree; earlier R6 generations use smaller discs \u2014 excluded.",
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
  "part": "Front brake discs",
  "spec": "Dual 310mm petal discs (2019)",
  "status": "verified",
  "note": "Two spec sources agree on 310mm front; rear disc sources conflict (210 vs 220mm) \u2014 rear is CHECK FIRST below.",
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
  "part": "Front wheel",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: K7/K8 rear wheel/tyre and gearing differ from K1\u2013K6; F models have rear disc (F0/F1) and twin front discs + Comstars (F2/F3) \u2014 match K/F code first. No bolt-on donor is asserted for this front wheel yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front brake caliper + disc",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: K7/K8 rear wheel/tyre and gearing differ from K1\u2013K6; F models have rear disc (F0/F1) and twin front discs + Comstars (F2/F3) \u2014 match K/F code first. No bolt-on donor is asserted for this front brake caliper + disc yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front forks",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: K (4-into-4) vs F (4-into-1) exhaust/seat/tank differ; carb change on late K3/K4. No bolt-on donor is asserted for this front forks yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Exhaust system",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: K (4-into-4) vs F (4-into-1) exhaust/seat/tank differ; carb change on late K3/K4. No bolt-on donor is asserted for this exhaust system yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Seat",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Do NOT confuse with CB350 Four (different engine) or later India-market CB350; drum vs disc front by year/market. No bolt-on donor is asserted for this seat yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Chain + sprockets",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Do NOT confuse with CB350 Four (different engine) or later India-market CB350; drum vs disc front by year/market. No bolt-on donor is asserted for this chain + sprockets yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Rear shock(s)",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2022 engine/gearbox change \u2014 engine, exhaust and ECU parts do not carry across the 2021/2022 split without part-number proof. No bolt-on donor is asserted for this rear shock(s) yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Handlebars + levers",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2022 engine/gearbox change \u2014 engine, exhaust and ECU parts do not carry across the 2021/2022 split without part-number proof. No bolt-on donor is asserted for this handlebars + levers yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front wheel",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Shares miniMOTO family with Grom but wheels/tyres/seat/tank differ \u2014 do not assume Grom bolt-on. No bolt-on donor is asserted for this front wheel yet \u2014 verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Honda model years",
    "url": "https://karmanauto.com/product/honda-motorcycles-ecu-clone-ecm-programming-service/"
   }
  ]
 },
 {
  "code": "BIKE-158",
  "fits": [
   "monkey125"
  ],
  "cat": "Brakes",
  "part": "Front brake caliper + disc",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Shares miniMOTO family with Grom but wheels/tyres/seat/tank differ \u2014 do not assume Grom bolt-on. No bolt-on donor is asserted for this front brake caliper + disc yet \u2014 verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Honda model years",
    "url": "https://karmanauto.com/product/honda-motorcycles-ecu-clone-ecm-programming-service/"
   }
  ]
 },
 {
  "code": "BIKE-159",
  "fits": [
   "cbr600rr"
  ],
  "cat": "Forks",
  "part": "Front forks",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Generation splits change bodywork, forks, wheels and electronics; ABS hardware is its own fitment. No bolt-on donor is asserted for this front forks yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Exhaust system",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Generation splits change bodywork, forks, wheels and electronics; ABS hardware is its own fitment. No bolt-on donor is asserted for this exhaust system yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Seat",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: SC57/SC59/SC77 generation splits; SP suspension/brakes differ from base. No bolt-on donor is asserted for this seat yet \u2014 verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Honda model years",
    "url": "https://karmanauto.com/product/honda-motorcycles-ecu-clone-ecm-programming-service/"
   }
  ]
 },
 {
  "code": "BIKE-162",
  "fits": [
   "cbr1000rr"
  ],
  "cat": "Chain & sprockets",
  "part": "Chain + sprockets",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: SC57/SC59/SC77 generation splits; SP suspension/brakes differ from base. No bolt-on donor is asserted for this chain + sprockets yet \u2014 verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Honda model years",
    "url": "https://karmanauto.com/product/honda-motorcycles-ecu-clone-ecm-programming-service/"
   }
  ]
 },
 {
  "code": "BIKE-163",
  "fits": [
   "crf1000l"
  ],
  "cat": "Shocks",
  "part": "Rear shock(s)",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2018 throttle-by-wire and Adventure Sports tank/suspension split; DCT vs manual engine/controls differ. No bolt-on donor is asserted for this rear shock(s) yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Handlebars + levers",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2018 throttle-by-wire and Adventure Sports tank/suspension split; DCT vs manual engine/controls differ. No bolt-on donor is asserted for this handlebars + levers yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front wheel",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Do not assume CRF1000L bolt-on \u2014 engine, frame and electronics all changed for 2020. No bolt-on donor is asserted for this front wheel yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front brake caliper + disc",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Do not assume CRF1000L bolt-on \u2014 engine, frame and electronics all changed for 2020. No bolt-on donor is asserted for this front brake caliper + disc yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front forks",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: XR650R is a different liquid-cooled bike \u2014 name similarity is the trap. No bolt-on donor is asserted for this front forks yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Exhaust system",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: XR650R is a different liquid-cooled bike \u2014 name similarity is the trap. No bolt-on donor is asserted for this exhaust system yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Seat",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: CB650F predecessor and CBR650R sibling share family but bodywork/bars/seat differ. No bolt-on donor is asserted for this seat yet \u2014 verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Honda model years",
    "url": "https://karmanauto.com/product/honda-motorcycles-ecu-clone-ecm-programming-service/"
   }
  ]
 },
 {
  "code": "BIKE-170",
  "fits": [
   "cb650r"
  ],
  "cat": "Chain & sprockets",
  "part": "Chain + sprockets",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: CB650F predecessor and CBR650R sibling share family but bodywork/bars/seat differ. No bolt-on donor is asserted for this chain + sprockets yet \u2014 verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Honda model years",
    "url": "https://karmanauto.com/product/honda-motorcycles-ecu-clone-ecm-programming-service/"
   }
  ]
 },
 {
  "code": "BIKE-171",
  "fits": [
   "shadow750"
  ],
  "cat": "Shocks",
  "part": "Rear shock(s)",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Aero/Phantom/Spirit wheels, fenders, bars and seats differ by sub-model and year. No bolt-on donor is asserted for this rear shock(s) yet \u2014 verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Shadow 750 years",
    "url": "https://karmanauto.com/product/honda-motorcycles-ecu-clone-ecm-programming-service/"
   }
  ]
 },
 {
  "code": "BIKE-172",
  "fits": [
   "shadow750"
  ],
  "cat": "Bars & levers",
  "part": "Handlebars + levers",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Aero/Phantom/Spirit wheels, fenders, bars and seats differ by sub-model and year. No bolt-on donor is asserted for this handlebars + levers yet \u2014 verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Shadow 750 years",
    "url": "https://karmanauto.com/product/honda-motorcycles-ecu-clone-ecm-programming-service/"
   }
  ]
 },
 {
  "code": "BIKE-173",
  "fits": [
   "goldwing1800"
  ],
  "cat": "Wheels",
  "part": "Front wheel",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Gen 5 vs Gen 6 share almost nothing chassis/body; DCT vs manual controls differ. No bolt-on donor is asserted for this front wheel yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front brake caliper + disc",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Gen 5 vs Gen 6 share almost nothing chassis/body; DCT vs manual controls differ. No bolt-on donor is asserted for this front brake caliper + disc yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front forks",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: R/RX/RL differ in suspension, gearing, lighting and emissions hardware; generation splits are hard. No bolt-on donor is asserted for this front forks yet \u2014 verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Honda model years",
    "url": "https://karmanauto.com/product/honda-motorcycles-ecu-clone-ecm-programming-service/"
   }
  ]
 },
 {
  "code": "BIKE-176",
  "fits": [
   "crf450r"
  ],
  "cat": "Exhaust",
  "part": "Exhaust system",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: R/RX/RL differ in suspension, gearing, lighting and emissions hardware; generation splits are hard. No bolt-on donor is asserted for this exhaust system yet \u2014 verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "Honda model years",
    "url": "https://karmanauto.com/product/honda-motorcycles-ecu-clone-ecm-programming-service/"
   }
  ]
 },
 {
  "code": "BIKE-177",
  "fits": [
   "xs650"
  ],
  "cat": "Seats",
  "part": "Seat",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Mid-1977 fork/brake redesign (34\u219235mm); Special rear wheel/tyre/seat differ from Standard; points vs TCI ignition split ~1980. No bolt-on donor is asserted for this seat yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Chain + sprockets",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Mid-1977 fork/brake redesign (34\u219235mm); Special rear wheel/tyre/seat differ from Standard; points vs TCI ignition split ~1980. No bolt-on donor is asserted for this chain + sprockets yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Rear shock(s)",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Liquid-cooled RD350LC/YPVS and Indian Rajdoot 350 are separate bikes; two-stroke engine parts are year-sensitive. No bolt-on donor is asserted for this rear shock(s) yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Handlebars + levers",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Liquid-cooled RD350LC/YPVS and Indian Rajdoot 350 are separate bikes; two-stroke engine parts are year-sensitive. No bolt-on donor is asserted for this handlebars + levers yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front wheel",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: R6S is the earlier-generation bike sold alongside \u2014 parts do not automatically cross; 2017 fork/brake/body change. No bolt-on donor is asserted for this front wheel yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front brake caliper + disc",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: R6S is the earlier-generation bike sold alongside \u2014 parts do not automatically cross; 2017 fork/brake/body change. No bolt-on donor is asserted for this front brake caliper + disc yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front forks",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: R1M suspension/body/electronics differ; R1S (2016\u20132018 US) is a de-contented variant \u2014 match trim. No bolt-on donor is asserted for this front forks yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Exhaust system",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: R1M suspension/body/electronics differ; R1S (2016\u20132018 US) is a de-contented variant \u2014 match trim. No bolt-on donor is asserted for this exhaust system yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Seat",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2021 engine/frame change is a hard split; SP suspension/brakes differ; FZ-09 is the same bike under US name (2014\u20132017). No bolt-on donor is asserted for this seat yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Chain + sprockets",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2021 engine/frame change is a hard split; SP suspension/brakes differ; FZ-09 is the same bike under US name (2014\u20132017). No bolt-on donor is asserted for this chain + sprockets yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Rear shock(s)",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Shares CP3 family with MT-09 but tank/seat/bars/subframe differ \u2014 engine-family sharing is not bolt-on proof. No bolt-on donor is asserted for this rear shock(s) yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Handlebars + levers",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Shares CP3 family with MT-09 but tank/seat/bars/subframe differ \u2014 engine-family sharing is not bolt-on proof. No bolt-on donor is asserted for this handlebars + levers yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front wheel",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: CP2 engine family shared with pilot MT-07/XSR700, chassis/wheels/suspension are T7-specific. No bolt-on donor is asserted for this front wheel yet \u2014 verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "MT/T\u00e9n\u00e9r\u00e9 generations",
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
  "part": "Front brake caliper + disc",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: CP2 engine family shared with pilot MT-07/XSR700, chassis/wheels/suspension are T7-specific. No bolt-on donor is asserted for this front brake caliper + disc yet \u2014 verify by OEM part number, year and sub-model.",
  "sources": [
   {
    "label": "MT/T\u00e9n\u00e9r\u00e9 generations",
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
  "part": "Front forks",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: WR250F is the competition enduro \u2014 different bike; R vs X wheels/brakes differ. No bolt-on donor is asserted for this front forks yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Exhaust system",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: WR250F is the competition enduro \u2014 different bike; R vs X wheels/brakes differ. No bolt-on donor is asserted for this exhaust system yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Seat",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Gen 1 vs Gen 2 share name only for most parts; shaft drive both generations. No bolt-on donor is asserted for this seat yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Chain + sprockets",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Gen 1 vs Gen 2 share name only for most parts; shaft drive both generations. No bolt-on donor is asserted for this chain + sprockets yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Rear shock(s)",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Single vs dual front disc by year/option; LTD wheels/seat/bars differ; KZ1000 (1977+) is the successor, not the same fitment. No bolt-on donor is asserted for this rear shock(s) yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Handlebars + levers",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Single vs dual front disc by year/option; LTD wheels/seat/bars differ; KZ1000 (1977+) is the successor, not the same fitment. No bolt-on donor is asserted for this handlebars + levers yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front wheel",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Not the modern Z650 twin (2017+, already in pilot) \u2014 same name, unrelated bike. No bolt-on donor is asserted for this front wheel yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front brake caliper + disc",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Not the modern Z650 twin (2017+, already in pilot) \u2014 same name, unrelated bike. No bolt-on donor is asserted for this front brake caliper + disc yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front forks",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Fork/wheel/brake revisions over the long run \u2014 match year and market, US bikes are early-spec only. No bolt-on donor is asserted for this front forks yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Exhaust system",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Fork/wheel/brake revisions over the long run \u2014 match year and market, US bikes are early-spec only. No bolt-on donor is asserted for this exhaust system yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Seat",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2008 redesign changes bodywork/wheels/brakes; Ninja 300 successor is a separate entry later. No bolt-on donor is asserted for this seat yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Chain + sprockets",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2008 redesign changes bodywork/wheels/brakes; Ninja 300 successor is a separate entry later. No bolt-on donor is asserted for this chain + sprockets yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Rear shock(s)",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 1994 update changed wheels/brakes/forks \u2014 pre/post split matters; not the 2024+ Ninja 500 twin. No bolt-on donor is asserted for this rear shock(s) yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Handlebars + levers",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 1994 update changed wheels/brakes/forks \u2014 pre/post split matters; not the 2024+ Ninja 500 twin. No bolt-on donor is asserted for this handlebars + levers yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front wheel",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 599 vs 636 engine years and ZX-6RR race homologation differ; rear disc size sources conflict (210 vs 220mm) \u2014 measure. No bolt-on donor is asserted for this front wheel yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front brake caliper + disc",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 599 vs 636 engine years and ZX-6RR race homologation differ; rear disc size sources conflict (210 vs 220mm) \u2014 measure. No bolt-on donor is asserted for this front brake caliper + disc yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front forks",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Generation splits are hard for chassis/electronics; RR homologation parts differ. No bolt-on donor is asserted for this front forks yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Exhaust system",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Generation splits are hard for chassis/electronics; RR homologation parts differ. No bolt-on donor is asserted for this exhaust system yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Seat",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Name collides with classic Z900; SE suspension/brakes differ; Z900RS bodywork/seat differ. No bolt-on donor is asserted for this seat yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Chain + sprockets",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Name collides with classic Z900; SE suspension/brakes differ; Z900RS bodywork/seat differ. No bolt-on donor is asserted for this chain + sprockets yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Rear shock(s)",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Shares 650-twin family with pilot Ninja 650/Z650 and Vulcan S \u2014 chassis/body/suspension are model-specific. No bolt-on donor is asserted for this rear shock(s) yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Handlebars + levers",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Shares 650-twin family with pilot Ninja 650/Z650 and Vulcan S \u2014 chassis/body/suspension are model-specific. No bolt-on donor is asserted for this handlebars + levers yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front wheel",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Ergo-Fit seat/bar/peg options mean 'stock' fit varies by bike; 650-twin family sharing is not bolt-on proof. No bolt-on donor is asserted for this front wheel yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front brake caliper + disc",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Ergo-Fit seat/bar/peg options mean 'stock' fit varies by bike; 650-twin family sharing is not bolt-on proof. No bolt-on donor is asserted for this front brake caliper + disc yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front forks",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Gen splits change forks (38\u219241mm), front rotor, bodywork and fueling (carb\u2192EFI 2022); S is lowered. No bolt-on donor is asserted for this front forks yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Exhaust system",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Gen splits change forks (38\u219241mm), front rotor, bodywork and fueling (carb\u2192EFI 2022); S is lowered. No bolt-on donor is asserted for this exhaust system yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Seat",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 1978 twin front discs + cast wheels on E; L cruiser trim differs; GSX750 16-valve successor is separate. No bolt-on donor is asserted for this seat yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Chain + sprockets",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 1978 twin front discs + cast wheels on E; L cruiser trim differs; GSX750 16-valve successor is separate. No bolt-on donor is asserted for this chain + sprockets yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Rear shock(s)",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Market/year spread is wide and sources disagree \u2014 confirm exact year/market before any fitment claim. No bolt-on donor is asserted for this rear shock(s) yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Handlebars + levers",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Market/year spread is wide and sources disagree \u2014 confirm exact year/market before any fitment claim. No bolt-on donor is asserted for this handlebars + levers yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front wheel",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: E/S/L wheels, brakes and bodywork differ; GS1100 successor overlaps. No bolt-on donor is asserted for this front wheel yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front brake caliper + disc",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: E/S/L wheels, brakes and bodywork differ; GS1100 successor overlaps. No bolt-on donor is asserted for this front brake caliper + disc yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front forks",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Generation splits hard; R suspension/electronics differ; pilot GSX-R600/750 sharing must be proven per part. No bolt-on donor is asserted for this front forks yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Exhaust system",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Generation splits hard; R suspension/electronics differ; pilot GSX-R600/750 sharing must be proven per part. No bolt-on donor is asserted for this exhaust system yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Seat",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2013 Gen 2 brake/ABS change; Gen 3 electronics/body are new \u2014 match generation first. No bolt-on donor is asserted for this seat yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Chain + sprockets",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2013 Gen 2 brake/ABS change; Gen 3 electronics/body are new \u2014 match generation first. No bolt-on donor is asserted for this chain + sprockets yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Rear shock(s)",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Pre-1996 DR650 is a different generation; pilot DR-Z400 sharing is not assumed. No bolt-on donor is asserted for this rear shock(s) yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Handlebars + levers",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: Pre-1996 DR650 is a different generation; pilot DR-Z400 sharing is not assumed. No bolt-on donor is asserted for this handlebars + levers yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front wheel",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: F/GT/GX bodywork, bars and luggage differ; 2021 update split. No bolt-on donor is asserted for this front wheel yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front brake caliper + disc",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: F/GT/GX bodywork, bars and luggage differ; 2021 update split. No bolt-on donor is asserted for this front brake caliper + disc yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Front forks",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2014 redesign split; pilot V-Strom 650 sharing must be proven per part, not assumed. No bolt-on donor is asserted for this front forks yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Exhaust system",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2014 redesign split; pilot V-Strom 650 sharing must be proven per part, not assumed. No bolt-on donor is asserted for this exhaust system yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Seat",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2001 update split; S fairing parts are trim-specific. No bolt-on donor is asserted for this seat yet \u2014 verify by OEM part number, year and sub-model.",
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
  "part": "Chain + sprockets",
  "spec": "CHECK FIRST \u2014 confirm OEM part number / measure before buying",
  "status": "check",
  "note": "CHECK FIRST: 2001 update split; S fairing parts are trim-specific. No bolt-on donor is asserted for this chain + sprockets yet \u2014 verify by OEM part number, year and sub-model.",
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
  "spec": "CHECK FIRST \u2014 CP2 family, routing differs",
  "status": "check",
  "note": "CHECK FIRST: T\u00e9n\u00e9r\u00e9 700 shares the CP2 engine family with pilot MT-07/XSR700, but exhaust routing/mounts are model-specific until part numbers prove otherwise.",
  "sources": [
   {
    "label": "MT/T\u00e9n\u00e9r\u00e9 generations",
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
  "spec": "CHECK FIRST \u2014 650-twin family, wheels unproven",
  "status": "check",
  "note": "CHECK FIRST: Kawasaki 650-twin family sharing (Versys/Vulcan S + pilot Ninja 650/Z650) does not prove wheel/rotor/spacer interchange \u2014 measure axle, disc offset and sprocket carrier.",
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
  "spec": "CHECK FIRST \u2014 sources conflict 210mm vs 220mm",
  "status": "check",
  "note": "CHECK FIRST: 2019 ZX-6R rear disc is listed as both 210mm and 220mm by public spec sources \u2014 measure the fitted disc before ordering.",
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
  "spec": "CHECK FIRST \u2014 generation divide 2019/2020",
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
  "spec": "CHECK FIRST \u2014 miniMOTO siblings, sizes differ",
  "status": "check",
  "note": "CHECK FIRST: Grom and Monkey are miniMOTO siblings but wheel/tyre sizes differ \u2014 do not swap on family resemblance.",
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
