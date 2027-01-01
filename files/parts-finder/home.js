/* Interchange — home page: the 3-step finder (redesign 2026-12-03).
   Layout only. Reads the existing *-data.js files; changes none of them.
   Step 1 your car -> Step 2 the part -> Step 3 every donor car. */
(function () {
  "use strict";

  var VEHICLES = [].concat(
    window.HONDA_VEHICLES || [],
    window.TOYOTA_VEHICLES || [],
    window.VW_VEHICLES || [],
    window.HYUNDAI_VEHICLES || [],
    window.GM_VEHICLES || [],
    window.STELLANTIS_VEHICLES || [],
    window.FORD_VEHICLES || [],
    window.BYD_SAIC_GEELY_VEHICLES || [],
    window.PONTIAC_VEHICLES || [],
    window.SATURN_VEHICLES || [],
    window.MERCURY_VEHICLES || [],
    window.OLDSMOBILE_VEHICLES || [],
    window.VAUXHALL_VEHICLES || [],
    window.NISSAN_VEHICLES || [],
    window.INFINITI_VEHICLES || [],
    window.MAZDA_VEHICLES || [],
    window.SUBARU_VEHICLES || [],
    window.MITSUBISHI_VEHICLES || [],
    window.SUZUKI_VEHICLES || [],
    window.RENAULT_VEHICLES || [],
    window.DACIA_VEHICLES || [],
    window.VOLVO_VEHICLES || [],
    window.BMW_VEHICLES || [],
    window.MINI_VEHICLES || [],
    window.LAND_ROVER_VEHICLES || [],
    window.JAGUAR_VEHICLES || [],
    window.MERCEDES_BENZ_VEHICLES || [],
    window.ISUZU_VEHICLES || [],
    window.SAAB_VEHICLES || []
  );
  VEHICLES.forEach(function (v, i) { v._i = i; });

  /* ---------- model -> family parts page (map carried over from the old home page) ---------- */
  var PAGES = {
    /* Honda / Acura */
    "Accord": "accord-tsx-tl",
    "Ascot": "accord-tsx-tl",
    "Ascot Innova": "accord-tsx-tl",
    "Avancier": "accord-tsx-tl",
    "CL": "accord-tsx-tl",
    "EL": "civic-integra-parts",
    "Inspire": "accord-tsx-tl",
    "Inspire / Saber": "accord-tsx-tl",
    "Inspire / Vigor": "accord-tsx-tl",
    "Legend": "accord-tsx-tl",
    "Prelude": "accord-tsx-tl",
    "RLX": "accord-tsx-tl",
    "Rafaga": "accord-tsx-tl",
    "TL": "accord-tsx-tl",
    "TLX": "accord-tsx-tl",
    "TSX": "accord-tsx-tl",
    "Torneo": "accord-tsx-tl",
    "Vigor": "accord-tsx-tl",

    "Civic": "civic-integra-parts",
    "CR-X": "civic-integra-parts",
    "CR-X del Sol": "civic-integra-parts",
    "CR-Z": "civic-integra-parts",
    "Integra": "civic-integra-parts",
    "CSX": "civic-integra-parts",
    "ILX": "civic-integra-parts",
    "Insight": "civic-integra-parts",
    "Domani": "civic-integra-parts",
    "Concerto": "civic-integra-parts",
    "Orthia": "civic-integra-parts",
    "Partner (EY)": "civic-integra-parts",
    "Partner (GJ)": "civic-integra-parts",
    "Stream": "civic-integra-parts",
    "Clarity Plug-in Hybrid": "civic-integra-parts",

    "CR-V": "crv-hrv-element",
    "HR-V / Vezel": "crv-hrv-element",
    "WR-V": "crv-hrv-element",
    "WR-V (Japan)": "crv-hrv-element",
    "Element": "crv-hrv-element",
    "Crossroad": "crv-hrv-element",
    "Elevate": "crv-hrv-element",
    "BR-V": "crv-hrv-element",
    "CDX": "crv-hrv-element",

    "Fit / Jazz": "fit-jazz",
    "Fit Shuttle / Shuttle": "fit-jazz",
    "City": "fit-jazz",
    "Freed": "fit-jazz",
    "Airwave": "fit-jazz",
    "Mobilio": "fit-jazz",
    "Mobilio Spike": "fit-jazz",
    "Amaze": "fit-jazz",
    "Brio": "fit-jazz",
    "Logo": "fit-jazz",
    "Z": "fit-jazz",

    "Pilot": "pilot-mdx-odyssey",
    "MDX": "pilot-mdx-odyssey",
    "Odyssey North America": "pilot-mdx-odyssey",
    "Odyssey International": "pilot-mdx-odyssey",
    "Passport": "pilot-mdx-odyssey",
    "Ridgeline": "pilot-mdx-odyssey",
    "RDX": "pilot-mdx-odyssey",
    "ADX": "pilot-mdx-odyssey",
    "RL": "pilot-mdx-odyssey",
    "SLX": "pilot-mdx-odyssey",
    "Stepwgn": "pilot-mdx-odyssey",
    "ZDX": "pilot-mdx-odyssey",

    "S2000": "s2000-nsx",
    "NSX": "s2000-nsx",

    "Beat": "kei",
    "Acty": "kei",
    "Capa": "kei",
    "Life": "kei",
    "Life (China)": "kei",
    "N-Box": "kei",
    "N-One": "kei",
    "N-WGN": "kei",
    "N-Van": "kei",
    "Today": "kei",
    "S-MX": "kei",
    "N600": "kei",
    "Z600": "kei",

    /* Toyota */
    "86": "toyota-cars",
    "Agya / Wigo": "toyota-cars",
    "Allion": "toyota-cars",
    "Altezza": "toyota-cars",
    "Aqua": "toyota-cars",
    "Aristo": "toyota-cars",
    "Aurion": "toyota-cars",
    "Auris": "toyota-cars",
    "Avalon": "toyota-cars",
    "Avensis": "toyota-cars",
    "Caldina": "toyota-cars",
    "Camry": "toyota-cars",
    "Carina": "toyota-cars",
    "Celica": "toyota-cars",
    "Celsior": "toyota-cars",
    "Century": "toyota-cars",
    "Chaser": "toyota-cars",
    "Copen": "toyota-cars",
    "Corolla": "toyota-cars",
    "Cressida": "toyota-cars",
    "Corona": "toyota-cars",
    "Cresta": "toyota-cars",
    "Crown": "toyota-cars",
    "Curren": "toyota-cars",
    "Cynos / Paseo": "toyota-cars",
    "Etios": "toyota-cars",
    "GR Corolla": "toyota-cars",
    "GR86": "toyota-cars",
    "Glanza": "toyota-cars",
    "MR2": "toyota-cars",
    "Mark II": "toyota-cars",
    "Mark X": "toyota-cars",
    "Mark X ZiO": "toyota-cars",
    "Matrix": "toyota-cars",
    "Solara": "toyota-cars",
    "Prius c": "toyota-cars",
    "Prius v": "toyota-cars",
    "Passo": "toyota-cars",
    "Pixis Epoch": "toyota-cars",
    "Pixis Joy": "toyota-cars",
    "Pixis Mega": "toyota-cars",
    "Pixis Space": "toyota-cars",
    "Porte": "toyota-cars",
    "Premio": "toyota-cars",
    "Prius": "toyota-cars",
    "Prius Prime": "toyota-cars",
    "Ractis": "toyota-cars",
    "Raum": "toyota-cars",
    "Scion FR-S": "toyota-cars",
    "Scion iA": "toyota-cars",
    "Scion iM": "toyota-cars",
    "Scion iQ": "toyota-cars",
    "Scion tC": "toyota-cars",
    "Scion xB": "toyota-cars",
    "Scion xD": "toyota-cars",
    "Sera": "toyota-cars",
    "Soarer": "toyota-cars",
    "Soluna": "toyota-cars",
    "Sprinter Carib": "toyota-cars",
    "Spade": "toyota-cars",
    "Starlet": "toyota-cars",
    "Supra": "toyota-cars",
    "Tank / Roomy": "toyota-cars",
    "Tercel": "toyota-cars",
    "Vios": "toyota-cars",
    "Yaris": "toyota-cars",
    "bB": "toyota-cars",

    "4Runner / Hilux Surf": "toyota-suvs",
    "C-HR": "toyota-suvs",
    "Century SUV": "toyota-suvs",
    "Corolla Cross": "toyota-suvs",
    "Crown Signia": "toyota-suvs",
    "FJ Cruiser": "toyota-suvs",
    "Fortuner / SW4": "toyota-suvs",
    "Grand Highlander": "toyota-suvs",
    "Harrier / Venza": "toyota-suvs",
    "Highlander / Kluger": "toyota-suvs",
    "Land Cruiser 40": "toyota-suvs",
    "Land Cruiser 60": "toyota-suvs",
    "Land Cruiser 100": "toyota-suvs",
    "Land Cruiser 200": "toyota-suvs",
    "Land Cruiser 300": "toyota-suvs",
    "Land Cruiser 70": "toyota-suvs",
    "Land Cruiser 80": "toyota-suvs",
    "Land Cruiser Prado 120": "toyota-suvs",
    "Land Cruiser Prado 150": "toyota-suvs",
    "Land Cruiser Prado 250": "toyota-suvs",
    "Land Cruiser Prado 70": "toyota-suvs",
    "Land Cruiser Prado 90": "toyota-suvs",
    "RAV4": "toyota-suvs",
    "Raize": "toyota-suvs",
    "Rush": "toyota-suvs",
    "Sequoia": "toyota-suvs",
    "Urban Cruiser": "toyota-suvs",
    "Venza": "toyota-suvs",
    "Yaris Cross": "toyota-suvs",

    "Alphard / Vellfire": "toyota-trucks-vans",
    "Avanza": "toyota-trucks-vans",
    "Coaster": "toyota-trucks-vans",
    "Dyna": "toyota-trucks-vans",
    "Hiace": "toyota-trucks-vans",
    "Hilux": "toyota-trucks-vans",
    "Innova / Kijang Innova": "toyota-trucks-vans",
    "Isis": "toyota-trucks-vans",
    "Kijang": "toyota-trucks-vans",
    "LiteAce / TownAce": "toyota-trucks-vans",
    "Van": "toyota-trucks-vans",
    "Noah / Voxy / Esquire": "toyota-trucks-vans",
    "Pixis Truck": "toyota-trucks-vans",
    "Pixis Van": "toyota-trucks-vans",
    "Previa / Estima / Tarago": "toyota-trucks-vans",
    "Probox / Succeed": "toyota-trucks-vans",
    "Sienna": "toyota-trucks-vans",
    "Sienta": "toyota-trucks-vans",
    "Tacoma": "toyota-trucks-vans",
    "ToyoAce": "toyota-trucks-vans",
    "Tundra": "toyota-trucks-vans",
    "Veloz": "toyota-trucks-vans",
    "Wish": "toyota-trucks-vans",

    /* Lexus */
    "CT": "lexus",
    "ES": "lexus",
    "GS": "lexus",
    "GX": "lexus",
    "HS": "lexus",
    "IS": "lexus",
    "LBX": "lexus",
    "LC": "lexus",
    "LFA": "lexus",
    "LM": "lexus",
    "LS": "lexus",
    "LX": "lexus",
    "NX": "lexus",
    "RC": "lexus",
    "RX": "lexus",
    "SC": "lexus",
    "TX": "lexus",
    "UX": "lexus",

    /* Volkswagen Group */
    "Polo": "vw-parts",
    "Golf": "vw-parts",
    "Jetta / Bora / Vento / Sagitar": "vw-parts",
    "Passat": "vw-parts",
    "Beetle": "vw-parts",
    "Scirocco": "vw-parts",
    "Tiguan": "vw-parts",
    "Touareg": "vw-parts",
    "T-Roc": "vw-parts",
    "T-Cross": "vw-parts",
    "Taigo": "vw-parts",
    "Atlas / Teramont": "vw-parts",
    "Taos": "vw-parts",
    "Arteon / CC": "vw-parts",
    "Touran": "vw-parts",
    "Sharan": "vw-parts",
    "Amarok": "vw-parts",
    "Transporter": "vw-parts",
    "Caddy": "vw-parts",
    "up!": "vw-parts",

    "A1": "audi-parts",
    "A3": "audi-parts",
    "A4": "audi-parts",
    "A5": "audi-parts",
    "A6": "audi-parts",
    "A7": "audi-parts",
    "A8": "audi-parts",
    "Q2": "audi-parts",
    "Q3": "audi-parts",
    "Q5": "audi-parts",
    "Q7": "audi-parts",
    "Q8": "audi-parts",
    "TT": "audi-parts",

    "Fabia": "skoda-seat-cupra-parts",
    "Octavia": "skoda-seat-cupra-parts",
    "Superb": "skoda-seat-cupra-parts",
    "Rapid": "skoda-seat-cupra-parts",
    "Scala": "skoda-seat-cupra-parts",
    "Kamiq": "skoda-seat-cupra-parts",
    "Karoq": "skoda-seat-cupra-parts",
    "Kodiaq": "skoda-seat-cupra-parts",
    "Yeti": "skoda-seat-cupra-parts",
    "Roomster": "skoda-seat-cupra-parts",
    "Ibiza": "skoda-seat-cupra-parts",
    "Leon": "skoda-seat-cupra-parts",
    "Toledo": "skoda-seat-cupra-parts",
    "Cordoba": "skoda-seat-cupra-parts",
    "Altea": "skoda-seat-cupra-parts",
    "Ateca": "skoda-seat-cupra-parts",
    "Arona": "skoda-seat-cupra-parts",
    "Tarraco": "skoda-seat-cupra-parts",
    "Alhambra": "skoda-seat-cupra-parts",
    "Formentor": "skoda-seat-cupra-parts",
    "Terramar": "skoda-seat-cupra-parts",

    "911": "porsche-parts",
    "Boxster / Cayman": "porsche-parts",
    "Cayenne": "porsche-parts",
    "Macan": "porsche-parts",
    "Panamera": "porsche-parts"
  };

  /* One parts page per make, where a make's whole range lives on a single page.
     Honda, Acura and Toyota span several pages, so they stay on the model map above. */
  var MAKE_PAGES = {
    "Volkswagen": "vw-parts",
    "Audi": "audi-parts",
    "Skoda": "skoda-seat-cupra-parts",
    "SEAT": "skoda-seat-cupra-parts",
    "Cupra": "skoda-seat-cupra-parts",
    "Porsche": "porsche-parts",
    "Hyundai": "hyundai-parts",
    "Kia": "hyundai-parts",
    "Genesis": "genesis-parts",
    "Chevrolet": "chevrolet-parts",
    "Buick": "buick-gmc-cadillac-parts",
    "GMC": "buick-gmc-cadillac-parts",
    "Cadillac": "buick-gmc-cadillac-parts",
    "Pontiac": "pontiac-saturn-oldsmobile-parts",
    "Saturn": "pontiac-saturn-oldsmobile-parts",
    "Oldsmobile": "pontiac-saturn-oldsmobile-parts",
    "Jeep": "jeep-ram-parts",
    "Ram": "jeep-ram-parts",
    "AMC": "jeep-ram-parts",
    "Dodge": "dodge-chrysler-parts",
    "Chrysler": "dodge-chrysler-parts",
    "Plymouth": "dodge-chrysler-parts",
    "Peugeot": "peugeot-citroen-ds-lancia-parts",
    "Citroen": "peugeot-citroen-ds-lancia-parts",
    "DS": "peugeot-citroen-ds-lancia-parts",
    "Lancia": "peugeot-citroen-ds-lancia-parts",
    "Talbot": "peugeot-citroen-ds-lancia-parts",
    "Simca": "peugeot-citroen-ds-lancia-parts",
    "Fiat": "fiat-alfa-maserati-parts",
    "Alfa Romeo": "fiat-alfa-maserati-parts",
    "Maserati": "fiat-alfa-maserati-parts",
    "Opel": "opel-vauxhall-parts",
    "Vauxhall": "opel-vauxhall-parts",
    "Ford": "ford-parts",
    "Lincoln": "lincoln-parts",
    "Mercury": "mercury-parts",
    "BYD": "byd-saic-geely-parts",
    "MG": "byd-saic-geely-parts",
    "Roewe": "byd-saic-geely-parts",
    "Geely": "byd-saic-geely-parts",
    "Lynk & Co": "byd-saic-geely-parts",
    "Nissan": "nissan-parts",
    "Datsun": "nissan-parts",
    "Infiniti": "infiniti-parts",
    "Mazda": "mazda-parts",
    "Subaru": "subaru-parts",
    "Mitsubishi": "mitsubishi-parts",
    "Suzuki": "suzuki-parts",
    "Renault": "renault-parts",
    "Dacia": "dacia-parts",
    "Volvo": "volvo-parts",
    "Lexus": "lexus",
    "BMW": "bmw-parts",
    "MINI": "mini-parts",
    "Land Rover": "land-rover-parts",
    "Jaguar": "jaguar-parts",
    "Mercedes-Benz": "mercedes-benz-parts",
    "Isuzu": "isuzu-parts",
    "Saab": "saab-parts"
  };

  var PAGE_GROUP = {
    "civic-integra-parts": "civic",
    "civic-integra-brakes": "civic",
    "civic-integra-body": "civic",
    "accord-tsx-tl": "accord",
    "pilot-mdx-odyssey": "pilot",
    "crv-hrv-element": "crv",
    "fit-jazz": "fit",
    "s2000-nsx": "s2000",
    "kei": "kei",
    "toyota-cars": "toyota-cars",
    "toyota-suvs": "toyota-suvs",
    "toyota-trucks-vans": "toyota-trucks",
    "lexus": "lexus",
    "vw-parts": "vw",
    "audi-parts": "audi",
    "skoda-seat-cupra-parts": "skoda",
    "porsche-parts": "porsche",
    "hyundai-parts": "hyundai",
    "genesis-parts": "genesis",
    "byd-saic-geely-parts": "bydsaic",
    "chevrolet-parts": "chevrolet",
    "buick-gmc-cadillac-parts": "buickgmc",
    "pontiac-saturn-oldsmobile-parts": "pontiac",
    "nissan-parts": "nissan",
    "infiniti-parts": "infiniti",
    "mazda-parts": "mazda",
    "subaru-parts": "subaru",
    "mitsubishi-parts": "mitsubishi",
    "jeep-ram-parts": "jeepram",
    "dodge-chrysler-parts": "dodgechrysler",
    "peugeot-citroen-ds-lancia-parts": "psa",
    "fiat-alfa-maserati-parts": "fiatalfa",
    "opel-vauxhall-parts": "opelvauxhall",
    "ford-parts": "ford",
    "lincoln-parts": "lincoln",
    "mercury-parts": "mercury",
    "suzuki-parts": "suzuki",
    "renault-parts": "renault",
    "dacia-parts": "dacia",
    "volvo-parts": "volvo",
    "bmw-parts": "bmw",
    "mini-parts": "mini",
    "land-rover-parts": "landrover",
    "jaguar-parts": "jaguar",
    "mercedes-benz-parts": "mercedesbenz",
    "isuzu-parts": "isuzu",
    "saab-parts": "saab"
  };

  /* Each group lists the data files the finder needs and the array each one declares.
     A Civic-family car needs its parts, brakes and body files, so all three are listed. */
  var GROUPS = {
    civic: { label: "Civic / Integra", page: "civic-integra-parts", files: [
      ["parts-data.js?v=20270101src1", "HONDA_CIVIC_INTEGRA_PARTS"],
      ["brakes-data.js?v=20270101src1", "HONDA_CIVIC_INTEGRA_BRAKES_SUSPENSION"],
      ["remaining-data.js?v=20270101src1", "HONDA_CIVIC_INTEGRA_REMAINING_PARTS"]
    ] },
    accord: { label: "Accord / TSX / TL", page: "accord-tsx-tl", files: [["accord-data.js?v=20270101src1", "HONDA_ACCORD_TSX_TL_PARTS"], ["accord-data-2.js?v=20270101src1", "HONDA_ACCORD_TSX_TL_PARTS_2"]] },
    pilot: { label: "Pilot / MDX / Odyssey", page: "pilot-mdx-odyssey", files: [["pilot-data.js?v=20270101src1", "HONDA_PILOT_MDX_ODYSSEY_PARTS"]] },
    crv: { label: "CR-V / HR-V / Element", page: "crv-hrv-element", files: [["crv-data.js?v=20270101src1", "HONDA_CRV_HRV_ELEMENT_PARTS"]] },
    fit: { label: "Fit / Jazz", page: "fit-jazz", files: [["fit-data.js?v=20270101src1", "HONDA_FIT_JAZZ_PARTS"]] },
    s2000: { label: "S2000 / NSX", page: "s2000-nsx", files: [["s2000-data.js?v=20270101src1", "HONDA_S2000_NSX_PARTS"]] },
    kei: { label: "Kei cars", page: "kei", files: [["kei-data.js?v=20270101src1", "HONDA_KEI_PARTS"]] },
    "toyota-cars": { label: "Toyota cars", page: "toyota-cars", files: [["toyota-cars-data.js?v=20270101src1", "TOYOTA_CARS_PARTS"], ["toyota-cars-data-2.js?v=20270101src1", "TOYOTA_CARS_PARTS_2"]] },
    "toyota-suvs": { label: "Toyota SUVs", page: "toyota-suvs", files: [["toyota-suvs-data.js?v=20270101src1", "TOYOTA_SUVS_PARTS"]] },
    "toyota-trucks": { label: "Toyota trucks & vans", page: "toyota-trucks-vans", files: [["toyota-trucks-vans-data.js?v=20270101src1", "TOYOTA_TRUCKS_VANS_PARTS"]] },
    lexus: { label: "Lexus", page: "lexus", files: [["lexus-data.js?v=20270101src1", "LEXUS_PARTS"]] },
    vw: { label: "Volkswagen", page: "vw-parts", files: [["vw-parts-data.js?v=20270101src1", "VW_PARTS"], ["vw-parts-data-2.js?v=20270101src1", "VW_PARTS_2"]] },
    audi: { label: "Audi", page: "audi-parts", files: [["audi-parts-data.js?v=20270101src1", "AUDI_PARTS"]] },
    skoda: { label: "Škoda / SEAT / Cupra", page: "skoda-seat-cupra-parts", files: [["skoda-seat-cupra-parts-data.js?v=20270101src1", "SKODA_SEAT_CUPRA_PARTS"], ["skoda-seat-cupra-parts-data-2.js?v=20270101src1", "SKODA_SEAT_CUPRA_PARTS_2"]] },
    porsche: { label: "Porsche", page: "porsche-parts", files: [["porsche-parts-data.js?v=20270101src1", "PORSCHE_PARTS"]] },
    hyundai: { label: "Hyundai / Kia", page: "hyundai-parts", files: [["hyundai-parts-data.js?v=20270101src1", "HYUNDAI_PARTS"], ["hyundai-parts-data-2.js?v=20270101src1", "HYUNDAI_PARTS_2"]] },
    genesis: { label: "Genesis", page: "genesis-parts", files: [["genesis-parts-data.js?v=20270101src1", "GENESIS_PARTS"]] },
    bydsaic: { label: "BYD / MG / Roewe / Geely / Lynk & Co", page: "byd-saic-geely-parts", files: [["byd-saic-geely-parts-data.js?v=20270101src1", "BYD_SAIC_GEELY_PARTS"]] },
    chevrolet: { label: "Chevrolet", page: "chevrolet-parts", files: [["chevrolet-parts-data.js?v=20270101src1", "CHEVROLET_PARTS"], ["chevrolet-parts-data-2.js?v=20270101src1", "CHEVROLET_PARTS_2"], ["chevrolet-parts-data-3.js?v=20270101src1", "CHEVROLET_PARTS_3"], ["chevrolet-parts-data-4.js?v=20270101src1", "CHEVROLET_PARTS_4"]] },
    buickgmc: { label: "Buick / GMC / Cadillac", page: "buick-gmc-cadillac-parts", files: [["buick-gmc-cadillac-parts-data.js?v=20270101src1", "BUICK_GMC_CADILLAC_PARTS"], ["buick-gmc-cadillac-parts-data-2.js?v=20270101src1", "BUICK_GMC_CADILLAC_PARTS_2"], ["buick-gmc-cadillac-parts-data-3.js?v=20270101src1", "BUICK_GMC_CADILLAC_PARTS_3"]] },
    pontiac: { label: "Pontiac / Saturn / Oldsmobile", page: "pontiac-saturn-oldsmobile-parts", files: [["pontiac-saturn-oldsmobile-parts-data.js?v=20270101src1", "PONTIAC_SATURN_OLDSMOBILE_PARTS"], ["pontiac-saturn-oldsmobile-parts-data-2.js?v=20270101src1", "PONTIAC_SATURN_OLDSMOBILE_PARTS_2"]] },
    nissan: { label: "Nissan", page: "nissan-parts", files: [["nissan-parts-data.js?v=20270101src1", "NISSAN_PARTS"]] },
    infiniti: { label: "Infiniti", page: "infiniti-parts", files: [["infiniti-parts-data.js?v=20270101src1", "INFINITI_PARTS"]] },
    mazda: { label: "Mazda", page: "mazda-parts", files: [["mazda-parts-data.js?v=20270101src1", "MAZDA_PARTS"]] },
    subaru: { label: "Subaru", page: "subaru-parts", files: [["subaru-parts-data.js?v=20270101src1", "SUBARU_PARTS"]] },
    mitsubishi: { label: "Mitsubishi", page: "mitsubishi-parts", files: [["mitsubishi-parts-data.js?v=20270101src1", "MITSUBISHI_PARTS"]] },
    jeepram: { label: "Jeep / Ram", page: "jeep-ram-parts", files: [["jeep-ram-parts-data.js?v=20270101src1", "JEEP_RAM_PARTS"]] },
    dodgechrysler: { label: "Dodge / Chrysler", page: "dodge-chrysler-parts", files: [["dodge-chrysler-parts-data.js?v=20270101src1", "DODGE_CHRYSLER_PARTS"]] },
    psa: { label: "Peugeot / Citroën / DS / Lancia / Talbot / Simca", page: "peugeot-citroen-ds-lancia-parts", files: [["peugeot-citroen-ds-lancia-parts-data.js?v=20270101src1", "PEUGEOT_CITROEN_DS_LANCIA_PARTS"]] },
    fiatalfa: { label: "Fiat / Alfa Romeo / Maserati", page: "fiat-alfa-maserati-parts", files: [["fiat-alfa-maserati-parts-data.js?v=20270101src1", "FIAT_ALFA_MASERATI_PARTS"]] },
    opelvauxhall: { label: "Opel / Vauxhall", page: "opel-vauxhall-parts", files: [["opel-vauxhall-parts-data.js?v=20270101src1", "OPEL_VAUXHALL_PARTS"]] },
    ford: { label: "Ford", page: "ford-parts", files: [["ford-parts-data.js?v=20270101src1", "FORD_PARTS"], ["ford-parts-data-2.js?v=20270101src1", "FORD_PARTS_2"], ["ford-parts-data-3.js?v=20270101src1", "FORD_PARTS_3"], ["ford-parts-data-4.js?v=20270101src1", "FORD_PARTS_4"]] },
    lincoln: { label: "Lincoln", page: "lincoln-parts", files: [["lincoln-parts-data.js?v=20270101src1", "LINCOLN_PARTS"]] },
    mercury: { label: "Mercury", page: "mercury-parts", files: [["mercury-parts-data.js?v=20270101src1", "MERCURY_PARTS"]] },
    suzuki: { label: "Suzuki", page: "suzuki-parts", files: [["suzuki-parts-data.js?v=20270101src1", "SUZUKI_PARTS"]] },
    renault: { label: "Renault", page: "renault-parts", files: [["renault-parts-data.js?v=20270101src1", "RENAULT_PARTS"]] },
    dacia: { label: "Dacia", page: "dacia-parts", files: [["dacia-parts-data.js?v=20270101src1", "DACIA_PARTS"]] },
    volvo: { label: "Volvo", page: "volvo-parts", files: [["volvo-parts-data.js?v=20270101src1", "VOLVO_PARTS"]] },
    bmw: { label: "BMW", page: "bmw-parts", files: [["bmw-parts-data.js?v=20270101src1", "BMW_PARTS"]] },
    mini: { label: "MINI", page: "mini-parts", files: [["mini-parts-data.js?v=20270101src1", "MINI_PARTS"]] },
    landrover: { label: "Land Rover", page: "land-rover-parts", files: [["land-rover-parts-data.js?v=20270101src1", "LAND_ROVER_PARTS"]] },
    jaguar: { label: "Jaguar", page: "jaguar-parts", files: [["jaguar-parts-data.js?v=20270101src1", "JAGUAR_PARTS"]] },
    mercedesbenz: { label: "Mercedes-Benz", page: "mercedes-benz-parts", files: [["mercedes-benz-parts-data.js?v=20270101src1", "MERCEDES_BENZ_PARTS"]] },
    isuzu: { label: "Isuzu", page: "isuzu-parts", files: [["isuzu-parts-data.js?v=20270101src1", "ISUZU_PARTS"]] },
    saab: { label: "Saab", page: "saab-parts", files: [["saab-parts-data.js?v=20270101src1", "SAAB_PARTS"]] },
    /* Reverse lookup / part-number search only: Lighting and Audio entries
       live in lighting-audio-data.js, which loadGroup appends to every
       group, so this group loads that file alone and each entry is found
       exactly once. No car maps to it as its own group. */
    lighting: { label: "Lighting / Audio", page: "finder", files: [] }
  };

  var MAIN_CATS = [
    { id: "Brake", label: "Brakes", icon: '<circle cx="17" cy="17" r="9"/><circle cx="17" cy="17" r="3.5"/><path d="M17 8v3M17 23v3M8 17h3M23 17h3"/>' },
    { id: "Wheels", label: "Wheels & Hubs", icon: '<circle cx="17" cy="17" r="10"/><circle cx="17" cy="17" r="2.6"/><path d="M17 9.5v5M10.5 21l4-2.5M23.5 21l-4-2.5"/>' },
    { id: "Suspension", label: "Suspension", icon: '<path d="M10 4v4M24 4v4M10 26v4M24 26v4M10 8c6 3 8-3 14 0M10 14c6 3 8-3 14 0M10 20c6 3 8-3 14 0M10 26c6-3 8 3 14 0"/>' },
    { id: "Engine", label: "Engine", icon: '<path d="M12 12V7h6v5M7 12h20v12H7zM12 18h10M7 18H4M27 15h3"/>' }
  ];

  var OTHER_CATS = { Transmission: "Transmission", Body: "Body", Interior: "Interior", Electrical: "Electrical", Cooling: "Cooling", Exhaust: "Exhaust", Lighting: "Lighting", Audio: "Audio" };

  /* Every make with cars in the data, plus the ones still to come.
     A make is live in the picker as soon as its vehicle file is loaded; the
     makes without a parts slice yet say so plainly in step 3. */
  var ALL_MAKES = [
    { name: "Acura" },
    { name: "Alfa Romeo", group: "Stellantis" },
    { name: "AMC", group: "AMC" },
    { name: "Audi", group: "VW Group" },
    { name: "BMW", group: "BMW Group" },
    { name: "Buick", group: "GM" },
    { name: "BYD", group: "BYD" },
    { name: "Cadillac", group: "GM" },
    { name: "Chevrolet", group: "GM" },
    { name: "Chrysler", group: "Stellantis" },
    { name: "Citroen", label: "Citroën", group: "Stellantis" },
    { name: "Cupra", group: "VW Group" },
    { name: "Dacia", group: "Renault Group" },
    { name: "Datsun", group: "Nissan" },
    { name: "Dodge", group: "Stellantis" },
    { name: "DS", group: "Stellantis" },
    { name: "Fiat", group: "Stellantis" },
    { name: "Ford", group: "Ford Motor Co." },
    { name: "Geely", group: "Geely Group" },
    { name: "Genesis", group: "Hyundai–Kia" },
    { name: "GMC", group: "GM" },
    { name: "Honda" },
    { name: "Hyundai", group: "Hyundai–Kia" },
    { name: "Infiniti", group: "Nissan" },
    { name: "Isuzu", group: "Isuzu" },
    { name: "Jaguar", group: "Jaguar Land Rover" },
    { name: "Jeep", group: "Stellantis" },
    { name: "Kia", group: "Hyundai–Kia" },
    { name: "Lancia", group: "Stellantis" },
    { name: "Land Rover", group: "Jaguar Land Rover" },
    { name: "Lexus" },
    { name: "Lincoln", group: "Ford Motor Co." },
    { name: "Lynk & Co", group: "Geely Group" },
    { name: "Maserati", group: "Stellantis" },
    { name: "Mazda", group: "Mazda" },
    { name: "Mercedes-Benz", group: "Mercedes-Benz Group" },
    { name: "Mercury", group: "Ford Motor Co." },
    { name: "MG", group: "SAIC" },
    { name: "MINI", group: "BMW Group" },
    { name: "Mitsubishi", group: "Mitsubishi" },
    { name: "Nissan", group: "Nissan" },
    { name: "Oldsmobile", group: "GM" },
    { name: "Opel", group: "Stellantis" },
    { name: "Peugeot", group: "Stellantis" },
    { name: "Plymouth", group: "Stellantis" },
    { name: "Pontiac", group: "GM" },
    { name: "Porsche", group: "VW Group" },
    { name: "Ram", group: "Stellantis" },
    { name: "Renault", group: "Renault Group" },
    { name: "Roewe", group: "SAIC" },
    { name: "Saab", group: "Saab" },
    { name: "Saturn", group: "GM" },
    { name: "SEAT", group: "VW Group" },
    { name: "Simca", group: "Stellantis" },
    { name: "Skoda", label: "Škoda", group: "VW Group" },
    { name: "Subaru", group: "Subaru" },
    { name: "Suzuki", group: "Suzuki" },
    { name: "Talbot", group: "Stellantis" },
    { name: "Toyota" },
    { name: "Vauxhall", group: "Stellantis" },
    { name: "Volkswagen", group: "VW Group" },
    { name: "Volvo", group: "Volvo" }
  ];

  var MAKE_BLURB = {
    Honda: "Civic, Accord, CR-V, Fit and the rest of the main list.",
    Acura: "Integra, TLX, MDX — labelled Acura, cross-referenced with Honda.",
    Toyota: "Corolla, Camry, Tacoma, Land Cruiser, GR cars.",
    Lexus: "IS, GS, LS, RX — with Toyota donors wired in where they fit.",
    Volkswagen: "Polo, Golf, Jetta, Passat, Tiguan — PQ and MQB platform families.",
    Audi: "A1 to A8, TT and the Q range — VW Group running gear, Audi part numbers.",
    Skoda: "Fabia, Octavia, Superb, Kodiaq — VW Group hardware, Czech badge.",
    SEAT: "Ibiza, Leon, Ateca, Alhambra — the Spanish side of the VW Group.",
    Cupra: "Leon, Formentor, Ateca, Terramar — SEAT's performance brand since 2018.",
    Porsche: "911, Boxster / Cayman, Cayenne, Macan, Panamera.",
    Hyundai: "Elantra, Sonata, Tucson, Santa Fe — most of the hard parts are shared with Kia.",
    Kia: "Rio, Forte, Optima / K5, Sportage, Sorento, Telluride — Hyundai-group hardware, Kia badge.",
    Genesis: "G70, G80, GV70, GV80 — rear-drive, so Hyundai and Kia parts are leads, not fits.",
    Chevrolet: "Silverado, Camaro, Corvette, Malibu, Cruze, Tahoe — every GM generation from the GMT400 on.",
    GMC: "Sierra, Yukon, Terrain, Acadia — Chevrolet twins, filed as their own make.",
    Cadillac: "CTS, ATS, Escalade, XT4 / XT5 / XT6 — the rear-drive and crossover side of GM.",
    Buick: "Regal, LaCrosse, Enclave, Encore — GM platforms with Buick part numbers.",
    Pontiac: "Firebird, Grand Prix, GTO, G8, Vibe — including the Holden and Toyota twins.",
    Saturn: "S-Series, Ion, Vue, Outlook, Sky — the Delta and Lambda cars, EV1 left out on purpose.",
    Oldsmobile: "Cutlass, Alero, Aurora, Bravada, Silhouette — the last decades of Oldsmobile.",
    Jeep: "Wrangler, Cherokee, Grand Cherokee, Compass — 5x127 and 5x114.3 never mix.",
    Ram: "1500, 2500 / 3500, Dakota, ProMaster — 8x165.1 to 2018, 8x200 from 2019 on the heavy trucks.",
    Dodge: "Charger, Challenger, Dart, Durango, Caravan — the LX / LD cars are 5x115.",
    Chrysler: "300, Sebring, Town & Country, Pacifica — LX / LD cars and the minivans.",
    Fiat: "500, Panda, 124 Spider — small cars are 4x98; the 124 is a Mazda MX-5 underneath.",
    "Alfa Romeo": "Giulia, Stelvio, Giulietta, 4C — Quadrifoglio wheels are 5x114.3, standard cars 5x110.",
    Peugeot: "205, 206, 307, 308, 208 — PSA small cars are 4x108, not 4x100.",
    Citroen: "C1, C3, C4, Berlingo — shared PSA hardware, Citroën part numbers.",
    DS: "DS3, DS4, DS5, DS7 — the premium side of PSA.",
    Lancia: "Ypsilon, Delta, Musa — Italian hardware shared with Fiat and PSA.",
    Talbot: "Samba, Horizon, Sunbeam, Alpine, Express — Simca-based cars and the Sevel vans.",
    Simca: "1100, 1300, 1000, 2-litre — the French side of Chrysler Europe before Talbot.",
    Maserati: "Ghibli, Quattroporte, Levante — Ferrari-built engines, 5x114.3 hubs.",
    Opel: "Corsa, Astra, Insignia, Vectra — the German side of Stellantis.",
    Vauxhall: "Corsa, Astra, Cavalier, Insignia — Opel twins, filed under their own badge.",
    Ford: "F-150, Mustang, Explorer, Focus, Fiesta, Ranger — bolt patterns change by generation.",
    Lincoln: "Town Car, MKZ, Navigator, Aviator — Ford platforms with Lincoln part numbers.",
    Mercury: "Grand Marquis, Sable, Mountaineer, Cougar — Ford twins, kept as their own make.",
    BYD: "F3, Qin, Song, Tang, Seal — mostly 5x114.3 or 5x120, never mixed.",
    MG: "MG3, MG6, ZS, HS — SAIC platforms; the ZS changed pattern by generation.",
    Roewe: "RX5, i6, 950 — SAIC's home-market brand, MG twins named in the notes.",
    Geely: "Emgrand, Boyue, Coolray — CMA cars are 5x108, BMA cars 5x114.3.",
    "Lynk & Co": "01, 03, 05, 08, 09 — CMA platform, 5x108 with M14 studs.",
    Nissan: "Sentra, Altima, Maxima, 350Z / 370Z, Frontier, Titan — Renault alliance hardware.",
    Infiniti: "G35 / G37, Q50, QX60 — Nissan platforms, filed separately.",
    Mazda: "MX-5, 3, 6, RX-7 / RX-8, CX-5 — Ford-era sharing is named in the notes.",
    Subaru: "Impreza, WRX, Legacy, Forester, Outback — the 86 / BRZ twin is Toyota's.",
    Mitsubishi: "Lancer Evo, Eclipse, Outlander, Pajero — alliance hardware, own part numbers.",
    BMW: "3 Series, 5 Series, X3 / X5, Z4 — 5x120 for decades, 5x112 on the UKL/FAAR cars; never mix them.",
    MINI: "Hatch, Clubman, Countryman — R cars are 4x100, F cars 5x112, R60 Countryman 5x120.",
    "Land Rover": "Defender, Discovery, Range Rover, Freelander, Evoque — classic 5x165.1, modern 5x120, Freelander 1 5x114.3.",
    Jaguar: "XJ, XF, XE, F-Type, E-Pace / F-Pace — modern cars 5x108, classics 5x120.65.",
    "Mercedes-Benz": "C-Class, E-Class, S-Class, Sprinter — passenger cars 5x112, G-Class and Sprinter are the exceptions.",
    Isuzu: "D-Max, Rodeo, Trooper, MU-X — trucks are 6x139.7; the GM twins (Ascender, Passport) are not.",
    Saab: "900, 9000, 9-3, 9-5 — classic 4x114.3/4x108, NG cars 5x110, last cars 5x120."
  };

  /* ---------- helpers ---------- */
  var $ = function (id) { return document.getElementById(id); };

  /* Picker A-Z: accent/case folded, no numeric collation (Peugeot 2008
     sorts before 207, the order people scan for). Display-sort only —
     data order and saved indices never change. */
  var AZ = new Intl.Collator("en", { sensitivity: "base" });
  function az(a, b) { return AZ.compare(String(a), String(b)); }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function genBase(g) { return String(g || "").replace(/\s*\(.*$/, "").trim(); }

  /* Generation labels a string can name: "5th gen" / "16th gen" and "Mk4". */
  function genLabels(text) {
    var s = String(text || "").toLowerCase(), out = [], m;
    var re = /\b(\d{1,2})(?:st|nd|rd|th)\s+gen\b/g;
    while ((m = re.exec(s)) !== null) out.push("gen" + m[1]);
    re = /\bmk\s*(\d{1,2})\b/g;
    while ((m = re.exec(s)) !== null) out.push("mk" + m[1]);
    return out;
  }

  function escapeRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function hasWord(haystack, word) {
    if (!word) return false;
    /* Not \b...\b: an alias ending in punctuation ("blazer (full-size)",
       "up!", "swift+") has no word boundary after its last character, so
       \b never matched the exact strings in the data and those cars showed
       zero entries. Alphanumeric lookarounds are the boundary that matters. */
    return new RegExp("(?<![a-z0-9])" + escapeRe(String(word).toLowerCase()) + "(?![a-z0-9])").test(haystack);
  }

  function modelAliases(model) {
    var aliases = String(model || "").toLowerCase().split(/\s*\/\s*/).filter(function (a) { return a.length > 0; });
    /* The two Odyssey rows are region splits of one nameplate and the data
       names them "Honda Odyssey <gen> <chassis> <years> (North America)" /
       "(Japan)", never "Odyssey North America". The bare alias lets those
       strings reach the picker rows; odysseyRegionOk below keeps a North
       America string off the International car and vice versa, because the
       two are different platforms from the 2nd generation on. */
    if (aliases.indexOf("odyssey north america") >= 0 || aliases.indexOf("odyssey international") >= 0) {
      aliases.push("odyssey");
    }
    /* Same shape, one model: the data names the 4th-gen van "Ford E-Series
       E-150 4th gen ...", never "E-Series (E-150 / E-250 / E-350)". The bare
       alias is safe here because the generation-label veto and year ranges
       keep 4th-gen strings off the 2nd/3rd-gen Econoline rows and vice versa
       (simulated: gains only on the 4th-gen row, no losses). Not done for
       Blazer (full-size) / Swift+ / WR-V (Japan), where the bare name is a
       different car. */
    if (aliases.indexOf("e-series (e-150") >= 0 || aliases.indexOf("e-series (econoline)") >= 0) {
      aliases.push("e-series");
    }
    /* The DC5 Integra was sold as the Acura RSX in North America and the
       parts data names it "Acura RSX ... DC5 2002-2006", never "Integra".
       The bare alias is safe because RSX strings carry 2002-2006 years/DC5:
       the 3rd-gen Integra ends 2001 and the 5th starts 2022, so year overlap
       plus the sibling veto keep RSX entries off other Integras (simulated
       2026-12-31: gains only on the 4th gen / RSX row). */
    if (aliases.indexOf("integra") >= 0) {
      aliases.push("rsx");
    }
    /* The CD3 Lincoln launched as the Zephyr for 2006 and was renamed MKZ;
       the data names one entry "Lincoln Zephyr 1st gen (CD3) 2006". Year and
       generation veto keep it off the 2013-2020 MKZ. Mercury Zephyr is a
       different make and is unaffected. */
    if (aliases.indexOf("mkz") >= 0) {
      aliases.push("zephyr");
    }
    return aliases;
  }

  /* Region guard for the Odyssey alias above. A string counts for the
     North America car only when it says North America or carries an RL
     chassis code (or the shared RA1-RA5 1st-gen code with North America
     stated); for the International car only when it says Japan /
     International or carries an RA6-RA9 / RB / RC chassis code, and never
     when it says North America. Anything else is not claimed for either. */
  function odysseyRegionOk(str, v) {
    if (v.model !== "Odyssey North America" && v.model !== "Odyssey International") return true;
    var s = " " + String(str).toLowerCase() + " ";
    if (v.model === "Odyssey North America") {
      return s.indexOf("north america") >= 0 || hasWord(s, "rl1") || hasWord(s, "rl3") ||
        hasWord(s, "rl4") || hasWord(s, "rl5") || hasWord(s, "rl6") ||
        s.indexOf("rl3/rl4") >= 0;
    }
    if (s.indexOf("north america") >= 0) return false;
    return s.indexOf("(japan)") >= 0 || s.indexOf("international") >= 0 ||
      /(?<![a-z0-9])ra[6-9](?![a-z0-9])/.test(s) || s.indexOf("ra6-ra9") >= 0 ||
      /(?<![a-z0-9])rb[1-4](?![a-z0-9])/.test(s) || s.indexOf("rb1/rb2") >= 0 ||
      s.indexOf("rb3/rb4") >= 0 || /(?<![a-z0-9])rc[124](?![a-z0-9])/.test(s) ||
      s.indexOf("rc1/rc2/rc4") >= 0;
  }

  /* ---------- sibling-generation veto (phase 2, 2026-12-23) ----------
     The ordinal/Mk veto in fitsCar only covers generations named that way.
     Strings naming a sibling generation by its full generation name
     ("3rd gen Global", "991", "B2", "70 series") or by a chassis code that
     belongs only to a sibling generation (RV3 vs RZ1, XP130 vs XP150, DL3
     vs JF) leaked across boundary years, and a shared family code (FG, DC,
     K5) let even ordinal-labelled strings escape the old veto. This veto
     fires only when the string positively names a different generation of
     the same make/model and names nothing of this car's generation: not its
     generation name, not its ordinal/Mk stem (except against a same-ordinal
     regional sibling), and no chassis-code token of its own. A string whose
     earliest model alias is a different model (Yaris Cross, Celica Supra)
     is a twin application and is never vetoed. Simulated over all 2,440
     vehicles before shipping: no provably-correct show was lost. */
  var SIBLING_IDENTITIES = {};
  var MODEL_ALIASES_BY_MAKE = {};
  (function buildSiblingIndex() {
    var seenModel = {};
    VEHICLES.forEach(function (v) {
      var mk = v.make + "|" + v.model;
      if (!seenModel[mk]) {
        seenModel[mk] = true;
        if (!MODEL_ALIASES_BY_MAKE[v.make]) MODEL_ALIASES_BY_MAKE[v.make] = [];
        modelAliases(v.model).forEach(function (alias) {
          MODEL_ALIASES_BY_MAKE[v.make].push({ model: v.model, alias: alias });
        });
      }
      if (!SIBLING_IDENTITIES[mk]) SIBLING_IDENTITIES[mk] = {};
      var base = genBase(v.generation).toLowerCase();
      var id = SIBLING_IDENTITIES[mk][base];
      if (!id) id = SIBLING_IDENTITIES[mk][base] = { base: base, codes: {}, tokens: {} };
      (v.chassisCodes || []).forEach(function (c) {
        var code = String(c).toLowerCase();
        id.codes[code] = true;
        id.tokens[code] = true;
        var fam = code.replace(/[0-9].*$/, "");
        if (fam.length >= 2) id.tokens[fam] = true;
      });
      /* Code-like tokens from the generation name's parentheses: B6, XP130. */
      var aliases = modelAliases(v.model);
      var parens = String(v.generation || "").match(/\(([^)]*)\)/g) || [];
      parens.forEach(function (p) {
        (p.match(/[A-Z][A-Z0-9]*/g) || []).forEach(function (t) {
          var tok = t.toLowerCase();
          if (t.length >= 2 && /\d/.test(t) && aliases.indexOf(tok) < 0 && tok !== v.make.toLowerCase()) {
            id.tokens[tok] = true;
          }
        });
      });
    });
  })();

  /* Is this car's model the string's own model? The earliest model alias
     after a make name wins, longest alias among the earliest (so "Yaris
     Cross" is not a Yaris string and "Celica Supra" is a Supra string). */
  function stringNamesModel(s, v) {
    var best = null;
    Object.keys(MODEL_ALIASES_BY_MAKE).forEach(function (make) {
      var mk = make.toLowerCase();
      var at = s.indexOf(" " + mk + " ");
      while (at >= 0) {
        var afterStart = at + mk.length + 2;
        var after = " " + s.slice(afterStart).split(" ").slice(0, 5).join(" ") + " ";
        MODEL_ALIASES_BY_MAKE[make].forEach(function (entry) {
          var alias = entry.alias;
          var hit = alias.length >= 2 ? hasWord(after, alias) : after.indexOf(" " + alias + " ") >= 0;
          if (!hit) return;
          var start = s.indexOf(alias, afterStart);
          if (!best || start < best.start || (start === best.start && alias.length > best.len)) {
            best = { start: start, len: alias.length, models: {} };
            best.models[make + "|" + entry.model] = true;
          } else if (start === best.start && alias.length === best.len) {
            best.models[make + "|" + entry.model] = true;
          }
        });
        at = s.indexOf(" " + mk + " ", at + 1);
      }
    });
    return !!(best && best.models[v.make + "|" + v.model]);
  }

  var VETO_CACHE = {}, VETO_CACHE_N = 0;
  function siblingGenerationVeto(str, v, s) {
    var ownBase = genBase(v.generation).toLowerCase();
    var cacheKey = str + "|" + v.make + "|" + v.model + "|" + ownBase;
    if (Object.prototype.hasOwnProperty.call(VETO_CACHE, cacheKey)) return VETO_CACHE[cacheKey];
    var result = siblingGenerationVetoInner(str, v, s, ownBase);
    if (VETO_CACHE_N > 30000) { VETO_CACHE = {}; VETO_CACHE_N = 0; }
    VETO_CACHE[cacheKey] = result;
    VETO_CACHE_N++;
    return result;
  }

  function siblingGenerationVetoInner(str, v, s, ownBase) {
    var identities = SIBLING_IDENTITIES[v.make + "|" + v.model];
    if (!identities) return false;
    var bases = Object.keys(identities);
    if (bases.length < 2) return false;
    if (!stringNamesModel(s, v)) return false;
    var own = identities[ownBase];
    if (!own) return false;

    var ownBasePresent = !!(ownBase && s.indexOf(ownBase) >= 0);
    var stems = [];
    ownBase.replace(/\b(\d{1,2}(?:st|nd|rd|th))\b/g, function (m, stem) { stems.push(stem); return m; });
    ownBase.replace(/\bmk\s*(\d{1,2})\b/g, function (m, n) { stems.push("mk" + n); return m; });
    var stemPresent = stems.some(function (stem) {
      return hasWord(s, stem) || s.indexOf(stem + "/") >= 0;
    });
    /* A compound label naming this generation outright ("2nd/3rd gen")
       exempts entirely: the part is stated to span both generations. */
    if (stems.some(function (stem) {
      return s.indexOf(stem + "/") >= 0 || s.indexOf("/" + stem) >= 0;
    })) return false;

    /* Uppercase code-like tokens in the string: EK9, RV3, DA, B2. */
    var toks = {};
    (String(str).match(/[A-Z][A-Z0-9]*/g) || []).forEach(function (t) {
      if (t.length >= 2 && (/\d/.test(t) || t.length === 2)) toks[t.toLowerCase()] = true;
    });
    var siblingTokens = {}, siblingCodes = {};
    bases.forEach(function (base) {
      if (base === ownBase) return;
      Object.keys(identities[base].tokens).forEach(function (t) { siblingTokens[t] = true; });
      Object.keys(identities[base].codes).forEach(function (c) { siblingCodes[c] = true; });
    });
    var triggerTok = null, ownOnlyTok = false;
    Object.keys(toks).forEach(function (t) {
      if (siblingTokens[t] && !own.tokens[t]) triggerTok = t;
      if (own.tokens[t] && !siblingTokens[t]) ownOnlyTok = true;
    });
    if (ownOnlyTok) return false;
    /* This generation's own chassis code named outright (GMT400, A-body
       head/tail rows) exempts, unless a sibling-only code is also named. */
    if (!triggerTok) {
      var ownCodes = Object.keys(own.codes);
      for (var i = 0; i < ownCodes.length; i++) {
        if (ownCodes[i].length >= 2 && hasWord(s, ownCodes[i])) return false;
      }
    }

    /* Sibling generation name in the string. Identities sharing a chassis
       code with this one (head/tail rows, platform twins) do not count as
       a proven different generation here. */
    for (var b = 0; b < bases.length; b++) {
      var base = bases[b];
      if (base === ownBase || base.length < 2) continue;
      if (!/\d/.test(base) && base.length < 4) continue;
      var shares = Object.keys(identities[base].codes).some(function (c) { return own.codes[c]; });
      if (shares) continue;
      if (!hasWord(s, base)) continue;
      /* Head/tail label variant of this same generation ("2nd gen — North
         America, tail only" against "2nd gen — North America"). */
      if (base.indexOf(ownBase) === 0 &&
          ownBase.replace(/\b\d{1,2}(?:st|nd|rd|th)\b|\bgen\b|\bmk\s*\d+\b/g, "").trim().length >= 3) continue;
      if (ownBasePresent && !(base.indexOf(ownBase) >= 0 && base.length > ownBase.length)) continue;
      /* Own ordinal stem exempts only against a different-ordinal sibling
         ("5th/6th gen" fits the 5th); same-ordinal regional siblings
         ("3rd gen Global" vs "3rd gen North America") still veto. */
      if (stemPresent && !stems.some(function (stem) { return base.indexOf(stem) >= 0; })) continue;
      return true;
    }

    /* Sibling-only chassis-code token, both sides carrying codes. An
       alpha-only token (engine code ED) does not override an explicit
       own-generation label, nor a string that also names this generation's
       own code family without naming a sibling generation (DA/DC). */
    var ownTokPresent = Object.keys(toks).some(function (t) { return own.tokens[t]; });
    var siblingBasePresent = bases.some(function (base) {
      return base !== ownBase && base.length >= 2 && hasWord(s, base);
    });
    if (triggerTok && Object.keys(own.codes).length &&
        !(ownBasePresent && !/\d/.test(triggerTok)) &&
        !(ownTokPresent && !siblingBasePresent && !/\d/.test(triggerTok))) {
      return true;
    }
    return false;
  }

  /* Does one fitsVehicles / donorVehicles string describe this vehicle?
     With strict, only a generation name or chassis code counts (no year
     overlap), which is how a car's own bolt pattern is established. */
  function fitsCar(str, v, strict) {
    var s = " " + String(str).toLowerCase().replace(/\s+/g, " ") + " ";
    var mk = v.make.toLowerCase();
    var at = s.indexOf(" " + mk + " ");
    if (at < 0) return false;

    /* Padded: a one-character model ("Renault 4", "Nissan Z") is the first
       word after the make and needs a space on both sides to match. */
    var after = " " + s.slice(at + mk.length + 2).split(" ").slice(0, 5).join(" ") + " ";
    /* Model aliases match whole words: a two-letter alias such as "IS" must
       not answer for "Eclipse" or any other word that contains it. */
    var hit = modelAliases(v.model).some(function (a) {
      return a.length >= 2 ? hasWord(after, a) : after.indexOf(" " + a + " ") >= 0;
    });
    if (!hit) return false;
    if (!odysseyRegionOk(str, v)) return false;

    /* Years decide first. When the string states a year range, that range must
       overlap the picked car's years, whatever the generation or code says. */
    var ranges = String(str).match(/(?:19|20)\d{2}\s*[-\u2013]\s*(?:19|20)\d{2}/g) || [];
    var overlaps = !ranges.length;
    for (var r = 0; r < ranges.length && !overlaps; r++) {
      var bits = ranges[r].split(/[-\u2013]/);
      var a = parseInt(bits[0], 10), b = parseInt(bits[1], 10);
      if (a <= v.yearEnd && b >= v.yearStart) overlaps = true;
    }
    if (!overlaps) return false;

    var gen = genBase(v.generation).toLowerCase();
    var genHit = !!(gen && s.indexOf(gen) >= 0);

    var codes = v.chassisCodes || [];
    var codeHit = false;
    for (var i = 0; i < codes.length; i++) {
      if (hasWord(s, codes[i])) { codeHit = true; break; }
    }
    /* The chassis code the site shows for this generation (EK for the Civic
       6th gen) is a token too: "Honda Civic (hatchback, coupe or sedan,
       EG/EK/DC)" names EK with no year range and no generation label. */
    if (!codeHit) {
      var fam = chassisCode(v).toLowerCase().split("/");
      for (var f = 0; f < fam.length; f++) {
        if (fam[f].length >= 2 && hasWord(s, fam[f])) { codeHit = true; break; }
      }
    }

    /* Generation-label veto: a string that names a different generation's
       ordinal ("5th gen") or Mk label does not fit this car just because the
       years touch at a shared boundary year. It still fits when the string
       also names this generation's core label or chassis code as a whole word. */
    var labels = genLabels(str);
    if (labels.length) {
      var picked = genLabels(v.generation);
      var sameLabel = labels.some(function (l) { return picked.indexOf(l) >= 0; });
      if (!sameLabel && !((gen && hasWord(s, gen)) || codeHit)) return false;
    }

    /* Sibling-generation veto: the string names a different generation of
       this model (full name or sibling-only chassis code) and nothing of
       this car's generation, whatever a shared family code says. */
    if (siblingGenerationVeto(str, v, s)) return false;

    if (strict) return genHit || codeHit;
    if (genHit || codeHit) return true;

    /* No generation or code text to go on: the overlapping years are the match. */
    return ranges.length > 0;
  }

  function years(v) {
    return v.yearStart === v.yearEnd ? String(v.yearStart) : v.yearStart + "–" + v.yearEnd;
  }

  /* ---------- generation chassis code ----------
     The code shown next to a generation comes only from that vehicle's own
     chassisCodes. Honda/Acura list every sub-code (EK1, EK2, EJ6 …), so those
     are shortened to their families; a handful of generations state one family
     only. Toyota-style generations that already carry a code in the name keep
     it. A vehicle with no code in the data gets none. */
  var GEN_FAMILY = {
    "Honda|Civic|4th gen": "EF",
    "Honda|Civic|5th gen": "EG",
    "Honda|Civic|6th gen": "EK",
    "Honda|Civic|7th gen": "EM/ES"
  };

  function codePrefix(c) { return String(c || "").replace(/[0-9].*$/, ""); }

  function codeInText(text) {
    var m = String(text || "").match(/\b([A-Z]{1,4}\d{1,4}(?:\/[A-Z]{1,4}\d{1,4})*)\b/);
    return m ? m[1] : "";
  }

  function chassisCode(v) {
    if (!v) return "";
    var own = (v.chassisCodes || []).filter(function (c) { return c; });
    if (!own.length) return "";

    var key = v.make + "|" + v.model + "|" + v.generation;
    if (GEN_FAMILY[key]) return GEN_FAMILY[key];

    /* A generation name that already states its code keeps that code. */
    var paren = String(v.generation || "").match(/\(([^)]*)\)/);
    if (paren) {
      var stated = codeInText(paren[1]);
      if (stated) return stated;
    }

    if (v.make === "Honda" || v.make === "Acura") {
      var fams = [];
      own.forEach(function (c) {
        var p = codePrefix(c);
        if (p && fams.indexOf(p) < 0) fams.push(p);
      });
      if (fams.length) return fams.join("/");
    }

    return own[0];
  }

  function genLabel(v) {
    var g = String(v.generation || "");
    var code = chassisCode(v);
    if (!code || g.indexOf(code) >= 0) return g;
    var paren = g.match(/\(([^)]*)\)/);
    if (paren) return g.replace(paren[0], "(" + paren[1] + " · " + code + ")");
    return g + " (" + code + ")";
  }

  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  function pageFor(v) {
    if (!v) return null;
    if (MAKE_PAGES[v.make]) return MAKE_PAGES[v.make];
    return PAGES[v.model] || null;
  }

  function groupOf(v) {
    var page = pageFor(v);
    return page ? PAGE_GROUP[page] || null : null;
  }

  /* ---------- build the make / model / generation tree ---------- */
  var byMake = {};
  var makeOrder = [];

  VEHICLES.forEach(function (v) {
    if (!byMake[v.make]) { byMake[v.make] = { models: {}, order: [], seen: {} }; makeOrder.push(v.make); }
    var m = byMake[v.make];
    if (!m.models[v.model]) { m.models[v.model] = []; m.order.push(v.model); m.seen[v.model] = {}; }
    /* One option per generation: an exact repeat of the same generation and
       years is never listed twice. */
    var gk = v.generation + "|" + v.yearStart + "|" + v.yearEnd;
    if (m.seen[v.model][gk]) return;
    m.seen[v.model][gk] = true;
    m.models[v.model].push(v);
  });

  makeOrder.sort(function (a, b) { return VEHICLES.filter(function (v) { return v.make === b; }).length - VEHICLES.filter(function (v) { return v.make === a; }).length; });

  Object.keys(byMake).forEach(function (mk) {
    byMake[mk].order.sort(az);
  });

  var state = { make: null, model: null, genIdx: 0, sub: null, trim: null, cat: null, partName: null, verifiedOnly: false };
  var makesOpen = false, roadOpen = false;
  /* Collapse-after-select (button grids only): a system/part grid
     collapses only on an explicit user tap, never on auto-pick. */
  var catsOpen = true, partsOpen = true;
  var revTreeOpen = {}; /* reverse tree: expanded systems */
  var treeOpen = {}, partQuery = ""; /* part tree: expanded systems + search */

  /* "find" is the three-step finder; "reverse" answers "I have this part,
     what does it fit?" from the same page. */
  var MODE = "find";
  var REV = { cat: null, part: null };

  var PART_CACHE = {};      /* group -> array of entries, once its files are loaded */
  var GROUP_STATE = {};     /* group -> "loading" | "ready" | "error" */
  var groupWaiters = {};
  var renderToken = 0;
  var pendingWords = null;

  function currentGens() {
    var mk = byMake[state.make];
    return mk && state.model ? (mk.models[state.model] || []) : [];
  }

  function currentVehicle() {
    var gens = currentGens();
    return gens.length ? gens[Math.min(state.genIdx, gens.length - 1)] : null;
  }

  /* ---------- lazy loading of the family parts files ---------- */
  var GROUP_MAX_TRIES = 3;      /* bounded, so a dead file cannot loop */
  var GROUP_TRIES = {};         /* attempts made per group */
  var GROUP_SCRIPTS = {};       /* script nodes added for a group, cleared on retry */

  function loadGroup(group, cb, retry) {
    if (!group || !GROUPS[group]) { cb("none"); return; }
    if (GROUP_STATE[group] === "ready") { cb(null); return; }
    if (GROUP_STATE[group] === "loading") { (groupWaiters[group] = groupWaiters[group] || []).push(cb); return; }
    if (GROUP_STATE[group] === "error") {
      /* A deliberate retry clears the error and its failed script elements
         first, up to GROUP_MAX_TRIES attempts. Plain renders do not retry, so
         a burst of re-renders cannot burn the attempts. */
      if (!retry || (GROUP_TRIES[group] || 0) >= GROUP_MAX_TRIES) { cb("error"); return; }
      (GROUP_SCRIPTS[group] || []).forEach(function (n) {
        if (n && n.parentNode) n.parentNode.removeChild(n);
      });
      GROUP_SCRIPTS[group] = [];
    }

    GROUP_STATE[group] = "loading";
    GROUP_TRIES[group] = (GROUP_TRIES[group] || 0) + 1;
    groupWaiters[group] = [cb];

    var files = GROUPS[group].files.slice();
    files.push(["lighting-audio-data.js?v=20270101src1", "LIGHTING_AUDIO_PARTS"]);
    var entries = [];

    function done(err) {
      GROUP_STATE[group] = err ? "error" : "ready";
      if (!err) PART_CACHE[group] = entries;
      var waiters = groupWaiters[group] || [];
      groupWaiters[group] = [];
      waiters.forEach(function (fn) { fn(err); });
    }

    (function next() {
      if (!files.length) { done(null); return; }
      var pair = files.shift();
      var s = document.createElement("script");
      s.src = pair[0];
      s.async = false;
      (GROUP_SCRIPTS[group] = GROUP_SCRIPTS[group] || []).push(s);
      s.onload = function () {
        var arr = window[pair[1]];
        if (Object.prototype.toString.call(arr) !== "[object Array]") { done("error"); return; }
        entries = entries.concat(arr);
        next();
      };
      s.onerror = function () { done("error"); };
      document.head.appendChild(s);
    })();
  }

  /* ---------- spec extraction (only from values written in the data) ---------- */
  function uniqMatch(text, re) {
    var seen = {}, list = [], m;
    var g = new RegExp(re.source, "gi");
    while ((m = g.exec(text)) !== null) {
      var val = m[0];
      if (!seen[val.toLowerCase()]) { seen[val.toLowerCase()] = 1; list.push(val); }
      if (g.lastIndex === m.index) g.lastIndex++;
    }
    return list;
  }

  function specsOf(entry) {
    var name = entry.partName || "";
    var notes = entry.notes || "";
    var out = [];

    var pats = uniqMatch(name, /\b[4-8]\s*[x×]\s*\d{3}(?:\.\d)?\b/);
    if (!pats.length) pats = uniqMatch(notes, /\b[4-8]\s*[x×]\s*\d{3}(?:\.\d)?\b/);
    var uniqPats = {};
    pats.forEach(function (p) { uniqPats[p.replace(/\s+/g, "").replace(/[x×]/i, "×")] = 1; });
    var patKeys = Object.keys(uniqPats);
    if (patKeys.length === 1) out.push(["Pattern", patKeys[0]]);

    var bores = uniqMatch(notes, /(?:centre|center)\s*bore[^0-9]{0,14}\d{2,3}(?:\.\d)?\s*mm/);
    if (!bores.length) bores = uniqMatch(name, /(?:centre|center)\s*bore[^0-9]{0,14}\d{2,3}(?:\.\d)?\s*mm/);
    var boreVals = {};
    bores.forEach(function (b) {
      var m = b.match(/(\d{2,3}(?:\.\d)?)\s*mm/);
      if (m) boreVals[m[1]] = 1;
    });
    var boreKeys = Object.keys(boreVals);
    if (boreKeys.length === 1) out.push(["Bore", boreKeys[0] + " mm"]);

    var studs = uniqMatch(name + " " + notes, /M1[24]\s*[x×]\s*1\.(?:25|5)/);
    var studKeys = {};
    studs.forEach(function (s) { studKeys[s.replace(/\s+/g, "").replace(/[x×]/i, "×").toUpperCase()] = 1; });
    var studList = Object.keys(studKeys);
    if (studList.length === 1) out.push(["Studs", studList[0]]);

    if (/rotor/i.test(name)) {
      var rm = name.match(/(\d{3}(?:\.\d)?)\s*mm/);
      if (rm) out.push(["Rotor", rm[1] + " mm"]);
    }
    return out;
  }

  /* Trim-qualified entries (Type R, Si, hybrid …) must not set the plate numbers
     for a base car, and a field with conflicting values is never shown as fact. */
  var VARIANT_RE = /\b(type r|type s|type-r|type-s|si\b|vtec|mugen|gr\b|gt-s|gts|hybrid|rs\b)\b/i;

  function plateEntries(entries, v) {
    var own = (v.generation + " " + v.model).toLowerCase();
    return entries.filter(function (e) {
      var fits = (e.fitsVehicles || []).filter(function (f) { return fitsCar(f, v); });
      if (!fits.length) return false;
      return fits.some(function (f) {
        var mm = f.match(VARIANT_RE);
        if (!mm) return true;
        return own.indexOf(mm[1].toLowerCase()) >= 0;
      });
    });
  }

  function plateSpecs(entries, v) {
    var pat = {}, bore = {}, stud = {}, rotor = {};

    function add(map, val) { if (val) map[val] = (map[val] || 0) + 1; }
    function pick(map) {
      var keys = Object.keys(map);
      if (keys.length === 1) return { v: keys[0] };
      if (keys.length > 1) return { varies: true };
      return null;
    }

    plateEntries(entries, v).forEach(function (e) {
      var name = e.partName || "", notes = e.notes || "";
      /* Bolt patterns only from the part's own name — notes discuss other cars' patterns. */
      var pn = uniqMatch(name, /\b[4-8]\s*[x×]\s*\d{3}(?:\.\d)?\b/)[0];
      if (pn) add(pat, pn.replace(/\s+/g, "").replace(/[x×]/i, "×"));

      var bm = notes.match(/(?:centre|center)\s*bore[^0-9]{0,14}(\d{2,3}(?:\.\d)?)\s*mm/i) ||
               name.match(/(?:centre|center)\s*bore[^0-9]{0,14}(\d{2,3}(?:\.\d)?)\s*mm/i);
      if (bm) add(bore, bm[1] + " mm");

      var sm = (name + " " + notes).match(/M1[24]\s*[x×]\s*1\.(?:25|5)/i);
      if (sm) add(stud, sm[0].replace(/\s+/g, "").replace(/[x×]/i, "×").toUpperCase());

      if (e.category === "Brake" && /front/i.test(name) && /rotor/i.test(name)) {
        var rm = name.match(/(\d{3}(?:\.\d)?)\s*mm/);
        if (rm) add(rotor, rm[1] + " mm");
      }
    });

    return { pattern: pick(pat), bore: pick(bore), studs: pick(stud), rotor: pick(rotor) };
  }

  /* ---------- rendering: step 1 ---------- */
  function makeCount(name) {
    return byMake[name] ? Object.keys(byMake[name].models).length : 0;
  }

  function renderMakes() {
    var q = ($("makeFilter").value || "").toLowerCase();
    var shown = ALL_MAKES.filter(function (m) {
      return !q || m.name.toLowerCase().indexOf(q) >= 0 || (m.label || "").toLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) { return az(a.label || a.name, b.label || b.name); });
    var grid = $("makeGrid"), mb = $("makeMore");

    if (!shown.length) {
      grid.innerHTML = '<div class="nomatch">No make matches that — try “Ford”, “Toyota” or “Honda”.</div>';
      mb.style.display = "none";
      return;
    }

    /* Collapsed = the selected make only + Change make. Typing in the
       filter re-opens with the filtered A-Z list. */
    var list = shown;
    if (!q && !makesOpen && state.make) {
      var sel = shown.filter(function (m) { return m.name === state.make; })[0];
      if (sel) list = [sel];
    }

    if (q) {
      mb.style.display = "none";
    } else {
      mb.style.display = "";
      mb.setAttribute("aria-expanded", makesOpen ? "true" : "false");
      mb.setAttribute("aria-controls", "makeGrid");
      mb.textContent = makesOpen ? "Close makes ▴"
        : "Change make" + (state.make ? " — " + state.make : "") + " ▾";
    }

    grid.innerHTML = list.map(function (m) {
      var n = makeCount(m.name);
      var live = n > 0;
      var count = live ? plural(n, "model", "models") : "Coming soon";
      return '<button type="button" class="makebtn' + (live ? "" : " soon") + '" data-make="' + esc(m.name) + '" aria-pressed="' + (state.make === m.name) + '">' +
        '<span class="mk">' + esc(m.label || m.name) + '</span><span class="ct">' + esc(count) + '</span></button>';
    }).join("");
  }

  function renderModels() {
    var sel = $("modelSel"), gsel = $("genSel");
    var mk = byMake[state.make];

    if (!mk) {
      sel.innerHTML = '<option>Models coming soon</option>';
      gsel.innerHTML = '<option>—</option>';
      sel.disabled = true; gsel.disabled = true;
      return;
    }

    sel.disabled = false; gsel.disabled = false;
    if (!state.model || !mk.models[state.model]) state.model = mk.order[0];

    sel.innerHTML = mk.order.map(function (m) {
      return '<option value="' + esc(m) + '"' + (m === state.model ? " selected" : "") + ">" + esc(m) + "</option>";
    }).join("");

    var gens = mk.models[state.model] || [];
    if (state.genIdx >= gens.length) state.genIdx = 0;
    /* Generations display chronologically, but the option value stays the
       original array index — genIdx is persisted in ?car=, My Garage and
       the pull list, and re-indexing would point saved cars at the wrong
       generation. */
    gsel.innerHTML = gens.map(function (v, i) { return { v: v, i: i }; })
      .sort(function (a, b) {
        return a.v.yearStart - b.v.yearStart || a.v.yearEnd - b.v.yearEnd || az(genLabel(a.v), genLabel(b.v));
      })
      .map(function (x) {
        return '<option value="' + x.i + '"' + (x.i === state.genIdx ? " selected" : "") + ">" + esc(years(x.v)) + " — " + esc(genLabel(x.v)) + "</option>";
      }).join("");
    renderSubTrim(gens[state.genIdx]);
  }

  /* Sub-model / body + trim: exact-car picking. Parts stay generation-level
     unless an entry states a trim limit; the note under the picker says so. */
  function trimListFor(v) {
    if (!v) return [];
    if (Array.isArray(v.trims) && v.trims.length) return v.trims;
    var sup = (typeof TRIM_SUPPLEMENT !== "undefined" && TRIM_SUPPLEMENT) || {};
    return sup[v.make + "|" + v.model + "|" + v.generation] || [];
  }
  function renderSubTrim(v) {
    var sub = $("subSel"), trim = $("trimSel");
    if (!sub || !trim) return;
    var bodies = (v && Array.isArray(v.bodyStyles)) ? v.bodyStyles : [];
    if (!bodies.length || bodies.indexOf(state.sub) < 0) state.sub = bodies[0] || null;
    sub.innerHTML = bodies.length ? uniq(bodies).sort(az).map(function (b) {
      return '<option value="' + esc(b) + '"' + (b === state.sub ? " selected" : "") + ">" + esc(b) + "</option>";
    }).join("") : '<option value="">Not listed</option>';
    sub.disabled = !bodies.length;
    var trims = trimListFor(v);
    if (!trims.length || trims.indexOf(state.trim) < 0) state.trim = trims[0] || null;
    trim.innerHTML = trims.length ? uniq(trims).sort(az).map(function (t) {
      return '<option value="' + esc(t) + '"' + (t === state.trim ? " selected" : "") + ">" + esc(t) + "</option>";
    }).join("") : '<option value="">Trim not listed — check by VIN</option>';
    trim.disabled = !trims.length;
  }
  function exactCarLabel(v) {
    if (!v) return "";
    var s = years(v) + " " + v.make + " " + v.model;
    if (state.sub) s += " " + state.sub;
    if (state.trim) s += " " + state.trim;
    return s;
  }

  /* ---------- adaptive spec plate ----------
     The plate follows the system picked in step 2 and reads only that car's own
     specs block. A value the data does not record says "Not listed in the data";
     nothing is estimated and no number is invented. */
  var NOT_LISTED = "Not listed in the data";

  var CAT_LABEL = {};
  MAIN_CATS.forEach(function (c) { CAT_LABEL[c.id] = c.label; });
  CAT_LABEL.Transmission = "Transmission";
  CAT_LABEL.Body = "Body";
  CAT_LABEL.Interior = "Interior";
  CAT_LABEL.Electrical = "Electrical";
  CAT_LABEL.Cooling = "Cooling";
  CAT_LABEL.Exhaust = "Exhaust";
  CAT_LABEL.Lighting = "Lighting";
  CAT_LABEL.Audio = "Audio";

  function uniq(list) {
    var seen = {}, out = [];
    list.forEach(function (v) {
      var k = String(v);
      if (v == null || v === "" || seen[k]) return;
      seen[k] = 1;
      out.push(v);
    });
    return out;
  }

  function dispText(cc) {
    if (!cc) return "";
    return cc + " cc (" + (Math.round((cc / 1000) * 10) / 10) + " L)";
  }

  function specRow(k, v, uncertain) {
    return { k: k, v: v ? String(v) : "", unk: !v, check: !!(v && uncertain) };
  }

  function specRowsFor(v, cat) {
    var s = (v && v.specs) || {};
    var rows = [];
    rows.push(specRow("Chassis code", chassisCode(v)));

    if (cat === "Engine") {
      var eng = s.engines || [];
      var warn = eng.some(function (e) { return e.uncertain; });
      rows.push(specRow("Engine codes", uniq(eng.map(function (e) { return e.code; })).join(" · "), warn));
      rows.push(specRow("Displacement", uniq(eng.map(function (e) { return e.dispCc; })).map(dispText).join(" · "), warn));
      rows.push(specRow("Horsepower", uniq(eng.map(function (e) {
        if (!e.hp) return "";
        /* a hybrid figure is the whole system, not the engine alone */
        var note = e.note || "";
        var combo = /combined system output/i.test(note);
        var base = combo ? " combined" : "";
        if (combo) {
          /* the engine-only figure is stated in the note (e.g. "the 5.7 HEMI
             alone makes 345 hp"); show it next to the system output */
          var m = note.match(/(?:alone makes|engine-only[^0-9]{0,12})\s*(\d+)\s*hp/i);
          if (m) base += " · " + m[1] + " hp engine-only";
        }
        return e.hp + " " + (e.hpUnit || "hp") + base;
      })).join(" · "), warn));
      rows.push(specRow("Torque", uniq(eng.map(function (e) { return e.torqueNm ? e.torqueNm + " Nm" : ""; })).join(" · "), warn));
      return rows;
    }

    if (cat === "Suspension") {
      var su = s.suspension || {};
      rows.push(specRow("Front", su.front, su.uncertain));
      rows.push(specRow("Rear", su.rear, su.uncertain));
      rows.push(specRow("Ride height", su.rideHeightMm ? su.rideHeightMm + " mm" : "", su.uncertain));
      return rows;
    }

    if (cat === "Wheels") {
      var wh = s.wheels || {};
      rows.push(specRow("Bolt pattern", wh.boltPattern ? String(wh.boltPattern).replace(/x/i, "×") : "", wh.uncertain));
      rows.push(specRow("Centre bore", wh.centreBoreMm ? wh.centreBoreMm + " mm" : "", wh.uncertain));
      rows.push(specRow("Wheel stud", wh.stud, wh.uncertain));
      rows.push(specRow("Offset", wh.offsetMm != null && wh.offsetMm !== "" ? wh.offsetMm + " mm" : "", wh.uncertain));
      return rows;
    }

    if (cat === "Brake") {
      var br = s.brakes || {};
      rows.push(specRow("Front rotor", br.frontRotorMm ? br.frontRotorMm + " mm" : "", br.uncertain));
      rows.push(specRow("Rear rotor", br.rearRotorMm ? br.rearRotorMm + " mm" : "", br.uncertain));
      rows.push(specRow("Rear drum", br.rearDrumMm ? br.rearDrumMm + " mm" : "", br.uncertain));
      return rows;
    }

    if (cat === "Transmission") {
      var tr = s.transmissions || [];
      var twarn = tr.some(function (t) { return t.uncertain; });
      rows.push(specRow("Gearbox codes", uniq(tr.map(function (t) { return t.code; })).join(" · "), twarn));
      rows.push(specRow("Type", uniq(tr.map(function (t) { return t.type; })).join(" · "), twarn));
      rows.push(specRow("Speeds", uniq(tr.map(function (t) { return t.speeds ? t.speeds + " speed" : ""; })).join(" · "), twarn));
      return rows;
    }

    /* Body, interior, electrical, cooling, exhaust — and no system picked yet. */
    rows.push(specRow("Generation", v.generation));
    rows.push(specRow("Years", years(v)));
    return rows;
  }

  function renderPlate() {
    var v = currentVehicle();
    var plate = $("plate");

    if (!v) {
      plate.classList.remove("show");
      return;
    }

    var rows = specRowsFor(v, state.cat);
    var tag = $("plateTag");
    if (tag) tag.textContent = state.cat ? (CAT_LABEL[state.cat] || state.cat) + " specs" : "Check before you buy";

    $("plateCar").textContent = exactCarLabel(v);
    $("specGrid").innerHTML = rows.map(function (r) {
      var body = r.unk
        ? '<div class="v unk">' + NOT_LISTED + "</div>"
        : '<div class="v">' + esc(r.v) + (r.check ? ' <span class="chk">check by VIN</span>' : "") + "</div>";
      return '<div class="spec"><div class="k">' + esc(r.k) + "</div>" + body + "</div>";
    }).join("");
    plate.classList.add("show");
  }

  /* The single bolt pattern written into an entry name, e.g. "Wheel, 5x120,
     Insignia A" -> "5x120". Names stating several patterns (or none) give null. */
  function wheelPcd(name) {
    var seen = {}, n = 0;
    String(name || "").replace(/\b([4-8])\s*[x×]\s*(\d{3}(?:[.,]\d+)?)\b/gi, function (m, lugs, dia) {
      var key = lugs + "x" + dia.replace(",", ".");
      if (!seen[key]) { seen[key] = true; n += 1; }
      return m;
    });
    return n === 1 ? Object.keys(seen)[0] : null;
  }

  /* Prominent Wheels spec line: what part, what pattern. Title-derived only. */
  function wheelSpecHTML(part) {
    if (!part || state.cat !== "Wheels") return "";
    var pcd = wheelPcd(part.name);
    var kind = /^Hub only/i.test(part.name) ? "Hub only — not the wheel or bearing"
      : /^Wheel \(rim\) only/i.test(part.name) ? "Wheel (rim) only — not the hub or bearing"
      : /^TPMS sensor only/i.test(part.name) ? "TPMS sensor only — not the valve stem"
      : /^Tyre pressure valve stem only/i.test(part.name) ? "Valve stem only — not the TPMS sensor" : "";
    if (!kind && !pcd) return "";
    var chips = [];
    if (pcd) chips.push("<span>Pattern " + esc(pcd.replace("x", "×")) + "</span>");
    var seen = {};
    (part.entries || []).forEach(function (e) {
      specsOf(e).forEach(function (s) { if (s[0] !== "Pattern") seen[s[0] + " " + s[1]] = 1; });
    });
    Object.keys(seen).slice(0, 4).forEach(function (s) { chips.push("<span>" + esc(s) + "</span>"); });
    return '<article class="donor"><div class="body">' +
      (kind ? '<p class="note"><b>Interchangeable: ' + esc(kind) + "</b></p>" : "") +
      (chips.length ? '<div class="specs">' + chips.join("") + "</div>" : "") +
      "</div></article>";
  }

  /* The car's own bolt pattern, taken only from wheels/hub entries that name
     its generation or chassis code outright. Null when the data does not say. */
  function carPcd(v, all) {
    if (!v || !all) return null;
    var seen = {};
    all.forEach(function (e) {
      if (e.category !== "Wheels") return;
      var names = (e.fitsVehicles || []).some(function (f) { return fitsCar(f, v, true); });
      if (!names) return;
      var p = wheelPcd(e.partName);
      if (p) seen[p] = true;
    });
    var keys = Object.keys(seen);
    return keys.length === 1 ? keys[0] : null;
  }

  /* ---------- the car's own entries ---------- */
  /* A part sits in the parts file of the make whose page lists it, but it can
     name cars of other makes in fitsVehicles (the GM W-body head parts are on
     the Chevrolet page and name Buick Regal too). vehicle-groups.js, rebuilt
     from the data, says which groups hold entries for a car, so the finder
     shows every part the data says bolts on, not just the ones in the car's own
     make file. */
  function carGroups(v) {
    if (!v) return [];
    var own = groupOf(v);
    var map = window.VEHICLE_GROUPS || {};
    var key = [v.make, v.model, v.generation, v.yearStart, v.yearEnd].join("|");
    var out = own ? [own] : [];
    (map[key] || []).forEach(function (g) {
      if (g !== own && GROUPS[g] && out.indexOf(g) < 0) out.push(g);
    });
    return out;
  }

  function withExtraGroups(v, fn) {
    var ids = carGroups(v).slice(1).filter(function (g) { return GROUP_STATE[g] !== "ready"; });
    if (!ids.length) { fn(); return; }
    var left = ids.length;
    ids.forEach(function (g) {
      loadGroup(g, function () {
        left -= 1;
        if (left === 0) fn();
      });
    });
  }

  function carEntries() {
    var v = currentVehicle();
    var ids = carGroups(v);
    var all = [];
    ids.forEach(function (g) { if (PART_CACHE[g]) all = all.concat(PART_CACHE[g]); });
    if (!v || !all.length) return [];
    if (v._entries) return v._entries;

    var pcd = carPcd(v, all);
    var seenEntry = {};
    var mine = all.filter(function (e) {
      var fits = (e.fitsVehicles || []).some(function (f) { return fitsCar(f, v); });
      if (!fits) return false;
      var ekey = [e.category, e.partName, e.partCode || ""].join("|");
      if (seenEntry[ekey]) return false;
      seenEntry[ekey] = 1;
      /* A wheel that states one bolt pattern the car does not have cannot fit,
         even when a year range made it look like it did. */
      if (pcd && e.category === "Wheels") {
        var p = wheelPcd(e.partName);
        if (p && p !== pcd) return false;
      }
      return true;
    });
    /* Only cache once every group that can hold this car's parts is loaded. */
    if (ids.every(function (g) { return !!PART_CACHE[g]; })) v._entries = mine;
    return mine;
  }

  function groupsOfEntries(list, cat) {
    var map = {}, out = [];
    list.forEach(function (e) {
      if (e.category !== cat) return;
      var key = e.partName;
      if (!map[key]) { map[key] = { name: key, entries: [] }; out.push(map[key]); }
      map[key].entries.push(e);
    });
    out.forEach(function (p) {
      p.verified = p.entries.every(function (e) { return !e.uncertain && e.boltOn; });
    });
    out.sort(function (a, b) { return az(a.name, b.name); });
    return out;
  }

  /* A part opened from a part-number result can belong to a parts file this car
     does not normally load; PIN carries that one entry so the part view shows it
     exactly as if it had been picked by car. */
  function withPinned(list) {
    if (!PIN || !PIN.entry) return list;
    var pe = PIN.entry;
    if (pe.boltOn === false) return list;
    for (var i = 0; i < list.length; i++) {
      if (list[i] === pe || (list[i].partCode === pe.partCode && list[i].partName === pe.partName && list[i].category === pe.category)) return list;
    }
    return list.concat([pe]);
  }

  function clearPin() {
    if (!PIN) return;
    PIN = null;
    VEHICLES.forEach(function (v) { v._entries = null; });
  }

  function catParts(cat) {
    return groupsOfEntries(withPinned(carEntries().filter(function (e) { return e.boltOn !== false; })), cat);
  }

  /* Every system the data can hold, not just the four headline ones — the plate
     has specs for each, so each has to be pickable in step 2. */
  function isKnownCat(c) {
    if (!c) return false;
    if (MAIN_CATS.some(function (x) { return x.id === c; })) return true;
    return Object.prototype.hasOwnProperty.call(OTHER_CATS, c);
  }

  var EXTRA_ICON = '<path d="M27 8.5a6.5 6.5 0 0 1-8.6 8.6l-7 7a3 3 0 0 1-4.3-4.3l7-7A6.5 6.5 0 0 1 22.7 4L18.9 7.8l2.3 2.3L25 6.3a6.5 6.5 0 0 1 2 2.2Z"/>';
  var EXTRA_CATS = Object.keys(OTHER_CATS).map(function (id) {
    return { id: id, label: CAT_LABEL[id] || id, icon: EXTRA_ICON };
  });
  /* Systems A-Z by label everywhere (ids unchanged). */
  var ALL_CATS = MAIN_CATS.concat(EXTRA_CATS).sort(function (a, b) { return az(a.label, b.label); });

  /* ---------- Wave 8 presentation counts ----------
     Depth that exists, shown honestly. Every number below is counted from
     the same entries the finder itself shows for this car (carEntries():
     fitsCar + generation/sibling vetoes + vehicle-groups + wheel-PCD
     filter, deduped), plus a pinned cross-reference entry when one is on
     screen, so the per-car total, the per-system counts and the part list
     always add up to the same thing.
       total      = every entry listed for this car
       boltOn     = entries with boltOn !== false (the bolt-on results)
       verified   = bolt-on entries that are not uncertain (two sources)
       checkFirst = boltOn - verified
       swaps      = boltOn === false, always counted separately, never
                    folded into the bolt-on numbers
     Counts are only shown once every parts file that can hold this car's
     entries has loaded; while loading (or after a load error) the UI says
     so instead of printing a partial number as if it were the total. */
  function carCounts(entriesIn) {
    var v = currentVehicle();
    if (!v) return null;
    var ids = carGroups(v);
    var state = !ids.length || !groupOf(v) ? "none"
      : ids.some(function (g) { return GROUP_STATE[g] === "error"; }) ? "error"
      : ids.every(function (g) { return GROUP_STATE[g] === "ready"; }) ? "ready"
      : "loading";
    /* Always counted from what is loaded so category buttons can stay
       usable on partial data; renderers only print the numbers when
       state is "ready", never a partial count as if it were the total. */
    var entries = entriesIn || withPinned(carEntries());
    var cats = ALL_CATS.map(function (ct) {
      return { id: ct.id, label: ct.label, n: 0, verified: 0, swaps: 0, parts: {} };
    });
    var byId = {};
    cats.forEach(function (c) { byId[c.id] = c; });
    var out = { state: state, total: entries.length, boltOn: 0, verified: 0,
                checkFirst: 0, swaps: 0, systems: 0, systemsTotal: cats.length, cats: cats };
    entries.forEach(function (e) {
      var c = byId[e.category];
      if (!c) {
        /* A category outside the known twelve still counts, so the
           per-system numbers always sum to the per-car total. */
        c = { id: e.category, label: CAT_LABEL[e.category] || e.category || "Other",
              n: 0, verified: 0, swaps: 0, parts: {} };
        byId[e.category] = c;
        cats.push(c);
        out.systemsTotal = cats.length;
      }
      if (e.boltOn === false) { out.swaps += 1; c.swaps += 1; return; }
      out.boltOn += 1;
      c.n += 1;
      c.parts[e.partName] = 1;
      if (!e.uncertain && e.boltOn) { out.verified += 1; c.verified += 1; }
    });
    out.checkFirst = out.boltOn - out.verified;
    cats.forEach(function (c) {
      c.partCount = Object.keys(c.parts).length;
      delete c.parts;
      if (c.n > 0) out.systems += 1;
    });
    return out;
  }

  /* Per-car strip under the spec plate (step 1). Reads carCounts(), so it
     can never disagree with the step 2 part tree — the one selector.
     (Step 3 used to repeat systems as tap-to-switch pills; removed
     2026-12-31, Ray: duplicate selector.) */
  function renderCarCounts() {
    var strip = $("carCounts");
    if (!strip) return;
    var v = currentVehicle();
    if (MODE === "reverse" || !v || !groupOf(v)) {
      strip.hidden = true; strip.innerHTML = "";
      return;
    }
    var cc = carCounts();
    if (strip) {
      strip.hidden = false;
      if (cc.state === "loading") {
        strip.innerHTML = '<span class="dim">Counting the entries listed for this car…</span>';
      } else if (cc.state !== "ready") {
        strip.innerHTML = '<span class="dim">Entry counts unavailable — a parts file did not load.</span>';
      } else if (!cc.total) {
        strip.innerHTML = "<b>0</b> entries listed for this car yet — a gap in the data, not a fitment claim.";
      } else {
        strip.innerHTML =
          "<b>" + cc.total + "</b> " + (cc.total === 1 ? "entry" : "entries") + " listed for this car — " +
          "<b>" + cc.boltOn + "</b> bolt-on (<span class=\"ok\"><b>" + cc.verified + "</b> verified</span> · " +
          "<b>" + cc.checkFirst + "</b> CHECK FIRST)" +
          (cc.swaps ? " + <b>" + cc.swaps + "</b> " + (cc.swaps === 1 ? "swap" : "swaps") + " kept separate" : "") +
          ' <span class="dim">· bolt-on parts in <b>' + cc.systems + "</b> of " + cc.systemsTotal + " systems</span>";
      }
    }
  }

  function selectedPart() {
    if (!state.cat || !state.partName) return null;
    var list = catParts(state.cat);
    for (var i = 0; i < list.length; i++) if (list[i].name === state.partName) return list[i];
    return null;
  }

  /* ---------- rendering: step 2 (part tree) ----------
     Our own spin on a tree selector: search box on top, systems expand
     inline A-Z, ONLY systems with parts for this car are listed (no
     "none yet" tiles), part rows A-Z with verified/CHECK FIRST badge
     and donor count. Counts come from carCounts(), same as everywhere. */
  function renderCats() {
    var v = currentVehicle();
    var grid = $("catGrid");
    if (!grid) return;
    if (!v) {
      grid.innerHTML = '<p class="treenote">Pick your car above — its parts list shows here.</p>';
      renderCarCounts();
      return;
    }
    var cc = carCounts();
    if (cc.state === "loading") {
      grid.innerHTML = '<p class="treenote">Counting the parts listed for this car…</p>';
      renderCarCounts();
      return;
    }
    if (cc.state !== "ready") {
      grid.innerHTML = '<p class="treenote">Parts list unavailable — a parts file did not load.</p>';
      renderCarCounts();
      return;
    }
    if (state.cat && treeOpen[state.cat] === undefined) treeOpen[state.cat] = true;
    var q = partQuery.trim().toLowerCase();
    var html = "", shown = 0;
    cc.cats.slice().sort(function (a, b) { return az(a.label, b.label); }).forEach(function (c) {
      if (!c.n) return; /* no parts in this system for this car: not listed */
      var parts = catParts(c.id);
      if (q) parts = parts.filter(function (p) { return p.name.toLowerCase().indexOf(q) >= 0; });
      if (q && !parts.length) return;
      shown += 1;
      var open = q ? true : !!treeOpen[c.id];
      html += '<div class="treecat' + (open ? " open" : "") + '">' +
        '<button type="button" data-cat="' + esc(c.id) + '" aria-expanded="' + open + '" aria-label="' +
          esc(c.label + ": " + plural(c.n, "entry", "entries") + ", " + c.verified + " verified, " +
              plural(c.partCount, "part", "parts")) + '">' +
        '<span class="chev" aria-hidden="true">›</span>' +
        '<span class="tl">' + esc(c.label) + "</span>" +
        '<span class="tc">' + plural(c.partCount, "part", "parts") +
          (c.verified ? ' · <span class="ok">' + c.verified + " ✓</span>" : "") + "</span></button>";
      if (open) {
        html += '<ul class="treeparts">' + parts.map(function (p) {
          var cards = donorCardsFor(p);
          var badge = p.verified
            ? '<span class="badge v">✓ Verified</span>'
            : '<span class="badge c">CHECK FIRST</span>';
          var dc = plural(cards.length, "donor", "donors") +
            (p.entries.length > 1 ? " · " + p.entries.length + " entries" : "");
          var wpcd = c.id === "Wheels" ? wheelPcd(p.name) : null;
          if (wpcd) dc = "Pattern " + wpcd.replace("x", "×") + " · " + dc;
          return '<li><button type="button" class="treepart" data-part="' + esc(p.name) +
            '" data-partcat="' + esc(c.id) + '" aria-pressed="' + (state.cat === c.id && state.partName === p.name) +
            '" aria-label="' + esc(p.name + " — " + (p.verified ? "verified" : "check first") + ", " + dc) + '">' +
            '<span class="pn">' + esc(p.name) + "</span>" + badge +
            '<span class="dc">' + esc(dc) + "</span></button></li>";
        }).join("") + "</ul>";
      }
      html += "</div>";
    });
    if (!shown) {
      html = '<p class="treenote">' + (q
        ? "No part matching “" + esc(partQuery.trim()) + "” listed for this car yet. Clear the search to browse every system."
        : "No parts listed for this car yet — a gap in the data, not a fitment claim.") + "</p>";
    }
    grid.innerHTML = html;
    renderCarCounts();
  }

  function renderParts() {
    /* Parts live inside the tree now; keep the old call sites working. */
    var note = $("partNote");
    if (note) note.hidden = true;
    renderCats();
  }

  /* ---------- rendering: step 3 ---------- */
  function donorCardsFor(part) {
    var v = currentVehicle();
    var cards = [], seen = {};

    function add(name, entry) {
      var key = name + "|" + entry.partCode;
      if (seen[key]) return;
      seen[key] = 1;
      cards.push({
        name: name,
        status: (!entry.uncertain && entry.boltOn) ? "v" : "c",
        specs: specsOf(entry),
        part: entry.partName,
        code: entry.partCode,
        notes: entry.notes || "",
        sources: entry.sources,
        pull: entry.pull
      });
    }

    part.entries.forEach(function (e) {
      (e.fitsVehicles || []).forEach(function (f) {
        if (!fitsCar(f, v)) add(f, e);
      });
      (e.donorVehicles || []).forEach(function (d) { add(d, e); });
    });

    cards.sort(function (a, b) { return az(a.name, b.name) || az(a.code || "", b.code || ""); });
    return cards;
  }

  /* Source citations recorded on an entry (`sources` in the data: an array
     of "Label https://..." strings, bare URLs, plain labels, or objects
     with label/title/name/source + url/href/link). Rendered as the label
     plus a numbered link — a raw URL is never shown as text, so a long
     percent-encoded manual link cannot blow out a phone-width card.
     Only the label is percent-decoded (malformed "%" is left as-is); the
     href keeps its original encoding. Sources copied from the entry's
     pull guide (`pull.sources`) are removal-procedure evidence, not
     fitment evidence, so they are suppressed here; when that leaves
     nothing, the fallback says so instead of dressing procedure sources
     up as proof of fit. */
  function decodeSourceLabel(label) {
    return String(label || "").replace(/(?:%[0-9A-Fa-f]{2})+/g, function (run) {
      try { return decodeURIComponent(run); } catch (e) { return run; }
    }).replace(/\s+/g, " ").trim();
  }

  function parseSource(s) {
    var label = "", url = "";
    if (typeof s === "string") {
      label = s.trim();
    } else if (s && typeof s === "object") {
      label = String(s.label || s.title || s.name || s.source || "").trim();
      url = String(s.url || s.href || s.link || "").trim();
      if (label && label === url) label = "";
    } else {
      return null;
    }
    /* Pull every URL token out of the label text; keep the first as the
       link so no raw URL survives into the rendered label. */
    var urls = label.match(/https?:\/\/[^\s"'<>]+/gi) || [];
    if (urls.length) {
      if (!url) url = urls[0];
      label = label.replace(/https?:\/\/[^\s"'<>]+/gi, " ");
    } else if (/\bwww\.[^\s"'<>]+/i.test(label)) {
      var www = label.match(/\bwww\.[^\s"'<>]+/i)[0];
      if (!url) url = "https://" + www;
      label = label.replace(/\bwww\.[^\s"'<>]+/gi, " ");
    }
    /* Trim sentence punctuation / an unbalanced closer stuck to the URL. */
    url = url.replace(/[.,;]+$/, "");
    while (/\)$/.test(url) &&
           (url.match(/\)/g) || []).length > (url.match(/\(/g) || []).length) {
      url = url.slice(0, -1);
    }
    if (!/^https?:\/\/[^\s"'<>]+$/i.test(url)) url = "";
    label = decodeSourceLabel(label)
      .replace(/^[\s\-–—:;·|]+/, "")
      .replace(/[\s\-–—:;·|]+$/, "")
      .trim();
    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(label)) label = "";
    if (!label && url) {
      var host = url.match(/^https?:\/\/(?:www\.)?([^\/:?#]+)/i);
      label = host ? host[1] : "Source";
    }
    if (!label) return null;
    return { label: label, url: url, key: label.toLowerCase() + "|" + url.toLowerCase() };
  }

  function sourcesHTML(entry) {
    var raw = entry && entry.sources;
    if (typeof raw === "string") raw = [raw];
    if (!Array.isArray(raw)) return '<p class="note sources dim">Sources not recorded on this entry \u2014 verify by VIN or OEM part number.</p>';
    var pullRaw = entry && entry.pull && entry.pull.sources;
    if (typeof pullRaw === "string") pullRaw = [pullRaw];
    var pullKeys = {};
    if (Array.isArray(pullRaw)) {
      pullRaw.forEach(function (s) {
        var p = parseSource(s);
        if (p) pullKeys[p.key] = 1;
      });
    }
    var seen = {}, list = [], suppressed = 0;
    raw.forEach(function (s) {
      var p = parseSource(s);
      if (!p || seen[p.key]) return;
      seen[p.key] = 1;
      if (pullKeys[p.key]) { suppressed += 1; return; }
      list.push(p);
    });
    if (!list.length) {
      if (suppressed) {
        return '<p class="note sources dim">Fitment sources not recorded separately on this entry \u2014 the sources recorded here are pull-guide (removal) sources, not fitment evidence. See the notes for this part and verify by VIN or OEM part number.</p>';
      }
      return '<p class="note sources dim">Sources not recorded on this entry \u2014 treat the badge as the claim and verify by VIN or OEM part number.</p>';
    }
    var shown = list.slice(0, 6);
    var parts = shown.map(function (p, i) {
      var label = p.label.length > 160 ? p.label.slice(0, 157).trim() + "\u2026" : p.label;
      return esc(label) + (p.url
        ? ' <a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">[' + (i + 1) + "]</a>"
        : "");
    });
    if (list.length > shown.length) {
      parts.push("+" + (list.length - shown.length) + " more recorded");
    }
    return '<p class="note sources"><b>Sources:</b> ' + parts.join(" \u00b7 ") + "</p>";
  }

  function donorHTML(card) {
    var badge = card.status === "v"
      ? '<span class="badge v">✓ Verified bolt-on</span>'
      : '<span class="badge c">Check first</span>';
    var yr = (card.name.match(/(?:19|20)\d{2}\s*[-–]\s*(?:19|20)\d{2}/) || [""])[0].replace(/-/g, "–");
    var specs = card.specs.map(function (s) {
      return "<span>" + esc(s[0]) + " " + esc(s[1]) + "</span>";
    }).join("");

    return '<article class="donor' + (card.status === "v" ? " verified" : "") + '">' +
      '<div class="yr"><span class="y">' + esc(yr || "—") + '</span><span class="g">donor</span></div>' +
      '<div class="body"><h3>' + esc(card.name) + "</h3>" +
        '<p class="note">' + esc(card.part) + "</p>" +
        (specs ? '<div class="specs">' + specs + "</div>" : "") +
        (card.status === "c" && card.notes
          ? '<p class="note checknote"><b>Check first \u2014 what to compare:</b> ' + esc(String(card.notes).slice(0, 420)) + "</p>"
          : "") +
        sourcesHTML(card) +
      "</div>" + badge + "</article>";
  }

  /* ---------- pull guide (finder) ----------
     Same markup and classes as the full-list cards. Only rendered from a
     `pull` object in the data; a part without one gets no section at all. */
  function pgLbFt(note) {
    var m = String(note || "").match(/(\d+(?:\.\d+)?)\s*(?:lb-?ft|ft-?lbs?|ftlbs?)\b/i);
    return m ? m[1] : "";
  }

  function pgNoteRest(note) {
    var s = String(note || "");
    if (!pgLbFt(s)) return s.trim();
    s = s.replace(/(\d+(?:\.\d+)?)\s*(?:lb-?ft|ft-?lbs?|ftlbs?)\b/i, "");
    s = s.replace(/^[\s;,./\\\u2014\u2013-]+/, "").replace(/\s{2,}/g, " ");
    return s.trim();
  }

  function pgTorqueHTML(rows) {
    var items = (rows || []).map(function (r) {
      if (!r) return "";
      var val = [];
      if (r.nm != null && r.nm !== "") val.push(esc(r.nm) + " Nm");
      var lbs = pgLbFt(r.note);
      if (lbs) val.push(lbs + " lb-ft");
      var rest = pgNoteRest(r.note);

      var line = "<b>" + esc(r.fastener || "Fastener") + "</b>";
      if (val.length) line += " \u2014 " + val.join(" / ");
      if (rest) line += (/^\(/.test(rest) ? " " : " \u00b7 ") + esc(rest);
      if (r.uncertain) line += ' <span class="tag grey">Check first</span>';
      return "<li>" + line + "</li>";
    }).filter(Boolean).join("");

    return items ? '<ul class="pg-torque">' + items + "</ul>" : "";
  }

  function pullGuideHTML(p) {
    var g = p && p.pull;
    if (!g || typeof g !== "object") return "";

    var sockets = (g.socketsMm || []).filter(function (s) { return s != null && s !== ""; });
    var sae = (g.socketsIn || []).filter(function (s) { return s != null && s !== ""; });
    var tools = (g.tools || []).filter(Boolean);
    var rows = g.torqueNm || [];
    var t = g.timeMin;

    if (!sockets.length && !sae.length && !tools.length && !rows.length && !t &&
        g.difficulty == null && !g.notes) return "";

    var out = '<div class="pullguide">' +
      '<p class="pg-title"><b>Pull guide</b>' +
      (g.uncertain ? ' <span class="tag grey">Check first</span>' : "") + "</p>";

    if (sockets.length) {
      var plain = sockets.every(function (s) { return /^\d+(\.\d+)?$/.test(String(s)); });
      out += '<p class="pg-row"><b>Sockets:</b> ' +
        esc(sockets.map(function (s) { return String(s); }).join(", ")) + (plain ? " mm" : "") + "</p>";
    }
    if (sae.length) {
      out += '<p class="pg-row"><b>SAE sockets:</b> ' +
        esc(sae.map(function (s) { return String(s); }).join(", ")) + " in</p>";
    }
    if (tools.length) out += '<p class="pg-row"><b>Tools:</b> ' + esc(tools.join(", ")) + "</p>";
    if (rows.length) out += pgTorqueHTML(rows);

    var time = "";
    if (t && typeof t === "object") {
      if (t.min != null && t.max != null && String(t.min) !== String(t.max)) time = t.min + "\u2013" + t.max + " min";
      else if (t.min != null) time = t.min + " min";
      else if (t.max != null) time = t.max + " min";
    } else if (t) {
      time = String(t);
    }
    if (time) out += '<p class="pg-row"><b>Time:</b> ' + esc(time) + "</p>";
    if (g.difficulty != null && g.difficulty !== "") {
      out += '<p class="pg-row"><b>Difficulty:</b> ' + esc(g.difficulty) + " / 5</p>";
    }
    if (g.notes) out += '<p class="pg-note">' + esc(g.notes) + "</p>";

    return out + "</div>";
  }

  function fillDeferredSections(part) {
    var pnLine = $("partNumbers"), wytSection = $("wytSection"), kiSection = $("kiSection");
    function fill() {
      var cur = selectedPart();
      if (!cur || cur.name !== part.name) return;
      if (pnLine) {
        var partNums = xrefNumbersForPart(part);
        if (partNums.length) {
          pnLine.hidden = false;
          pnLine.innerHTML = "<b>Part numbers:</b> " + esc(partNums.join(" \u00b7 ")) +
            ' <span class="dim">(cross-reference numbers recorded for this part \u2014 compare before buying)</span>';
        }
      }
      if (wytSection) {
        var wyt = wytFor(state.cat, part.name);
        if (wyt) { wytSection.hidden = false; wytSection.innerHTML = wytHTML(wyt); }
      }
      if (kiSection) {
        var kis = knownIssuesFor(state.cat, part.name, currentVehicle());
        if (kis.length) { kiSection.hidden = false; kiSection.innerHTML = knownIssuesHTML(kis); }
      }
    }
    if (DEFERRED_STATE === "ready") fill();
    else loadDeferred(function (err) { if (!err) fill(); });
  }

  function renderResults() {
    var v = currentVehicle();
    var count = $("resCount"), list = $("donorList"), tip = $("yardTip");
    var swapWrap = $("swapWrap"), swapList = $("swapList");
    var guide = $("findGuide");
    var group = groupOf(v);

    var wytSection = $("wytSection"), pnLine = $("partNumbers"), kiSection = $("kiSection");
    swapWrap.hidden = true;
    swapList.innerHTML = "";
    tip.hidden = true;
    guide.innerHTML = "";
    guide.hidden = true;
    if (pnLine) { pnLine.hidden = true; pnLine.innerHTML = ""; }
    if (wytSection) { wytSection.hidden = true; wytSection.innerHTML = ""; }
    if (kiSection) { kiSection.hidden = true; kiSection.innerHTML = ""; }
    renderResultBar(null);

    if (!v) {
      count.textContent = state.make ? state.make + " — coming soon" : "";
      list.innerHTML = state.make
        ? '<div class="empty"><b>' + esc(state.make) + "</b> is on the roadmap. Its slot in the finder is already here — when its cars and parts are built, they drop into this layout with nothing to redesign.</div>"
        : "";
      updateSticky();
      return;
    }

    if (!group) {
      count.textContent = "no parts indexed yet";
      list.innerHTML = '<div class="empty">This car’s generation is in the vehicle list, but its parts slice has not been built yet. <a href="finder">Start again</a> or open a full list from the footer.</div>';
      updateSticky();
      return;
    }

    if (GROUP_STATE[group] === "loading") {
      count.textContent = "loading the parts file…";
      list.innerHTML = '<div class="empty">Loading ' + esc(GROUPS[group].label) + " parts…</div>";
      updateSticky();
      return;
    }
    if (GROUP_STATE[group] === "error") {
      var triesLeft = GROUP_MAX_TRIES - (GROUP_TRIES[group] || 0);
      count.textContent = "could not load";
      list.innerHTML = '<div class="empty">The parts file for ' + esc(GROUPS[group].label) + " did not load. Check your connection and try again." +
        (triesLeft > 0 ? ' <button type="button" class="act ghost" id="retryGroup">Try again</button>' : " Reload the page to try again.") + "</div>";
      var retryBtn = $("retryGroup");
      if (retryBtn) retryBtn.addEventListener("click", function () { loadGroup(group, function () { renderAll(); }, true); });
      updateSticky();
      return;
    }

    var part = selectedPart();
    if (!part) {
      var cc0 = carCounts();
      count.textContent = cc0 && cc0.state === "ready"
        ? plural(cc0.boltOn, "bolt-on entry", "bolt-on entries") + " for this car · " +
          cc0.verified + " verified · " + cc0.checkFirst + " CHECK FIRST — pick a part"
        : state.cat ? "pick a part" : "";
      list.innerHTML = '<div class="empty">Pick a part in step 2 and every car you can take it from shows up here.</div>';
      updateSticky();
      return;
    }

    renderResultBar(part);

    var cards = donorCardsFor(part);
    var shown = cards.filter(function (c) { return !state.verifiedOnly || c.status === "v"; });

    var vdCount = cards.filter(function (c) { return c.status === "v"; }).length;
    count.textContent = plural(shown.length, "donor", "donors") + " shown for " + part.name +
      " — " + years(v) + " " + v.make + " " + v.model +
      " · " + vdCount + " verified · " + (cards.length - vdCount) + " CHECK FIRST" +
      (state.verifiedOnly && cards.length > vdCount ? " (CHECK FIRST hidden)" : "");

    if (!shown.length) {
      list.innerHTML = wheelSpecHTML(part) + (state.verifiedOnly
        ? '<div class="empty">No <b>verified</b> donors for this part. Untick “Verified bolt-ons only” to see the check-first options.</div>'
        : '<div class="empty">' + (part.entries.some(function (e) { return !e.uncertain && e.boltOn; })
            ? "Verified for this car, but <b>no other donor listed</b> in our data yet \u2014 treat it as a new replacement only."
            : "No other car is listed for this part yet in our data \u2014 treat it as a new replacement only.") +
          ' <a href="' + GROUPS[group].page + '">See the full list \u203a</a></div>');
    } else {
      list.innerHTML = wheelSpecHTML(part) + shown.map(donorHTML).join("") +
        '<p class="partnote">Full list for every part on this car: <a href="' + GROUPS[group].page + '">' + esc(GROUPS[group].label) + " ›</a></p>";
    }

    /* yard tip: the notes from the most-supported entry for the chosen part */
    var primary = part.entries.slice().sort(function (a, b) {
      var an = (a.donorVehicles || []).length + (a.fitsVehicles || []).length;
      var bn = (b.donorVehicles || []).length + (b.fitsVehicles || []).length;
      if (a.uncertain !== b.uncertain) return a.uncertain ? 1 : -1;
      return bn - an;
    })[0];
    if (primary && primary.notes) {
      tip.hidden = false;
      /* Tip-friendly: lead with the first useful sentence or two, keep the
         full research notes one tap away instead of a wall of text. */
      var noteText = String(primary.notes).trim();
      var sentences = noteText.match(/[^.!?]+[.!?]+/g) || [noteText];
      var short = "";
      for (var si = 0; si < sentences.length && short.length < 200; si++) {
        short += sentences[si].trim() + " ";
      }
      short = short.trim();
      var rest = noteText.slice(short.length).trim();
      tip.innerHTML = "<b>Yard tip — " + esc(years(v) + " " + v.make + " " + v.model) + ":</b> " + esc(short) +
        (rest ? ' <details class="tipmore"><summary>full notes</summary><p>' + esc(rest) + "</p></details>" : "");
    }

    /* pull guide: the entry behind the yard tip, or the first entry that
       actually carries one. Never invented for an entry without `pull`. */
    var guideEntry = (primary && primary.pull) ? primary : part.entries.filter(function (e) { return e && e.pull; })[0];
    var guideHTML = pullGuideHTML(guideEntry);
    if (guideHTML) {
      guide.hidden = false;
      guide.innerHTML = guideHTML;
    }

    /* Part numbers / while-you're-there / known issues come from deferred
       data: fill now if it is already here, else load it and fill then —
       only if the same part is still picked. */
    fillDeferredSections(part);

    var swaps = carEntries().filter(function (e) { return e.category === state.cat && e.boltOn === false; });
    if (swaps.length) {
      swapWrap.hidden = false;
      swapList.innerHTML = swaps.map(function (e) {
        return '<div class="swap"><div class="sh"><span class="badge s">Swap — not bolt-on</span><h4>' + esc(e.partName) + "</h4></div>" +
          (e.notes ? "<p>" + esc(e.notes) + "</p>" : "") + sourcesHTML(e) + "</div>";
      }).join("");
    }

    updateSticky();
  }

  /* ---------- My Garage (this browser only) ---------- */
  function currentCarRecord() {
    var v = currentVehicle();
    if (!v) return null;
    return { make: v.make, model: v.model, genIdx: state.genIdx, generation: v.generation, years: years(v), sub: state.sub || "", trim: state.trim || "" };
  }

  function refreshSaveButton() {
    var btn = $("saveGarage"), note = $("saveNote");
    if (!btn) return;
    var car = currentCarRecord();
    var store = window.IXStore;
    btn.disabled = !car;
    btn.classList.remove("saved");
    if (!car) {
      btn.textContent = "Save to my Garage";
      if (note) note.textContent = "";
      return;
    }
    var saved = store && store.inGarage(car);
    btn.textContent = saved ? "In your Garage ✓" : "Save to my Garage";
    if (saved) btn.classList.add("saved");
    if (note) note.innerHTML = saved ? '<a href="my-garage">Open My Garage ›</a>' : "";
  }

  /* ---------- result actions: this fit my car, pull list, wrong info ---------- */
  function partKeyOf(part) {
    for (var i = 0; i < part.entries.length; i++) {
      if (part.entries[i].partCode) return part.entries[i].partCode;
    }
    return part.name;
  }

  function wrongInfoHref(v, part) {
    var car = years(v) + " " + v.make + " " + v.model + (v.generation ? " · " + v.generation : "");
    return "report-problem?car=" + encodeURIComponent(car) +
      "&part=" + encodeURIComponent(part ? part.name : "") +
      "&cat=" + encodeURIComponent(state.cat || "");
  }

  function countLine(n) {
    n = Number(n) || 0;
    if (!n) return "Fit confirmations: <b>0</b> — no one has confirmed this fit yet.";
    return "Fit confirmations: <b>" + n + "</b> — " +
      n + (n === 1 ? " person says" : " people say") + " this fit";
  }

  /* Community counts and the pull list sit beside the result. They never
     change a part's Verified / Check first status — only the data does. */
  function renderResultBar(part) {
    var bar = $("resultBar");
    if (!bar) return;
    var v = currentVehicle();
    if (!part || !v || MODE === "reverse") {
      bar.hidden = true;
      bar.innerHTML = "";
      return;
    }

    var store = window.IXStore;
    var key = partKeyOf(part);
    var alreadyPulled = store && store.inPull({ make: v.make, model: v.model, genIdx: state.genIdx, cat: state.cat, part: part.name });

    /* Junkyards entry: donor car names only ride in the URL — never a ZIP
       or location (the junkyards page is pure no-save; you enter ZIP there). */
    var jyDonors = donorCardsFor(part).slice(0, 12).map(function (c) {
      return c.name.slice(0, 100) + (c.status === "v" ? "~v" : "~c");
    });
    var jyHref = "junkyards?part=" + encodeURIComponent(part.name.slice(0, 120)) +
      "&car=" + encodeURIComponent((years(v) + " " + v.make + " " + v.model).slice(0, 120)) +
      (jyDonors.length ? "&donors=" + encodeURIComponent(jyDonors.join("|")) : "");

    bar.hidden = false;
    bar.innerHTML =
      '<button type="button" class="act go" id="fitBtn">This fit my car</button>' +
      '<span class="fitcount" id="fitCount">Fit confirmations: checking…</span>' +
      '<button type="button" class="act' + (alreadyPulled ? " done" : "") + '" id="pullBtn">' +
        (alreadyPulled ? "On your pull list ✓" : "Add to pull list") + "</button>" +
      '<a class="act ghost" href="pull-list">Pull list ›</a>' +
      '<a class="act go" href="' + esc(jyHref) + '">Find this part near you ›</a>' +
      '<button type="button" class="act ghost" id="copyLinkBtn" aria-label="Copy a link to this car and part">Copy link</button>' +
      '<a class="act ghost" id="wrongInfo" href="' + esc(wrongInfoHref(v, part)) + '">Wrong info?</a>' +
      '<a class="act ghost" href="submit-a-fit?car=' + encodeURIComponent((years(v) + " " + v.make + " " + v.model).slice(0, 200)) +
        '&part=' + encodeURIComponent(part.name.slice(0, 200)) + '&code=' + encodeURIComponent(key) + '">I bolted this on — submit a fit</a>' +
      '<span class="fitnote dim" id="communityFits"></span>' +
      '<div class="qabox" id="qaBox"></div>' +
      '<span class="fitnote dim">Fit confirmations are owner reports \u2014 they never change a Verified / CHECK FIRST badge.</span>';

    var fitBtn = $("fitBtn"), fitCount = $("fitCount"), pullBtn = $("pullBtn");
    var copyBtn = $("copyLinkBtn");
    if (copyBtn) copyBtn.addEventListener("click", function () {
      syncUrl();
      var url = location.href;
      function done() { copyBtn.textContent = "Link copied \u2713"; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { window.prompt("Copy this link:", url); });
      } else window.prompt("Copy this link:", url);
    });
    if (!store) {
      fitCount.textContent = "Fit confirmations need this browser's storage, which is switched off.";
      fitBtn.disabled = true;
      return;
    }

    var alreadyFit = false;
    try {
      alreadyFit = (JSON.parse(localStorage.getItem("ix.fits.v1") || "[]") || []).indexOf(key) >= 0;
    } catch (e) { alreadyFit = false; }
    if (alreadyFit) {
      fitBtn.disabled = true;
      fitBtn.textContent = "You confirmed this fit ✓";
    }

    if (store.approvedSubmissions) {
      store.approvedSubmissions(key).then(function (subs) {
        var box = $("communityFits");
        if (!box || !subs.length) return;
        box.innerHTML = "<b>Owner-reviewed community fits:</b> " + subs.map(function (s) {
          return esc(s.donor) + " → " + esc(s.car) + " (" + esc(s.details) + ")";
        }).join(" · ") + " — community reports, not a Verified badge.";
      }).catch(function () {});
    }
    (function renderQA() {
      var box = $("qaBox");
      if (!box || !store.qaList) return;
      var carLabel = years(v) + " " + v.make + " " + v.model;
      box.innerHTML = '<h3>Questions about this part</h3>' +
        '<p class="qanote">Ask about fit, tools, or what to check at the yard. Questions and answers are checked by the owner before they show — community help, not a Verified badge. Safety-critical work: verify against the factory manual.</p>' +
        '<div id="qaList"><p class="qanote">Loading questions…</p></div>' +
        '<form id="qaForm" class="qaform">' +
        '<label>Your question<textarea id="qaQ" maxlength="1000" required placeholder="e.g. Does the donor bracket work with my ABS sensor?"></textarea></label>' +
        '<label>Name (optional)<input id="qaName" maxlength="80" autocomplete="off" /></label>' +
        '<label style="position:absolute;left:-9999px" aria-hidden="true">Website<input id="qaWeb" tabindex="-1" autocomplete="off" /></label>' +
        '<button type="submit" class="act go">Ask — checked before it shows</button>' +
        '<span class="qanote" id="qaStatus" role="status"></span></form>';
      function drawQA(qs) {
        var list = $("qaList");
        if (!list) return;
        if (!qs.length) {
          list.innerHTML = '<p class="qanote">No approved questions yet for this part. Be the first to ask.</p>';
          return;
        }
        list.innerHTML = qs.map(function (q) {
          var ans = (q.answers || []).map(function (a) {
            return '<div class="qaans"><p>' + esc(a.answer) + '</p><p class="qanote">' + esc(a.name || "Community") + '</p></div>';
          }).join("");
          return '<div class="qaitem"><p><b>Q:</b> ' + esc(q.question) + '</p>' +
            '<p class="qanote">' + esc(q.name || "Community") + (q.car ? " · " + esc(q.car) : "") + '</p>' + ans +
            '<form class="qaform qaansform" data-qid="' + esc(q.id) + '">' +
            '<label>Your answer<textarea maxlength="1500" required placeholder="Only answer if you have actually done it."></textarea></label>' +
            '<label>Name (optional)<input maxlength="80" autocomplete="off" /></label>' +
            '<label style="position:absolute;left:-9999px" aria-hidden="true">Website<input tabindex="-1" autocomplete="off" /></label>' +
            '<button type="submit" class="act ghost">Answer — checked before it shows</button>' +
            '<span class="qanote" role="status"></span></form></div>';
        }).join("");
        Array.prototype.forEach.call(list.querySelectorAll(".qaansform"), function (f) {
          f.addEventListener("submit", function (e) {
            e.preventDefault();
            var fields = f.querySelectorAll("textarea,input");
            var status = f.querySelector("[role=status]");
            store.qaAnswer({ question_id: Number(f.getAttribute("data-qid")), answer: fields[0].value.trim(), name: fields[1].value.trim(), website: fields[2].value })
              .then(function (res) {
                status.textContent = res && res.ok ? "Thanks — answer is in the checking queue." : ((res && res.error) || "That did not go through.");
                if (res && res.ok) f.reset();
              }).catch(function () { status.textContent = "That did not go through — check your connection."; });
          });
        });
      }
      store.qaList(key).then(drawQA).catch(function () { drawQA([]); });
      $("qaForm").addEventListener("submit", function (e) {
        e.preventDefault();
        var status = $("qaStatus");
        store.qaAsk({ code: key, car: carLabel, part: part.name, question: $("qaQ").value.trim(), name: $("qaName").value.trim(), website: $("qaWeb").value })
          .then(function (res) {
            status.textContent = res && res.ok ? "Thanks — question is in the checking queue." : ((res && res.error) || "That did not go through.");
            if (res && res.ok) $("qaForm").reset();
          }).catch(function () { status.textContent = "That did not go through — check your connection."; });
      });
    })();
    store.fitCounts([key]).then(function (counts) {
      if ($("fitCount") !== fitCount) return;
      fitCount.innerHTML = countLine(counts[key] || 0);
    }).catch(function () {
      fitCount.textContent = "Fit confirmations unavailable right now.";
    });

    fitBtn.addEventListener("click", function () {
      if (fitBtn.disabled) return;
      fitBtn.disabled = true;
      fitBtn.textContent = "Saving…";
      store.confirmFit(key).then(function (res) {
        if (res && res.ok) {
          try {
            var seen = JSON.parse(localStorage.getItem("ix.fits.v1") || "[]") || [];
            if (seen.indexOf(key) < 0) seen.push(key);
            localStorage.setItem("ix.fits.v1", JSON.stringify(seen));
          } catch (e) { /* the count still went through */ }
          fitBtn.textContent = "You confirmed this fit ✓";
          fitCount.innerHTML = countLine(res.count || 0);
          return;
        }
        fitBtn.disabled = false;
        fitBtn.textContent = "This fit my car";
        fitCount.textContent = "That did not save — try again in a moment.";
      }).catch(function () {
        fitBtn.disabled = false;
        fitBtn.textContent = "This fit my car";
        fitCount.textContent = "That did not save — try again in a moment.";
      });
    });

    pullBtn.addEventListener("click", function () {
      var guideE = part.entries.filter(function (e) { return e && e.pull; })[0];
      var g = (guideE && guideE.pull) || {};
      var torqueRows = (g.torqueNm || []).map(function (r) {
        if (!r) return "";
        var bits = [r.fastener || "Fastener"];
        if (r.nm != null && r.nm !== "") bits.push(r.nm + " Nm");
        if (r.note) bits.push(String(r.note));
        if (r.uncertain) bits.push("CHECK FIRST");
        return bits.join(" — ");
      }).filter(Boolean);
      var socketBits = [];
      if ((g.socketsMm || []).length) socketBits.push(g.socketsMm.join(", ") + " mm");
      if ((g.socketsIn || []).length) socketBits.push(g.socketsIn.join(", ") + " in SAE");
      var cards = donorCardsFor(part);
      var res = store.addToPull({
        make: v.make,
        model: v.model,
        genIdx: state.genIdx,
        generation: v.generation,
        years: years(v),
        cat: state.cat,
        part: part.name,
        code: key,
        donors: cards.map(function (c) { return c.name; }),
        verifiedDonors: cards.filter(function (c) { return c.status === "v"; }).length,
        tools: (g.tools || []).filter(Boolean),
        sockets: socketBits.join(" · "),
        torque: torqueRows,
        difficulty: g.difficulty == null ? "" : g.difficulty
      });
      if (!res.ok) {
        fitCount.textContent = "That did not save — this browser's storage is full or blocked.";
        return;
      }
      pullBtn.textContent = res.already ? "Already on your pull list ✓" : "On your pull list ✓";
      pullBtn.classList.add("done");
    });
  }

  /* ---------- part-number search ---------- */
  /* Deferred data (OEM xref, while-you're-there, known issues): ~1.7MB that
     only matters once a part is picked or a number is searched. Loaded on
     first use, never on first paint. */
  var DEFERRED_STATE = "idle";   /* idle | loading | ready | error */
  var deferredWaiters = [];
  function loadDeferred(cb) {
    if (DEFERRED_STATE === "ready") { if (cb) cb(null); return; }
    if (cb) deferredWaiters.push(cb);
    if (DEFERRED_STATE === "loading") return;
    DEFERRED_STATE = "loading";
    var files = ["oem-part-number-xref-1.js?v=20270101src1", "oem-part-number-xref-2.js?v=20270101src1",
                 "while-youre-there.js?v=20270101src1", "known-issues-data.js?v=20270101src1"];
    var left = files.length, failed = false;
    files.forEach(function (src) {
      var s = document.createElement("script");
      s.src = src; s.async = false;
      function done(isErr) {
        if (isErr) failed = true;
        left -= 1;
        if (!left) {
          DEFERRED_STATE = failed ? "error" : "ready";
          var waiters = deferredWaiters; deferredWaiters = [];
          waiters.forEach(function (fn) { fn(failed ? "error" : null); });
        }
      }
      s.onload = function () { done(false); };
      s.onerror = function () { done(true); };
      document.head.appendChild(s);
    });
  }

  var PART_INDEX = null;
  var indexWaiters = null;

  function loadPartIndex(cb) {
    if (PART_INDEX) { cb(null); return; }
    if (indexWaiters) { indexWaiters.push(cb); return; }
    indexWaiters = [cb];
    var s = document.createElement("script");
    s.src = "parts-index.js?v=20270101src1";
    s.async = false;
    s.onload = function () {
      PART_INDEX = window.INTERCHANGE_INDEX || null;
      var waiters = indexWaiters;
      indexWaiters = null;
      waiters.forEach(function (fn) { fn(PART_INDEX ? null : "error"); });
    };
    s.onerror = function () {
      var waiters = indexWaiters;
      indexWaiters = null;
      waiters.forEach(function (fn) { fn("error"); });
    };
    document.head.appendChild(s);
  }

  function normCode(s) {
    return String(s == null ? "" : s).toUpperCase().replace(/[^A-Z0-9]/g, "");
  }

  function entryHasCode(e, needle) {
    if (normCode(e.partCode).indexOf(needle) >= 0) return true;
    if (normCode(e.partName).indexOf(needle) >= 0) return true;
    return normCode(e.notes).indexOf(needle) >= 0;
  }

  /* One box for everything: a query reads as a part code when every word mixes
     letters and digits (EK9, S650, "1999 Civic" and "brake pads" do not). */
  function looksLikePartCode(q) {
    var s = String(q || "").trim().toUpperCase();
    if (!s || !/[A-Z]/.test(s) || !/[0-9]/.test(s)) return false;
    if (!/^[A-Z0-9][A-Z0-9 .\/\-]*$/.test(s)) return false;
    var toks = s.split(/\s+/).filter(Boolean);
    if (toks.length > 4) return false;
    if (!toks.every(function (t) { return t.length >= 2 && /[A-Z]/.test(t) && /[0-9]/.test(t); })) return false;
    return /[\- ]/.test(s) || s.replace(/[^A-Z0-9]/g, "").length >= 8;
  }

  function runPartNumberSearch(raw) {
    var block = $("pnBlock"), list = $("pnList"), head = $("pnHead");
    if (!block || !list || !head) return;

    var needle = normCode(raw);
    block.hidden = false;
    if (needle.length < 3) {
      head.textContent = "Part number results";
      list.innerHTML = '<div class="empty">Type at least three characters of a part code or OEM number.</div>';
      return;
    }

    head.textContent = "Searching “" + raw.trim() + "”…";
    list.innerHTML = '<div class="empty">Loading the part-number index…</div>';
    block.scrollIntoView({ behavior: "smooth", block: "start" });

    loadPartIndex(function (err) {
      if (err) {
        head.textContent = "Part number results";
        list.innerHTML = '<div class="empty">The part-number index did not load. Check your connection and try again.</div>';
        return;
      }
      var tokens = PART_INDEX.tokens || {};
      var groups = {};
      Object.keys(tokens).forEach(function (tok) {
        if (tok.indexOf(needle) >= 0) {
          tokens[tok].forEach(function (g) { groups[g] = 1; });
        }
      });
      var keys = Object.keys(groups);
      if (!keys.length) {
        head.textContent = "No match for “" + raw.trim() + "”";
        list.innerHTML = '<div class="empty">No part code or OEM number in the data contains that. Check the number, or type a car and part (for example “1999 Civic brakes”) into the same box.</div>';
        return;
      }

      var left = keys.length, found = [];
      keys.forEach(function (g) {
        loadGroup(g, function (gerr) {
          if (!gerr) {
            (PART_CACHE[g] || []).forEach(function (e) {
              if (entryHasCode(e, needle)) found.push(e);
            });
          }
          left -= 1;
          if (left === 0) renderPartNumberResults(found, raw.trim());
        });
      });
    });
  }

  function renderPartNumberResults(entries, label) {
    var head = $("pnHead"), list = $("pnList");
    if (!entries.length) {
      head.textContent = "No match for “" + label + "”";
      list.innerHTML = '<div class="empty">Nothing in those part lists carries that number.</div>';
      return;
    }

    head.textContent = plural(entries.length, "entry", "entries") + " matching “" + label + "”";

    /* A part whose own code carries the number comes first; a note that merely
       mentions it comes after. */
    var needle = normCode(label);
    function rank(e) {
      var c = normCode(e.partCode);
      if (c === needle) return 0;
      if (c.indexOf(needle) >= 0) return 1;
      return 2;
    }
    entries.sort(function (a, b) {
      return rank(a) - rank(b) || String(a.partCode || "").localeCompare(String(b.partCode || ""));
    });

    function pnCard(e) {
      var status = e.boltOn === false ? "s" : (e.uncertain ? "c" : "v");
      var badge = status === "v" ? '<span class="badge v">✓ Verified bolt-on</span>'
        : status === "c" ? '<span class="badge c">Check first</span>'
        : '<span class="badge s">Swap — not bolt-on</span>';
      var fits = e.fitsVehicles || [];
      var donors = e.donorVehicles || [];
      var fitsLine = fits.length
        ? '<div class="specs"><span><b>' + (status === "s" ? "Swap listed for:" : "Fits:") + '</b> ' + esc(fits.slice(0, 6).join(" · ")) + (fits.length > 6 ? " …" : "") + "</span></div>"
        : '<div class="specs"><span>No car is listed for this entry.</span></div>';
      var donorLine = donors.length
        ? '<div class="specs"><span><b>Donor cars:</b> ' + esc(donors.slice(0, 6).join(" · ")) + (donors.length > 6 ? " …" : "") + "</span></div>"
        : "";
      return '<article class="donor' + (status === "v" ? " verified" : "") + '">' +
        '<div class="yr"><span class="y">' + esc(e.category || "Part") + '</span><span class="g">code</span></div>' +
        '<div class="body">' +
          "<h3>" + esc(e.partName) + "</h3>" +
          '<p class="note mono">' + esc(e.partCode || "") + "</p>" +
          fitsLine + donorLine + sourcesHTML(e) +
        "</div>" + badge + "</article>";
    }
    var shown = entries.slice(0, 60);
    var boltShown = shown.filter(function (e) { return e.boltOn !== false; });
    var swapShown = shown.filter(function (e) { return e.boltOn === false; });
    list.innerHTML =
      (boltShown.length ? '<h3 class="revhead">Bolt-on entries</h3>' + boltShown.map(pnCard).join("") : "") +
      (swapShown.length
        ? '<div class="swapwrap"><h3>Swap — not bolt-on</h3>' +
          '<p class="swaplead">These entries are swaps/conversions. They do not bolt straight on.</p>' +
          swapShown.map(pnCard).join("") + "</div>"
        : "") +
      (entries.length > 60 ? '<p class="partnote">Showing the first 60 of ' + entries.length + ". Type more of the number to narrow it.</p>" : "");
  }

  /* ---------- OEM / aftermarket part-number cross-reference ----------
     Both cross-reference data files are loaded; their numbers arrays are merged
     into one list. The top search box takes a real OEM, aftermarket or pad-shape
     part number typed straight in: normalize (uppercase, strip spaces, dashes,
     dots and slashes), match searchKeys — exact first, else prefix suggestions.
     Each hit resolves its part entry from the parts data and shows every car
     listed for that entry; several entries for one number stay separate. */
  var XREF_NUMBERS = null;
  var XREF_VIEW = null;
  var XREF_SUGG = null;
  var XREF_SEQ = 0;
  var PIN = null;

  /* Cross-reference `file` name -> the finder group that holds those parts.
     Derived from GROUPS so it can never drift from the served filenames
     (the old hand-written map used pre-rename names and resolved nothing;
     deriving it also covers BMW/Mercedes-Benz/MINI/Land Rover/Jaguar/
     Isuzu/Saab with no extra list to maintain). */
  var XREF_FILE_GROUP = {};
  Object.keys(GROUPS).forEach(function (g) {
    (GROUPS[g].files || []).forEach(function (pair) {
      XREF_FILE_GROUP[String(pair[0]).split("?")[0]] = g;
    });
  });
  XREF_FILE_GROUP["lighting-audio-data.js"] = "lighting";

  function xrefNumbers() {
    if (XREF_NUMBERS) return XREF_NUMBERS;
    var out = [];
    var a = window.OEM_PART_NUMBER_XREF_1;
    var b = window.OEM_PART_NUMBER_XREF_2;
    if (a && Object.prototype.toString.call(a.numbers) === "[object Array]") out = out.concat(a.numbers);
    if (b && Object.prototype.toString.call(b.numbers) === "[object Array]") out = out.concat(b.numbers);
    XREF_NUMBERS = out;
    return out;
  }

  function normNum(s) {
    return String(s == null ? "" : s).toUpperCase().replace(/[^A-Z0-9]/g, "");
  }

  function xrefSearch(q) {
    var nums = xrefNumbers();
    var nq = normNum(q);
    if (!nums.length || nq.length < 3) return null;
    var exact = [], prefix = [];
    nums.forEach(function (rec) {
      if (!rec) return;
      var keys = rec.searchKeys || [];
      var hitExact = false, hitPrefix = false;
      for (var i = 0; i < keys.length; i++) {
        var k = normNum(keys[i]);
        if (!k) continue;
        if (k === nq) { hitExact = true; break; }
        if (k.indexOf(nq) === 0) hitPrefix = true;
      }
      if (hitExact) exact.push(rec);
      else if (hitPrefix) prefix.push(rec);
    });
    if (exact.length) return { mode: "exact", records: exact, query: q };
    if (prefix.length) return { mode: "prefix", records: prefix, query: q };
    return null;
  }

  function xrefKind(rec) {
    var kind = rec.kind || "Part number";
    if (kind === "Aftermarket") return rec.brand ? "Aftermarket · " + rec.brand : "Aftermarket";
    return kind;
  }

  function xrefBadge(status) {
    if (status === "verified") return '<span class="badge v">✓ Verified bolt-on</span>';
    if (status === "swap") return '<span class="badge s">Swap — not bolt-on</span>';
    return '<span class="badge c">CHECK FIRST</span>';
  }

  function showXrefSearch(xr) {
    var block = $("pnBlock"), list = $("pnList"), head = $("pnHead");
    if (!block || !list || !head || !xr) return;
    block.hidden = false;
    XREF_VIEW = null;
    XREF_SUGG = null;

    if (xr.mode === "prefix") {
      var cap = 30;
      XREF_SUGG = xr.records.slice(0, cap);
      head.textContent = "No exact match for “" + xr.query + "” — " + plural(xr.records.length, "suggestion", "suggestions");
      list.innerHTML = '<p class="xref-hint">No part number matches that exactly. Pick a number below to see its entries and the cars they fit.</p>' +
        XREF_SUGG.map(function (rec, i) {
          return '<button type="button" class="xref-sugg" data-xref-idx="' + i + '"><b>' + esc(rec.number) + '</b><span>' +
            esc(xrefKind(rec)) + " · " + plural((rec.matches || []).length, "entry", "entries") + "</span></button>";
        }).join("") +
        (xr.records.length > cap ? '<p class="partnote">Showing the first ' + cap + " of " + xr.records.length + ". Type more of the number to narrow it.</p>" : "");
      block.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    var seq = ++XREF_SEQ;
    head.textContent = "Searching “" + xr.query + "”…";
    list.innerHTML = '<div class="empty">Looking up the part number…</div>';
    block.scrollIntoView({ behavior: "smooth", block: "start" });

    var items = [], groups = {};
    xr.records.forEach(function (rec) {
      (rec.matches || []).forEach(function (m) {
        var g = XREF_FILE_GROUP[m.file] || null;
        if (g && GROUPS[g]) groups[g] = 1;
        items.push({ rec: rec, match: m, group: g, entry: null });
      });
    });
    var need = Object.keys(groups);
    if (!need.length) { drawXref(xr, items, seq); return; }
    var left = need.length;
    need.forEach(function (g) {
      loadGroup(g, function () {
        left -= 1;
        if (left === 0 && seq === XREF_SEQ) drawXref(xr, items, seq);
      });
    });
  }

  function entryForXrefMatch(m, g) {
    if (!g || !m) return null;
    var all = PART_CACHE[g] || [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].partCode === m.partCode && all[i].category === m.category) return all[i];
    }
    for (var j = 0; j < all.length; j++) {
      if (all[j].partCode === m.partCode) return all[j];
    }
    return null;
  }

  /* Donor cars for a cross-reference card, counted the same way the part view
     counts them: the entry's fitsVehicles (less the car the card opens on)
     plus its donorVehicles, each car once. */
  function xrefDonorList(group, e) {
    var out = [], seen = {};
    if (!e) return out;
    var host = pickVehicleForEntry(group, e);
    function add(name) {
      var key = name + "|" + (e.partCode || "");
      if (seen[key]) return;
      seen[key] = 1;
      out.push(name);
    }
    (e.fitsVehicles || []).forEach(function (f) {
      if (!host || !fitsCar(f, host)) add(f);
    });
    (e.donorVehicles || []).forEach(function (d) { add(d); });
    out.sort(function (a, b) { return a.localeCompare(b); });
    return out;
  }

  function drawXref(xr, items, seq) {
    var head = $("pnHead"), list = $("pnList");
    if (!head || !list || seq !== XREF_SEQ) return;

    items.forEach(function (it) { it.entry = entryForXrefMatch(it.match, it.group); });
    XREF_VIEW = items;

    if (!items.length) {
      head.textContent = "No entries for “" + xr.query + "”";
      list.innerHTML = '<div class="empty">That number is in the cross-reference, but its entry could not be found in the parts data.</div>';
      return;
    }
    head.textContent = items.length === 1
      ? "Part number “" + (items[0].rec.number || xr.query) + "” — 1 entry"
      : "Part numbers matching “" + xr.query + "” — " + items.length + " entries";

    list.innerHTML = items.map(function (it, i) {
      var rec = it.rec, m = it.match, e = it.entry;
      var status = (e && e.boltOn === false) || m.status === "swap" ? "swap"
        : m.status === "verified" && (!e || e.boltOn !== false) ? "verified" : "check-first";
      var cls = status === "verified" ? " verified" : "";
      var fits = (e && e.fitsVehicles) || [];
      var donors = e ? xrefDonorList(it.group, e) : [];
      var openAttr = e ? ' data-xref-open="' + i + '"' : "";
      var body = "";
      if (e) {
        body =
          '<div class="xref-cars"><div class="xref-carhead">' + (status === "swap" ? "Cars this swap is listed for (" : "Cars it fits (") + fits.length + ")</div>" +
            (fits.length
              ? '<ul class="xref-carlist">' + fits.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>"
              : '<p class="xref-none">No car is listed as fitting this entry in the data.</p>') + "</div>" +
          '<div class="xref-cars"><div class="xref-carhead">Donor cars (' + donors.length + ")</div>" +
            (donors.length
              ? '<ul class="xref-carlist">' + donors.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>"
              : '<p class="xref-none">No donor cars are listed for this entry in the data.</p>') + "</div>";
        var pg = pullGuideHTML(e);
        if (pg) body += pg;
        body += '<button type="button" class="xref-open">' + (status === "swap"
          ? "Open in the finder — swap block, notes and sources ›"
          : "Open in the finder — donors, pull guide and notes ›") + "</button>";
      } else {
        body = '<p class="xref-none">This entry could not be found in the parts data.</p>';
      }
      return '<article class="donor xref-card' + cls + '"' + openAttr + '>' +
        '<div class="xref-top"><span class="xref-num">' + esc(rec.number || "") + '</span>' +
          '<span class="xref-kind">' + esc(xrefKind(rec)) + "</span>" + xrefBadge(status) + "</div>" +
        "<h3>" + esc(e ? e.partName : "Part entry") + "</h3>" +
        '<p class="note">' + esc([m.category || "", e && e.partCode ? e.partCode : ""].filter(Boolean).join(" · ")) + "</p>" +
        body + "</article>";
    }).join("");
  }

  /* Open one cross-reference entry in the finder like picking it by car:
     select a car from its fitsVehicles list, its system and the part itself. */
  function pickVehicleForEntry(group, entry) {
    var list = entry.fitsVehicles || [];
    var fi, vi, v;
    for (fi = 0; fi < list.length; fi++) {
      for (vi = 0; vi < VEHICLES.length; vi++) {
        v = VEHICLES[vi];
        if (fitsCar(list[fi], v) && carGroups(v).indexOf(group) >= 0) return v;
      }
    }
    for (fi = 0; fi < list.length; fi++) {
      for (vi = 0; vi < VEHICLES.length; vi++) {
        v = VEHICLES[vi];
        if (fitsCar(list[fi], v)) return v;
      }
    }
    for (vi = 0; vi < VEHICLES.length; vi++) {
      if (groupOf(VEHICLES[vi]) === group) return VEHICLES[vi];
    }
    return null;
  }

  function openXrefItem(item) {
    var e = item && item.entry, m = item && item.match, g = item && item.group;
    if (!e || !m || !g || !GROUPS[g]) return;
    PIN = { group: g, entry: e };
    VEHICLES.forEach(function (v) { v._entries = null; });
    var v = pickVehicleForEntry(g, e);
    if (!v) return;
    state.make = v.make;
    state.model = v.model;
    var gens = byMake[v.make].models[v.model];
    state.genIdx = gens.indexOf(v);
    state.partName = null;
    pendingCat = m.category;
    pendingWords = e.partName ? [String(e.partName).toLowerCase()] : null;
    chooseVehicle();
    loadGroup(g, function () {
      if (!PIN || PIN.entry !== e) return;
      state.cat = m.category;
      var list = catParts(m.category);
      if (e.boltOn !== false && list.some(function (p) { return p.name === e.partName; })) state.partName = e.partName;
      renderAll();
      $("step3").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* Every cross-reference number that maps to one of the part's partCodes. */
  function xrefNumbersForPart(part) {
    var nums = xrefNumbers();
    if (!nums.length || !part || !part.entries) return [];
    var codes = {};
    part.entries.forEach(function (e) { if (e && e.partCode) codes[e.partCode] = 1; });
    var seen = {}, out = [];
    nums.forEach(function (rec) {
      (rec.matches || []).forEach(function (m) {
        if (codes[m.partCode] && rec.number && !seen[rec.number]) { seen[rec.number] = 1; out.push(rec.number); }
      });
    });
    return out;
  }

  /* ---------- "While you're there" suggestions ----------
     First rule in the part's category (or "Any") whose match keyword is in the
     partName, else the category fallback. Every category resolves. */
  function wytFor(category, partName) {
    var w = window.WHILE_YOURE_THERE;
    if (!w) return null;
    var name = String(partName || "").toLowerCase();
    var rules = w.rules || [];
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i];
      if (!r) continue;
      if (r.category !== category && r.category !== "Any") continue;
      var kws = r.match || [];
      for (var k = 0; k < kws.length; k++) {
        var kw = String(kws[k] || "").toLowerCase();
        if (kw && name.indexOf(kw) >= 0) return r;
      }
    }
    var fb = w.categoryFallback || {};
    return fb[category] || null;
  }

  function wytHTML(rule) {
    var grab = rule.grab || [];
    return '<div class="wyt-card">' +
      '<h3 class="wyt-title">While you\'re there</h3>' +
      '<p class="wyt-sub">Extra bits to grab on the same yard trip — a suggestion list, not a fitment claim.</p>' +
      '<ul class="wyt-list">' + grab.map(function (g) {
        return "<li><b>" + esc(g.part) + "</b> — " + esc(g.why) + "</li>";
      }).join("") + "</ul>" +
      (rule.note ? '<p class="wyt-note">' + esc(rule.note) + "</p>" : "") +
      "</div>";
  }

  /* ---------- Known issues per part ---------- */
  function kiKw(kw, name) {
    if (kw.length <= 3 || /\d/.test(kw)) {
      return new RegExp("(^|[^a-z0-9])" + kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)").test(name);
    }
    return name.indexOf(kw) >= 0;
  }
  function knownIssuesFor(category, partName, vehicle) {
    var d = window.KNOWN_ISSUES;
    if (!d || !d.rules) return [];
    var name = String(partName || "").toLowerCase();
    var make = vehicle ? vehicle.make : "";
    var gated = [], generic = [];
    d.rules.forEach(function (r) {
      if ((r.categories || []).indexOf(category) < 0) return;
      var hit = (r.match || []).some(function (k) { return kiKw(String(k).toLowerCase(), name); });
      if (!hit) return;
      if (r.makes && r.makes.length) { if (r.makes.indexOf(make) >= 0) gated.push(r); }
      else generic.push(r);
    });
    return gated.concat(generic).slice(0, 3);
  }
  function knownIssuesHTML(rules) {
    return '<div class="wyt-card ki-card">' +
      '<h3 class="wyt-title">Known issues</h3>' +
      '<p class="wyt-sub">Common failures for this kind of part — what to watch for at the yard. Guidance, not a fitment claim.</p>' +
      rules.map(function (r) {
        return '<div class="ki-item"><p class="ki-applies"><b>' + esc(r.appliesTo) + '</b></p>' +
          '<p>' + esc(r.issue) + '</p>' +
          (r.grabInstead ? '<p><b>Grab instead:</b> ' + esc(r.grabInstead) + '</p>' : '') +
          (r.yardCheck ? '<p><b>Yard check:</b> ' + esc(r.yardCheck) + '</p>' : '') +
          '<p class="ki-src">Sources: ' + (r.sources || []).map(function (u, i) {
            return '<a href="' + esc(u) + '" target="_blank" rel="noopener">[' + (i + 1) + ']</a>';
          }).join(' ') + '</p></div>';
      }).join('') + '</div>';
  }

  /* ---------- reverse lookup: I have this part, what does it fit? ---------- */
  var REV_LIMIT = 80;

  /* Swap entries (boltOn:false) are never bolt-on fitments. Their part names
     carry a SWAP label by data convention; reverse lookup hides them from the
     part picker and, if one is reached anyway, badges it as a swap under its
     own heading — never under bolt-on wording. */
  function isSwapPartName(name) {
    return /^SWAP\b/i.test(String(name || "")) || /\((swap|conversion)\)$/i.test(String(name || ""));
  }

  /* Reverse selector tree (2026-12-31 debt): same garage spin as the
     main part tree — search on top, systems A-Z expanding inline, ONLY
     systems with part types listed, part rows A-Z with a verified /
     CHECK FIRST badge from the parts index counts. Swap-labelled types
     stay hidden here (never bolt-on); search filters across systems. */
  function renderRevTree() {
    var grid = $("revTree");
    if (!grid) return;
    var all = (PART_INDEX && PART_INDEX.parts) || {};
    var q = ($("revFilter") && $("revFilter").value ? $("revFilter").value : "").toLowerCase().trim();
    if (REV.cat && revTreeOpen[REV.cat] === undefined && !q) revTreeOpen[REV.cat] = true;
    var cats = Object.keys(all).filter(function (id) {
      return Object.keys(all[id] || {}).some(function (nm) { return !isSwapPartName(nm); });
    }).sort(function (a, b) { return az(CAT_LABEL[a] || a, CAT_LABEL[b] || b); });
    if (!cats.length) {
      grid.innerHTML = '<p class="treenote">The part index has not loaded yet.</p>';
      return;
    }
    var html = "", shown = 0;
    cats.forEach(function (id) {
      var names = Object.keys(all[id] || {}).filter(function (nm) {
        return !isSwapPartName(nm) && (!q || nm.toLowerCase().indexOf(q) >= 0);
      }).sort(az);
      if (q && !names.length) return;
      shown += 1;
      var totalTypes = Object.keys(all[id] || {}).filter(function (nm) { return !isSwapPartName(nm); }).length;
      var verTypes = Object.keys(all[id] || {}).filter(function (nm) {
        var rec = all[id][nm]; return !isSwapPartName(nm) && rec && rec.v > 0;
      }).length;
      var open = q ? true : !!revTreeOpen[id];
      html += '<div class="treecat' + (open ? " open" : "") + '">' +
        '<button type="button" data-rcat="' + esc(id) + '" aria-expanded="' + open + '" aria-label="' +
          esc((CAT_LABEL[id] || id) + ": " + plural(totalTypes, "part type", "part types") + ", " +
              verTypes + " with verified entries") + '">' +
        '<span class="chev" aria-hidden="true">›</span>' +
        '<span class="tl">' + esc(CAT_LABEL[id] || id) + "</span>" +
        '<span class="tc">' + plural(totalTypes, "part type", "part types") +
          (verTypes ? ' · <span class="ok">' + verTypes + " ✓</span>" : "") + "</span></button>";
      if (open) {
        html += '<ul class="treeparts">' + names.slice(0, REV_LIMIT).map(function (nm) {
          var rec = all[id][nm] || {};
          var v = rec.v || 0, c = rec.c || 0;
          var badge = v && !c ? '<span class="badge v">✓ Verified</span>'
            : v ? '<span class="badge v">✓ ' + v + " verified</span>" +
                  '<span class="badge c">' + c + " CHECK FIRST</span>"
            : '<span class="badge c">CHECK FIRST</span>';
          var dc = plural(v + c, "entry", "entries");
          return '<li><button type="button" class="treepart" data-rpart="' + esc(nm) +
            '" data-rpartcat="' + esc(id) + '" aria-pressed="' + (REV.cat === id && REV.part === nm) +
            '" aria-label="' + esc(nm + " — " + (v ? v + " verified" : "check first") +
              (c && v ? ", " + c + " check first" : "") + ", " + dc) + '">' +
            '<span class="pn">' + esc(nm) + "</span>" + badge +
            '<span class="dc">' + esc(dc) + "</span></button></li>";
        }).join("") +
        (names.length > REV_LIMIT
          ? '<li><p class="treenote">Showing ' + REV_LIMIT + " of " + names.length +
            " part types in this system — search above to narrow it.</p></li>" : "") +
        "</ul>";
      }
      html += "</div>";
    });
    if (!shown) {
      html = '<p class="treenote">No part type matching “' + esc(q) +
        '” in the index yet. Clear the search to browse every system.</p>';
    }
    grid.innerHTML = html;
    var note = $("revNote");
    if (note) {
      note.hidden = !REV.part;
      note.textContent = REV.part ? "Showing cars for “" + REV.part + "” below." : "";
    }
  }
  function renderRevCats() { renderRevTree(); }
  function renderRevParts() { renderRevTree(); }

  function renderRevResults() {
    var count = $("resCount"), list = $("donorList");
    if (!REV.cat || !REV.part) {
      count.textContent = REV.cat ? "pick a part" : "";
      list.innerHTML = '<div class="empty">Pick a system, then the part you have in your hand — every car it fits shows up here with the donor cars to pull it from.</div>';
      return;
    }

    var groups = ((((PART_INDEX && PART_INDEX.parts) || {})[REV.cat] || {})[REV.part] || {}).g || [];
    count.textContent = "checking every entry…";
    list.innerHTML = '<div class="empty">Checking every entry for “' + esc(REV.part) + "”…</div>";

    var token = ++renderToken;
    var left = groups.length, entries = [];
    if (!left) { drawRevCars([]); return; }

    groups.forEach(function (g) {
      loadGroup(g, function () {
        (PART_CACHE[g] || []).forEach(function (e) {
          if (e.category === REV.cat && e.partName === REV.part) entries.push(e);
        });
        left -= 1;
        if (left === 0 && token === renderToken) drawRevCars(entries);
      });
    });
  }

  function drawRevCars(entries) {
    var count = $("resCount"), list = $("donorList");

    /* Partition first: swap entries (boltOn:false) never share a heading or
       badge with bolt-on fitments. */
    function collect(listEntries, swapSection) {
      var cars = [], seen = {};
      listEntries.forEach(function (e) {
        var status = swapSection ? "s" : (e.uncertain ? "c" : "v");
        (e.fitsVehicles || []).forEach(function (f) {
          for (var i = 0; i < VEHICLES.length; i++) {
            var v = VEHICLES[i];
            if (!fitsCar(f, v)) continue;
            var key = v.make + "|" + v.model + "|" + v._i;
            if (!seen[key]) {
              seen[key] = { car: v, donors: [], status: status, part: e.partName };
              cars.push(seen[key]);
            }
            if (status === "c") seen[key].status = "c";
            (e.donorVehicles || []).forEach(function (d) {
              var rec = seen[key];
              if (rec.donors.indexOf(d) < 0 && rec.donors.length < 12) rec.donors.push(d);
            });
          }
        });
      });
      cars.sort(function (a, b) {
        return az(a.car.make, b.car.make) || az(a.car.model, b.car.model) ||
          a.car.yearStart - b.car.yearStart || az(a.car.generation, b.car.generation);
      });
      return cars;
    }
    function carCards(cars, swapSection) {
      return cars.map(function (c) {
        var badge = c.status === "v"
          ? '<span class="badge v">✓ Verified bolt-on</span>'
          : c.status === "c"
            ? '<span class="badge c">Check first</span>'
            : '<span class="badge s">Swap — not bolt-on</span>';
        var donorLine = c.donors.length
          ? '<div class="specs"><span><b>' + (swapSection ? "Donor / source cars:" : "Donor cars:") + '</b> ' + esc(c.donors.join(" · ")) + "</span></div>"
          : '<div class="specs"><span>No donor car is listed in the data.</span></div>';
        return '<article class="donor' + (c.status === "v" ? " verified" : "") + '">' +
          '<div class="yr"><span class="y">' + esc(years(c.car)) + '</span><span class="g">' + (swapSection ? "swap" : "fits") + '</span></div>' +
          '<div class="body"><h3>' + esc(c.car.make + " " + c.car.model) + '</h3>' +
            '<p class="note">' + esc(c.car.generation) + "</p>" +
            (c.donors.length ? '<div class="specs"><span><b>' + (swapSection ? "Donor / source cars:" : "Donor cars:") + "</b> " + esc(c.donors.slice().sort(az).join(" · ")) + "</span></div>" : donorLine) +
          "</div>" + badge + "</article>";
      }).join("");
    }

    var boltCars = collect(entries.filter(function (e) { return e.boltOn !== false; }), false);
    var swapCars = collect(entries.filter(function (e) { return e.boltOn === false; }), true);

    if (!boltCars.length && !swapCars.length) {
      count.textContent = "no cars listed";
      list.innerHTML = '<div class="empty">The data does not list any car fitting “' + esc(REV.part) + "” yet. That is a gap in the data, not a guess — use <a href=\"report-problem?part=" + encodeURIComponent(REV.part) + '\">Report a problem</a> and it gets checked.</div>';
      return;
    }

    var out = "";
    if (boltCars.length) {
      out += '<h3 class="revhead">Every car this part bolts onto</h3>' + carCards(boltCars, false);
    }
    if (swapCars.length) {
      out += '<div class="swapwrap"><h3>Swap — not bolt-on</h3>' +
        '<p class="swaplead">This is a swap/conversion entry. It does not bolt straight onto the cars below — mounts, wiring or fabrication are part of the job.' + " See <a href=\"swaps\">Engine swaps</a> for the curated swap section." + '</p>' +
        carCards(swapCars, true) + "</div>";
    }
    count.textContent = boltCars.length
      ? plural(boltCars.length, "car fits", "cars fit") + " “" + REV.part + "”" +
        (swapCars.length ? " · " + plural(swapCars.length, "swap listing", "swap listings") + " below" : "")
      : "Swap — not bolt-on: " + plural(swapCars.length, "car listed", "cars listed") + " for “" + REV.part + "”";
    list.innerHTML = out;
  }

  function setupReverse() {
    MODE = "reverse";
    var step1 = $("step1");
    if (step1) step1.style.display = "none";
    var findBox = $("findBox");
    if (findBox) findBox.hidden = true;
    var revBox = $("revBox");
    if (revBox) revBox.hidden = false;

    var h2 = $("step2").querySelector("h2");
    if (h2) h2.textContent = "The part you have";
    var sub2 = $("step2").querySelector(".sub");
    if (sub2) sub2.innerHTML = "Search, or open a system<br />and tap the part you have.";
    var h3 = $("step3").querySelector("h2");
    if (h3) h3.textContent = "Cars it fits";
    var sub3 = $("step3").querySelector(".sub");
    if (sub3) sub3.innerHTML = "Bolt-on fits first, donor cars alongside.<br />Swaps are listed separately<br />and labelled — never as bolt-on.";

    ["searchForm", "vinBox", "junkBox"].forEach(function (id) {
      var el = $(id); if (el) el.hidden = true;
    });
    var pad = document.querySelector(".hg-notepad"); if (pad) pad.hidden = true;
    var tabFind = $("tabFind"), tabRev = $("tabReverse");
    if (tabFind) tabFind.removeAttribute("aria-current");
    if (tabRev) tabRev.setAttribute("aria-current", "page");

    renderAll();
  }

  /* ---------- step transitions ---------- */
  function setLoading(on) {
    var note = $("loadNote");
    note.hidden = !on;
    note.textContent = on ? "Loading the parts file for this car…" : "";
  }

  /* The best part in a list: most donors first, a verified one ahead of a
     check-first one on a tie. */
  function bestPartOf(list) {
    var best = null, bestRank = -1;
    list.forEach(function (p) {
      var rank = donorCardsFor(p).length * 4 + (p.verified ? 2 : 0);
      if (rank > bestRank) { bestRank = rank; best = p; }
    });
    return best;
  }

  function autoPickPart() {
    var entries = withPinned(carEntries());
    if (!entries.length) { state.cat = null; state.partName = null; return; }

    if (!state.cat || !isKnownCat(state.cat)) {
      /* Nobody named a category (a bare make/car search): open the system with the
         most to pull from, so it never lands on a part with zero donors when the
         car has donors elsewhere. */
      var boltOn = entries.filter(function (e) { return e.boltOn !== false; });
      var bestCat = null, bestCatRank = -1;
      MAIN_CATS.forEach(function (c) {
        var list = groupsOfEntries(boltOn, c.id);
        if (!list.length) return;
        var top = bestPartOf(list);
        var rank = (top ? donorCardsFor(top).length * 4 + (top.verified ? 2 : 0) : 0) * 100 + list.length;
        if (rank > bestCatRank) { bestCatRank = rank; bestCat = c.id; }
      });
      state.cat = bestCat || (MAIN_CATS.filter(function (c) {
        return entries.some(function (e) { return e.category === c.id && e.boltOn !== false; });
      })[0] || {}).id || null;
    }

    var list = state.cat ? catParts(state.cat) : [];
    if (!list.length) { state.partName = null; return; }

    if (pendingWords && pendingWords.length) {
      var best = null, bestScore = 0;
      list.forEach(function (p) {
        var hay = (p.name + " " + p.entries.map(function (e) {
          return (e.fitsVehicles || []).join(" ") + " " + e.notes + " " + (e.partCode || "");
        }).join(" ")).toLowerCase();
        var score = 0;
        var nameHay = (p.name + " " + p.entries.map(function (e) { return e.partCode || ""; }).join(" ")).toLowerCase();
        pendingWords.forEach(function (w) {
          if (nameHay.indexOf(w) >= 0) score += 24 + w.length;
          else if (hay.indexOf(w) >= 0) score += 8 + w.length;
          if (/\d/.test(w)) score += 12;  /* codes like FK8 or K24A2 matter more than words */
        });
        if (score) score += donorCardsFor(p).length + (p.verified ? 1 : 0);
        if (score > bestScore) { bestScore = score; best = p; }
      });
      if (best) { state.partName = best.name; pendingWords = null; return; }
    }

    if (!state.partName || !list.some(function (p) { return p.name === state.partName; })) {
      /* default to the best-documented verified part, so step 3 opens with real donors */
      var bestPart = null, bestRank = -1;
      list.forEach(function (p) {
        var rank = donorCardsFor(p).length + (p.verified ? 1000 : 0);
        if (rank > bestRank) { bestRank = rank; bestPart = p; }
      });
      state.partName = bestPart ? bestPart.name : list[0].name;
    }
  }

  var urlSyncReady = false;
  function syncUrl() {
    if (!urlSyncReady || !window.history || !history.replaceState) return;
    var v = currentVehicle();
    var params = new URLSearchParams();
    if (MODE === "reverse") {
      params.set("mode", "reverse");
      if (REV.cat) params.set("cat", REV.cat);
      if (REV.part) params.set("part", REV.part);
    } else if (v) {
      params.set("car", v.make + "|" + v.model + "|" + state.genIdx);
      if (state.cat) params.set("cat", state.cat);
      if (state.partName) params.set("part", state.partName);
    }
    var qs = params.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  }

  function renderAll() {
    if (MODE === "reverse") {
      renderCarCounts();
      renderRevCats();
      renderRevParts();
      renderRevResults();
      updateSticky();
      syncUrl();
      return;
    }
    renderMakes();
    renderModels();
    renderPlate();
    renderCats();
    renderParts();
    renderResults();
    refreshSaveButton();
    updateSticky();
    syncUrl();
  }

  var pendingCat = null;

  function chooseVehicle() {
    var v = currentVehicle();
    var token = ++renderToken;
    state.cat = pendingCat;
    pendingCat = null;
    state.partName = null;
    /* Changing car re-opens the part row; a collapsed system grid stays
       collapsed and shows the new auto-picked system. */
    partsOpen = true;

    renderModels();
    renderPlate();
    renderCats();
    renderParts();
    renderResults();

    var group = groupOf(v);
    if (!v || !group) { renderAll(); return; }

    function finish() {
      if (token !== renderToken) return;
      v._entries = null;
      setLoading(false);
      autoPickPart();
      renderAll();
    }

    if (GROUP_STATE[group] === "ready") { withExtraGroups(v, finish); return; }

    setLoading(true);
    renderResults();
    loadGroup(group, function (err) {
      if (token !== renderToken) return;
      if (err) { setLoading(false); renderResults(); renderCats(); renderParts(); return; }
      withExtraGroups(v, finish);
    });
  }

  /* Only parts with real donors get a jump: the FJ front rotor and the Accord
     wheels have none in the data, and are never dressed up to look like they do. */
  var JUMPS = {
    "ek-brakes": { make: "Honda", model: "Civic", gen: /6th gen/i, cat: "Brake", part: /262/ },
    "fj-pads": { make: "Toyota", model: "FJ Cruiser", gen: /1st gen/i, cat: "Brake", part: /brake pads/i },
    "supra-wheels": { make: "Toyota", model: "Supra", gen: /5th gen/i, cat: "Wheels", part: /wheel/i },
    "golf-wheels": { make: "Volkswagen", model: "Golf", gen: /7th gen/i, cat: "Wheels", part: /alloy wheel/i },
    "vibe-matrix": { make: "Pontiac", model: "Vibe", gen: /1st gen/i, cat: "Body", part: /panel|door|bumper|light|mirror|fender|hood|gate|glass/i },
    "supra-rotor": { make: "Toyota", model: "Supra", gen: /5th gen/i, cat: "Brake", part: /rotor/i },
    "fk8-wheels": { make: "Honda", model: "Civic", gen: /10th gen/i, cat: "Wheels", part: /alloy wheel[^|]*(FK8|FL5)/i }
  };


  function selectVehicle(make, model, genRe) {
    if (!byMake[make] || !byMake[make].models[model]) return false;
    state.make = make;
    state.model = model;
    var gens = byMake[make].models[model];
    var idx = 0;
    if (genRe) {
      for (var i = 0; i < gens.length; i++) {
        if (genRe.test(gens[i].generation)) { idx = i; break; }
      }
    }
    state.genIdx = idx;
    return true;
  }

  function applyJump(key) {
    var j = JUMPS[key];
    if (!j) return false;
    clearPin();
    if (!selectVehicle(j.make, j.model, j.gen)) return false;
    pendingCat = j.cat;
    state.partName = null;
    pendingWords = null;
    chooseVehicle();

    var group = groupOf(currentVehicle());
    if (!group) return;
    loadGroup(group, function () {
      state.cat = j.cat;
      var list = catParts(j.cat);
      var hits = list.filter(function (p) {
        return j.part.test(p.name) || p.entries.some(function (e) { return j.part.test(e.partCode || "") || j.part.test(e.partName || ""); });
      });
      var pool = hits.length ? hits : list;
      pool.sort(function (a, b) { return donorCardsFor(b).length - donorCardsFor(a).length; });
      state.partName = pool[0] ? pool[0].name : null;
      renderAll();
      $("step3").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    return true;
  }

  /* ---------- search ---------- */
  /* Other names people type for a make. A make named in the query always wins:
     a make search must never land on another make's car just because a part
     description happened to contain the word. */
  var MAKE_ALIASES = {
    Volkswagen: ["vw"],
    Chevrolet: ["chevy"],
    Skoda: ["skoda", "\u0161koda"],
    Citroen: ["citroen", "citro\u00ebn"],
    "Alfa Romeo": ["alfa romeo", "alfa"],
    "Lynk & Co": ["lynk & co", "lynk and co", "lynk"],
    "Mercedes-Benz": ["mercedes-benz", "mercedes"],
    "Land Rover": ["land rover", "landrover"],
    MINI: ["mini cooper"]
  };

  /* Some model names look like another make. "Ram Van" is a Dodge model name
     (the B-Series Van generations), so it must route to Dodge before the make
     rule can take "Ram" to the Ram 1500. Display only: no car is moved. */
  var MODEL_ROUTES = [
    { re: /(^|\W)ram\s+van(\W|$)/, make: "Dodge", model: "B-Series Van" }
  ];

  function modelRouteFromQuery(s) {
    for (var i = 0; i < MODEL_ROUTES.length; i++) {
      var r = MODEL_ROUTES[i];
      var info = byMake[r.make];
      if (r.re.test(s) && info && info.models[r.model]) return r;
    }
    return null;
  }

  function makeFromQuery(s) {
    var best = null;
    ALL_MAKES.forEach(function (m) {
      var names = [m.name].concat(MAKE_ALIASES[m.name] || []);
      names.forEach(function (n) {
        if (n && hasWord(s, n) && (!best || n.length > best.alias.length)) best = { make: m.name, alias: n };
      });
    });
    return best ? best.make : null;
  }

  /* A bare make search names no model: open the model this make's data covers most. */
  function defaultModelFor(make) {
    var info = byMake[make];
    if (!info) return null;
    var best = null;
    info.order.forEach(function (m) {
      var gens = info.models[m] || [];
      if (!gens.length) return;
      var score = gens.length * 100000 + gens[gens.length - 1].yearEnd;
      if (!best || score > best.score) best = { model: m, score: score };
    });
    return best ? best.model : null;
  }

  function searchVehicles(q, onlyMake) {
    var s = " " + q.toLowerCase().replace(/\s+/g, " ") + " ";
    var year = (s.match(/\b(?:19|20)\d{2}\b/) || [null])[0];
    var best = null, bestScore = 0;

    VEHICLES.forEach(function (v) {
      if (onlyMake && v.make !== onlyMake) return;
      var score = 0;
      var make = v.make.toLowerCase(), model = v.model.toLowerCase();

      if (s.indexOf(" " + make + " ") >= 0 || s.indexOf(" " + make) >= 0) score += 3;

      var modelHit = modelAliases(v.model).some(function (a) {
        return a.length >= 3 && s.indexOf(a) >= 0;
      });
      if (modelHit) score += 6;

      var gen = genBase(v.generation).toLowerCase();
      if (gen && s.indexOf(gen) >= 0) score += 3;

      /* A chassis code or engine code names the car as surely as its model name,
         so it must not take the “no model named” penalty. A short prefix of a
         chassis code counts too (“EK Civic”, “E46 3 Series”). */
      var structural = false;
      var toks = s.trim().split(/\s+/);
      (v.chassisCodes || []).forEach(function (c) {
        var lc = String(c).toLowerCase();
        var prefixed = toks.some(function (t) {
          return t.length >= 2 && /^[a-z0-9]+$/.test(t) && t.length <= lc.length && lc.indexOf(t) === 0;
        });
        if (hasWord(s, c) || prefixed) { score += 5; structural = true; }
      });
      (v.engines || []).forEach(function (e) { if (hasWord(s, e)) { score += 5; structural = true; } });
      if (year && +year >= v.yearStart && +year <= v.yearEnd) score += 2;
      if (v.uncertain) score -= 1;
      if (!modelHit && !structural) score -= 4;

      var vRank = (v.verifiedCount || v.verified || 0) * 1000 + (v.yearEnd || 0);
      var bRank = best ? (best.verifiedCount || best.verified || 0) * 1000 + (best.yearEnd || 0) : -1;
      if (score > bestScore || (score === bestScore && score > 0 && best && vRank > bRank)) {
        bestScore = score;
        best = v;
      }
    });

    return bestScore >= 3 ? best : null;
  }

  function catFromQuery(s) {
    if (/brake|rotor|caliper|pads?\b|disc|abs\b/.test(s)) return "Brake";
    if (/wheel|rim\b|lug|stud|hub|tire|tyre/.test(s)) return "Wheels";
    if (/suspension|strut|spring|shock|control arm|bush|sway|tie rod|ball joint|axle|cv\b|steering|rack/.test(s)) return "Suspension";
    if (/transmission|gearbox|clutch|torque converter|differential|transfer case|driveshaft|propshaft/.test(s)) return "Transmission";
    if (/radiator|coolant|water pump|thermostat|heater core|cooling fan|hose/.test(s)) return "Cooling";
    if (/alternator|starter|battery|ignition|coil|spark|sensor|wiring|harness|fuse|relay|ecu|computer|module/.test(s)) return "Electrical";
    if (/headlight|taillight|tail light|bulb|lamp|fog light|turn signal|indicator|marker light/.test(s)) return "Lighting";
    if (/speaker|stereo|radio|head unit|amplifier|subwoofer|antenna/.test(s)) return "Audio";
    if (/exhaust|muffler|silencer|catalytic|cat\b|downpipe|manifold.*exhaust|tailpipe/.test(s)) return "Exhaust";
    if (/seat|dashboard|dash\b|console|door panel|headliner|carpet|steering wheel|cluster|gauge/.test(s)) return "Interior";
    if (/door\b|fender|hood|bonnet|bumper|mirror|glass|windshield|windscreen|trunk|tailgate|hatch|grille|panel/.test(s)) return "Body";
    if (/engine|motor|swap|turbo|supercharger|intake|throttle|injector|fuel pump|oil pan|valve cover|timing/.test(s)) return "Engine";
    return null;
  }

  function wordsForPart(q, v) {
    var stop = { car: 1, cars: 1, brake: 1, brakes: 1, wheel: 1, wheels: 1, part: 1, parts: 1, front: 1, rear: 1, the: 1, for: 1, and: 1 };
    var base = [v.make, v.model].join(" ").toLowerCase();
    return q.toLowerCase().replace(new RegExp(base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), " ")
      .split(/[^a-z0-9.]+/)
      .filter(function (t) { return t.length >= 2 && !stop[t]; });
  }

  var searchSeq = 0;

  /* Closest make/model names by edit distance, for a did-you-mean line. */
  function didYouMean(q) {
    var toks = q.toLowerCase().split(/[^a-z0-9]+/).filter(function (x) { return x.length >= 4; });
    if (!toks.length) return [];
    var names = {};
    VEHICLES.forEach(function (v) { names[v.make] = 1; names[v.model] = 1; names[v.make + " " + v.model] = 1; });
    function dist(a, b) {
      var m = a.length, n = b.length, d = [], i, j;
      for (i = 0; i <= m; i++) d[i] = [i];
      for (j = 0; j <= n; j++) d[0][j] = j;
      for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
        d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      }
      return d[m][n];
    }
    var scored = Object.keys(names).map(function (name) {
      var low = name.toLowerCase();
      var best = 99;
      toks.forEach(function (tok) {
        low.split(/[^a-z0-9]+/).forEach(function (w) {
          if (w.length >= 4) best = Math.min(best, dist(tok, w));
        });
      });
      return { name: name, d: best };
    }).filter(function (x) { return x.d >= 1 && x.d <= 2; });
    scored.sort(function (a, b) { return a.d - b.d || a.name.length - b.name.length; });
    return scored.slice(0, 3).map(function (x) { return x.name; });
  }

  function runSearch(q) {
    var s = q.trim().toLowerCase();
    if (!s) return;
    clearPin();
    var seq = ++searchSeq;

    /* A model name that looks like a make name goes to the model first. */
    var route = modelRouteFromQuery(s);
    if (route) {
      var rGens = byMake[route.make].models[route.model];
      var rIdx = rGens.length - 1;   /* newest generation when no year is named */
      var rYear = (s.match(/\b(?:19|20)\d{2}\b/) || [null])[0];
      if (rYear) {
        for (var ri = 0; ri < rGens.length; ri++) {
          if (+rYear >= rGens[ri].yearStart && +rYear <= rGens[ri].yearEnd) { rIdx = ri; break; }
        }
      }
      state.make = route.make;
      state.model = route.model;
      state.genIdx = rIdx;
      pendingCat = catFromQuery(s);
      state.partName = null;
      pendingWords = null;
      chooseVehicle();
      $("finder").scrollIntoView({ behavior: "smooth" });
      return;
    }

    var makeHit = makeFromQuery(s);
    var v = searchVehicles(s, makeHit);

    /* A make name opens that make — with the model it names, or its most-covered
       model when the query is just the make. Never a part-text hit elsewhere. */
    if (makeHit && !v) {
      var dm = defaultModelFor(makeHit);
      if (dm) {
        var dmGens = byMake[makeHit].models[dm];
        v = dmGens[dmGens.length - 1];   /* newest generation, not the 1990 tail */
      }
    }

    if (v) {
      state.make = v.make;
      state.model = v.model;
      var gens = byMake[v.make].models[v.model];
      state.genIdx = gens.indexOf(v);
      var cat = catFromQuery(s);
      if (!cat) {
        var engHit = (v.engines || []).some(function (code) {
          return code && String(code).length >= 3 && hasWord(s, code);
        });
        if (engHit) cat = "Engine";
      }
      pendingCat = cat;
      state.partName = null;
      pendingWords = wordsForPart(s, v);
      chooseVehicle();
      var namedYear = /\b(?:19|20)\d{2}\b/.test(s);
      var gens2 = byMake[v.make].models[v.model];
      var note2 = $("loadNote");
      if (note2 && !namedYear && gens2.length > 1) {
        note2.hidden = false;
        note2.innerHTML = "No year in that search, so this is a guess: showing the <b>" +
          esc(years(v) + " " + v.make + " " + v.model + (v.generation ? " (" + v.generation + ")" : "")) +
          "</b> generation. Wrong one? Pick yours in step 1 \u2014 " + gens2.length + " generations listed.";
      }
      $("finder").scrollIntoView({ behavior: "smooth" });
      return;
    }

    /* A make with no cars in the data yet: say so, and never fall through to a
       part-text match from a different make. */
    if (makeHit) {
      state.make = makeHit;
      state.model = null;
      state.genIdx = 0;
      state.cat = null;
      state.partName = null;
      pendingCat = null;
      pendingWords = null;
      chooseVehicle();
      $("finder").scrollIntoView({ behavior: "smooth" });
      return;
    }

    /* No make and no car matched — search every parts file for the part itself. */
    var note = $("loadNote");
    note.hidden = false;
    note.textContent = "Searching every parts list…";

    var keys = Object.keys(GROUPS);
    var found = null;

    (function nextGroup(i) {
      if (found || i >= keys.length) {
        if (seq !== searchSeq) return;
        note.hidden = true;
        if (!found) {
          $("resCount").textContent = "nothing matched “" + q + "”";
          var sugg = didYouMean(q);
          $("donorList").innerHTML = '<div class="empty">Nothing in the data matches that.' +
            (sugg.length ? " Did you mean " + sugg.map(function (x) {
              return '<button type="button" class="chipbtn" data-suggest="' + esc(x) + '">' + esc(x) + "</button>";
            }).join(" ") + "?" : "") +
            ' Try a car and a part \u2014 \u201c1999 Civic Si brakes\u201d, \u201cFJ Cruiser rotor\u201d, \u201cTSX engine\u201d \u2014 a chassis code like EK9 or FK8, or a part number like WHL-5X100-AVANZA-3G.</div>';
          Array.prototype.forEach.call($("donorList").querySelectorAll("[data-suggest]"), function (b) {
            b.addEventListener("click", function () {
              $("searchInput").value = b.getAttribute("data-suggest");
              $("searchForm").dispatchEvent(new Event("submit", { cancelable: true }));
            });
          });
          return;
        }
        var fv = null;
        for (var i2 = 0; i2 < VEHICLES.length && !fv; i2++) {
          var cand = VEHICLES[i2];
          if ((found.fitsVehicles || []).some(function (f) { return fitsCar(f, cand); })) fv = cand;
        }
        if (!fv) {
          $("resCount").textContent = "found “" + found.partName + "”";
          $("donorList").innerHTML = '<div class="empty">Found that part in ' + esc(found.partName) + ", but none of the cars it fits are in the main vehicle list. Open a full list from the footer.</div>";
          return;
        }
        state.make = fv.make;
        state.model = fv.model;
        state.genIdx = byMake[fv.make].models[fv.model].indexOf(fv);
        pendingCat = found.category;
        state.partName = null;
        pendingWords = [found.partCode.toLowerCase(), found.partName.toLowerCase().split(" ")[0]];
        chooseVehicle();
        $("finder").scrollIntoView({ behavior: "smooth" });
        return;
      }

      loadGroup(keys[i], function () {
        if (seq !== searchSeq) return;
        if (!found) {
          var toks = s.split(/[^a-z0-9.]+/).filter(function (t) { return t.length >= 3; });
          var all = PART_CACHE[keys[i]] || [];
          for (var j = 0; j < all.length; j++) {
            var e = all[j];
            var hay = ((e.partName || "") + " " + (e.partCode || "")).toLowerCase();
            if (toks.every(function (t) { return hasWord(hay, t); })) { found = e; break; }
          }
        }
        nextGroup(i + 1);
      });
    })(0);
  }

  /* ---------- sticky bar ---------- */
  var step3InView = false;

  function updateSticky() {
    var bar = $("stickyBar");
    if (!bar) return;
    if (MODE === "reverse") { bar.classList.remove("show"); return; }
    var v = currentVehicle();
    $("stickyCar").textContent = v ? exactCarLabel(v) : (state.make ? state.make + " — coming soon" : "Pick your car");
    var part = selectedPart();
    if (part) {
      var cards = donorCardsFor(part);
      var n = cards.filter(function (c) { return !state.verifiedOnly || c.status === "v"; }).length;
      var vd = cards.filter(function (c) { return c.status === "v"; }).length;
      $("stickyCount").textContent = plural(n, "donor", "donors") + " found" +
        (vd ? " · " + vd + " verified" : "");
    } else {
      var cc = v ? carCounts() : null;
      $("stickyCount").textContent = cc && cc.state === "ready" && cc.total
        ? plural(cc.total, "entry", "entries") + " · " + cc.verified + " verified"
        : "";
    }

    var step2 = $("step2");
    var past = window.scrollY > step2.offsetTop;
    bar.classList.toggle("show", past && !step3InView);
  }


  /* ---------- VIN lookup: decode in this browser only ----------
     Pure no-save (Ray, 2026-12-23): the VIN is never stored, never sent
     anywhere, no localStorage. Public WMI + year-code data only. */
  function vinCheckDigit(vin) {
    var tr = {A:1,J:1,B:2,K:2,S:2,C:3,L:3,T:3,D:4,M:4,U:4,E:5,N:5,V:5,F:6,W:6,G:7,P:7,X:7,H:8,Y:8,R:9,Z:9};
    var w = [8,7,6,5,4,3,2,10,0,9,8,7,6,5,4,3,2], sum = 0;
    for (var i = 0; i < 17; i++) {
      var c = vin[i], v = /\d/.test(c) ? +c : tr[c];
      if (v == null) return null;
      sum += v * w[i];
    }
    var r = sum % 11;
    return r === 10 ? "X" : String(r);
  }
  function decodeVin(raw) {
    var vin = String(raw || "").toUpperCase().replace(/[\s-]/g, "");
    var out = { vin: vin, errors: [], warnings: [] };
    if (vin.length !== 17) { out.errors.push("That is " + vin.length + " characters — a modern VIN is 17. Pre-1981 VINs are shorter and vary by make, so pick your car below instead."); return out; }
    if (/[IOQ]/.test(vin)) { out.errors.push("VINs never use the letters I, O or Q — check for a 1 or 0 misread."); return out; }
    var D = window.VIN_DATA || { wmi: [], fallback: [], yearCodes: {}, hondaFrames: [] };
    var wmi = vin.slice(0, 3);
    var hit = D.wmi.filter(function (w) { return w.code === wmi; })[0];
    if (hit) { out.makes = hit.makes; out.manufacturer = hit.manufacturer; out.country = hit.country; out.ambiguous = hit.ambiguous || hit.makes.length > 1; }
    else {
      var fb = D.fallback.filter(function (w) { return w.prefix === vin.slice(0, 2); })[0];
      if (fb) { out.makes = fb.makes; out.ambiguous = true; out.warnings.push("Exact factory code " + wmi + " is not in our public table — these makes share the " + vin.slice(0,2) + " prefix."); }
      else out.errors.push("Factory code " + wmi + " is not in our public table. Pick your car below — we would rather say unknown than guess.");
    }
    var cd = vinCheckDigit(vin);
    out.checkOk = cd !== null && cd === vin[8];
    if (!out.checkOk) {
      if (/^[1-5]/.test(vin)) out.warnings.push("Check digit does not match — on a North American VIN that usually means a typo. Double-check each character.");
      else out.warnings.push("Check digit does not match — many non-North-American VINs use a filler there, so this may still be right.");
    }
    var yc = D.yearCodes[vin[9]];
    if (!yc) out.errors.push("Position 10 (" + vin[9] + ") is not a valid model-year code.");
    else {
      out.years = yc;
      if (/^[1-57]/.test(vin)) out.year = /[A-Z]/.test(vin[6]) ? yc[1] : yc[0];
    }
    if (out.makes && out.makes.indexOf("Honda") >= 0) {
      var fr = (D.hondaFrames || []).filter(function (f) { return f.code === vin.slice(3, 6); })[0];
      if (fr) out.modelHint = fr.model + " (" + fr.years + ")" + (fr.engineHint ? " — " + fr.engineHint : "");
    }
    return out;
  }
  function vinCandidates(dec, year) {
    if (!dec.makes || !year) return [];
    return VEHICLES.filter(function (v) {
      return dec.makes.indexOf(v.make) >= 0 && v.yearStart <= year && (v.yearEnd || 9999) >= year;
    });
  }
  function renderVin() {
    var box = $("vinResult"); if (!box) return;
    var dec = decodeVin($("vinInput").value);
    var html = "";
    dec.errors.forEach(function (e) { html += '<p class="vin-err">' + esc(e) + "</p>"; });
    if (dec.makes) {
      html += "<p><b>" + esc(dec.makes.join(" / ")) + "</b>" +
        (dec.country ? " — built in " + esc(dec.country) : "") +
        (dec.manufacturer ? " (" + esc(dec.manufacturer) + ")" : "") + "</p>";
      if (dec.ambiguous) html += '<p class="vin-warn">That factory code covers more than one badge — pick yours from the matches below, we will not guess.</p>';
      if (dec.modelHint) html += "<p>Model hint from the frame code: <b>" + esc(dec.modelHint) + "</b> — confirm it matches your car.</p>";
      else html += '<p class="vin-warn">Trim and engine are not decoded from this VIN with public data — pick the exact car below.</p>';
    }
    dec.warnings.forEach(function (w) { html += '<p class="vin-warn">' + esc(w) + "</p>"; });
    var years = dec.year ? [dec.year] : (dec.years || []);
    years.forEach(function (y) {
      var cands = vinCandidates(dec, y);
      html += "<p><b>" + y + "</b>" + (dec.year ? "" : " (one of two possible years — VIN year codes repeat every 30 years)") + "</p>";
      if (!cands.length) html += '<p class="vin-warn">No picker car matches that make and year.</p>';
      else html += '<div class="vin-cands">' + cands.slice(0, 40).map(function (v) {
        return '<button type="button" class="chipbtn" data-vinveh="' + v._i + '">' + esc(years(v) + " " + v.make + " " + v.model + (v.generation ? " · " + v.generation : "")) + "</button>";
      }).join("") + "</div>";
    });
    box.innerHTML = html;
    box.hidden = false;
  }
  var vinBtn = $("vinBtn");
  if (vinBtn) {
    vinBtn.addEventListener("click", renderVin);
    $("vinInput").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); renderVin(); } });
    $("vinResult").addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-vinveh]"); if (!btn) return;
      var v = VEHICLES[+btn.getAttribute("data-vinveh")]; if (!v) return;
      clearPin();
      state.make = v.make; state.model = v.model;
      state.genIdx = Math.max(0, currentGens().indexOf(v));
      chooseVehicle();
      $("step2").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ---------- events ---------- */
  $("makeFilter").addEventListener("input", function () {
    if (this.value) makesOpen = true;
    renderMakes();
  });
  $("makeFilter").addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    this.value = "";
    if (state.make) makesOpen = false;
    renderMakes();
  });

  $("makeMore").addEventListener("click", function () {
    makesOpen = !makesOpen;
    renderMakes();
  });

  $("makeGrid").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-make]");
    if (!btn) return;
    var mk = btn.getAttribute("data-make");
    if (mk === state.make) {
      /* Tapping the already-selected make only toggles the grid — it must
         not reset model/gen/category/part. */
      makesOpen = !makesOpen;
      $("makeFilter").value = "";
      renderMakes();
      return;
    }
    clearPin();
    state.make = mk;
    makesOpen = false;
    $("makeFilter").value = "";
    var info = byMake[mk];
    if (info) {
      /* Most-covered model, not A-Z-first — the landing car is by design. */
      state.model = defaultModelFor(mk) || info.order[0];
      state.genIdx = 0;
      chooseVehicle();
      renderMakes();
      var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var selRow = $("modelSel");
      if (selRow) selRow.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
    } else {
      renderMakes(); renderModels(); renderPlate(); renderCats(); renderParts(); renderResults();
      $("step2").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  $("modelSel").addEventListener("change", function () {
    clearPin();
    state.model = this.value;
    state.genIdx = 0;
    chooseVehicle();
  });

  $("genSel").addEventListener("change", function () {
    clearPin();
    state.genIdx = parseInt(this.value, 10) || 0;
    chooseVehicle();
  });
  if ($("subSel")) $("subSel").addEventListener("change", function () {
    state.sub = this.value || null;
    renderPlate(); updateSticky();
  });
  if ($("trimSel")) $("trimSel").addEventListener("change", function () {
    state.trim = this.value || null;
    renderPlate(); updateSticky();
  });

  $("catGrid").addEventListener("click", function (e) {
    var partBtn = e.target.closest("button[data-part]");
    if (partBtn) {
      clearPin();
      state.cat = partBtn.getAttribute("data-partcat") || state.cat;
      state.partName = partBtn.getAttribute("data-part");
      treeOpen[state.cat] = true;
      renderPlate();
      renderCats();
      renderResults();
      return;
    }
    var btn = e.target.closest("button[data-cat]");
    if (!btn || btn.disabled) return;
    var cat = btn.getAttribute("data-cat");
    treeOpen[cat] = !treeOpen[cat];
    if (treeOpen[cat] && cat !== state.cat) {
      /* Opening a new system also points step 3 at its best part,
         same as tapping the old system tile did. */
      clearPin();
      state.cat = cat;
      state.partName = null;
      pendingWords = null;
      autoPickPart();
      renderAll();
      return;
    }
    renderCats();
  });
  var partSearchEl = $("partSearch");
  if (partSearchEl) partSearchEl.addEventListener("input", function () {
    partQuery = this.value || "";
    renderCats();
  });


  $("verifiedOnly").addEventListener("change", function () {
    state.verifiedOnly = this.checked;
    renderResults();
  });

  document.querySelector(".quick").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-jump]");
    if (btn) applyJump(btn.getAttribute("data-jump"));
  });

  /* The single search box handles cars, parts, chassis codes and part numbers. */
  $("searchForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var q = $("searchInput").value.trim();
    if (!q) return;
    if (DEFERRED_STATE !== "ready") {
      var note0 = $("loadNote");
      if (note0) { note0.hidden = false; note0.textContent = "Loading the part-number index\u2026"; }
      loadDeferred(function () {
        if (note0) note0.hidden = true;
        $("searchForm").dispatchEvent(new Event("submit", { cancelable: true }));
      });
      return;
    }
    /* A real OEM / aftermarket / pad-shape number goes to the cross-reference
       first: exact normalized match, else prefix suggestions. */
    var xr = xrefSearch(q);
    if (xr) {
      showXrefSearch(xr);
      return;
    }
    clearPin();
    if (looksLikePartCode(q)) {
      XREF_VIEW = null;
      runPartNumberSearch(q);
      return;
    }
    if ($("pnBlock")) {
      $("pnBlock").hidden = true;
      $("pnList").innerHTML = "";
    }
    runSearch(q);
  });

  if ($("pnList")) {
    $("pnList").addEventListener("click", function (e) {
      var sug = e.target.closest("[data-xref-idx]");
      if (sug && XREF_SUGG) {
        var rec = XREF_SUGG[+sug.getAttribute("data-xref-idx")];
        if (rec) showXrefSearch({ mode: "exact", records: [rec], query: rec.number });
        return;
      }
      var open = e.target.closest("[data-xref-open]");
      if (open && XREF_VIEW) {
        var item = XREF_VIEW[+open.getAttribute("data-xref-open")];
        if (item && item.entry) openXrefItem(item);
      }
    });
    $("pnList").addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var open = e.target.closest("[data-xref-open]");
      if (open && XREF_VIEW) {
        e.preventDefault();
        var item = XREF_VIEW[+open.getAttribute("data-xref-open")];
        if (item && item.entry) openXrefItem(item);
      }
    });
  }

  if ($("pnClear")) {
    $("pnClear").addEventListener("click", function () {
      $("pnBlock").hidden = true;
      $("pnList").innerHTML = "";
      XREF_VIEW = null;
      XREF_SUGG = null;
    });
  }

  $("saveGarage").addEventListener("click", function () {
    var car = currentCarRecord();
    if (!car || !window.IXStore) return;
    var saved = window.IXStore.addToGarage(car);
    refreshSaveButton();
    if (!saved.ok) {
      if ($("saveNote")) $("saveNote").textContent = "That did not save — this browser's storage is full or blocked.";
      return;
    }
    if ($("saveNote") && window.IXStore.inGarage(car)) {
      $("saveNote").innerHTML = 'Saved — <a href="my-garage">open My Garage ›</a>';
    }
  });

  /* Reverse lookup tree: open a system, tap the exact part. */
  document.addEventListener("click", function (e) {
    var catBtn = e.target.closest("button[data-rcat]");
    if (catBtn) {
      var cat = catBtn.getAttribute("data-rcat");
      revTreeOpen[cat] = !revTreeOpen[cat];
      if (revTreeOpen[cat] && cat !== REV.cat) {
        REV.cat = cat;
        REV.part = null;
        renderAll();
        return;
      }
      renderRevTree();
      return;
    }
    var partBtn = e.target.closest("button[data-rpart]");
    if (partBtn) {
      REV.cat = partBtn.getAttribute("data-rpartcat") || REV.cat;
      REV.part = partBtn.getAttribute("data-rpart");
      revTreeOpen[REV.cat] = true;
      renderAll();
    }
  });

  if ($("revFilter")) {
    $("revFilter").addEventListener("input", function () { renderRevTree(); });
  }

  $("stickyGo").addEventListener("click", function () {
    $("step3").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  window.addEventListener("scroll", updateSticky, { passive: true });
  window.addEventListener("resize", updateSticky);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      step3InView = entries[0].isIntersecting;
      updateSticky();
    }, { threshold: 0.12 }).observe($("step3"));
  }

  /* ---------- boot ---------- */
  $("statCars").textContent = VEHICLES.length.toLocaleString("en-US");

  /* ?jump= a junkyard favourite · ?cat= a system · ?car=Make|Model|gen (garage
     and pull list) · ?part= · ?mode=reverse for the reverse lookup. */
  var params = new URLSearchParams(location.search);
  var jumpKey = params.get("jump");
  var catParam = params.get("cat");
  var carParam = params.get("car");
  var partParam = params.get("part");
  var modeParam = (params.get("mode") || "").toLowerCase();
  var qParam = params.get("q");

  if (modeParam === "reverse") {
    if (isKnownCat(catParam)) REV.cat = catParam;
    if (partParam) REV.part = partParam;
    loadPartIndex(function () { setupReverse(); urlSyncReady = true; syncUrl(); });
  } else if (carParam) {
    var bits = carParam.split("|");
    if (bits.length >= 2 && selectVehicle(bits[0], bits[1], null)) {
      state.genIdx = parseInt(bits[2], 10) || 0;
      if (isKnownCat(catParam)) pendingCat = catParam;
      if (partParam) pendingWords = [partParam.toLowerCase()];
      chooseVehicle();
      $("finder").scrollIntoView({ behavior: "smooth" });
    } else {
      selectVehicle("Honda", "Civic", /6th gen/i);
      chooseVehicle();
    }
    urlSyncReady = true;
  } else {
    selectVehicle("Honda", "Civic", /6th gen/i);
    if (qParam) {
      $("searchInput").value = qParam;
      chooseVehicle();
      $("searchForm").dispatchEvent(new Event("submit", { cancelable: true }));
    } else if (!(jumpKey && applyJump(jumpKey))) {
      if (isKnownCat(catParam)) pendingCat = catParam;
      if (partParam) pendingWords = [partParam.toLowerCase()];
      chooseVehicle();
    }
    urlSyncReady = true;
  }
})();
