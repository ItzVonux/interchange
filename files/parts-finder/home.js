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
    window.MITSUBISHI_VEHICLES || []
  );
  VEHICLES.forEach(function (v, i) { v._i = i; });

  /* ---------- model -> family parts page (map carried over from the old home page) ---------- */
  var PAGES = {
    /* Honda / Acura */
    "Accord": "accord-tsx-tl.html",
    "Ascot": "accord-tsx-tl.html",
    "Ascot Innova": "accord-tsx-tl.html",
    "Avancier": "accord-tsx-tl.html",
    "CL": "accord-tsx-tl.html",
    "EL": "accord-tsx-tl.html",
    "Inspire": "accord-tsx-tl.html",
    "Inspire / Saber": "accord-tsx-tl.html",
    "Inspire / Vigor": "accord-tsx-tl.html",
    "Legend": "accord-tsx-tl.html",
    "Prelude": "accord-tsx-tl.html",
    "RLX": "accord-tsx-tl.html",
    "Rafaga": "accord-tsx-tl.html",
    "TL": "accord-tsx-tl.html",
    "TLX": "accord-tsx-tl.html",
    "TSX": "accord-tsx-tl.html",
    "Torneo": "accord-tsx-tl.html",
    "Vigor": "accord-tsx-tl.html",

    "Civic": "civic-integra-parts.html",
    "CR-X": "civic-integra-parts.html",
    "CR-X del Sol": "civic-integra-parts.html",
    "CR-Z": "civic-integra-parts.html",
    "Integra": "civic-integra-parts.html",
    "CSX": "civic-integra-parts.html",
    "ILX": "civic-integra-parts.html",
    "Insight": "civic-integra-parts.html",
    "Domani": "civic-integra-parts.html",
    "Concerto": "civic-integra-parts.html",
    "Orthia": "civic-integra-parts.html",
    "Partner (EY)": "civic-integra-parts.html",
    "Partner (GJ)": "civic-integra-parts.html",
    "Stream": "civic-integra-parts.html",
    "Clarity Plug-in Hybrid": "civic-integra-parts.html",

    "CR-V": "crv-hrv-element.html",
    "HR-V / Vezel": "crv-hrv-element.html",
    "WR-V": "crv-hrv-element.html",
    "WR-V (Japan)": "crv-hrv-element.html",
    "Element": "crv-hrv-element.html",
    "Crossroad": "crv-hrv-element.html",
    "Elevate": "crv-hrv-element.html",
    "BR-V": "crv-hrv-element.html",
    "CDX": "crv-hrv-element.html",

    "Fit / Jazz": "fit-jazz.html",
    "Fit Shuttle / Shuttle": "fit-jazz.html",
    "City": "fit-jazz.html",
    "Freed": "fit-jazz.html",
    "Airwave": "fit-jazz.html",
    "Mobilio": "fit-jazz.html",
    "Mobilio Spike": "fit-jazz.html",
    "Amaze": "fit-jazz.html",
    "Brio": "fit-jazz.html",
    "Logo": "fit-jazz.html",
    "Z": "fit-jazz.html",

    "Pilot": "pilot-mdx-odyssey.html",
    "MDX": "pilot-mdx-odyssey.html",
    "Odyssey North America": "pilot-mdx-odyssey.html",
    "Odyssey International": "pilot-mdx-odyssey.html",
    "Passport": "pilot-mdx-odyssey.html",
    "Ridgeline": "pilot-mdx-odyssey.html",
    "RDX": "pilot-mdx-odyssey.html",
    "RL": "pilot-mdx-odyssey.html",
    "SLX": "pilot-mdx-odyssey.html",
    "Stepwgn": "pilot-mdx-odyssey.html",
    "ZDX": "pilot-mdx-odyssey.html",

    "S2000": "s2000-nsx.html",
    "NSX": "s2000-nsx.html",

    "Beat": "kei.html",
    "Acty": "kei.html",
    "Capa": "kei.html",
    "Life": "kei.html",
    "Life (China)": "kei.html",
    "N-Box": "kei.html",
    "N-One": "kei.html",
    "N-WGN": "kei.html",
    "Today": "kei.html",
    "S-MX": "kei.html",

    /* Toyota */
    "86": "toyota-cars.html",
    "Agya / Wigo": "toyota-cars.html",
    "Allion": "toyota-cars.html",
    "Altezza": "toyota-cars.html",
    "Aqua": "toyota-cars.html",
    "Aristo": "toyota-cars.html",
    "Aurion": "toyota-cars.html",
    "Auris": "toyota-cars.html",
    "Avalon": "toyota-cars.html",
    "Avensis": "toyota-cars.html",
    "Caldina": "toyota-cars.html",
    "Camry": "toyota-cars.html",
    "Carina": "toyota-cars.html",
    "Celica": "toyota-cars.html",
    "Celsior": "toyota-cars.html",
    "Century": "toyota-cars.html",
    "Chaser": "toyota-cars.html",
    "Copen": "toyota-cars.html",
    "Corolla": "toyota-cars.html",
    "Corona": "toyota-cars.html",
    "Cresta": "toyota-cars.html",
    "Crown": "toyota-cars.html",
    "Curren": "toyota-cars.html",
    "Cynos / Paseo": "toyota-cars.html",
    "Etios": "toyota-cars.html",
    "GR Corolla": "toyota-cars.html",
    "GR86": "toyota-cars.html",
    "Glanza": "toyota-cars.html",
    "MR2": "toyota-cars.html",
    "Mark II": "toyota-cars.html",
    "Mark X": "toyota-cars.html",
    "Mark X ZiO": "toyota-cars.html",
    "Passo": "toyota-cars.html",
    "Pixis Epoch": "toyota-cars.html",
    "Pixis Joy": "toyota-cars.html",
    "Pixis Mega": "toyota-cars.html",
    "Pixis Space": "toyota-cars.html",
    "Porte": "toyota-cars.html",
    "Premio": "toyota-cars.html",
    "Prius": "toyota-cars.html",
    "Prius Prime": "toyota-cars.html",
    "Ractis": "toyota-cars.html",
    "Raum": "toyota-cars.html",
    "Scion FR-S": "toyota-cars.html",
    "Scion iA": "toyota-cars.html",
    "Scion iM": "toyota-cars.html",
    "Scion iQ": "toyota-cars.html",
    "Scion tC": "toyota-cars.html",
    "Scion xB": "toyota-cars.html",
    "Scion xD": "toyota-cars.html",
    "Sera": "toyota-cars.html",
    "Soarer": "toyota-cars.html",
    "Soluna": "toyota-cars.html",
    "Sprinter Carib": "toyota-cars.html",
    "Spade": "toyota-cars.html",
    "Starlet": "toyota-cars.html",
    "Supra": "toyota-cars.html",
    "Tank / Roomy": "toyota-cars.html",
    "Tercel": "toyota-cars.html",
    "Vios": "toyota-cars.html",
    "Yaris": "toyota-cars.html",
    "bB": "toyota-cars.html",

    "4Runner / Hilux Surf": "toyota-suvs.html",
    "C-HR": "toyota-suvs.html",
    "Century SUV": "toyota-suvs.html",
    "Corolla Cross": "toyota-suvs.html",
    "Crown Signia": "toyota-suvs.html",
    "FJ Cruiser": "toyota-suvs.html",
    "Fortuner / SW4": "toyota-suvs.html",
    "Grand Highlander": "toyota-suvs.html",
    "Harrier / Venza": "toyota-suvs.html",
    "Highlander / Kluger": "toyota-suvs.html",
    "Land Cruiser 100": "toyota-suvs.html",
    "Land Cruiser 200": "toyota-suvs.html",
    "Land Cruiser 300": "toyota-suvs.html",
    "Land Cruiser 70": "toyota-suvs.html",
    "Land Cruiser 80": "toyota-suvs.html",
    "Land Cruiser Prado 120": "toyota-suvs.html",
    "Land Cruiser Prado 150": "toyota-suvs.html",
    "Land Cruiser Prado 250": "toyota-suvs.html",
    "Land Cruiser Prado 70": "toyota-suvs.html",
    "Land Cruiser Prado 90": "toyota-suvs.html",
    "RAV4": "toyota-suvs.html",
    "Raize": "toyota-suvs.html",
    "Rush": "toyota-suvs.html",
    "Sequoia": "toyota-suvs.html",
    "Urban Cruiser": "toyota-suvs.html",
    "Venza": "toyota-suvs.html",
    "Yaris Cross": "toyota-suvs.html",

    "Alphard / Vellfire": "toyota-trucks-vans.html",
    "Avanza": "toyota-trucks-vans.html",
    "Coaster": "toyota-trucks-vans.html",
    "Dyna": "toyota-trucks-vans.html",
    "Hiace": "toyota-trucks-vans.html",
    "Hilux": "toyota-trucks-vans.html",
    "Innova / Kijang Innova": "toyota-trucks-vans.html",
    "Isis": "toyota-trucks-vans.html",
    "Kijang": "toyota-trucks-vans.html",
    "LiteAce / TownAce": "toyota-trucks-vans.html",
    "Noah / Voxy / Esquire": "toyota-trucks-vans.html",
    "Pixis Truck": "toyota-trucks-vans.html",
    "Pixis Van": "toyota-trucks-vans.html",
    "Previa / Estima / Tarago": "toyota-trucks-vans.html",
    "Probox / Succeed": "toyota-trucks-vans.html",
    "Sienna": "toyota-trucks-vans.html",
    "Sienta": "toyota-trucks-vans.html",
    "Tacoma": "toyota-trucks-vans.html",
    "ToyoAce": "toyota-trucks-vans.html",
    "Tundra": "toyota-trucks-vans.html",
    "Veloz": "toyota-trucks-vans.html",
    "Wish": "toyota-trucks-vans.html",

    /* Lexus */
    "CT": "lexus.html",
    "ES": "lexus.html",
    "GS": "lexus.html",
    "GX": "lexus.html",
    "HS": "lexus.html",
    "IS": "lexus.html",
    "LBX": "lexus.html",
    "LC": "lexus.html",
    "LFA": "lexus.html",
    "LM": "lexus.html",
    "LS": "lexus.html",
    "LX": "lexus.html",
    "NX": "lexus.html",
    "RC": "lexus.html",
    "RX": "lexus.html",
    "SC": "lexus.html",
    "TX": "lexus.html",
    "UX": "lexus.html",

    /* Volkswagen Group */
    "Polo": "vw-parts.html",
    "Golf": "vw-parts.html",
    "Jetta / Bora / Vento / Sagitar": "vw-parts.html",
    "Passat": "vw-parts.html",
    "Beetle": "vw-parts.html",
    "Scirocco": "vw-parts.html",
    "Tiguan": "vw-parts.html",
    "Touareg": "vw-parts.html",
    "T-Roc": "vw-parts.html",
    "T-Cross": "vw-parts.html",
    "Taigo": "vw-parts.html",
    "Atlas / Teramont": "vw-parts.html",
    "Taos": "vw-parts.html",
    "Arteon / CC": "vw-parts.html",
    "Touran": "vw-parts.html",
    "Sharan": "vw-parts.html",
    "Amarok": "vw-parts.html",
    "Transporter": "vw-parts.html",
    "Caddy": "vw-parts.html",
    "up!": "vw-parts.html",

    "A1": "audi-parts.html",
    "A3": "audi-parts.html",
    "A4": "audi-parts.html",
    "A5": "audi-parts.html",
    "A6": "audi-parts.html",
    "A7": "audi-parts.html",
    "A8": "audi-parts.html",
    "Q2": "audi-parts.html",
    "Q3": "audi-parts.html",
    "Q5": "audi-parts.html",
    "Q7": "audi-parts.html",
    "Q8": "audi-parts.html",
    "TT": "audi-parts.html",

    "Fabia": "skoda-seat-cupra-parts.html",
    "Octavia": "skoda-seat-cupra-parts.html",
    "Superb": "skoda-seat-cupra-parts.html",
    "Rapid": "skoda-seat-cupra-parts.html",
    "Scala": "skoda-seat-cupra-parts.html",
    "Kamiq": "skoda-seat-cupra-parts.html",
    "Karoq": "skoda-seat-cupra-parts.html",
    "Kodiaq": "skoda-seat-cupra-parts.html",
    "Yeti": "skoda-seat-cupra-parts.html",
    "Roomster": "skoda-seat-cupra-parts.html",
    "Ibiza": "skoda-seat-cupra-parts.html",
    "Leon": "skoda-seat-cupra-parts.html",
    "Toledo": "skoda-seat-cupra-parts.html",
    "Cordoba": "skoda-seat-cupra-parts.html",
    "Altea": "skoda-seat-cupra-parts.html",
    "Ateca": "skoda-seat-cupra-parts.html",
    "Arona": "skoda-seat-cupra-parts.html",
    "Tarraco": "skoda-seat-cupra-parts.html",
    "Alhambra": "skoda-seat-cupra-parts.html",
    "Formentor": "skoda-seat-cupra-parts.html",
    "Terramar": "skoda-seat-cupra-parts.html",

    "911": "porsche-parts.html",
    "Boxster / Cayman": "porsche-parts.html",
    "Cayenne": "porsche-parts.html",
    "Macan": "porsche-parts.html",
    "Panamera": "porsche-parts.html"
  };

  /* One parts page per make, where a make's whole range lives on a single page.
     Honda, Acura and Toyota span several pages, so they stay on the model map above. */
  var MAKE_PAGES = {
    "Volkswagen": "vw-parts.html",
    "Audi": "audi-parts.html",
    "Skoda": "skoda-seat-cupra-parts.html",
    "SEAT": "skoda-seat-cupra-parts.html",
    "Cupra": "skoda-seat-cupra-parts.html",
    "Porsche": "porsche-parts.html",
    "Hyundai": "hyundai-parts.html",
    "Kia": "hyundai-parts.html",
    "Genesis": "genesis-parts.html",
    "Chevrolet": "chevrolet-parts.html",
    "Buick": "buick-gmc-cadillac-parts.html",
    "GMC": "buick-gmc-cadillac-parts.html",
    "Cadillac": "buick-gmc-cadillac-parts.html",
    "Pontiac": "pontiac-saturn-oldsmobile-parts.html",
    "Saturn": "pontiac-saturn-oldsmobile-parts.html",
    "Oldsmobile": "pontiac-saturn-oldsmobile-parts.html",
    "Jeep": "jeep-ram-parts.html",
    "Ram": "jeep-ram-parts.html",
    "Dodge": "dodge-chrysler-parts.html",
    "Chrysler": "dodge-chrysler-parts.html",
    "Peugeot": "peugeot-citroen-ds-lancia-parts.html",
    "Citroen": "peugeot-citroen-ds-lancia-parts.html",
    "DS": "peugeot-citroen-ds-lancia-parts.html",
    "Lancia": "peugeot-citroen-ds-lancia-parts.html",
    "Fiat": "fiat-alfa-maserati-parts.html",
    "Alfa Romeo": "fiat-alfa-maserati-parts.html",
    "Maserati": "fiat-alfa-maserati-parts.html",
    "Opel": "opel-vauxhall-parts.html",
    "Vauxhall": "opel-vauxhall-parts.html",
    "Ford": "ford-parts.html",
    "Lincoln": "lincoln-parts.html",
    "Mercury": "mercury-parts.html",
    "BYD": "byd-saic-geely-parts.html",
    "MG": "byd-saic-geely-parts.html",
    "Roewe": "byd-saic-geely-parts.html",
    "Geely": "byd-saic-geely-parts.html",
    "Lynk & Co": "byd-saic-geely-parts.html",
    "Nissan": "nissan-parts.html",
    "Infiniti": "infiniti-parts.html",
    "Mazda": "mazda-parts.html",
    "Subaru": "subaru-parts.html",
    "Mitsubishi": "mitsubishi-parts.html",
    "Lexus": "lexus.html"
  };

  var PAGE_GROUP = {
    "civic-integra-parts.html": "civic",
    "civic-integra-brakes.html": "civic",
    "civic-integra-body.html": "civic",
    "accord-tsx-tl.html": "accord",
    "pilot-mdx-odyssey.html": "pilot",
    "crv-hrv-element.html": "crv",
    "fit-jazz.html": "fit",
    "s2000-nsx.html": "s2000",
    "kei.html": "kei",
    "toyota-cars.html": "toyota-cars",
    "toyota-suvs.html": "toyota-suvs",
    "toyota-trucks-vans.html": "toyota-trucks",
    "lexus.html": "lexus",
    "vw-parts.html": "vw",
    "audi-parts.html": "audi",
    "skoda-seat-cupra-parts.html": "skoda",
    "porsche-parts.html": "porsche",
    "hyundai-parts.html": "hyundai",
    "genesis-parts.html": "genesis",
    "byd-saic-geely-parts.html": "bydsaic",
    "chevrolet-parts.html": "chevrolet",
    "buick-gmc-cadillac-parts.html": "buickgmc",
    "pontiac-saturn-oldsmobile-parts.html": "pontiac",
    "nissan-parts.html": "nissan",
    "infiniti-parts.html": "infiniti",
    "mazda-parts.html": "mazda",
    "subaru-parts.html": "subaru",
    "mitsubishi-parts.html": "mitsubishi",
    "jeep-ram-parts.html": "jeepram",
    "dodge-chrysler-parts.html": "dodgechrysler",
    "peugeot-citroen-ds-lancia-parts.html": "psa",
    "fiat-alfa-maserati-parts.html": "fiatalfa",
    "opel-vauxhall-parts.html": "opelvauxhall",
    "ford-parts.html": "ford",
    "lincoln-parts.html": "lincoln",
    "mercury-parts.html": "mercury"
  };

  /* Each group lists the data files the finder needs and the array each one declares.
     A Civic-family car needs its parts, brakes and body files, so all three are listed. */
  var GROUPS = {
    civic: { label: "Civic / Integra", page: "civic-integra-parts.html", files: [
      ["parts-data.js", "HONDA_CIVIC_INTEGRA_PARTS"],
      ["brakes-data.js", "HONDA_CIVIC_INTEGRA_BRAKES_SUSPENSION"],
      ["remaining-data.js", "HONDA_CIVIC_INTEGRA_REMAINING_PARTS"]
    ] },
    accord: { label: "Accord / TSX / TL", page: "accord-tsx-tl.html", files: [["accord-data.js", "HONDA_ACCORD_TSX_TL_PARTS"]] },
    pilot: { label: "Pilot / MDX / Odyssey", page: "pilot-mdx-odyssey.html", files: [["pilot-data.js", "HONDA_PILOT_MDX_ODYSSEY_PARTS"]] },
    crv: { label: "CR-V / HR-V / Element", page: "crv-hrv-element.html", files: [["crv-data.js", "HONDA_CRV_HRV_ELEMENT_PARTS"]] },
    fit: { label: "Fit / Jazz", page: "fit-jazz.html", files: [["fit-data.js", "HONDA_FIT_JAZZ_PARTS"]] },
    s2000: { label: "S2000 / NSX", page: "s2000-nsx.html", files: [["s2000-data.js", "HONDA_S2000_NSX_PARTS"]] },
    kei: { label: "Kei cars", page: "kei.html", files: [["kei-data.js", "HONDA_KEI_PARTS"]] },
    "toyota-cars": { label: "Toyota cars", page: "toyota-cars.html", files: [["toyota-cars-data.js", "TOYOTA_CARS_PARTS"]] },
    "toyota-suvs": { label: "Toyota SUVs", page: "toyota-suvs.html", files: [["toyota-suvs-data.js", "TOYOTA_SUVS_PARTS"]] },
    "toyota-trucks": { label: "Toyota trucks & vans", page: "toyota-trucks-vans.html", files: [["toyota-trucks-vans-data.js", "TOYOTA_TRUCKS_VANS_PARTS"]] },
    lexus: { label: "Lexus", page: "lexus.html", files: [["lexus-data.js", "LEXUS_PARTS"]] },
    vw: { label: "Volkswagen", page: "vw-parts.html", files: [["vw-parts-data.js", "VW_PARTS"]] },
    audi: { label: "Audi", page: "audi-parts.html", files: [["audi-parts-data.js", "AUDI_PARTS"]] },
    skoda: { label: "Škoda / SEAT / Cupra", page: "skoda-seat-cupra-parts.html", files: [["skoda-seat-cupra-parts-data.js", "SKODA_SEAT_CUPRA_PARTS"]] },
    porsche: { label: "Porsche", page: "porsche-parts.html", files: [["porsche-parts-data.js", "PORSCHE_PARTS"]] },
    hyundai: { label: "Hyundai / Kia", page: "hyundai-parts.html", files: [["hyundai-parts-data.js", "HYUNDAI_PARTS"]] },
    genesis: { label: "Genesis", page: "genesis-parts.html", files: [["genesis-parts-data.js", "GENESIS_PARTS"]] },
    bydsaic: { label: "BYD / MG / Roewe / Geely / Lynk & Co", page: "byd-saic-geely-parts.html", files: [["byd-saic-geely-parts-data.js", "BYD_SAIC_GEELY_PARTS"]] },
    chevrolet: { label: "Chevrolet", page: "chevrolet-parts.html", files: [["chevrolet-parts-data.js", "CHEVROLET_PARTS"]] },
    buickgmc: { label: "Buick / GMC / Cadillac", page: "buick-gmc-cadillac-parts.html", files: [["buick-gmc-cadillac-parts-data.js", "BUICK_GMC_CADILLAC_PARTS"]] },
    pontiac: { label: "Pontiac / Saturn / Oldsmobile", page: "pontiac-saturn-oldsmobile-parts.html", files: [["pontiac-saturn-oldsmobile-parts-data.js", "PONTIAC_SATURN_OLDSMOBILE_PARTS"]] },
    nissan: { label: "Nissan", page: "nissan-parts.html", files: [["nissan-parts-data.js", "NISSAN_PARTS"]] },
    infiniti: { label: "Infiniti", page: "infiniti-parts.html", files: [["infiniti-parts-data.js", "INFINITI_PARTS"]] },
    mazda: { label: "Mazda", page: "mazda-parts.html", files: [["mazda-parts-data.js", "MAZDA_PARTS"]] },
    subaru: { label: "Subaru", page: "subaru-parts.html", files: [["subaru-parts-data.js", "SUBARU_PARTS"]] },
    mitsubishi: { label: "Mitsubishi", page: "mitsubishi-parts.html", files: [["mitsubishi-parts-data.js", "MITSUBISHI_PARTS"]] },
    jeepram: { label: "Jeep / Ram", page: "jeep-ram-parts.html", files: [["jeep-ram-parts-data.js", "JEEP_RAM_PARTS"]] },
    dodgechrysler: { label: "Dodge / Chrysler", page: "dodge-chrysler-parts.html", files: [["dodge-chrysler-parts-data.js", "DODGE_CHRYSLER_PARTS"]] },
    psa: { label: "Peugeot / Citroën / DS / Lancia", page: "peugeot-citroen-ds-lancia-parts.html", files: [["peugeot-citroen-ds-lancia-parts-data.js", "PEUGEOT_CITROEN_DS_LANCIA_PARTS"]] },
    fiatalfa: { label: "Fiat / Alfa Romeo / Maserati", page: "fiat-alfa-maserati-parts.html", files: [["fiat-alfa-maserati-parts-data.js", "FIAT_ALFA_MASERATI_PARTS"]] },
    opelvauxhall: { label: "Opel / Vauxhall", page: "opel-vauxhall-parts.html", files: [["opel-vauxhall-parts-data.js", "OPEL_VAUXHALL_PARTS"]] },
    ford: { label: "Ford", page: "ford-parts.html", files: [["ford-parts-data.js", "FORD_PARTS"]] },
    lincoln: { label: "Lincoln", page: "lincoln-parts.html", files: [["lincoln-parts-data.js", "LINCOLN_PARTS"]] },
    mercury: { label: "Mercury", page: "mercury-parts.html", files: [["mercury-parts-data.js", "MERCURY_PARTS"]] }
  };

  var MAIN_CATS = [
    { id: "Brake", label: "Brakes", icon: '<circle cx="17" cy="17" r="9"/><circle cx="17" cy="17" r="3.5"/><path d="M17 8v3M17 23v3M8 17h3M23 17h3"/>' },
    { id: "Wheels", label: "Wheels & Hubs", icon: '<circle cx="17" cy="17" r="10"/><circle cx="17" cy="17" r="2.6"/><path d="M17 9.5v5M10.5 21l4-2.5M23.5 21l-4-2.5"/>' },
    { id: "Suspension", label: "Suspension", icon: '<path d="M10 4v4M24 4v4M10 26v4M24 26v4M10 8c6 3 8-3 14 0M10 14c6 3 8-3 14 0M10 20c6 3 8-3 14 0M10 26c6-3 8 3 14 0"/>' },
    { id: "Engine", label: "Engine", icon: '<path d="M12 12V7h6v5M7 12h20v12H7zM12 18h10M7 18H4M27 15h3"/>' }
  ];

  var OTHER_CATS = { Transmission: "Transmission", Body: "body", Interior: "interior", Electrical: "electrical", Cooling: "cooling", Exhaust: "exhaust" };

  /* Every make with cars in the data, plus the ones still to come.
     A make is live in the picker as soon as its vehicle file is loaded; the
     makes without a parts slice yet say so plainly in step 3. */
  var ALL_MAKES = [
    { name: "Honda" }, { name: "Acura" },
    { name: "Toyota" }, { name: "Lexus" },
    { name: "Volkswagen", group: "VW Group" },
    { name: "Audi", group: "VW Group" },
    { name: "Skoda", label: "Škoda", group: "VW Group" },
    { name: "SEAT", group: "VW Group" },
    { name: "Cupra", group: "VW Group" },
    { name: "Porsche", group: "VW Group" },
    { name: "Hyundai", group: "Hyundai–Kia" },
    { name: "Kia", group: "Hyundai–Kia" },
    { name: "Genesis", group: "Hyundai–Kia" },
    { name: "Chevrolet", group: "GM" },
    { name: "GMC", group: "GM" },
    { name: "Cadillac", group: "GM" },
    { name: "Buick", group: "GM" },
    { name: "Jeep", group: "Stellantis" },
    { name: "Ram", group: "Stellantis" },
    { name: "Dodge", group: "Stellantis" },
    { name: "Chrysler", group: "Stellantis" },
    { name: "Fiat", group: "Stellantis" },
    { name: "Alfa Romeo", group: "Stellantis" },
    { name: "Peugeot", group: "Stellantis" },
    { name: "Citroen", label: "Citroën", group: "Stellantis" },
    { name: "Opel", group: "Stellantis" },
    { name: "DS", group: "Stellantis" },
    { name: "Lancia", group: "Stellantis" },
    { name: "Maserati", group: "Stellantis" },
    { name: "Ford", group: "Ford Motor Co." },
    { name: "Lincoln", group: "Ford Motor Co." },
    { name: "Mercury", group: "Ford Motor Co." },
    { name: "Pontiac", group: "GM" },
    { name: "Saturn", group: "GM" },
    { name: "Oldsmobile", group: "GM" },
    { name: "BYD", group: "BYD" },
    { name: "MG", group: "SAIC" },
    { name: "Roewe", group: "SAIC" },
    { name: "Geely", group: "Geely Group" },
    { name: "Lynk & Co", group: "Geely Group" },
    { name: "Nissan", group: "Nissan" },
    { name: "Infiniti", group: "Nissan" },
    { name: "Mitsubishi", group: "Mitsubishi" },
    { name: "Mazda", group: "Mazda" },
    { name: "Subaru", group: "Subaru" },
    { name: "Suzuki", group: "Suzuki" },
    { name: "Renault", group: "Renault Group" },
    { name: "Dacia", group: "Renault Group" },
    { name: "Volvo", group: "Volvo" },
    { name: "Vauxhall", group: "Stellantis" }
  ];
  var TOP_N = 8;
  var TOP_MAKES = ["Honda", "Acura", "Toyota", "Lexus", "Volkswagen", "Audi", "Hyundai", "Ford"];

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
    Mitsubishi: "Lancer Evo, Eclipse, Outlander, Pajero — alliance hardware, own part numbers."
  };

  /* ---------- helpers ---------- */
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function genBase(g) { return String(g || "").replace(/\s*\(.*$/, "").trim(); }

  function escapeRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function hasWord(haystack, word) {
    if (!word) return false;
    return new RegExp("\\b" + escapeRe(String(word).toLowerCase()) + "\\b").test(haystack);
  }

  function modelAliases(model) {
    return String(model || "").toLowerCase().split(/\s*\/\s*/).filter(function (a) { return a.length > 0; });
  }

  /* Does one fitsVehicles / donorVehicles string describe this vehicle? */
  function fitsCar(str, v) {
    var s = " " + String(str).toLowerCase().replace(/\s+/g, " ") + " ";
    var mk = v.make.toLowerCase();
    var at = s.indexOf(" " + mk + " ");
    if (at < 0) return false;

    var after = s.slice(at + mk.length + 2).split(" ").slice(0, 5).join(" ");
    var hit = modelAliases(v.model).some(function (a) {
      return a.length >= 2 ? after.indexOf(a) >= 0 : after.indexOf(" " + a + " ") >= 0;
    });
    if (!hit) return false;

    var gen = genBase(v.generation).toLowerCase();
    if (gen && s.indexOf(gen) >= 0) return true;

    var codes = v.chassisCodes || [];
    for (var i = 0; i < codes.length; i++) {
      if (hasWord(s, codes[i])) return true;
    }

    var ranges = String(str).match(/(?:19|20)\d{2}\s*-\s*(?:19|20)\d{2}/g) || [];
    for (i = 0; i < ranges.length; i++) {
      var bits = ranges[i].split("-");
      var a = parseInt(bits[0], 10), b = parseInt(bits[1], 10);
      if (a <= v.yearEnd && b >= v.yearStart) return true;
    }
    return false;
  }

  function years(v) {
    return v.yearStart === v.yearEnd ? String(v.yearStart) : v.yearStart + "–" + v.yearEnd;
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
    if (!byMake[v.make]) { byMake[v.make] = { models: {}, order: [] }; makeOrder.push(v.make); }
    var m = byMake[v.make];
    if (!m.models[v.model]) { m.models[v.model] = []; m.order.push(v.model); }
    m.models[v.model].push(v);
  });

  makeOrder.sort(function (a, b) { return VEHICLES.filter(function (v) { return v.make === b; }).length - VEHICLES.filter(function (v) { return v.make === a; }).length; });

  Object.keys(byMake).forEach(function (mk) {
    byMake[mk].order.sort(function (a, b) { return byMake[mk].models[a][0].yearStart - byMake[mk].models[b][0].yearStart || a.localeCompare(b); });
  });

  var state = { make: null, model: null, genIdx: 0, cat: null, partName: null, verifiedOnly: false };
  var makesOpen = false, roadOpen = false;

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
  function loadGroup(group, cb) {
    if (!group || !GROUPS[group]) { cb("none"); return; }
    if (GROUP_STATE[group] === "ready") { cb(null); return; }
    if (GROUP_STATE[group] === "error") { cb("error"); return; }
    if (GROUP_STATE[group] === "loading") { (groupWaiters[group] = groupWaiters[group] || []).push(cb); return; }

    GROUP_STATE[group] = "loading";
    groupWaiters[group] = [cb];

    var files = GROUPS[group].files.slice();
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
    var shown = ALL_MAKES.filter(function (m) { return !q || m.name.toLowerCase().indexOf(q) >= 0; });
    var grid = $("makeGrid"), mb = $("makeMore");

    if (!shown.length) {
      grid.innerHTML = '<div class="nomatch">No make matches that — try “Ford”, “Toyota” or “Honda”.</div>';
      mb.style.display = "none";
      return;
    }

    var list = shown;
    if (!q && !makesOpen && shown.length > TOP_N) {
      list = TOP_MAKES.map(function (name) {
        return shown.filter(function (m) { return m.name === name; })[0];
      }).filter(Boolean);
      var sel = shown.filter(function (m) { return m.name === state.make; })[0];
      if (sel && !list.some(function (m) { return m.name === sel.name; })) list = list.concat([sel]);
    }

    if (q || shown.length <= TOP_N) {
      mb.style.display = "none";
    } else {
      mb.style.display = "";
      mb.setAttribute("aria-expanded", makesOpen ? "true" : "false");
      mb.textContent = makesOpen ? "Show less ▴" : "See all " + shown.length + " makes ▾";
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
    gsel.innerHTML = gens.map(function (v, i) {
      return '<option value="' + i + '"' + (i === state.genIdx ? " selected" : "") + ">" + esc(years(v)) + " — " + esc(v.generation) + "</option>";
    }).join("");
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

    if (cat === "Engine") {
      var eng = s.engines || [];
      var warn = eng.some(function (e) { return e.uncertain; });
      rows.push(specRow("Engine codes", uniq(eng.map(function (e) { return e.code; })).join(" · "), warn));
      rows.push(specRow("Displacement", uniq(eng.map(function (e) { return e.dispCc; })).map(dispText).join(" · "), warn));
      rows.push(specRow("Horsepower", uniq(eng.map(function (e) { return e.hp ? e.hp + " " + (e.hpUnit || "hp") : ""; })).join(" · "), warn));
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
    rows.push(specRow("Chassis code", (v.chassisCodes || []).join(" · ")));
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

    $("plateCar").textContent = years(v) + " " + v.make + " " + v.model;
    $("specGrid").innerHTML = rows.map(function (r) {
      var body = r.unk
        ? '<div class="v unk">' + NOT_LISTED + "</div>"
        : '<div class="v">' + esc(r.v) + (r.check ? ' <span class="chk">check by VIN</span>' : "") + "</div>";
      return '<div class="spec"><div class="k">' + esc(r.k) + "</div>" + body + "</div>";
    }).join("");
    plate.classList.add("show");
  }

  /* ---------- the car's own entries ---------- */
  function carEntries() {
    var v = currentVehicle();
    var group = groupOf(v);
    var all = group ? PART_CACHE[group] : null;
    if (!v || !all) return [];
    if (v._entries) return v._entries;

    var mine = all.filter(function (e) {
      return (e.fitsVehicles || []).some(function (f) { return fitsCar(f, v); });
    });
    v._entries = mine;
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
    out.sort(function (a, b) {
      if (a.verified !== b.verified) return a.verified ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
    return out;
  }

  function catParts(cat) {
    return groupsOfEntries(carEntries().filter(function (e) { return e.boltOn !== false; }), cat);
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

  function selectedPart() {
    if (!state.cat || !state.partName) return null;
    var list = catParts(state.cat);
    for (var i = 0; i < list.length; i++) if (list[i].name === state.partName) return list[i];
    return null;
  }

  /* ---------- rendering: step 2 ---------- */
  function renderCats() {
    var v = currentVehicle();
    var entries = carEntries();

    $("catGrid").innerHTML = MAIN_CATS.concat(EXTRA_CATS).map(function (ct) {
      var n = entries.filter(function (e) { return e.category === ct.id && e.boltOn !== false; }).length;
      return '<button type="button" class="catbtn" data-cat="' + ct.id + '" aria-pressed="' + (state.cat === ct.id) + '"' + (n ? "" : " disabled") + ">" +
        '<svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ct.icon + "</svg>" +
        '<span class="cl">' + ct.label + "</span>" +
        '<span class="cn">' + (v ? (n ? plural(n, "entry", "entries") : "none yet") : "—") + "</span></button>";
    }).join("");
  }

  function renderParts() {
    var row = $("partRow"), note = $("partNote");
    var v = currentVehicle();
    var group = groupOf(v);

    note.hidden = true;

    if (!v) {
      row.innerHTML = "";
      return;
    }

    var list = state.cat ? catParts(state.cat) : [];
    if (!state.cat) {
      row.innerHTML = '<span class="loadnote">Pick a system above to see the parts.</span>';
      return;
    }
    if (!list.length) {
      row.innerHTML = '<span class="loadnote">No ' + esc((MAIN_CATS.filter(function (c) { return c.id === state.cat; })[0] || {}).label || "") +
        " entries for this car yet. The full list may still have a related part.</span>";
    } else {
      row.innerHTML = list.map(function (p) {
        return '<button type="button" class="partbtn" data-part="' + esc(p.name) + '" aria-pressed="' + (state.partName === p.name) + '">' + esc(p.name) +
          (p.entries.length > 1 ? '<span class="n">' + p.entries.length + "</span>" : "") + "</button>";
      }).join("");
    }

    var others = Object.keys(OTHER_CATS).filter(function (cat) {
      return carEntries().some(function (e) { return e.category === cat; });
    });
    if (group && others.length) {
      note.hidden = false;
      note.innerHTML = "Also in this car: " + others.map(function (c) { return OTHER_CATS[c]; }).join(", ") +
        '. They live on the full list: <a href="' + GROUPS[group].page + '">' + esc(GROUPS[group].label) + " ›</a>";
    }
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
        code: entry.partCode
      });
    }

    part.entries.forEach(function (e) {
      (e.fitsVehicles || []).forEach(function (f) {
        if (!fitsCar(f, v)) add(f, e);
      });
      (e.donorVehicles || []).forEach(function (d) { add(d, e); });
    });

    cards.sort(function (a, b) {
      if (a.status !== b.status) return a.status === "v" ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
    return cards;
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
        '<p class="note">' + esc(card.part) + (specs ? "" : "") + "</p>" +
        (specs ? '<div class="specs">' + specs + "</div>" : "") +
      "</div>" + badge + "</article>";
  }

  function renderResults() {
    var v = currentVehicle();
    var count = $("resCount"), list = $("donorList"), tip = $("yardTip");
    var swapWrap = $("swapWrap"), swapList = $("swapList");
    var group = groupOf(v);

    swapWrap.hidden = true;
    swapList.innerHTML = "";
    tip.hidden = true;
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
      list.innerHTML = '<div class="empty">This car’s generation is in the vehicle list, but its parts slice has not been built yet. <a href="index.html">Start again</a> or open a full list from the footer.</div>';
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
      count.textContent = "could not load";
      list.innerHTML = '<div class="empty">The parts file for ' + esc(GROUPS[group].label) + " did not load. Check your connection and try again.</div>";
      updateSticky();
      return;
    }

    var part = selectedPart();
    if (!part) {
      count.textContent = state.cat ? "pick a part" : "";
      list.innerHTML = '<div class="empty">Pick a part in step 2 and every car you can take it from shows up here.</div>';
      updateSticky();
      return;
    }

    renderResultBar(part);

    var cards = donorCardsFor(part);
    var shown = cards.filter(function (c) { return !state.verifiedOnly || c.status === "v"; });

    count.textContent = plural(shown.length, "donor", "donors") + " for " + part.name + " — " + years(v) + " " + v.make + " " + v.model;

    if (!shown.length) {
      list.innerHTML = state.verifiedOnly
        ? '<div class="empty">No <b>verified</b> donors for this part. Untick “Verified bolt-ons only” to see the check-first options.</div>'
        : '<div class="empty">No other car is listed for this part yet in our data — treat it as a new replacement only. <a href="' + GROUPS[group].page + '">See the full list ›</a></div>';
    } else {
      list.innerHTML = shown.map(donorHTML).join("") +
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
      tip.innerHTML = "<b>Yard tip — " + esc(years(v) + " " + v.make + " " + v.model) + ":</b> " + esc(primary.notes);
    }

    var swaps = carEntries().filter(function (e) { return e.category === state.cat && e.boltOn === false; });
    if (swaps.length) {
      swapWrap.hidden = false;
      swapList.innerHTML = swaps.map(function (e) {
        return '<div class="swap"><div class="sh"><span class="badge s">Swap — not bolt-on</span><h4>' + esc(e.partName) + "</h4></div>" +
          (e.notes ? "<p>" + esc(e.notes) + "</p>" : "") + "</div>";
      }).join("");
    }

    updateSticky();
  }

  /* ---------- My Garage (this browser only) ---------- */
  function currentCarRecord() {
    var v = currentVehicle();
    if (!v) return null;
    return { make: v.make, model: v.model, genIdx: state.genIdx, generation: v.generation, years: years(v) };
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
    if (note) note.innerHTML = saved ? '<a href="my-garage.html">Open My Garage ›</a>' : "";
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
    return "report-problem.html?car=" + encodeURIComponent(car) +
      "&part=" + encodeURIComponent(part ? part.name : "") +
      "&cat=" + encodeURIComponent(state.cat || "");
  }

  function countLine(n) {
    if (!n) return "No one has confirmed this fit yet.";
    return n + (n === 1 ? " person says" : " people say") + " this fit";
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

    bar.hidden = false;
    bar.innerHTML =
      '<button type="button" class="act go" id="fitBtn">This fit my car</button>' +
      '<span class="fitcount" id="fitCount">Checking confirmations…</span>' +
      '<button type="button" class="act' + (alreadyPulled ? " done" : "") + '" id="pullBtn">' +
        (alreadyPulled ? "On your pull list ✓" : "Add to pull list") + "</button>" +
      '<a class="act ghost" href="pull-list.html">Pull list ›</a>' +
      '<a class="act ghost" id="wrongInfo" href="' + esc(wrongInfoHref(v, part)) + '">Wrong info?</a>';

    var fitBtn = $("fitBtn"), fitCount = $("fitCount"), pullBtn = $("pullBtn");
    if (!store) {
      fitCount.textContent = "Confirmations need this browser's storage, which is switched off.";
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

    store.fitCounts([key]).then(function (counts) {
      if ($("fitCount") !== fitCount) return;
      fitCount.textContent = countLine(counts[key] || 0);
    }).catch(function () {
      fitCount.textContent = "Confirmations are unavailable right now.";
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
          fitCount.textContent = countLine(res.count || 0);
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
      var res = store.addToPull({
        make: v.make,
        model: v.model,
        genIdx: state.genIdx,
        generation: v.generation,
        years: years(v),
        cat: state.cat,
        part: part.name,
        code: key,
        donors: donorCardsFor(part).map(function (c) { return c.name; })
      });
      pullBtn.textContent = res.already ? "Already on your pull list ✓" : "On your pull list ✓";
      pullBtn.classList.add("done");
    });
  }

  /* ---------- part-number search ---------- */
  var PART_INDEX = null;
  var indexWaiters = null;

  function loadPartIndex(cb) {
    if (PART_INDEX) { cb(null); return; }
    if (indexWaiters) { indexWaiters.push(cb); return; }
    indexWaiters = [cb];
    var s = document.createElement("script");
    s.src = "parts-index.js";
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

  function runPartNumberSearch(raw) {
    var block = $("pnBlock"), list = $("pnList"), head = $("pnHead");
    if (!block || !list || !head) return;

    var needle = normCode(raw);
    block.hidden = false;
    if (needle.length < 3) {
      head.textContent = "Search by part number";
      list.innerHTML = '<div class="empty">Type at least three characters of a part code or OEM number.</div>';
      return;
    }

    head.textContent = "Searching “" + raw.trim() + "”…";
    list.innerHTML = '<div class="empty">Loading the part-number index…</div>';
    block.scrollIntoView({ behavior: "smooth", block: "start" });

    loadPartIndex(function (err) {
      if (err) {
        head.textContent = "Search by part number";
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
        list.innerHTML = '<div class="empty">No part code or OEM number in the data contains that. Check the number, or search by car above.</div>';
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

    list.innerHTML = entries.slice(0, 60).map(function (e) {
      var status = e.boltOn === false ? "s" : (e.uncertain ? "c" : "v");
      var badge = status === "v" ? '<span class="badge v">✓ Verified bolt-on</span>'
        : status === "c" ? '<span class="badge c">Check first</span>'
        : '<span class="badge s">Swap — not bolt-on</span>';
      var fits = e.fitsVehicles || [];
      var donors = e.donorVehicles || [];
      var fitsLine = fits.length
        ? '<div class="specs"><span><b>Fits:</b> ' + esc(fits.slice(0, 6).join(" · ")) + (fits.length > 6 ? " …" : "") + "</span></div>"
        : '<div class="specs"><span>No car is listed as fitting this part.</span></div>';
      var donorLine = donors.length
        ? '<div class="specs"><span><b>Donor cars:</b> ' + esc(donors.slice(0, 6).join(" · ")) + (donors.length > 6 ? " …" : "") + "</span></div>"
        : "";
      return '<article class="donor' + (status === "v" ? " verified" : "") + '">' +
        '<div class="yr"><span class="y">' + esc(e.category || "Part") + '</span><span class="g">code</span></div>' +
        '<div class="body">' +
          "<h3>" + esc(e.partName) + "</h3>" +
          '<p class="note mono">' + esc(e.partCode || "") + "</p>" +
          fitsLine + donorLine +
        "</div>" + badge + "</article>";
    }).join("") +
      (entries.length > 60 ? '<p class="partnote">Showing the first 60 of ' + entries.length + ". Type more of the number to narrow it.</p>" : "");
  }

  /* ---------- reverse lookup: I have this part, what does it fit? ---------- */
  var REV_LIMIT = 80;

  function renderRevCats() {
    var grid = $("revCats");
    if (!grid) return;
    var all = (PART_INDEX && PART_INDEX.parts) || {};
    var order = [];
    MAIN_CATS.forEach(function (c) { if (all[c.id]) order.push(c.id); });
    Object.keys(OTHER_CATS).forEach(function (id) { if (all[id]) order.push(id); });

    if (!order.length) {
      grid.innerHTML = '<div class="nomatch">The part index has not loaded yet.</div>';
      return;
    }

    grid.innerHTML = order.map(function (id) {
      var n = Object.keys(all[id] || {}).length;
      return '<button type="button" class="catbtn" data-rcat="' + esc(id) + '" aria-pressed="' + (REV.cat === id) + '">' +
        '<span class="cl">' + esc(CAT_LABEL[id] || id) + '</span>' +
        '<span class="cn">' + plural(n, "part type", "part types") + "</span></button>";
    }).join("");
  }

  function renderRevParts() {
    var row = $("revParts");
    if (!row) return;
    if (!REV.cat) {
      row.innerHTML = '<span class="loadnote">Pick a system above to see the parts.</span>';
      return;
    }
    var all = ((PART_INDEX && PART_INDEX.parts) || {})[REV.cat] || {};
    var q = ($("revFilter") && $("revFilter").value ? $("revFilter").value : "").toLowerCase().trim();
    var names = Object.keys(all).filter(function (n) { return !q || n.toLowerCase().indexOf(q) >= 0; });
    names.sort();

    row.innerHTML = (names.length
      ? names.slice(0, REV_LIMIT).map(function (n) {
          return '<button type="button" class="partbtn" data-rpart="' + esc(n) + '" aria-pressed="' + (REV.part === n) + '">' + esc(n) + "</button>";
        }).join("")
      : '<span class="loadnote">No part name matches that.</span>') +
      (names.length > REV_LIMIT ? '<span class="loadnote">Showing ' + REV_LIMIT + " of " + names.length + " — type above to narrow it.</span>" : "");

    var note = $("revNote");
    if (note) {
      note.hidden = !names.length;
      note.textContent = names.length + (names.length === 1 ? " part type in this system." : " part types in this system.");
    }
  }

  function renderRevResults() {
    var count = $("resCount"), list = $("donorList");
    if (!REV.cat || !REV.part) {
      count.textContent = REV.cat ? "pick a part" : "";
      list.innerHTML = '<div class="empty">Pick a system, then the part you have in your hand — every car it fits shows up here with the donor cars to pull it from.</div>';
      return;
    }

    var groups = (((PART_INDEX && PART_INDEX.parts) || {})[REV.cat] || {})[REV.part] || [];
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
    var cars = [], seen = {};

    entries.forEach(function (e) {
      var status = (e.boltOn === false || e.uncertain) ? "c" : "v";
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

    cars.sort(function (a, b) { return a.car.make.localeCompare(b.car.make) || a.car.model.localeCompare(b.car.model); });

    if (!cars.length) {
      count.textContent = "no cars listed";
      list.innerHTML = '<div class="empty">The data does not list any car fitting “' + esc(REV.part) + "” yet. That is a gap in the data, not a guess — use <a href=\"report-problem.html?part=" + encodeURIComponent(REV.part) + '\">Report a problem</a> and it gets checked.</div>';
      return;
    }

    count.textContent = plural(cars.length, "car fits", "cars fit") + " “" + REV.part + "”";
    list.innerHTML = cars.map(function (c) {
      var badge = c.status === "v"
        ? '<span class="badge v">✓ Verified bolt-on</span>'
        : '<span class="badge c">Check first</span>';
      var donorLine = c.donors.length
        ? '<div class="specs"><span><b>Donor cars:</b> ' + esc(c.donors.join(" · ")) + "</span></div>"
        : '<div class="specs"><span>No donor car is listed in the data.</span></div>';
      return '<article class="donor' + (c.status === "v" ? " verified" : "") + '">' +
        '<div class="yr"><span class="y">' + esc(years(c.car)) + '</span><span class="g">fits</span></div>' +
        '<div class="body"><h3>' + esc(c.car.make + " " + c.car.model) + '</h3>' +
          '<p class="note">' + esc(c.car.generation) + "</p>" + donorLine +
        "</div>" + badge + "</article>";
    }).join("");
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
    if (sub2) sub2.innerHTML = "Pick the system,<br />then the exact part.";
    var h3 = $("step3").querySelector("h2");
    if (h3) h3.textContent = "Cars it fits";
    var sub3 = $("step3").querySelector(".sub");
    if (sub3) sub3.innerHTML = "Every car this part bolts<br />onto — donor cars alongside.<br />No car is guessed.";

    var tabFind = $("tabFind"), tabRev = $("tabReverse");
    if (tabFind) tabFind.setAttribute("aria-selected", "false");
    if (tabRev) tabRev.setAttribute("aria-selected", "true");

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
    var entries = carEntries();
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

  function renderAll() {
    if (MODE === "reverse") {
      renderRevCats();
      renderRevParts();
      renderRevResults();
      updateSticky();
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
  }

  var pendingCat = null;

  function chooseVehicle() {
    var v = currentVehicle();
    var token = ++renderToken;
    state.cat = pendingCat;
    pendingCat = null;
    state.partName = null;

    renderModels();
    renderPlate();
    renderCats();
    renderParts();
    renderResults();

    var group = groupOf(v);
    if (!v || !group) { renderAll(); return; }

    if (GROUP_STATE[group] === "ready") { autoPickPart(); renderAll(); return; }

    setLoading(true);
    renderResults();
    loadGroup(group, function (err) {
      if (token !== renderToken) return;
      setLoading(false);
      if (err) { renderResults(); renderCats(); renderParts(); return; }
      autoPickPart();
      renderAll();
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
    "Lynk & Co": ["lynk & co", "lynk and co", "lynk"]
  };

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
         so it must not take the “no model named” penalty. */
      var structural = false;
      (v.chassisCodes || []).forEach(function (c) { if (hasWord(s, c)) { score += 5; structural = true; } });
      (v.engines || []).forEach(function (e) { if (hasWord(s, e)) { score += 5; structural = true; } });
      if (year && +year >= v.yearStart && +year <= v.yearEnd) score += 2;
      if (v.uncertain) score -= 1;
      if (!modelHit && !structural) score -= 4;

      if (score > bestScore || (score === bestScore && score > 0 && best && v.yearEnd > best.yearEnd)) {
        bestScore = score;
        best = v;
      }
    });

    return bestScore >= 3 ? best : null;
  }

  function catFromQuery(s) {
    if (/brake|rotor|caliper|pads?\b|disc/.test(s)) return "Brake";
    if (/wheel|rim\b|lug|stud|hub/.test(s)) return "Wheels";
    if (/suspension|strut|spring|shock|control arm|bush|sway/.test(s)) return "Suspension";
    if (/engine|motor|ecu|swap|transmission|gearbox/.test(s)) return "Engine";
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

  function runSearch(q) {
    var s = q.trim().toLowerCase();
    if (!s) return;
    var seq = ++searchSeq;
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
          $("donorList").innerHTML = '<div class="empty">Nothing in the data matches that. Try a car and a part — “1999 Civic Si brakes”, “FJ Cruiser rotor”, “TSX engine” — or a chassis code like EK9 or FK8.</div>';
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
    $("stickyCar").textContent = v ? years(v) + " " + v.make + " " + v.model : (state.make ? state.make + " — coming soon" : "Pick your car");
    var part = selectedPart();
    var n = part ? donorCardsFor(part).filter(function (c) { return !state.verifiedOnly || c.status === "v"; }).length : 0;
    $("stickyCount").textContent = part ? plural(n, "donor", "donors") + " found" : "";

    var step2 = $("step2");
    var past = window.scrollY > step2.offsetTop;
    bar.classList.toggle("show", past && !step3InView);
  }

  /* ---------- events ---------- */
  $("makeFilter").addEventListener("input", renderMakes);

  $("makeMore").addEventListener("click", function () {
    makesOpen = !makesOpen;
    renderMakes();
  });

  $("makeGrid").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-make]");
    if (!btn) return;
    var mk = btn.getAttribute("data-make");
    state.make = mk;
    var info = byMake[mk];
    if (info) {
      state.model = info.order[0];
      state.genIdx = 0;
      chooseVehicle();
    } else {
      renderMakes(); renderModels(); renderPlate(); renderCats(); renderParts(); renderResults();
      $("step2").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  $("modelSel").addEventListener("change", function () {
    state.model = this.value;
    state.genIdx = 0;
    chooseVehicle();
  });

  $("genSel").addEventListener("change", function () {
    state.genIdx = parseInt(this.value, 10) || 0;
    chooseVehicle();
  });

  $("catGrid").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-cat]");
    if (!btn || btn.disabled) return;
    state.cat = btn.getAttribute("data-cat");
    state.partName = null;
    pendingWords = null;
    autoPickPart();
    renderAll();
  });

  $("partRow").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-part]");
    if (!btn) return;
    state.partName = btn.getAttribute("data-part");
    renderParts();
    renderResults();
  });

  $("verifiedOnly").addEventListener("change", function () {
    state.verifiedOnly = this.checked;
    renderResults();
  });

  document.querySelector(".quick").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-jump]");
    if (btn) applyJump(btn.getAttribute("data-jump"));
  });

  $("searchForm").addEventListener("submit", function (e) {
    e.preventDefault();
    runSearch($("searchInput").value);
  });

  $("pnForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var q = $("pnInput").value.trim();
    if (q) runPartNumberSearch(q);
  });

  $("pnClear").addEventListener("click", function () {
    $("pnBlock").hidden = true;
    $("pnList").innerHTML = "";
    $("pnInput").value = "";
  });

  $("saveGarage").addEventListener("click", function () {
    var car = currentCarRecord();
    if (!car || !window.IXStore) return;
    window.IXStore.addToGarage(car);
    refreshSaveButton();
    if ($("saveNote") && window.IXStore.inGarage(car)) {
      $("saveNote").innerHTML = 'Saved — <a href="my-garage.html">open My Garage ›</a>';
    }
  });

  /* Reverse lookup: system, then part. */
  document.addEventListener("click", function (e) {
    var catBtn = e.target.closest("button[data-rcat]");
    if (catBtn) {
      REV.cat = catBtn.getAttribute("data-rcat");
      REV.part = null;
      if ($("revFilter")) $("revFilter").value = "";
      renderAll();
      return;
    }
    var partBtn = e.target.closest("button[data-rpart]");
    if (partBtn) {
      REV.part = partBtn.getAttribute("data-rpart");
      renderAll();
    }
  });

  if ($("revFilter")) {
    $("revFilter").addEventListener("input", function () { renderRevParts(); });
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

  if (modeParam === "reverse") {
    loadPartIndex(function () { setupReverse(); });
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
  } else {
    selectVehicle("Honda", "Civic", /6th gen/i);
    if (!(jumpKey && applyJump(jumpKey))) {
      if (isKnownCat(catParam)) pendingCat = catParam;
      chooseVehicle();
    }
  }
})();
