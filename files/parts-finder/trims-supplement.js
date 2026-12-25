// TRIM_SUPPLEMENT - supplemental trim/grade levels for generations whose
// trims[] is empty in the *-vehicles-data.js / data.js vehicle files.
// Key: "Make|Model|Generation" exactly as in the vehicle files.
// Built 2026-12-25 from public sources only (Wikipedia model histories,
// Renault press kits/brochures, Honda global releases, manufacturer and
// market price-list pages). Trim naming varies by market and model year;
// each list is the documented core levels for that generation (mainly
// European levels for Renault, export/China English grade names for
// BYD/MG/Roewe/Geely/Lynk & Co), not an exhaustive every-market census.
// Special/limited editions are included only where they are a recognised
// grade (e.g. Clio Williams, Fuego Turbo). Generations with no reliable
// public trim list are deliberately ABSENT rather than invented - see
// ABSENT list in the build report (early Renault vans etc.).
// Merge rule for the picker: use vehicle.trims if non-empty, else
// TRIM_SUPPLEMENT[make+"|"+model+"|"+generation] || [].
const TRIM_SUPPLEMENT = {
  "BYD|F0|1st gen": [
    "G-i",
    "GL-i",
    "GLX-i",
    "Comfort"
  ],
  "BYD|F3 Plus / Surui|2nd gen (Surui)": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "BYD|F6|1st gen": [
    "Comfort",
    "Luxury",
    "Prestige",
    "Flagship"
  ],
  "BYD|G3|1st gen": [
    "GL-i",
    "GLX-i",
    "Standard",
    "Luxury"
  ],
  "BYD|L3|1st gen": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "BYD|G6|1st gen": [
    "Comfort",
    "Luxury",
    "Prestige"
  ],
  "BYD|S6|1st gen": [
    "GLX",
    "GS",
    "Luxury",
    "Elite"
  ],
  "BYD|S7|1st gen": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "BYD|Qin|1st gen (DM)": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "BYD|Qin Pro / Qin Plus|2nd gen (Qin Pro / Qin Plus DM-i)": [
    "Leading",
    "Beyond",
    "Excellence"
  ],
  "BYD|Qin L|1st gen (Qin L DM-i)": [
    "Leading",
    "Beyond",
    "Excellence"
  ],
  "BYD|Song|1st gen (Song / Song Classic)": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "BYD|Song Pro|1st gen (Song Pro DM-i)": [
    "Luxury",
    "Premier",
    "Flagship"
  ],
  "BYD|Song Plus / Seal U|1st gen (Song Plus DM-i)": [
    "Luxury",
    "Flagship",
    "Flagship Plus",
    "Boost",
    "Comfort",
    "Design"
  ],
  "BYD|Tang|1st gen (Tang DM)": [
    "Luxury",
    "Flagship"
  ],
  "BYD|Tang|2nd gen (Tang DM-i / DM-p)": [
    "Luxury",
    "Flagship",
    "Champion"
  ],
  "BYD|Han|1st gen (Han DM-i / DM-p)": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "BYD|Seal DM-i|1st gen (Seal DM-i)": [
    "Exclusive",
    "Prestige",
    "Flagship"
  ],
  "MG|MG5|1st gen": [
    "Standard",
    "Comfort",
    "Luxury"
  ],
  "MG|MG5 / GT|2nd gen": [
    "Standard",
    "Comfort",
    "Deluxe",
    "Luxury",
    "Essence"
  ],
  "MG|MG6|1st gen": [
    "S",
    "SE",
    "TSE"
  ],
  "MG|MG6|2nd gen": [
    "Standard",
    "Comfort",
    "Luxury",
    "Trophy"
  ],
  "MG|MG7|1st gen": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "MG|MG GT|1st gen (Ruixing)": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "MG|MG GS|1st gen (Ruiteng)": [
    "Explore",
    "Excite",
    "Exclusive"
  ],
  "MG|MG RX5|1st gen (AS22 rebadge)": [
    "Standard",
    "Comfort",
    "Luxury"
  ],
  "Roewe|RX5|1st gen (AS22)": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "Roewe|RX5 Max|1st gen (AS28)": [
    "Luxury",
    "Flagship",
    "Supreme"
  ],
  "Roewe|RX5|3rd gen (AS33)": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "Roewe|i5|1st gen": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "Roewe|i6 / i6 Max|1st gen": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "Geely|Emgrand EC7|1st gen (EC7)": [
    "Basic",
    "Comfort",
    "Luxury"
  ],
  "Geely|Emgrand|2nd gen (2014-2021)": [
    "Comfort",
    "Luxury"
  ],
  "Geely|Emgrand|4th gen (SS11)": [
    "Comfort",
    "Luxury",
    "Premium",
    "Flagship"
  ],
  "Geely|Borui / Emgrand GT|1st gen (GC9)": [
    "Luxury",
    "Prestige",
    "Flagship"
  ],
  "Geely|Boyue / Atlas|1st gen": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "Geely|Boyue Pro / Azkarra|2nd gen (Boyue Pro)": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "Geely|Boyue L / Atlas|3rd gen (FX11)": [
    "Comfort",
    "Luxury",
    "Prestige",
    "Flagship"
  ],
  "Geely|Boyue Cool / Cityray|1st gen (SX21)": [
    "Comfort",
    "Luxury",
    "Prestige",
    "Flagship"
  ],
  "Geely|Coolray / Binyue|1st gen (SX11)": [
    "Comfort",
    "Premium",
    "Sport"
  ],
  "Geely|Xingyue / Tugella|1st gen": [
    "Luxury",
    "Flagship"
  ],
  "Geely|Xingyue L / Monjaro|1st gen": [
    "Luxury",
    "Flagship",
    "Exclusive"
  ],
  "Geely|Preface / Xingrui|1st gen (FS11)": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "Geely|Icon|1st gen (SX12)": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "Geely|Haoyue / Okavango|1st gen": [
    "Comfort",
    "Luxury",
    "Flagship"
  ],
  "Lynk & Co|01|1st gen (CX11)": [
    "Lite",
    "Pro",
    "Hyper",
    "Hyper Pro",
    "Core",
    "More"
  ],
  "Lynk & Co|02|1st gen (CC11)": [
    "Core",
    "More",
    "Hyper",
    "Hyper Pro"
  ],
  "Lynk & Co|05|1st gen (DCY11)": [
    "Hyper Plus",
    "Hyper Halo"
  ],
  "Lynk & Co|06|1st gen": [
    "Core Plus",
    "Hyper Pro",
    "Hyper Halo"
  ],
  "Lynk & Co|09|1st gen": [
    "Hyper Pro",
    "Hyper Halo",
    "Hyper Ultra"
  ],
  "Lynk & Co|08|1st gen (DX11)": [
    "Core",
    "More"
  ],
  "Honda|Odyssey International|1st gen": [
    "LX",
    "EX"
  ],
  "Honda|Odyssey International|5th gen": [
    "G",
    "L",
    "Absolute",
    "Absolute EX"
  ],
  "Honda|City|4th gen": [
    "EXi",
    "VTEC",
    "ZX"
  ],
  "Honda|N-Box|2nd gen": [
    "G",
    "G L",
    "G EX",
    "Custom G L",
    "Custom G EX"
  ],
  "Honda|N-Box|3rd gen": [
    "Base",
    "Fashion Style",
    "Custom"
  ],
  "Honda|Mobilio|2nd gen": [
    "E",
    "S",
    "V",
    "RS"
  ],
  "Honda|WR-V|1st gen": [
    "S",
    "V",
    "VX"
  ],
  "Honda|WR-V|2nd gen": [
    "E",
    "S",
    "RS"
  ],
  "Honda|WR-V (Japan)|1st gen": [
    "X",
    "Z",
    "Z+"
  ],
  "Honda|Acty|3rd gen": [
    "SDX",
    "Town",
    "Attack"
  ],
  "Honda|Acty|4th gen": [
    "SDX",
    "Town",
    "Attack"
  ],
  "Acura|Vigor|1st gen": [
    "LS",
    "GS"
  ],
  "Renault|4|1st gen (R1120-series, in-scope tail)": [
    "L",
    "TL",
    "GTL",
    "Clan"
  ],
  "Renault|5|1st gen (R1220-series)": [
    "L",
    "TL",
    "GTL",
    "TS",
    "GTS",
    "Alpine",
    "Turbo"
  ],
  "Renault|6|1st gen (R1180-series, in-scope tail)": [
    "L",
    "TL"
  ],
  "Renault|12|1st gen (R1170-series)": [
    "L",
    "TL",
    "TS",
    "Gordini"
  ],
  "Renault|16|1st gen (R1150-series, in-scope tail)": [
    "L",
    "TL",
    "TS",
    "TX"
  ],
  "Renault|17|1st gen (R1310-series, incl. 15)": [
    "TL",
    "TS",
    "Gordini"
  ],
  "Renault|14|1st gen (R1210-series)": [
    "L",
    "TL",
    "GTL",
    "TS"
  ],
  "Renault|18|1st gen (R1340-series)": [
    "TL",
    "GTL",
    "TS",
    "GTS",
    "Turbo"
  ],
  "Renault|20|1st gen (R1270-series)": [
    "TL",
    "TS"
  ],
  "Renault|30|1st gen (R1270-series)": [
    "TS",
    "TX"
  ],
  "Renault|Fuego|1st gen (R1360-series)": [
    "TL",
    "GTL",
    "TS",
    "GTS",
    "TX",
    "GTX",
    "Turbo"
  ],
  "Renault|9|1st gen (L42)": [
    "C",
    "TC",
    "TL",
    "GTL",
    "GTS",
    "TSE",
    "TXE",
    "GTX",
    "Turbo",
    "TD",
    "GTD"
  ],
  "Renault|11|1st gen (B37)": [
    "C",
    "TC",
    "TL",
    "GTL",
    "GTS",
    "TSE",
    "TXE",
    "GTX",
    "Turbo",
    "GTD"
  ],
  "Renault|25|1st gen (B29)": [
    "GTS",
    "GTX",
    "TXE",
    "V6 Turbo",
    "Baccara"
  ],
  "Renault|21|1st gen (B48/L48/K48)": [
    "TL",
    "GTL",
    "TS",
    "GTS",
    "TXE",
    "Turbo"
  ],
  "Renault|5|2nd gen Supercinq (B40/C40)": [
    "TL",
    "GTL",
    "GTS",
    "GT Turbo",
    "Baccara"
  ],
  "Renault|Espace|1st gen (J11)": [
    "2000 TSE",
    "2000 GTX",
    "Quadra"
  ],
  "Renault|Clio|1st gen (B57/C57)": [
    "RL",
    "RN",
    "RT",
    "S",
    "RSi",
    "16S",
    "Williams",
    "Baccara"
  ],
  "Renault|19|1st gen (B53/C53/L53)": [
    "RN",
    "RT",
    "RSE",
    "16S",
    "Cabriolet"
  ],
  "Renault|Safrane|1st gen (B54)": [
    "RN",
    "RT",
    "RXE",
    "Baccara",
    "Biturbo"
  ],
  "Renault|Laguna|1st gen (B56/K56)": [
    "RN",
    "RT",
    "RXE",
    "Executive"
  ],
  "Renault|Twingo|1st gen (C06/S06)": [
    "Base",
    "Authentique",
    "Expression",
    "Initiale"
  ],
  "Renault|Espace|2nd gen (J63)": [
    "RN",
    "RT",
    "RXE"
  ],
  "Renault|Megane|1st gen (BA/LA/KA/DA/EA)": [
    "RN",
    "RT",
    "RXE",
    "Coupe 16V"
  ],
  "Renault|Scenic|1st gen (JA)": [
    "RN",
    "RT",
    "RXE",
    "Alize",
    "Monaco",
    "Authentique",
    "Expression",
    "Dynamique",
    "Privilege"
  ],
  "Renault|Espace|3rd gen (JE)": [
    "RN",
    "RT",
    "RXE",
    "Initiale"
  ],
  "Renault|Kangoo|1st gen (KC/FC)": [
    "RN",
    "RT",
    "RXE",
    "Authentique",
    "Expression",
    "Privilege"
  ],
  "Renault|Symbol|1st gen Thalia (LB)": [
    "Authentique",
    "Expression",
    "Privilege"
  ],
  "Renault|Clio|2nd gen (BB/CB)": [
    "Authentique",
    "Expression",
    "Dynamique",
    "Privilege",
    "Initiale",
    "Renaultsport 172",
    "Renaultsport 182",
    "V6"
  ],
  "Renault|Laguna|2nd gen (BG/KG)": [
    "Authentique",
    "Expression",
    "Dynamique",
    "Privilege",
    "Initiale"
  ],
  "Renault|Vel Satis|1st gen (BJ)": [
    "Expression",
    "Privilege",
    "Initiale"
  ],
  "Renault|Avantime|1st gen (DE)": [
    "Dynamique",
    "Privilege"
  ],
  "Renault|Megane|2nd gen (BM/CM/LM/KM/EM)": [
    "Authentique",
    "Expression",
    "Dynamique",
    "Privilege",
    "Renaultsport"
  ],
  "Renault|Scenic|2nd gen (JM)": [
    "Authentique",
    "Expression",
    "Dynamique",
    "Privilege"
  ],
  "Renault|Espace|4th gen (JK)": [
    "Authentique",
    "Expression",
    "Dynamique",
    "Privilege",
    "Initiale"
  ],
  "Renault|Modus|1st gen (FP/JP)": [
    "Authentique",
    "Expression",
    "Dynamique",
    "Privilege"
  ],
  "Renault|Twingo|2nd gen (CN/GN)": [
    "Authentique",
    "Expression",
    "Dynamique",
    "GT",
    "Initiale",
    "Renaultsport 133"
  ],
  "Renault|Koleos|1st gen (HY)": [
    "Expression",
    "Dynamique",
    "Privilege"
  ],
  "Renault|Laguna|3rd gen (BT/KT/DT)": [
    "Expression",
    "Dynamique",
    "Privilege",
    "GT",
    "Initiale"
  ],
  "Renault|Megane|3rd gen (BZ/KZ/DZ/LZ)": [
    "Expression",
    "Dynamique",
    "Privilege",
    "GT",
    "Renaultsport"
  ],
  "Renault|Scenic|3rd gen (JZ)": [
    "Expression",
    "Dynamique",
    "Privilege"
  ],
  "Renault|Fluence|1st gen (L38)": [
    "Authentique",
    "Expression",
    "Dynamique",
    "Privilege"
  ],
  "Renault|Symbol|2nd gen (LU)": [
    "Authentique",
    "Expression",
    "Privilege"
  ],
  "Renault|Latitude|1st gen (L70)": [
    "Expression",
    "Dynamique",
    "Privilege",
    "Initiale"
  ],
  "Renault|Clio|3rd gen (BR/CR/KR)": [
    "Extreme",
    "Authentique",
    "Expression",
    "Dynamique",
    "Dynamique S",
    "GT",
    "Privilege",
    "Initiale",
    "Renaultsport 197",
    "Renaultsport 200"
  ],
  "Renault|Clio|4th gen (BH/KH)": [
    "Authentique",
    "Expression",
    "Dynamique",
    "Life",
    "Zen",
    "Intens",
    "GT",
    "GT-Line",
    "Renaultsport"
  ],
  "Renault|Captur|1st gen (J87/H5)": [
    "Expression",
    "Expression+",
    "Dynamique MediaNav",
    "Dynamique S MediaNav",
    "Signature"
  ],
  "Renault|Kangoo|2nd gen (KW/FW)": [
    "Expression",
    "Dynamique",
    "Privilege"
  ],
  "Renault|Trafic|3rd gen (FG/JG/EG)": [
    "Start",
    "Advance",
    "Extra",
    "Extra Sport"
  ],
  "Renault|Master|3rd gen (FV/JV/EV/HV/UV)": [
    "Start",
    "Advance",
    "Extra"
  ],
  "Renault|Twingo|3rd gen (BC)": [
    "Expression",
    "Play",
    "Dynamique",
    "Dynamique S",
    "GT"
  ],
  "Renault|Kadjar|1st gen (HA/HL)": [
    "Life",
    "Zen",
    "Intens",
    "Black Edition"
  ],
  "Renault|Talisman|1st gen (KP/LP)": [
    "Life",
    "Zen",
    "Business",
    "Intens",
    "Initiale Paris"
  ],
  "Renault|Megane|4th gen (BFB/KFB/LFB)": [
    "Life",
    "Zen",
    "Intens",
    "GT",
    "GT-Line",
    "R.S. Line",
    "Renaultsport"
  ],
  "Renault|Scenic|4th gen (JFA)": [
    "Life",
    "Zen",
    "Intens",
    "Initiale Paris"
  ],
  "Renault|Espace|5th gen (JR)": [
    "Life",
    "Zen",
    "Intens",
    "Initiale Paris"
  ],
  "Renault|Koleos|2nd gen (HC)": [
    "Zen",
    "Intens",
    "Initiale Paris"
  ],
  "Renault|Arkana|1st gen (LCM)": [
    "Zen",
    "Intens",
    "R.S. Line",
    "Evolution",
    "Techno",
    "Esprit Alpine"
  ],
  "Renault|Clio|5th gen (BF)": [
    "Life",
    "Zen",
    "Intens",
    "R.S. Line",
    "Evolution",
    "Techno",
    "Esprit Alpine"
  ],
  "Renault|Captur|2nd gen (JB/JE)": [
    "Life",
    "Zen",
    "Intens",
    "R.S. Line",
    "Evolution",
    "Techno",
    "Esprit Alpine"
  ],
  "Renault|Alaskan|1st gen (U60)": [
    "Life",
    "Zen",
    "Intens"
  ],
  "Renault|Symbol|3rd gen (L52)": [
    "Life",
    "Zen",
    "Intens"
  ],
  "Renault|Kwid|1st gen (BW)": [
    "RXE",
    "RXL",
    "RXT",
    "Climber"
  ],
  "Renault|Austral|1st gen (HHN)": [
    "Equilibre",
    "Techno",
    "Iconic",
    "Techno Esprit Alpine",
    "Iconic Esprit Alpine"
  ],
  "Renault|Rafale|1st gen (DHN)": [
    "Techno",
    "Esprit Alpine",
    "Atelier Alpine"
  ],
  "Renault|Symbioz|1st gen": [
    "Evolution",
    "Techno",
    "Iconic",
    "Esprit Alpine"
  ],
  "Renault|Espace|6th gen": [
    "Techno",
    "Iconic",
    "Esprit Alpine"
  ],
  "Renault|Kangoo|3rd gen": [
    "Start",
    "Advance",
    "Extra",
    "Techno",
    "Iconic"
  ],
  "Renault|Master|4th gen": [
    "Advance",
    "Extra"
  ],
  "Renault|Grand Koleos|1st gen": [
    "Techno",
    "Iconic",
    "Esprit Alpine"
  ],
  "Renault|Clio|6th gen": [
    "Evolution",
    "Techno",
    "Esprit Alpine"
  ],
  "Renault|Triber|1st gen": [
    "RXE",
    "RXL",
    "RXT",
    "RXZ"
  ],
  "Renault|Kiger|1st gen": [
    "RXE",
    "RXL",
    "RXT",
    "RXZ"
  ],
  "Renault|Kardian|1st gen": [
    "Evolution",
    "Techno",
    "Premiere Edition"
  ]
};
