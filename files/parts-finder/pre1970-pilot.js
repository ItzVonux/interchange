/* Interchange Garage - CLASSICS 1955-1969 DATA (Tier 1 expansion stage 2026-12-31, not pushed)
   verified = 2+ independent public sources; size/spec/trap counted separately; check = CHECK FIRST.
   Entry shape mirrors bikes BIKES_DATA. */
var PRE1970_PILOT = {
  "meta": {
    "name": "Interchange Garage pre-1970 pilot",
    "date": "2026-12-31",
    "status": "LIVE classics pilot + Tier 1 expansion stage 2026-12-31 (not pushed)",
    "rule": "verified = 2+ independent public sources agree (mirrored retailer listings of one manufacturer kit count as one); size = verified size match, not a swap; spec = verified single-vehicle spec, no donor yet; trap = proven difference, does NOT bolt on; check = CHECK FIRST. Direct bolt-on only.",
    "format": "Mirrors bikes.html BIKES_DATA entry shape {code,fits,cat,part,spec,status,note,sources[{label,url}]}; status verified|check. Vehicles/bikes add generation/subModels/trims/platform for the trim picker."
  },
  "assessment": {
    "recommendedFloor": {
      "cars": "1955 for the pilot wave (Tri-Five anchor), stated publicly as '1955 to now, coverage varies by make' only after the pilot is live-verified; keep 1970-to-now wording until then. Do not set a hard 1950 floor yet.",
      "bikes": "1963 for British unit twins + 1957 Harley Ironhead/Panhead swingarm as named exceptions; practical public wording '1960s classics pilot' rather than a hard year. Japanese floor effectively 1965 (CB450) / 1968 (CB350, T500, DT1) where data exists."
    },
    "rationale": [
      "Interchange value concentrates where platforms were shared: GM A/F/X-body, Mopar A/B-body, Ford Falcon/Mustang/Cougar, VW Type 1, GM/Ford trucks, Triumph/BSA unit twins, Harley Ironhead/Big Twin, Honda CB/CL twins. Those all start 1955-1968, so a 1955 car floor captures the Tri-Five (huge survivor/parts market) without opening 1940s-early-50s one-off chassis.",
      "Pre-1955 cars and pre-unit British bikes change construction (separate gearbox, rigid/plunger frames, straight axles, 6V) and parts-book coverage thins; each added decade multiplies year-split traps faster than verified fits.",
      "Bikes before ~1963 (except Harley) have thin US survivor counts and dense market/trim splits; 1963 unit Triumph / 1962 BSA A65 / 1965 CB450 are natural generation breaks, which is how the data actually splits.",
      "Bridge vehicles (Nova 1968-69, Beetle 1968-69, C10/F-100 1967-69, CB750 K0, Shovelhead 1966-69, H1/T500) connect the pilot to the existing 1970+ data instead of creating an island."
    ],
    "dataAvailability": "Good: factory parts books (Triumph/BSA/Norton/Honda OEM numbers), specialist retailer fitment tables (Kanter, OPGI, V-Twin, Common Motor, Bonneville Shop), platform guides (Hemmings/Hot Rod). Weak: pre-1960 non-GM/Ford/VW makes, Yamaha/Kawasaki/Suzuki pre-1968, British singles, Italian bikes - expect CHECK FIRST walls there. Mirrored manufacturer fitment tables across retailers are the main false-independence risk; count manufacturers, not URLs.",
    "gaps": [
      "Tier 1 added 2026-12-31: GM A-body 1968-69, Corvette C1/C2/C3-early, Impala 1958-64 + 1965-69, Galaxie/Fairlane/Torino/Comet, Jeep CJ-3B/5/6, Porsche 356/911/912, Chevy II, Falcon/Comet 1960-63, early Mopar A-body, Jaguar E-Type S1/S2 (NEW MAKE - flagged, no main-picker Jaguar yet), Super Cub/CB72-77/CL72-77/CA77/T100/B44/Dominator bikes. Zero-entry classics rescued with spec/verified entries (F-100 1961-64, Datsun 510, FJ40, Mini).",
      "Pre-1970 bikes are split: CB77/CL77/T100 also exist in the Bikes section - consolidation into Classics vs split is Ray's open call. Classics gaps field no longer claims they are absent from the site.",
      "Still no verified part-level fits: Yamaha DT1/YDS3, Kawasaki W1, Suzuki T20 (gap placeholder PRE70-B12), Norton Atlas chassis, Galaxie/Fairlane-early/Corvette-caliper/B44/CB-CL-camchain entries stay CHECK FIRST pending second sources.",
      "Platform-level verified entries verify mounting/fitment families, not every stock part - they need part-level splitting (rates, brake sizes, bolt patterns) before they read as strong as modern verified entries."
    ],
    "scopeWordingUpdate": {
      "cars": "Home-garage parts reference · goal: 1955 to now for popular classics, 1970 to now in depth - coverage varies by make, pure EVs excluded for now. If it needs cutting or adapting, it doesn't count.",
      "bikes": "Motorcycle pilot: modern bikes plus a 1960s classics pilot (Honda CB/CL, Triumph/BSA/Norton, Harley Ironhead/Panhead/Shovelhead, Kawasaki H1, Suzuki T500). Verified means two independent sources; the rest stays CHECK FIRST.",
      "roadmap": "Older cars - pre-1970 classics pilot: Tri-Five Chevy, Mustang/Cougar, Camaro/Firebird, GM A-body, Mopar A/B-body, Beetle/Ghia and classic trucks from 1955, verified platform by platform; unproven fits stay Check first."
    }
  },
  "vehicles": [
    {
      "id": "chevy-trifive-55-57",
      "make": "Chevrolet",
      "model": "150 / 210 / Bel Air",
      "generation": "Tri-Five",
      "years": "1955-1957",
      "yearStart": 1955,
      "yearEnd": 1957,
      "subModels": [
        "150",
        "210",
        "Bel Air",
        "Nomad wagon"
      ],
      "trims": [
        "Sedan",
        "Hardtop",
        "Convertible",
        "Wagon"
      ],
      "platform": "GM A-body (1955-57)",
      "notes": "Sheet metal/trim/dash largely year-specific; Nomad has many unique parts.",
      "dataQuality": "pilot"
    },
    {
      "id": "ford-mustang-64-66",
      "make": "Ford",
      "model": "Mustang",
      "generation": "1st gen early",
      "years": "1964.5-1966",
      "yearStart": 1964,
      "yearEnd": 1966,
      "subModels": [
        "Coupe",
        "Fastback",
        "Convertible"
      ],
      "trims": [
        "Base",
        "GT",
        "Shelby GT350 (separate Shelby build)"
      ],
      "platform": "Ford Falcon platform",
      "notes": "1964.5 cars have running-change traps (generator, hood, etc.) - CHECK FIRST by build date.",
      "dataQuality": "pilot"
    },
    {
      "id": "ford-falcon-64-65",
      "make": "Ford",
      "model": "Falcon",
      "generation": "2nd gen",
      "years": "1964-1965",
      "yearStart": 1964,
      "yearEnd": 1965,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Wagon",
        "Ranchero"
      ],
      "trims": [
        "Base",
        "Futura",
        "Sprint"
      ],
      "platform": "Ford Falcon platform",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "mercury-comet-64-65",
      "make": "Mercury",
      "model": "Comet",
      "generation": "1st gen late",
      "years": "1964-1965",
      "yearStart": 1964,
      "yearEnd": 1965,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Wagon"
      ],
      "trims": [
        "404",
        "Caliente",
        "Cyclone"
      ],
      "platform": "Ford Falcon platform",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "ford-mustang-67-69",
      "make": "Ford",
      "model": "Mustang",
      "generation": "1st gen late",
      "years": "1967-1969",
      "yearStart": 1967,
      "yearEnd": 1969,
      "subModels": [
        "Coupe",
        "Fastback",
        "Convertible"
      ],
      "trims": [
        "Base",
        "GT",
        "Mach 1 (1969)",
        "Boss 302/429 (1969)"
      ],
      "platform": "Ford Mustang/Cougar",
      "notes": "1967 lower control arm/strut rod are one-year traps; 1969 body differs from 1967-68.",
      "dataQuality": "pilot"
    },
    {
      "id": "mercury-cougar-67-69",
      "make": "Mercury",
      "model": "Cougar",
      "generation": "1st gen",
      "years": "1967-1969",
      "yearStart": 1967,
      "yearEnd": 1969,
      "subModels": [
        "Hardtop",
        "Convertible (1969)"
      ],
      "trims": [
        "Base",
        "XR-7",
        "Eliminator (1969)"
      ],
      "platform": "Ford Mustang/Cougar",
      "notes": "Rear leaf springs and sheet metal Cougar-specific.",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-camaro-67-69",
      "make": "Chevrolet",
      "model": "Camaro",
      "generation": "1st gen F-body",
      "years": "1967-1969",
      "yearStart": 1967,
      "yearEnd": 1969,
      "subModels": [
        "Coupe",
        "Convertible"
      ],
      "trims": [
        "Base",
        "RS",
        "SS",
        "Z/28"
      ],
      "platform": "GM F-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "pontiac-firebird-67-69",
      "make": "Pontiac",
      "model": "Firebird",
      "generation": "1st gen F-body",
      "years": "1967-1969",
      "yearStart": 1967,
      "yearEnd": 1969,
      "subModels": [
        "Coupe",
        "Convertible"
      ],
      "trims": [
        "Base",
        "400",
        "Trans Am (1969)"
      ],
      "platform": "GM F-body",
      "notes": "Pontiac engines/mounts differ from Camaro - do not assume engine-bay interchange.",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-nova-68-69",
      "make": "Chevrolet",
      "model": "Nova / Chevy II",
      "generation": "3rd gen X-body",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [
        "Coupe",
        "Sedan"
      ],
      "trims": [
        "Base",
        "SS"
      ],
      "platform": "GM X-body",
      "notes": "Bridge vehicle: same front subframe family continues to 1974 (already in 1970+ scope).",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-chevelle-64-67",
      "make": "Chevrolet",
      "model": "Chevelle / El Camino",
      "generation": "1st gen A-body",
      "years": "1964-1967",
      "yearStart": 1964,
      "yearEnd": 1967,
      "subModels": [
        "Coupe",
        "Sedan",
        "Wagon",
        "El Camino"
      ],
      "trims": [
        "300",
        "Malibu",
        "SS 396"
      ],
      "platform": "GM A-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "pontiac-gto-64-67",
      "make": "Pontiac",
      "model": "GTO / LeMans / Tempest",
      "generation": "1st gen A-body",
      "years": "1964-1967",
      "yearStart": 1964,
      "yearEnd": 1967,
      "subModels": [
        "Coupe",
        "Hardtop",
        "Convertible"
      ],
      "trims": [
        "Tempest",
        "LeMans",
        "GTO"
      ],
      "platform": "GM A-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "oldsmobile-cutlass-64-67",
      "make": "Oldsmobile",
      "model": "Cutlass / 442",
      "generation": "1st gen A-body",
      "years": "1964-1967",
      "yearStart": 1964,
      "yearEnd": 1967,
      "subModels": [
        "Coupe",
        "Hardtop",
        "Convertible",
        "Wagon"
      ],
      "trims": [
        "Cutlass",
        "442"
      ],
      "platform": "GM A-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "buick-skylark-64-67",
      "make": "Buick",
      "model": "Skylark / Special",
      "generation": "1st gen A-body",
      "years": "1964-1967",
      "yearStart": 1964,
      "yearEnd": 1967,
      "subModels": [
        "Coupe",
        "Hardtop",
        "Convertible",
        "Wagon"
      ],
      "trims": [
        "Special",
        "Skylark",
        "Gran Sport"
      ],
      "platform": "GM A-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "dodge-charger-66-69",
      "make": "Dodge",
      "model": "Charger",
      "generation": "B-body",
      "years": "1966-1969",
      "yearStart": 1966,
      "yearEnd": 1969,
      "subModels": [
        "Fastback (1966-67)",
        "Hardtop (1968-69)"
      ],
      "trims": [
        "Base",
        "R/T",
        "500/Daytona (1969)"
      ],
      "platform": "Mopar B-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "dodge-coronet-66-69",
      "make": "Dodge",
      "model": "Coronet",
      "generation": "B-body",
      "years": "1966-1969",
      "yearStart": 1966,
      "yearEnd": 1969,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Wagon",
        "Convertible"
      ],
      "trims": [
        "440",
        "500",
        "R/T",
        "Super Bee"
      ],
      "platform": "Mopar B-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "plymouth-satellite-66-69",
      "make": "Plymouth",
      "model": "Satellite / Belvedere / Road Runner / GTX",
      "generation": "B-body",
      "years": "1966-1969",
      "yearStart": 1966,
      "yearEnd": 1969,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Wagon",
        "Convertible"
      ],
      "trims": [
        "Belvedere",
        "Satellite",
        "Road Runner (1968+)",
        "GTX"
      ],
      "platform": "Mopar B-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "dodge-dart-67-69",
      "make": "Dodge",
      "model": "Dart",
      "generation": "A-body",
      "years": "1967-1969",
      "yearStart": 1967,
      "yearEnd": 1969,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Convertible"
      ],
      "trims": [
        "270",
        "GT",
        "GTS",
        "Swinger"
      ],
      "platform": "Mopar A-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "plymouth-valiant-67-69",
      "make": "Plymouth",
      "model": "Valiant",
      "generation": "A-body",
      "years": "1967-1969",
      "yearStart": 1967,
      "yearEnd": 1969,
      "subModels": [
        "Sedan",
        "Hardtop"
      ],
      "trims": [
        "100",
        "Signet"
      ],
      "platform": "Mopar A-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "plymouth-barracuda-67-69",
      "make": "Plymouth",
      "model": "Barracuda",
      "generation": "A-body",
      "years": "1967-1969",
      "yearStart": 1967,
      "yearEnd": 1969,
      "subModels": [
        "Fastback",
        "Hardtop",
        "Convertible"
      ],
      "trims": [
        "Base",
        "Formula S",
        "'Cuda"
      ],
      "platform": "Mopar A-body",
      "notes": "1970+ Barracuda is E-body - different car, already in scope separately.",
      "dataQuality": "pilot"
    },
    {
      "id": "vw-beetle-55-67",
      "make": "Volkswagen",
      "model": "Beetle (Type 1)",
      "generation": "Oval/big-window, 5x205",
      "years": "1955-1967",
      "yearStart": 1955,
      "yearEnd": 1967,
      "subModels": [
        "Sedan",
        "Convertible"
      ],
      "trims": [
        "1200",
        "1300",
        "1500 (1967)"
      ],
      "platform": "VW Type 1",
      "notes": "US cars 5x205 through 1967; European 1967 1500 disc-brake cars are 4x130 - count lugs.",
      "dataQuality": "pilot"
    },
    {
      "id": "vw-beetle-68-69",
      "make": "Volkswagen",
      "model": "Beetle (Type 1)",
      "generation": "4x130",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [
        "Sedan",
        "Convertible"
      ],
      "trims": [
        "1500"
      ],
      "platform": "VW Type 1",
      "notes": "Bridge to 1970+ Beetle/Super Beetle already in scope.",
      "dataQuality": "pilot"
    },
    {
      "id": "vw-karmann-ghia-56-67",
      "make": "Volkswagen",
      "model": "Karmann Ghia (Type 14)",
      "generation": "5x205",
      "years": "1956-1967",
      "yearStart": 1956,
      "yearEnd": 1967,
      "subModels": [
        "Coupe",
        "Convertible"
      ],
      "trims": [],
      "platform": "VW Type 1 floorpan",
      "notes": "Pattern split follows Beetle; verify by lug count on transition cars.",
      "dataQuality": "pilot"
    },
    {
      "id": "vw-karmann-ghia-68-69",
      "make": "Volkswagen",
      "model": "Karmann Ghia (Type 14)",
      "generation": "4x130",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [
        "Coupe",
        "Convertible"
      ],
      "trims": [],
      "platform": "VW Type 1 floorpan",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-c10-60-66",
      "make": "Chevrolet",
      "model": "C10",
      "generation": "1st gen C/K",
      "years": "1960-1966",
      "yearStart": 1960,
      "yearEnd": 1966,
      "subModels": [
        "Pickup",
        "Suburban",
        "Panel"
      ],
      "trims": [
        "Stepside",
        "Fleetside"
      ],
      "platform": "GM C/K truck",
      "notes": "1960-62 torsion-bar front vs 1963+ coil - CHECK FIRST inside this range.",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-c10-67-69",
      "make": "Chevrolet",
      "model": "C10",
      "generation": "2nd gen C/K",
      "years": "1967-1969",
      "yearStart": 1967,
      "yearEnd": 1969,
      "subModels": [
        "Pickup",
        "Suburban",
        "Blazer (1969)"
      ],
      "trims": [
        "Stepside",
        "Fleetside"
      ],
      "platform": "GM C/K truck",
      "notes": "Bridge to 1970-72; 1971+ front discs/5-lug differ from 1967-70 6-lug drums.",
      "dataQuality": "pilot"
    },
    {
      "id": "gmc-c1500-67-69",
      "make": "GMC",
      "model": "C1500",
      "generation": "2nd gen C/K",
      "years": "1967-1969",
      "yearStart": 1967,
      "yearEnd": 1969,
      "subModels": [
        "Pickup",
        "Suburban"
      ],
      "trims": [
        "Stepside",
        "Wideside"
      ],
      "platform": "GM C/K truck",
      "notes": "Grille/trim/badges differ from Chevy; most mechanical/cab/bed parts shared same-year.",
      "dataQuality": "pilot"
    },
    {
      "id": "ford-f100-61-64",
      "make": "Ford",
      "model": "F-100",
      "generation": "4th gen, straight axle",
      "years": "1961-1964",
      "yearStart": 1961,
      "yearEnd": 1964,
      "subModels": [
        "Pickup"
      ],
      "trims": [
        "Flareside",
        "Styleside"
      ],
      "platform": "Ford F-Series",
      "notes": "Solid front axle - does NOT take Twin I-Beam parts. Wheel pattern shared with CJ/F-100 (PRE70-C24); front leaf spec PRE70-C31.",
      "dataQuality": "pilot"
    },
    {
      "id": "ford-f100-65-69",
      "make": "Ford",
      "model": "F-100",
      "generation": "Twin I-Beam",
      "years": "1965-1969",
      "yearStart": 1965,
      "yearEnd": 1969,
      "subModels": [
        "Pickup"
      ],
      "trims": [
        "Flareside",
        "Styleside",
        "Ranger (1967+)"
      ],
      "platform": "Ford F-Series",
      "notes": "Bridge to 1970-72 (and Twin I-Beam runs to 1979/1996 in changed forms).",
      "dataQuality": "pilot"
    },
    {
      "id": "datsun-510-68-69",
      "make": "Datsun",
      "model": "510",
      "generation": "PL510",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [
        "Sedan",
        "Wagon"
      ],
      "trims": [],
      "platform": "Datsun 510",
      "notes": "Wheel-pattern spec recorded (PRE70-C32); part-level interchange (510/610/710, Roadster) still research-next.",
      "dataQuality": "pilot"
    },
    {
      "id": "toyota-fj40-60-69",
      "make": "Toyota",
      "model": "Land Cruiser FJ40",
      "generation": "40 Series",
      "years": "1960-1969",
      "yearStart": 1960,
      "yearEnd": 1969,
      "subModels": [
        "Hardtop",
        "Soft top",
        "Pickup (FJ45)"
      ],
      "trims": [],
      "platform": "Toyota 40 Series",
      "notes": "Wheel-pattern spec recorded (PRE70-C33); long production run makes year-splitting essential for other parts.",
      "dataQuality": "pilot"
    },
    {
      "id": "austin-mini-59-69",
      "make": "Austin / Morris",
      "model": "Mini",
      "generation": "Mk1/Mk2",
      "years": "1959-1969",
      "yearStart": 1959,
      "yearEnd": 1969,
      "subModels": [
        "Saloon",
        "Estate",
        "Van/Pickup"
      ],
      "trims": [
        "850",
        "Cooper",
        "Cooper S"
      ],
      "platform": "BMC ADO15",
      "notes": "Wheel-pattern spec recorded (PRE70-C34); BMC A-series cross-model value is real but market/trim splits are dense.",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-chevelle-68-69",
      "make": "Chevrolet",
      "model": "Chevelle / El Camino",
      "generation": "2nd gen A-body",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [
        "Coupe",
        "Sedan",
        "Wagon",
        "El Camino"
      ],
      "trims": [
        "300",
        "Malibu",
        "SS 396"
      ],
      "platform": "GM A-body",
      "notes": "Bridge to 1970-72 A-body in main picker; wagon/El Camino wheelbase differs from coupe/sedan.",
      "dataQuality": "pilot"
    },
    {
      "id": "pontiac-gto-68-69",
      "make": "Pontiac",
      "model": "GTO / LeMans / Tempest",
      "generation": "2nd gen A-body",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [
        "Coupe",
        "Hardtop",
        "Convertible"
      ],
      "trims": [
        "Tempest",
        "LeMans",
        "GTO"
      ],
      "platform": "GM A-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "oldsmobile-cutlass-68-69",
      "make": "Oldsmobile",
      "model": "Cutlass / 442",
      "generation": "2nd gen A-body",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [
        "Coupe",
        "Hardtop",
        "Convertible",
        "Wagon"
      ],
      "trims": [
        "Cutlass",
        "442",
        "F-85"
      ],
      "platform": "GM A-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "buick-skylark-68-69",
      "make": "Buick",
      "model": "Skylark / Special / GS",
      "generation": "2nd gen A-body",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [
        "Coupe",
        "Hardtop",
        "Convertible",
        "Wagon"
      ],
      "trims": [
        "Special",
        "Skylark",
        "GS 350/400"
      ],
      "platform": "GM A-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-corvette-c1-55-62",
      "make": "Chevrolet",
      "model": "Corvette",
      "generation": "C1",
      "years": "1955-1962",
      "yearStart": 1955,
      "yearEnd": 1962,
      "subModels": [
        "Roadster"
      ],
      "trims": [
        "Base",
        "Fuel Injection (1957+)"
      ],
      "platform": "Corvette C1",
      "notes": "Kingpin front suspension carried from 1949-54 Chevy passenger cars; 1953-54 cars are pre-1955 scope, not listed.",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-corvette-c2-63-67",
      "make": "Chevrolet",
      "model": "Corvette",
      "generation": "C2 Sting Ray",
      "years": "1963-1967",
      "yearStart": 1963,
      "yearEnd": 1967,
      "subModels": [
        "Coupe",
        "Roadster"
      ],
      "trims": [
        "Base",
        "427 (1966-67)"
      ],
      "platform": "Corvette C2/C3 chassis",
      "notes": "1963-64 drum brakes; four-wheel discs from 1965.",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-corvette-c3-68-69",
      "make": "Chevrolet",
      "model": "Corvette",
      "generation": "C3 early",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [
        "Coupe",
        "Roadster"
      ],
      "trims": [
        "Base",
        "427"
      ],
      "platform": "Corvette C2/C3 chassis",
      "notes": "Bridge to 1970-82 C3 in main picker.",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-impala-58-64",
      "make": "Chevrolet",
      "model": "Impala / Bel Air / Biscayne",
      "generation": "X-frame full-size",
      "years": "1958-1964",
      "yearStart": 1958,
      "yearEnd": 1964,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Convertible",
        "Wagon"
      ],
      "trims": [
        "Biscayne",
        "Bel Air",
        "Impala",
        "Impala SS"
      ],
      "platform": "GM B-body X-frame",
      "notes": "1958 wheelbase/body differ from 1959-64 - year-split traps.",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-impala-65-69",
      "make": "Chevrolet",
      "model": "Impala / Bel Air / Biscayne / Caprice",
      "generation": "B-body perimeter frame",
      "years": "1965-1969",
      "yearStart": 1965,
      "yearEnd": 1969,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Convertible",
        "Wagon"
      ],
      "trims": [
        "Biscayne",
        "Bel Air",
        "Impala",
        "Caprice"
      ],
      "platform": "GM B-body",
      "notes": "Bridge to 1970 full-size Chevy in main picker.",
      "dataQuality": "pilot"
    },
    {
      "id": "ford-galaxie-60-64",
      "make": "Ford",
      "model": "Galaxie / Custom",
      "generation": "Full-size",
      "years": "1960-1964",
      "yearStart": 1960,
      "yearEnd": 1964,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Convertible",
        "Wagon"
      ],
      "trims": [
        "Custom",
        "Galaxie",
        "Galaxie 500",
        "500/XL"
      ],
      "platform": "Ford full-size",
      "notes": "1963+ offset lower-arm shafts are a setup trap.",
      "dataQuality": "pilot"
    },
    {
      "id": "ford-galaxie-65-69",
      "make": "Ford",
      "model": "Galaxie / LTD",
      "generation": "Full-size, coil rear",
      "years": "1965-1969",
      "yearStart": 1965,
      "yearEnd": 1969,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Convertible",
        "Wagon"
      ],
      "trims": [
        "Custom",
        "Galaxie 500",
        "LTD",
        "XL"
      ],
      "platform": "Ford full-size",
      "notes": "1965 redesign: perimeter frame, coil-spring rear; 1969 restyle on same basic chassis.",
      "dataQuality": "pilot"
    },
    {
      "id": "ford-fairlane-62-65",
      "make": "Ford",
      "model": "Fairlane",
      "generation": "Mid-size early",
      "years": "1962-1965",
      "yearStart": 1962,
      "yearEnd": 1965,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Wagon"
      ],
      "trims": [
        "Base",
        "500",
        "Sports Coupe"
      ],
      "platform": "Ford Fairlane (Falcon-derived)",
      "notes": "Mercury Meteor is the 1962-63 badge twin - not listed separately yet.",
      "dataQuality": "pilot"
    },
    {
      "id": "ford-fairlane-66-67",
      "make": "Ford",
      "model": "Fairlane",
      "generation": "Mid-size",
      "years": "1966-1967",
      "yearStart": 1966,
      "yearEnd": 1967,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Convertible",
        "Wagon"
      ],
      "trims": [
        "Base",
        "500",
        "GT",
        "GTA"
      ],
      "platform": "Ford Fairlane/Torino",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "ford-torino-68-69",
      "make": "Ford",
      "model": "Torino / Fairlane",
      "generation": "Mid-size",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Fastback",
        "Convertible",
        "Wagon",
        "Ranchero"
      ],
      "trims": [
        "Fairlane",
        "Torino",
        "Torino GT",
        "Cobra (1969)"
      ],
      "platform": "Ford Fairlane/Torino",
      "notes": "Bridge to 1970-71 Torino in main picker.",
      "dataQuality": "pilot"
    },
    {
      "id": "mercury-comet-66-69",
      "make": "Mercury",
      "model": "Comet / Cyclone / Montego",
      "generation": "Mid-size",
      "years": "1966-1969",
      "yearStart": 1966,
      "yearEnd": 1969,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Convertible",
        "Wagon"
      ],
      "trims": [
        "Comet",
        "Caliente",
        "Cyclone",
        "Montego (1968+)"
      ],
      "platform": "Ford Fairlane/Torino",
      "notes": "Badge twin of Fairlane/Torino; sheet metal/trim Mercury-specific.",
      "dataQuality": "pilot"
    },
    {
      "id": "jeep-cj5-55-69",
      "make": "Jeep",
      "model": "CJ-5",
      "generation": "Early CJ-5",
      "years": "1955-1969",
      "yearStart": 1955,
      "yearEnd": 1969,
      "subModels": [
        "Open body"
      ],
      "trims": [
        "Base",
        "Tuxedo Park"
      ],
      "platform": "Jeep CJ",
      "notes": "Bridge to 1970-75 CJ-5 in main picker; F-head/V6 eras split engine parts.",
      "dataQuality": "pilot"
    },
    {
      "id": "jeep-cj6-55-69",
      "make": "Jeep",
      "model": "CJ-6",
      "generation": "Early CJ-6",
      "years": "1955-1969",
      "yearStart": 1955,
      "yearEnd": 1969,
      "subModels": [
        "Open body"
      ],
      "trims": [
        "Base",
        "Tuxedo Park"
      ],
      "platform": "Jeep CJ",
      "notes": "Long-wheelbase CJ-5 sibling; rear body/frame length differs.",
      "dataQuality": "pilot"
    },
    {
      "id": "jeep-cj3b-55-68",
      "make": "Jeep",
      "model": "CJ-3B",
      "generation": "High-hood flatfender",
      "years": "1955-1968",
      "yearStart": 1955,
      "yearEnd": 1968,
      "subModels": [
        "Open body"
      ],
      "trims": [],
      "platform": "Jeep CJ",
      "notes": "In-scope slice only; CJ-3B production started 1953 (pre-1955 parked).",
      "dataQuality": "pilot"
    },
    {
      "id": "porsche-356ab-55-63",
      "make": "Porsche",
      "model": "356 A / B",
      "generation": "356 A/B, drum brakes",
      "years": "1955-1963",
      "yearStart": 1955,
      "yearEnd": 1963,
      "subModels": [
        "Coupe",
        "Cabriolet",
        "Roadster"
      ],
      "trims": [
        "1600",
        "Super",
        "Carrera"
      ],
      "platform": "Porsche 356",
      "notes": "5x205 wide-five wheels; disc-brake 356C changed pattern - see trap note on entry.",
      "dataQuality": "pilot"
    },
    {
      "id": "porsche-356c-64-65",
      "make": "Porsche",
      "model": "356 C",
      "generation": "356C, disc brakes",
      "years": "1964-1965",
      "yearStart": 1964,
      "yearEnd": 1965,
      "subModels": [
        "Coupe",
        "Cabriolet"
      ],
      "trims": [
        "C",
        "SC"
      ],
      "platform": "Porsche 356",
      "notes": "5x130 wheels - does NOT take 356 A/B or Beetle wide-five wheels.",
      "dataQuality": "pilot"
    },
    {
      "id": "porsche-911-65-69",
      "make": "Porsche",
      "model": "911",
      "generation": "Early 911 (SWB/LWB)",
      "years": "1965-1969",
      "yearStart": 1965,
      "yearEnd": 1969,
      "subModels": [
        "Coupe",
        "Targa (1967+)"
      ],
      "trims": [
        "911",
        "911S",
        "911T",
        "911E"
      ],
      "platform": "Porsche 911",
      "notes": "1969 wheelbase stretch splits some chassis parts; bridge to 1970-73 in main picker.",
      "dataQuality": "pilot"
    },
    {
      "id": "porsche-912-65-69",
      "make": "Porsche",
      "model": "912",
      "generation": "Early 912",
      "years": "1965-1969",
      "yearStart": 1965,
      "yearEnd": 1969,
      "subModels": [
        "Coupe",
        "Targa"
      ],
      "trims": [
        "912"
      ],
      "platform": "Porsche 911/912",
      "notes": "Four-cylinder sister to 911; engine parts do not interchange with 911 six.",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-chevyii-62-65",
      "make": "Chevrolet",
      "model": "Chevy II / Nova",
      "generation": "1st gen",
      "years": "1962-1965",
      "yearStart": 1962,
      "yearEnd": 1965,
      "subModels": [
        "Coupe",
        "Sedan",
        "Wagon",
        "Convertible (1962-63)"
      ],
      "trims": [
        "100",
        "Nova",
        "Nova SS"
      ],
      "platform": "GM X-body early",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "chevy-chevyii-66-67",
      "make": "Chevrolet",
      "model": "Chevy II / Nova",
      "generation": "2nd gen",
      "years": "1966-1967",
      "yearStart": 1966,
      "yearEnd": 1967,
      "subModels": [
        "Coupe",
        "Sedan",
        "Wagon"
      ],
      "trims": [
        "100",
        "Nova",
        "Nova SS"
      ],
      "platform": "GM X-body early",
      "notes": "Predecessor of 1968-69 Nova record; front clip/sheet metal differ from 1962-65.",
      "dataQuality": "pilot"
    },
    {
      "id": "ford-falcon-60-63",
      "make": "Ford",
      "model": "Falcon / Ranchero",
      "generation": "1st gen early",
      "years": "1960-1963",
      "yearStart": 1960,
      "yearEnd": 1963,
      "subModels": [
        "Sedan",
        "Wagon",
        "Ranchero (1960-63)"
      ],
      "trims": [
        "Base",
        "Futura",
        "Sprint (1963)"
      ],
      "platform": "Ford Falcon platform",
      "notes": "Six-cylinder cars are 4-lug; V8 from 1963.",
      "dataQuality": "pilot"
    },
    {
      "id": "mercury-comet-60-63",
      "make": "Mercury",
      "model": "Comet",
      "generation": "1st gen early",
      "years": "1960-1963",
      "yearStart": 1960,
      "yearEnd": 1963,
      "subModels": [
        "Sedan",
        "Wagon"
      ],
      "trims": [
        "Base",
        "Custom",
        "S-22"
      ],
      "platform": "Ford Falcon platform",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "plymouth-barracuda-64-66",
      "make": "Plymouth",
      "model": "Barracuda",
      "generation": "Early A-body",
      "years": "1964-1966",
      "yearStart": 1964,
      "yearEnd": 1966,
      "subModels": [
        "Fastback"
      ],
      "trims": [
        "Base",
        "Formula S"
      ],
      "platform": "Mopar A-body",
      "notes": "Valiant-based fastback; 1967 redesign is the later record.",
      "dataQuality": "pilot"
    },
    {
      "id": "dodge-dart-63-66",
      "make": "Dodge",
      "model": "Dart",
      "generation": "Early A-body",
      "years": "1963-1966",
      "yearStart": 1963,
      "yearEnd": 1966,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Convertible",
        "Wagon"
      ],
      "trims": [
        "170",
        "270",
        "GT"
      ],
      "platform": "Mopar A-body",
      "notes": "1963 is a one-year-heavy car (firewall/glass) - CHECK FIRST by year.",
      "dataQuality": "pilot"
    },
    {
      "id": "plymouth-valiant-63-66",
      "make": "Plymouth",
      "model": "Valiant",
      "generation": "Early A-body",
      "years": "1963-1966",
      "yearStart": 1963,
      "yearEnd": 1966,
      "subModels": [
        "Sedan",
        "Hardtop",
        "Wagon",
        "Convertible"
      ],
      "trims": [
        "100",
        "200",
        "Signet"
      ],
      "platform": "Mopar A-body",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "jaguar-etype-s1-61-67",
      "make": "Jaguar",
      "model": "E-Type (XK-E)",
      "generation": "Series 1",
      "years": "1961-1967",
      "yearStart": 1961,
      "yearEnd": 1967,
      "subModels": [
        "Roadster",
        "Coupe",
        "2+2 (1966+)"
      ],
      "trims": [
        "3.8",
        "4.2 (1964+)"
      ],
      "platform": "Jaguar E-Type",
      "notes": "NEW MAKE on site (flagged): Jaguar has no main-picker presence yet.",
      "dataQuality": "pilot"
    },
    {
      "id": "jaguar-etype-s2-68-69",
      "make": "Jaguar",
      "model": "E-Type (XK-E)",
      "generation": "Series 2 early",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [
        "Roadster",
        "Coupe",
        "2+2"
      ],
      "trims": [
        "4.2"
      ],
      "platform": "Jaguar E-Type",
      "notes": "NEW MAKE on site (flagged). Series 2 ran to 1971; this record is the pre-1970 slice.",
      "dataQuality": "pilot"
    }
  ],
  "bikes": [
    {
      "id": "honda-cb350-68-69",
      "make": "Honda",
      "model": "CB350",
      "generation": "K0–K2 twin (1968–69 record scope)",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "CB350K"
      ],
      "platform": "Honda 350 twin",
      "notes": "Range continues to 1973; 1973 CB350G disc-brake front differs.",
      "dataQuality": "pilot"
    },
    {
      "id": "honda-cl350-68-69",
      "make": "Honda",
      "model": "CL350 Scrambler",
      "generation": "K0–K2 twin (1968–69 record scope)",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "CL350K"
      ],
      "platform": "Honda 350 twin",
      "notes": "High pipes/bars vs CB; engine internals shared year-for-year.",
      "dataQuality": "pilot"
    },
    {
      "id": "honda-cb450-65-69",
      "make": "Honda",
      "model": "CB450",
      "generation": "K0 Black Bomber-K2",
      "years": "1965-1969",
      "yearStart": 1965,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "K0 (1965-67)",
        "K1 (1968)",
        "K2 (1969)"
      ],
      "platform": "Honda 450 DOHC twin",
      "notes": "K0 has unique pistons/starter/clutch cable; K3 (1970) adds front disc.",
      "dataQuality": "pilot"
    },
    {
      "id": "honda-cl450-67-69",
      "make": "Honda",
      "model": "CL450 Scrambler",
      "generation": "K0-K2",
      "years": "1967-1969",
      "yearStart": 1967,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "K0",
        "K1",
        "K2"
      ],
      "platform": "Honda 450 DOHC twin",
      "notes": "Front drum on all CL450; CB450 went disc from K3. 1967 is the K0 kit-conversion year.",
      "dataQuality": "pilot"
    },
    {
      "id": "honda-cb750-k0-69",
      "make": "Honda",
      "model": "CB750 Four",
      "generation": "K0 SOHC",
      "years": "1969",
      "yearStart": 1969,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "K0 (sandcast early / diecast late)"
      ],
      "platform": "Honda CB750 SOHC",
      "notes": "Bridge to K1-K6 1970-76; fork/caliper-hanger changes at K3 - see trap entry.",
      "dataQuality": "pilot"
    },
    {
      "id": "triumph-t120-63-69",
      "make": "Triumph",
      "model": "T120 Bonneville 650",
      "generation": "Unit construction",
      "years": "1963-1969",
      "yearStart": 1963,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "T120",
        "T120R",
        "T120C/TT Special"
      ],
      "platform": "Triumph unit 650",
      "notes": "Pre-unit (to 1962) and oil-in-frame (1971+) are different chassis - do not merge.",
      "dataQuality": "pilot"
    },
    {
      "id": "triumph-tr6-63-69",
      "make": "Triumph",
      "model": "TR6 Trophy 650",
      "generation": "Unit construction",
      "years": "1963-1969",
      "yearStart": 1963,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "TR6",
        "TR6R",
        "TR6C"
      ],
      "platform": "Triumph unit 650",
      "notes": "Single-carb sister to T120; shared factory parts book with T120/6T.",
      "dataQuality": "pilot"
    },
    {
      "id": "triumph-6t-63-66",
      "make": "Triumph",
      "model": "6T Thunderbird 650",
      "generation": "Unit construction",
      "years": "1963-1966",
      "yearStart": 1963,
      "yearEnd": 1966,
      "subModels": [],
      "trims": [
        "6T"
      ],
      "platform": "Triumph unit 650",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "bsa-a65-62-69",
      "make": "BSA",
      "model": "A65 Lightning / Thunderbolt / Firebird",
      "generation": "Unit twin, pre-OIF",
      "years": "1962-1969",
      "yearStart": 1962,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "A65 Star/Royal Star",
        "Lightning (twin-carb from 1964)",
        "Thunderbolt",
        "Firebird Scrambler",
        "Spitfire/Hornet"
      ],
      "platform": "BSA A50/A65 unit twin",
      "notes": "1971+ oil-in-frame A65 is a different chassis/forks/hubs. Fastener threads change BSF->UNC for 1969.",
      "dataQuality": "pilot"
    },
    {
      "id": "norton-commando-750-68-69",
      "make": "Norton",
      "model": "Commando 750",
      "generation": "Isolastic, early",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "Fastback",
        "S",
        "Roadster (1969+)"
      ],
      "platform": "Norton Commando",
      "notes": "850 (1973+) top-end parts do not interchange with 750; Mk3 front Isolastic differs.",
      "dataQuality": "pilot"
    },
    {
      "id": "norton-atlas-62-68",
      "make": "Norton",
      "model": "Atlas 750",
      "generation": "Featherbed",
      "years": "1962-1968",
      "yearStart": 1962,
      "yearEnd": 1968,
      "subModels": [],
      "trims": [
        "Atlas"
      ],
      "platform": "Norton Featherbed twin",
      "notes": "GAP/CHECK: engine lineage into Commando, chassis does not carry over.",
      "dataQuality": "pilot"
    },
    {
      "id": "harley-xlh-xlch-57-69",
      "make": "Harley-Davidson",
      "model": "Sportster XLH / XLCH Ironhead",
      "generation": "Early Ironhead 883",
      "years": "1957-1969",
      "yearStart": 1957,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "XL",
        "XLH",
        "XLCH"
      ],
      "platform": "Harley Ironhead",
      "notes": "Generator charging to 1969; alternator/primary change 1970, 1000cc 1972, left shift 1977.",
      "dataQuality": "pilot"
    },
    {
      "id": "harley-fl-panhead-58-65",
      "make": "Harley-Davidson",
      "model": "FL / FLH Panhead (Duo-Glide 1958–64, Electra Glide 1965)",
      "generation": "Swingarm Panhead",
      "years": "1958-1965",
      "yearStart": 1958,
      "yearEnd": 1965,
      "subModels": [],
      "trims": [
        "FL",
        "FLH",
        "Electra Glide (1965)"
      ],
      "platform": "Harley Big Twin swingarm",
      "notes": "1958 adds rear suspension + hydraulic rear brake; 1965 adds 12V/electric start.",
      "dataQuality": "pilot"
    },
    {
      "id": "harley-flh-shovel-66-69",
      "make": "Harley-Davidson",
      "model": "FLH Electra Glide Shovelhead",
      "generation": "Early Shovelhead",
      "years": "1966-1969",
      "yearStart": 1966,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "FL",
        "FLH"
      ],
      "platform": "Harley Big Twin swingarm",
      "notes": "Bridge to 1970+ Shovelhead; Panhead top-end swap needs external oil line - not bolt-on.",
      "dataQuality": "pilot"
    },
    {
      "id": "kawasaki-h1-69",
      "make": "Kawasaki",
      "model": "H1 Mach III 500",
      "generation": "Early triple",
      "years": "1969",
      "yearStart": 1969,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "H1"
      ],
      "platform": "Kawasaki H1 triple",
      "notes": "1969-71 drum front/CDI; 1972 H1B disc + ignition change.",
      "dataQuality": "pilot"
    },
    {
      "id": "suzuki-t500-68-69",
      "make": "Suzuki",
      "model": "T500 Cobra / Titan",
      "generation": "Early twin",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "T500 Cobra (1968)",
        "Titan (1969+)"
      ],
      "platform": "Suzuki T500",
      "notes": "1969 geometry/tank/seat/meter changes; long run to GT500 1976-77.",
      "dataQuality": "pilot"
    },
    {
      "id": "suzuki-t500-71-75",
      "make": "Suzuki",
      "model": "T500 Titan",
      "generation": "Late twin (bridge; 1970 gap — no 1970 record listed)",
      "years": "1971-1975",
      "yearStart": 1971,
      "yearEnd": 1975,
      "subModels": [],
      "trims": [
        "Titan"
      ],
      "platform": "Suzuki T500",
      "notes": "Included only as donor bridge for verified shock fitment; main record is 1968-69.",
      "dataQuality": "pilot"
    },
    {
      "id": "yamaha-dt1-68-69",
      "make": "Yamaha",
      "model": "DT1 250 Enduro",
      "generation": "DT1",
      "years": "1968-1969",
      "yearStart": 1968,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "DT1"
      ],
      "platform": "Yamaha DT",
      "notes": "GAP: no interchange verified in pilot pass; DT1/DT2/DT3 + RT1 family is the research target.",
      "dataQuality": "gap"
    },
    {
      "id": "yamaha-yds3-64-66",
      "make": "Yamaha",
      "model": "YDS3 250",
      "generation": "YDS twin",
      "years": "1964-1966",
      "yearStart": 1964,
      "yearEnd": 1966,
      "subModels": [],
      "trims": [
        "YDS3"
      ],
      "platform": "Yamaha YDS",
      "notes": "GAP: no interchange verified in pilot pass. YM1 305 is a sister model, not a trim of this record.",
      "dataQuality": "gap"
    },
    {
      "id": "kawasaki-w1-66-68",
      "make": "Kawasaki",
      "model": "W1 / W2 650",
      "generation": "W series",
      "years": "1966-1968",
      "yearStart": 1966,
      "yearEnd": 1968,
      "subModels": [],
      "trims": [
        "W1",
        "W2SS"
      ],
      "platform": "Kawasaki W",
      "notes": "GAP: no interchange verified in pilot pass; W1/W2/W3 run to 1974.",
      "dataQuality": "gap"
    },
    {
      "id": "suzuki-t20-66-68",
      "make": "Suzuki",
      "model": "T20 250 Super Six",
      "generation": "T20",
      "years": "1966-1968",
      "yearStart": 1966,
      "yearEnd": 1968,
      "subModels": [],
      "trims": [
        "T20"
      ],
      "platform": "Suzuki T20",
      "notes": "GAP: no interchange verified in pilot pass.",
      "dataQuality": "gap"
    },
    {
      "id": "honda-supercub-ohv-58-67",
      "make": "Honda",
      "model": "Super Cub C100 / C102",
      "generation": "OHV Cub",
      "years": "1958-1967",
      "yearStart": 1958,
      "yearEnd": 1967,
      "subModels": [],
      "trims": [
        "C100",
        "C102 electric start",
        "CA100 (US)"
      ],
      "platform": "Honda Super Cub",
      "notes": "Pushrod OHV 49cc; OHC Cub engine internals do not interchange - see trap.",
      "dataQuality": "pilot"
    },
    {
      "id": "honda-supercub-ohc-64-69",
      "make": "Honda",
      "model": "Super Cub C65 / C70",
      "generation": "OHC Cub early",
      "years": "1964-1969",
      "yearStart": 1964,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "C65 (1964+)",
        "C70 (1969+)"
      ],
      "platform": "Honda Super Cub",
      "notes": "OHC arrived on C65 in 1964, 50/90cc from 1966.",
      "dataQuality": "pilot"
    },
    {
      "id": "honda-cb72-61-68",
      "make": "Honda",
      "model": "CB72 Super Hawk 250",
      "generation": "250 twin",
      "years": "1961-1968",
      "yearStart": 1961,
      "yearEnd": 1968,
      "subModels": [],
      "trims": [
        "CB72"
      ],
      "platform": "Honda 250/305 twin",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "honda-cb77-61-68",
      "make": "Honda",
      "model": "CB77 Super Hawk 305",
      "generation": "305 twin",
      "years": "1961-1968",
      "yearStart": 1961,
      "yearEnd": 1968,
      "subModels": [],
      "trims": [
        "CB77"
      ],
      "platform": "Honda 250/305 twin",
      "notes": "Also listed in Bikes section - classics/Bikes consolidation is an open call.",
      "dataQuality": "pilot"
    },
    {
      "id": "honda-cl72-62-65",
      "make": "Honda",
      "model": "CL72 Scrambler 250",
      "generation": "250 scrambler",
      "years": "1962-1965",
      "yearStart": 1962,
      "yearEnd": 1965,
      "subModels": [],
      "trims": [
        "CL72"
      ],
      "platform": "Honda 250/305 twin",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "honda-cl77-65-68",
      "make": "Honda",
      "model": "CL77 Scrambler 305",
      "generation": "305 scrambler",
      "years": "1965-1968",
      "yearStart": 1965,
      "yearEnd": 1968,
      "subModels": [],
      "trims": [
        "CL77"
      ],
      "platform": "Honda 250/305 twin",
      "notes": "Also listed in Bikes section - consolidation open call.",
      "dataQuality": "pilot"
    },
    {
      "id": "honda-ca77-60-69",
      "make": "Honda",
      "model": "Dream CA77 305",
      "generation": "Dream twin",
      "years": "1960-1969",
      "yearStart": 1960,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "CA77",
        "C77"
      ],
      "platform": "Honda 250/305 twin",
      "notes": "Early/late Dream splits (battery box, covers) are traps.",
      "dataQuality": "pilot"
    },
    {
      "id": "triumph-t100-63-69",
      "make": "Triumph",
      "model": "T100 Tiger 500",
      "generation": "Unit 500 twin",
      "years": "1963-1969",
      "yearStart": 1963,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "T100",
        "T100C",
        "T100R Daytona"
      ],
      "platform": "Triumph unit 500 (C-range)",
      "notes": "Also listed in Bikes section (1962-69 there) - consolidation open call. C-range 500, not the 650 B-range.",
      "dataQuality": "pilot"
    },
    {
      "id": "bsa-b44-65-69",
      "make": "BSA",
      "model": "B44 Victor / Shooting Star 441",
      "generation": "Unit single",
      "years": "1965-1969",
      "yearStart": 1965,
      "yearEnd": 1969,
      "subModels": [],
      "trims": [
        "B44 Victor",
        "B44 Shooting Star"
      ],
      "platform": "BSA B-range unit single",
      "notes": "",
      "dataQuality": "pilot"
    },
    {
      "id": "norton-dominator-55-62",
      "make": "Norton",
      "model": "Dominator 88 / 99",
      "generation": "Featherbed twin",
      "years": "1955-1962",
      "yearStart": 1955,
      "yearEnd": 1962,
      "subModels": [],
      "trims": [
        "88 (500)",
        "99 (600)",
        "88SS/99SS (1961-62)"
      ],
      "platform": "Norton Featherbed twin",
      "notes": "Wideline frame to 1959, slimline from 1960 - tanks/seats split.",
      "dataQuality": "pilot"
    }
  ],
  "entries": [
    {
      "code": "PRE70-C01",
      "fits": [
        "chevy-trifive-55-57"
      ],
      "cat": "Suspension",
      "part": "Front upper/lower control arms",
      "spec": "1955-57 passenger car",
      "status": "verified",
      "note": "Frame/suspension/drivetrain interchange across 1955-57; exterior sheet metal, trim and dash are mostly year-specific. Nomad wagon has many unique parts.",
      "sources": [
        {
          "label": "Restoration Parts Depot Tri-Five guide",
          "url": "https://restorationpartsdepot.com/guides/tri-five-chevy-parts"
        },
        {
          "label": "Southern Car Parts Tri-Five listing",
          "url": "https://www.southerncarparts.com/chevrolet-150-210-bel-air-tri-five-.html"
        }
      ]
    },
    {
      "code": "PRE70-C02",
      "fits": [
        "chevy-camaro-67-69",
        "pontiac-firebird-67-69",
        "chevy-nova-68-69"
      ],
      "cat": "Chassis",
      "part": "Front subframe + front suspension components",
      "spec": "1st-gen F-body / 1968-74 X-body",
      "status": "verified",
      "note": "Subframe mounting bushings same 1968-74 Nova and 1967-69 Camaro/Firebird. Hemmings notes 1968-72 Nova subframe is pretty much the same piece; 1973-74 interchange but are not exactly the same - donor-year check still applies.",
      "sources": [
        {
          "label": "Nova parts interchange list",
          "url": "https://chevynova.ca/raymcavoy/nova_parts.html"
        },
        {
          "label": "Hemmings subframes",
          "url": "https://www.hemmings.com/stories/stacks-o-subframes/"
        },
        {
          "label": "Hot Rod Camaro subframes",
          "url": "https://www.hotrod.com/how-to/hrdp-0706-camaro-frames"
        }
      ]
    },
    {
      "code": "PRE70-C03",
      "fits": [
        "chevy-camaro-67-69",
        "chevy-nova-68-69"
      ],
      "cat": "Drivetrain",
      "part": "Rear axle assembly",
      "spec": "1967-69 Camaro / 1968-79 Nova fitment",
      "status": "check",
      "note": "CHECK FIRST: single interchange-list source in pilot pass, and Camaro leaf-spring/perch and brake details vary by year/option. Verify width, perches and brakes before calling it bolt-on.",
      "sources": [
        {
          "label": "Nova parts interchange list",
          "url": "https://chevynova.ca/raymcavoy/nova_parts.html"
        }
      ]
    },
    {
      "code": "PRE70-C04",
      "fits": [
        "ford-mustang-64-66",
        "ford-falcon-64-65",
        "mercury-comet-64-65"
      ],
      "cat": "Suspension",
      "part": "Front lower control arms + sway-bar links",
      "spec": "Falcon-platform front end",
      "status": "verified",
      "note": "Kit fitment spans 1962-65 Falcon, 1965-66 Mustang, 1961-65 Ranchero, 1962-65 Comet. Steering/engine variants split tie-rod/idler parts - match manual/power and 6/V8.",
      "sources": [
        {
          "label": "1A Auto TRQ suspension kit fitment",
          "url": "https://www.1aauto.com/ford-mercury-front-4-piece-suspension-kit-trq-psa16819/i/1asfk16987?f=8650263&y=1965&fromkitrec=true"
        },
        {
          "label": "Kanter front-end kit fitment",
          "url": "https://www.kanter.com/products/polygraphite-super-front-end-kit-1964-66-ford-mercury-w-steel-sleeves-fekpgfor641ssk?variant=49441483915538"
        }
      ]
    },
    {
      "code": "PRE70-C05",
      "fits": [
        "ford-mustang-67-69",
        "mercury-cougar-67-69"
      ],
      "cat": "Suspension",
      "part": "Front upper control arms",
      "spec": "1967-73 Mustang/Cougar application",
      "status": "verified",
      "note": "Upper arms also listed for 1966-71 Fairlane / 1967-70 Falcon. TRAP: 1967 lower control arms/strut rods are year/model-specific and rear leaf springs are Cougar-specific - see PRE70-C06.",
      "sources": [
        {
          "label": "PFYC Mustang/Cougar control arms",
          "url": "https://www.pfyc.com/2010/chevy/aveo-parts/suspension-and-steering.html"
        },
        {
          "label": "Classic Cougar Community interchange thread",
          "url": "https://forum.classiccougarcommunity.com/t/whats-interchangeable-between-67-8-cat-and-67-8-stang/4618"
        }
      ]
    },
    {
      "code": "PRE70-C06",
      "fits": [
        "ford-mustang-67-69",
        "mercury-cougar-67-69"
      ],
      "cat": "Suspension",
      "part": "Front lower control arms (1967)",
      "spec": "1967-only geometry",
      "status": "check",
      "note": "CHECK FIRST / TRAP: 1967 Cougar lower arms are not Mustang-interchangeable and 1967 strut rods do not mix with 1968 arms. 1968-73 lower-arm fitment is the shared range.",
      "sources": [
        {
          "label": "Go-Parts Cougar control-arm guide",
          "url": "https://www.go-parts.com/garage/ps-1967-1974-mercury-cougar-suspension-control-arm-and-ball-joint-assembly"
        }
      ]
    },
    {
      "code": "PRE70-C07",
      "fits": [
        "vw-beetle-55-67",
        "vw-karmann-ghia-56-67"
      ],
      "cat": "Wheels",
      "part": "Wheels (bolt pattern)",
      "spec": "5x205 wide-five, M12x1.5 ball-seat lug bolts",
      "status": "verified",
      "note": "US Beetle 1954-67 and Ghia through 1967. European 1967 Beetle 1500 with front discs is already 4x130 - count lugs, do not trust title year alone; adapters/disc conversions change the pattern.",
      "sources": [
        {
          "label": "Performance Plus Beetle wheel guide",
          "url": "https://www.performanceplustire.com/Blog/classic-vw-beetle-wheels-tires"
        },
        {
          "label": "JBugs VW Bug wheels",
          "url": "https://www.jbugs.com/category/vw-bug-custom-wheels.html"
        }
      ]
    },
    {
      "code": "PRE70-C08",
      "fits": [
        "vw-beetle-68-69",
        "vw-karmann-ghia-68-69"
      ],
      "cat": "Wheels",
      "part": "Wheels (bolt pattern)",
      "spec": "4x130, M14x1.5 ball-seat lug bolts",
      "status": "verified",
      "note": "1968+ Beetle/Ghia pattern, continuing into 1970s cars already in scope. Early 5x205 wheels do NOT bolt on without adapters (adapters = not direct bolt-on).",
      "sources": [
        {
          "label": "Performance Plus Beetle wheel guide",
          "url": "https://www.performanceplustire.com/Blog/classic-vw-beetle-wheels-tires"
        },
        {
          "label": "Raw Classics VW bolt-pattern guide",
          "url": "https://raw-classics.com/blogs/articles/vw-porsche-wheel-bolt-pattern-guide"
        }
      ]
    },
    {
      "code": "PRE70-C09",
      "fits": [
        "chevy-chevelle-64-67",
        "pontiac-gto-64-67",
        "oldsmobile-cutlass-64-67",
        "buick-skylark-64-67"
      ],
      "cat": "Suspension",
      "part": "Front/rear suspension components (A-body platform)",
      "spec": "1964-67 GM A-body",
      "status": "verified",
      "note": "Platform-level verified: multiple manufacturers list the same 1964-67 Chevelle/El Camino, GTO/LeMans/Tempest, Cutlass/442, Skylark/Special fitment. Spring/shock rates and steering-link sizes still split by engine/trim/year - match the exact part, and 1968-72 A-body kits are a different generation.",
      "sources": [
        {
          "label": "OPGI/Aldan 1964-67 A-body coilovers",
          "url": "https://www.opgi.com/chassis-suspension/suspension-components/coil-over-set-1964-67-a-body-bolt-on-front-rear-AD90102.html"
        },
        {
          "label": "UMI 1964-67 A-body front kit",
          "url": "https://www.vividracing.com/store/suspension/1355531/umi-performance-corner-max-kit-for-1964-1967-gm-a-body-adjustable-coilover-suspension-system"
        },
        {
          "label": "Hot Rod Hardware A-body guide",
          "url": "https://hotrodhardware.com/blogs/default-blog/chevelle-gto-cutlass-mods-done-right-build-order-new-owner"
        }
      ]
    },
    {
      "code": "PRE70-C10",
      "fits": [
        "dodge-charger-66-69",
        "dodge-coronet-66-69",
        "plymouth-satellite-66-69"
      ],
      "cat": "Suspension",
      "part": "Front torsion bars / front suspension (B-body platform)",
      "spec": "1966-69 B-body, 41in torsion bars",
      "status": "verified",
      "note": "Platform-level verified across Charger/Coronet/Super Bee/Satellite/GTX/Road Runner. Torsion-bar diameter/rate is engine/trim-specific - a bar that bolts in is not automatically the right rate. 1970 B-body is a bridge year, verify per part.",
      "sources": [
        {
          "label": "Hotchkis B/E-body torsion bars",
          "url": "https://frsport.com/products/hotchkis-19367-hotchkis-dodge-plymouth-b-e-body-performance-torsion-bars?variant=39900770795672"
        },
        {
          "label": "QA1 B/E-body suspension fitment",
          "url": "https://hurreysoffroad.com/products/qa1-62-72-70-74-mopar-b-e-body-suspension-system-0-2in-drop-single-adjustable-front"
        }
      ]
    },
    {
      "code": "PRE70-C11",
      "fits": [
        "dodge-dart-67-69",
        "plymouth-valiant-67-69",
        "plymouth-barracuda-67-69"
      ],
      "cat": "Suspension",
      "part": "Front suspension (A-body platform)",
      "spec": "1967-72 Mopar A-body application",
      "status": "verified",
      "note": "Platform-level verified: Dart/Valiant/Barracuda (and 1970+ Duster/Demon/Scamp already in scope) share the A-body front-suspension mounting. Small-bolt-pattern (5x4in) wheels/brakes on early cars are the trap vs 1973+ big-bolt-pattern - verify brakes/wheels separately.",
      "sources": [
        {
          "label": "QA1 1967-72 A-body kit fitment",
          "url": "https://coiloverdepot.com/products/qa1-suspension-kit-1967-1972-dodge-dart-level-2-w-shocks"
        },
        {
          "label": "RodderMods 1967-76 A-body suspension",
          "url": "https://www.roddermods.com/upgrade/suspension/for/a-body-mopar-1967-76"
        }
      ]
    },
    {
      "code": "PRE70-C12",
      "fits": [
        "chevy-c10-67-69",
        "gmc-c1500-67-69"
      ],
      "cat": "Chassis",
      "part": "Cab/bed/mechanical parts + suspension bushings",
      "spec": "1967-72 GM truck, 2WD",
      "status": "verified",
      "note": "Same-year Chevy/GMC: most mechanical, cab and bed parts interchange; grilles/trim/badges differ. TRAP: 1971-72 front discs and 5-lug wheels vs 1967-70 6-lug drums.",
      "sources": [
        {
          "label": "Restoration Parts Depot C10 guide",
          "url": "https://restorationpartsdepot.com/guides/chevy-c10-truck-parts"
        },
        {
          "label": "Prothane 1967-72 C10/GMC kit",
          "url": "https://www.vividracing.com/store/suspension/1012205/prothane-67-72-chevy-c10-2wd-total-kit-black"
        }
      ]
    },
    {
      "code": "PRE70-C13",
      "fits": [
        "chevy-c10-60-66",
        "chevy-c10-67-69"
      ],
      "cat": "Suspension",
      "part": "Front suspension / brakes across generations",
      "spec": "1960-66 vs 1967-72",
      "status": "check",
      "note": "CHECK FIRST: generations change cab/front sheet metal and brake/lug details; 1960-62 torsion-bar front end differs again. Do not lump 1960-72 as one fitment.",
      "sources": [
        {
          "label": "Western Chassis Chevy truck by year",
          "url": "https://westernchassis.com/blogs/news/classic-chevy-truck-parts-by-year"
        }
      ]
    },
    {
      "code": "PRE70-C14",
      "fits": [
        "ford-f100-65-69"
      ],
      "cat": "Suspension",
      "part": "Twin I-Beam front end / bolt-in IFS kit mounting",
      "spec": "1965-79 F-100/F-250 application",
      "status": "verified",
      "note": "Twin I-Beam arrived for 1965 and carried through 1967-72 and 1973-79 generations; bolt-in IFS kits list 1965-79. Stock beams/brakes/steering still split by year - this verifies the platform/kit mounting, not that every stock beam is identical. 1961-64 straight-axle trucks do not take these parts.",
      "sources": [
        {
          "label": "In The Garage Media CPP 1965-79 Ford trucks",
          "url": "https://inthegaragemedia.com/classic-performance-products-1965-1979-f100-ifs-independent-front-suspension/"
        },
        {
          "label": "Hot Rod F-100 Twin I-Beam upgrade",
          "url": "https://www.hotrod.com/how-to/how-to-upgrade-ford-f-100-twin-i-beam-to-bolt-on-ifs"
        }
      ]
    },
    {
      "code": "PRE70-B01",
      "fits": [
        "honda-cb350-68-69",
        "honda-cl350-68-69"
      ],
      "cat": "Controls",
      "part": "Clutch cable",
      "spec": "Honda OEM 22870-290-010",
      "status": "check",
      "note": "Same OEM part number CB350 (1970-73 listing) and CL350 (1968-73); CB/CL350 parts collections cover 1968-73 as one platform. Exhaust routing, bars and sprocket gearing still differ CB vs CL. Demoted to CHECK FIRST 2026-12-31: listing years 1970–73 vs the 1968–69 record — fiche proof needed.",
      "sources": [
        {
          "label": "Swap Yard CB350/CL350 OEM cross-reference",
          "url": "https://swapyardmoto.com/bikes/honda-cb350-cb360.html"
        },
        {
          "label": "Old Bike Barn CB350/CL350 parts",
          "url": "https://oldbikebarn.com/collections/honda-cb350-cl350-oem-aftermarket-parts?gf_597258=Electrical"
        }
      ]
    },
    {
      "code": "PRE70-B02",
      "fits": [
        "honda-cb450-65-69",
        "honda-cl450-67-69"
      ],
      "cat": "Controls",
      "part": "Throttle cable / engine gasket set",
      "spec": "OEM 17910-292-751 cable; CB450-family gaskets",
      "status": "check",
      "note": "CHECK FIRST: one specialist source in pilot pass (multiple pages, same seller = one source). K0 unique pistons/starter/clutch cable; CB450 K3+ front disc vs CL450 drum.",
      "sources": [
        {
          "label": "Common Motor CB450/CL450 throttle cable",
          "url": "https://www.common-motor.com/honda-450-throttle-cable"
        }
      ]
    },
    {
      "code": "PRE70-B03",
      "fits": [
        "honda-cb750-k0-69"
      ],
      "cat": "Forks",
      "part": "Front forks / caliper hanger",
      "spec": "35mm tubes; early 'C' hanger",
      "status": "check",
      "note": "CHECK FIRST / TRAP: K0/K1/early-K2 forks interchange as a group, but K3-K6 changed internals and caliper hanger ('T' version); hangers only work with matching fork legs. Forum evidence only in pilot pass - needs a parts-book second source before verified.",
      "sources": [
        {
          "label": "SOHC4 CB750 fork interchange thread",
          "url": "http://forums.sohc4.net/index.php?topic=1285.0"
        }
      ]
    },
    {
      "code": "PRE70-B04",
      "fits": [
        "triumph-t120-63-69",
        "triumph-tr6-63-69",
        "triumph-6t-63-66"
      ],
      "cat": "Chassis",
      "part": "Frame / front fork / wheels (unit-650 cycle parts)",
      "spec": "1963-70 unit 650",
      "status": "check",
      "note": "Factory issued one parts catalogue covering 6T/TR6/T120 unit 650s; cycle parts are shared with model-specific exceptions (cylinder head/carbs: T120 twin-carb vs TR6/6T single-carb, exhaust, trim). Pre-unit (to 1962) and oil-in-frame (1971+) parts do not carry over. Demoted to CHECK FIRST 2026-12-31: unit-650 lump with no size/OEM proof.",
      "sources": [
        {
          "label": "Triumph 1963 unit-650 parts catalogue (PDF)",
          "url": "https://britcycle.com.au/wp-content/uploads/2023/08/1963-Triumph-6T-TR6-T120-Spare-Parts.pdf"
        },
        {
          "label": "Bonneville Shop vintage Triumph eras",
          "url": "https://thebonnevilleshop.com/vintage-triumph-parts/"
        }
      ]
    },
    {
      "code": "PRE70-B05",
      "fits": [
        "bsa-a65-62-69"
      ],
      "cat": "Chassis",
      "part": "Frame / forks / hubs across A65 models",
      "spec": "Pre-OIF unit twin",
      "status": "check",
      "note": "CHECK FIRST: A50/A65 unit twins run 1962-72 but 1971+ oil-in-frame changed frame/forks/conical hubs, and fasteners changed BSF->UNC for 1969. Pilot pass found the year splits, not a clean two-source part-level fitment for 1962-69 - verify by parts book (00-5116 to 00-5707) per year.",
      "sources": [
        {
          "label": "Bonneville Shop BSA parts/eras",
          "url": "https://thebonnevilleshop.com/bsa-motorcycle-parts/"
        },
        {
          "label": "Bonneville Shop BSA frame parts",
          "url": "https://thebonnevilleshop.com/bsa-frame/"
        }
      ]
    },
    {
      "code": "PRE70-B06",
      "fits": [
        "norton-commando-750-68-69"
      ],
      "cat": "Suspension",
      "part": "Rear Isolastic mounting kit — single-bike spec, no donor yet",
      "spec": "1968-75 Commando application",
      "status": "spec",
      "note": "Rear vernier Isolastic kit listed for all Commando 750/850 (retrofit to 1968-74, direct on 1975). TRAP: front Isolastic kits split Mk1/Mk2 (1968-74) vs Mk3 (1975) and are not interchangeable.",
      "sources": [
        {
          "label": "Bonneville Shop Andover Norton Isolastics",
          "url": "https://thebonnevilleshop.com/andover-norton/"
        },
        {
          "label": "Norton Isolastic frame overview",
          "url": "https://en.wikipedia.org/wiki/Norton_Isolastic_frame"
        }
      ]
    },
    {
      "code": "PRE70-B07",
      "fits": [
        "norton-commando-750-68-69",
        "norton-atlas-62-68"
      ],
      "cat": "Engine",
      "part": "Top-end parts 750 vs 850 / Atlas vs Commando",
      "spec": "73mm (750) vs 77mm (850) bore",
      "status": "check",
      "note": "CHECK FIRST / TRAP: pistons/rings/head and base gaskets are capacity-specific; Atlas engine lineage does not make Featherbed chassis parts fit the Isolastic Commando.",
      "sources": [
        {
          "label": "Bonneville Shop Norton engine parts",
          "url": "https://thebonnevilleshop.com/norton-engine/"
        }
      ]
    },
    {
      "code": "PRE70-B08",
      "fits": [
        "harley-xlh-xlch-57-69"
      ],
      "cat": "Drivetrain",
      "part": "Primary chain tensioner + shared engine/frame parts",
      "spec": "XL/XLCH 1957-69 application",
      "status": "check",
      "note": "XLH/XLCH share engine and frame within year ranges, differing in bars/exhaust/seat/trim; tensioner listed XL 1957-69 / XLCH 1958-69. TRAPS: generator vs 1970+ alternator primary, 883 vs 1972+ 1000cc cylinders/pistons, right-side shift to 1976. Demoted to CHECK FIRST 2026-12-31: Ironhead tensioner lump, no part-number proof.",
      "sources": [
        {
          "label": "Sun Coast Ironhead Sportster guide",
          "url": "https://suncoastcyclesports.com/roadster-ironhead/"
        },
        {
          "label": "V-Twin Sportster catalogue fitments",
          "url": "https://www2.vtwinmfg.com/catalog/category/view/s/sportster-1952-up/id/2164/?vt_fit=1255&vt_origin=1415"
        }
      ]
    },
    {
      "code": "PRE70-B09",
      "fits": [
        "harley-fl-panhead-58-65",
        "harley-flh-shovel-66-69"
      ],
      "cat": "Chassis",
      "part": "Trap: Swingarm frame (accepts Panhead/Shovelhead + 4-speed)",
      "spec": "1958-64 / 1965-68 frame styles",
      "status": "trap",
      "note": "Replica swingarm frames are catalogued by era (1958-64 6V, 1965-68 12V electric-start) to accept Panhead or Shovelhead engines and 4-speeds; 1965 left case/primary continued through 1969 Shovelhead. Frame-era electrics/battery/tank details still split - match the era, and Panhead top-end on Shovel cases needs an external oil line (not bolt-on). Trap: a frame swap is not a bolt-on part.",
      "sources": [
        {
          "label": "V-Twin replica swingarm frames",
          "url": "http://www.vtwinmfg.com/webpics/catalogs/Classic/files/basic-html/page166.html"
        },
        {
          "label": "Classic Motorcycle Build Panhead history",
          "url": "https://www.classic-motorcycle-build.com/harley-davidson-panhead.html"
        },
        {
          "label": "Harley-Davidson engine history",
          "url": "https://www.harley-davidson.com/us/en/content/expert-advice/history-harley-davidson-engine-types.html"
        }
      ]
    },
    {
      "code": "PRE70-B10",
      "fits": [
        "kawasaki-h1-69",
        "suzuki-t500-71-75"
      ],
      "cat": "Shocks",
      "part": "Rear shocks 325mm eye-to-eye — match bushings/spring; H1 1969 / T500 1971–75 slice",
      "spec": "325mm eye/eye",
      "status": "verified",
      "note": "Two listings agree: H1 Mach III 1969-75 and T500 Titan 1971-75. NOTE: early T500 (1968-70) is NOT in the verified fitment - see PRE70-B11. Measure eye-to-eye and bushings on the bike; 50-year-old bikes are rarely stock.",
      "sources": [
        {
          "label": "Emgo classic shocks application list",
          "url": "https://www.socalpowersports.com/i-31847746-emgo-classic-shocks-325mm-eye-eye-black-chrome-17-05572.html"
        },
        {
          "label": "4into1 performance shocks fitment",
          "url": "https://4into1.com/performance-shocks-black-eye-eye-325mm-12-3-4/"
        }
      ]
    },
    {
      "code": "PRE70-B11",
      "fits": [
        "suzuki-t500-68-69",
        "kawasaki-h1-69"
      ],
      "cat": "Shocks",
      "part": "Rear shocks / fork seals (early bikes)",
      "spec": "1968-70 T500; 1969 H1",
      "status": "check",
      "note": "CHECK FIRST: fork-seal kit lists H1 1969-71/1973 and T500 1968-75 from one source; shock listings only verify T500 from 1971. Early-bike fitment needs a second source.",
      "sources": [
        {
          "label": "Athena fork seal kit fitment",
          "url": "https://www.motobrakeparts.com/product/athena-fork-oil-seal-kit-p40fork455028/"
        }
      ]
    },
    {
      "code": "PRE70-B12",
      "fits": [
        "yamaha-dt1-68-69",
        "yamaha-yds3-64-66",
        "kawasaki-w1-66-68",
        "suzuki-t20-66-68"
      ],
      "cat": "Engine",
      "part": "(gap) No interchange verified in pilot pass",
      "spec": "-",
      "status": "check",
      "note": "CHECK FIRST: vehicles recorded so the picker scope is honest, but no part-level interchange met the two-source bar in this pass. Do not publish fits for these until researched (DT/RT family, YDS/YM1, W1-W3, T20/T200).",
      "sources": []
    },
    {
      "code": "PRE70-C15",
      "fits": [
        "chevy-chevelle-68-69",
        "pontiac-gto-68-69",
        "oldsmobile-cutlass-68-69",
        "buick-skylark-68-69"
      ],
      "cat": "Suspension",
      "part": "Front upper/lower control arms + sway bar (A-body platform)",
      "spec": "1968-72 GM A-body application",
      "status": "verified",
      "note": "Two manufacturers list the same 1968-72 Chevelle/El Camino, GTO/LeMans/Tempest, Cutlass/442, Skylark/GS fitment. Spring/shock rates split by engine/trim; wagon/El Camino wheelbase differs, and 1964-67 A-body kits are the earlier generation (PRE70-C09).",
      "sources": [
        {
          "label": "Ridetech 1968-72 GM A-body front system",
          "url": "https://ridetech.com/product/1968-1972-gm-a-body-front-coilover-system-with-hub-spindle/"
        },
        {
          "label": "Aldan American 1968-72 Skylark A-body kit",
          "url": "https://aldanamerican.com/buick/skylark/coilover-conversion-kit-front-aldan-american-1968-1972-buick-skylark/"
        },
        {
          "label": "UMI 64-72 A-body lower arms fitment",
          "url": "https://project-motorsports.com/umi-performance-64-72-a-body-boxed-lower-control-arms-w-dual-roto-joints-4042-r/"
        }
      ]
    },
    {
      "code": "PRE70-C16",
      "fits": [
        "chevy-corvette-c2-63-67",
        "chevy-corvette-c3-68-69"
      ],
      "cat": "Brakes",
      "part": "Disc brake calipers (1965-69 slice)",
      "spec": "Four-piston calipers, 1965-82 family",
      "status": "check",
      "note": "CHECK FIRST: discs arrived for 1965 (1963-64 C2 are drums - do not pull calipers for them), and 1965-66 first-design calipers/pistons differ from 1967+ second-design. Seal kits are listed 1965-82, but match casting/design before calling a caliper bolt-on.",
      "sources": [
        {
          "label": "Corvette Magazine 1965-82 caliper rebuild",
          "url": "https://www.corvettemagazine.com/1965-1982-brake-caliper-rebuild-and-replacement/"
        },
        {
          "label": "CorvetteForum C2 caliper design split",
          "url": "https://www.corvetteforum.com/forums/c1-and-c2-corvettes/4006085-brake-caliper-question.html?ispreloading=1"
        }
      ]
    },
    {
      "code": "PRE70-C17",
      "fits": [
        "chevy-corvette-c1-55-62"
      ],
      "cat": "Suspension",
      "part": "Trap/spec: Kingpin front suspension — single-vehicle spec, no donor in Classics",
      "spec": "Kingpins, not ball joints; 1949-54 Chevy passenger-car design",
      "status": "spec",
      "note": "C1 kept the 1949-54 Chevy kingpin front end through 1962 while 1955+ passenger cars (incl. Tri-Five record) went ball-joint - Tri-Five front suspension parts do NOT bolt on. Donor pool is 1949-54 Chevy cars, outside the 1955+ classics scope.",
      "sources": [
        {
          "label": "MotorTrend C1 front suspension rebuild",
          "url": "https://www.motortrend.com/how-to/1811-1953-to-1962-c1-chevrolet-corvette-front-suspension-rebuild"
        },
        {
          "label": "Rare Corvettes C1 front suspension",
          "url": "https://www.rarecorvettes.com/Front_Suspension.html"
        }
      ]
    },
    {
      "code": "PRE70-C18",
      "fits": [
        "chevy-impala-58-64"
      ],
      "cat": "Suspension",
      "part": "Front/rear suspension package (X-frame platform)",
      "spec": "1958-64 full-size Chevy application",
      "status": "verified",
      "note": "Impala/Bel Air/Biscayne share the X-frame platform and suspension layout; kits are listed across 1958-64. TRAPS: 1958 wheelbase/rear layout differ from 1959-64, wagons differ, and 1965 perimeter-frame cars need different parts.",
      "sources": [
        {
          "label": "Aldan American 1958-64 Impala suspension package",
          "url": "https://aldanamerican.com/chevrolet/impala/suspension-package-chevrolet-impala-1958-1964-front-and-rear/"
        },
        {
          "label": "True Suspension 1958-64 X-frame guide",
          "url": "https://truesuspension.com/1958-1964-chevy-impala-air-ride-guide"
        }
      ]
    },
    {
      "code": "PRE70-C19",
      "fits": [
        "chevy-impala-65-69"
      ],
      "cat": "Suspension",
      "part": "Front upper/lower control arms",
      "spec": "1965-70 GM B-body (Chevy) application",
      "status": "verified",
      "note": "Arms listed for 1965-70 Impala/Biscayne/Bel Air/Caprice by two makers. A 1964 X-frame car uses different arms - confirm year first. Spring rates split by engine/body.",
      "sources": [
        {
          "label": "Global West 1965-70 B-body lower arms",
          "url": "https://www.globalwest.net/product/1965-1970-impala-front-lower-control-arm-coilover-cta-50h/"
        },
        {
          "label": "PFYC Impala control arms 1958-64 vs 1965-70",
          "url": "https://www.pfyc.com/1997/nissan-parts/sentra-parts/suspension-and-steering-13.html"
        },
        {
          "label": "Aldan American 1965-70 Caprice lower arms",
          "url": "https://aldanamerican.com/chevrolet/caprice/control-arms-front-black-pirate-jack-1965-1970-chevrolet-caprice/"
        }
      ]
    },
    {
      "code": "PRE70-C20",
      "fits": [
        "ford-galaxie-60-64"
      ],
      "cat": "Suspension",
      "part": "Front spindles / front-end parts across 1960-64",
      "spec": "1960-64 full-size Ford",
      "status": "check",
      "note": "CHECK FIRST: restoration guidance says front spindles are the same 1960-64 (incl. 3-inch brake cars) and suspensions are similar with minor year changes (1960 idler-arm install differs; 1963+ offset lower-arm shafts), but no second part-level fitment source was found in this pass - verify by part number.",
      "sources": [
        {
          "label": "DIY Ford 60-64 full-size suspension rebuild",
          "url": "https://www.diyford.com/how-to-rebuild-the-suspension-on-a-60-64-full-size-ford/"
        },
        {
          "label": "Hemmings 1964 Galaxie 500 platform notes",
          "url": "https://www.hemmings.com/stories/1964-ford-galaxie-500/"
        }
      ]
    },
    {
      "code": "PRE70-C21",
      "fits": [
        "ford-galaxie-65-69"
      ],
      "cat": "Suspension",
      "part": "Front upper control-arm bushings / suspension system",
      "spec": "1965-68 bushing application; 1965-66 system",
      "status": "check",
      "note": "CHECK FIRST: bushing fitment is listed 1965-68 Galaxie/Galaxie 500 and a full system exists for 1965-66, but 1967-69 part-level sharing was not proven with two sources in this pass. 1965 coil-rear chassis does not take 1960-64 leaf-rear parts.",
      "sources": [
        {
          "label": "QuickSteer/Moog K8083 bushing fitment",
          "url": "https://tierprice.com/quicksteer-k8083-suspension-control-arm-bushing-kit"
        },
        {
          "label": "Hotchkis 1965-66 Galaxie suspension system",
          "url": "https://www.fordmuscle.com/news/hotchkis-releases-1965-66-galaxie-total-vehicle-suspension-system/"
        }
      ]
    },
    {
      "code": "PRE70-C22",
      "fits": [
        "ford-fairlane-66-67",
        "ford-torino-68-69",
        "mercury-comet-66-69",
        "ford-mustang-67-69",
        "mercury-cougar-67-69"
      ],
      "cat": "Suspension",
      "part": "Front upper control arms",
      "spec": "1966-70 Fairlane/Falcon, 1967-73 Mustang/Cougar, 1968-71 Torino/Comet application",
      "status": "verified",
      "note": "Same upper-arm application across Fairlane/Torino/Comet and Mustang/Cougar from two makers (Kanter D5DZ-3082C fitment; Global West application list). Lower arms/strut rods still split by year - 1967 trap at PRE70-C06.",
      "sources": [
        {
          "label": "Kanter front upper control arm D5DZ-3082C",
          "url": "https://www.kanter.com/products/suspension-control-arm-d5dz-3082c"
        },
        {
          "label": "Global West Mustang/Cougar upper arms applications",
          "url": "https://www.globalwest.net/product/1967-1968-1969-1970-mustang-a-arm-plus-3-caster-global-west/"
        }
      ]
    },
    {
      "code": "PRE70-C23",
      "fits": [
        "ford-fairlane-62-65"
      ],
      "cat": "Suspension",
      "part": "Front ball joints / front suspension (early Fairlane)",
      "spec": "1962-69 Fairlane ball-joint application (Dorman)",
      "status": "check",
      "note": "CHECK FIRST: one catalog source lists a ball joint across 1962-69 Fairlane, 1963-69 Falcon/Comet, 1965-69 Mustang and 1968-69 Torino, and coilover kits split 1962-65 vs 1966-70 Fairlane - geometry changed for 1966, so do not lump early/late arms. Needs a second part-level source.",
      "sources": [
        {
          "label": "Dorman ball joint application summary",
          "url": "https://www.dormanproducts.com/gsearch.aspx?type=keyword&origin=keyword&model=Fairlane&year=1969&start=150&num=25"
        },
        {
          "label": "Aldan American Fairlane 1962-70 suspension split",
          "url": "https://aldanamerican.com/blog/the-timeless-icon-exploring-the-legacy-of-the-1962-1970-ford-fairlane/"
        }
      ]
    },
    {
      "code": "PRE70-C24",
      "fits": [
        "jeep-cj5-55-69",
        "jeep-cj6-55-69",
        "jeep-cj3b-55-68",
        "ford-f100-61-64",
        "ford-f100-65-69"
      ],
      "cat": "Wheels",
      "part": "Wheels (bolt pattern)",
      "spec": "5x5.5in (5x139.7mm)",
      "status": "verified",
      "note": "CJ-3B/CJ-5/CJ-6 and F-100 half-tons share the 5-on-5.5 pattern. Pattern alone is not a fit: CJ front hubs need a large center bore for locking hubs, and offset/backspacing/brake clearance still split wheels.",
      "sources": [
        {
          "label": "MotorTrend Jeep CJ bolt pattern guide",
          "url": "https://Www.motortrend.com/how-to/jeep-wheels-rims"
        },
        {
          "label": "Jeep CJ bolt patterns by model",
          "url": "https://jeepinside.com/jeep-cj-bolt-pattern/"
        },
        {
          "label": "5x5.5 pattern vehicle guide (F-100)",
          "url": "https://engineerfix.com/what-cars-have-a-5x5-5-bolt-pattern/"
        }
      ]
    },
    {
      "code": "PRE70-C25",
      "fits": [
        "porsche-356ab-55-63",
        "vw-beetle-55-67",
        "vw-karmann-ghia-56-67"
      ],
      "cat": "Wheels",
      "part": "Wheels (bolt pattern)",
      "spec": "5x205 wide-five",
      "status": "verified",
      "note": "356 A/B shares the wide-five pattern with pre-1968 Beetle/Ghia; wheel listings span Beetle/Ghia/356 (1950-63). Offsets differ (356 ET25 vs Beetle ET32.5 stock) - check clearance. 356C is 5x130, see PRE70-C26.",
      "sources": [
        {
          "label": "CSP wheel bolt-pattern guide",
          "url": "https://www.csp-shop.com/en/wheelstech.html"
        },
        {
          "label": "Heritage Parts 5x205 wheel fitment incl. 356",
          "url": "https://www.heritagepartscentre.com/eu/volkswagen/beetle/wheels/wheels/steel.html"
        },
        {
          "label": "Raw Classics VW/Porsche offset guide",
          "url": "https://raw-classics.com/blogs/articles/vw-porsche-wheel-offset-et-guide"
        }
      ]
    },
    {
      "code": "PRE70-C26",
      "fits": [
        "porsche-356c-64-65",
        "porsche-911-65-69",
        "porsche-912-65-69"
      ],
      "cat": "Wheels",
      "part": "Wheels (bolt pattern)",
      "spec": "5x130",
      "status": "verified",
      "note": "356C, 911 and 912 share 5x130; listings span 911 1965-79 / 912 1965-69 / 356C. TRAP: 356 A/B and Beetle wide-five (5x205) and late Beetle 4x130 wheels do NOT bolt on. Width/offset/brake clearance still split by year.",
      "sources": [
        {
          "label": "CSP wheel bolt-pattern guide",
          "url": "https://www.csp-shop.com/en/wheelstech.html"
        },
        {
          "label": "Heritage Parts 911/912 5x130 wheel fitment",
          "url": "https://www.heritagepartscentre.com/us/porsche/911/wheels/wheels.html"
        }
      ]
    },
    {
      "code": "PRE70-C27",
      "fits": [
        "chevy-chevyii-62-65",
        "chevy-chevyii-66-67"
      ],
      "cat": "Suspension",
      "part": "Front upper control arms",
      "spec": "1962-67 Chevy II/Nova application",
      "status": "verified",
      "note": "Upper arms and full front systems are listed for all 1962-67 Chevy II/Nova (incl. wagons). TRAPS: lower arms are 1964-67 in restoration listings, and 1968+ Nova front suspension is the F-body-style setup (PRE70-C02), not this one.",
      "sources": [
        {
          "label": "Ridetech 1962-67 Chevy II/Nova system",
          "url": "https://ridetech.com/product/1962-1967-chevy-ii-nova-complete-coil-over-suspension-kit/"
        },
        {
          "label": "PFYC Chevy II/Nova suspension fitment notes",
          "url": "https://www.pfyc.com/1997/ford-parts/taurus-parts/chevrolet-nova.html"
        }
      ]
    },
    {
      "code": "PRE70-C28",
      "fits": [
        "ford-falcon-60-63",
        "mercury-comet-60-63",
        "ford-falcon-64-65",
        "mercury-comet-64-65"
      ],
      "cat": "Suspension",
      "part": "Front upper control arms",
      "spec": "1960-65 Falcon/Comet application (TCP UCA-011)",
      "status": "verified",
      "note": "Same upper-arm part number listed 1960-65 Falcon and Comet; Kanter arm fitment covers 1963-65 Falcon/Comet (and 1964-66 Mustang). Steering, brakes and lug count split 6-cylinder vs V8 and early vs late - match those separately.",
      "sources": [
        {
          "label": "Total Control Products applications",
          "url": "https://totalcontrolproducts.com/applications.html"
        },
        {
          "label": "Kanter Falcon/Comet/Mustang upper arm",
          "url": "https://www.kanter.com/products/suspension-control-arm-c4dz-3082b"
        }
      ]
    },
    {
      "code": "PRE70-C29",
      "fits": [
        "plymouth-barracuda-64-66",
        "dodge-dart-63-66",
        "plymouth-valiant-63-66",
        "dodge-dart-67-69",
        "plymouth-valiant-67-69",
        "plymouth-barracuda-67-69"
      ],
      "cat": "Suspension",
      "part": "Front torsion bars",
      "spec": "35.7in A-body bars, 1-1/4in hex",
      "status": "verified",
      "note": "A-body torsion bars are 35.7in across Valiant/Dart/Barracuda years, so a bar of the same length swaps regardless of diameter - but diameter/rate is engine/trim-specific, and B/E-body 41in bars do NOT fit. Early/late A-body K-frames and brakes still split.",
      "sources": [
        {
          "label": "Muscle Car DIY Mopar torsion-bar lengths",
          "url": "https://www.musclecardiy.com/performance/drag-racing-traction-front-suspension-torsion-bars/"
        },
        {
          "label": "Kanter A-body front suspension rebuild kit fitment",
          "url": "https://www.kanter.com/products/suspension-rebuild-kit-fekpgdod732"
        }
      ]
    },
    {
      "code": "PRE70-C30",
      "fits": [
        "jaguar-etype-s1-61-67",
        "jaguar-etype-s2-68-69"
      ],
      "cat": "Brakes",
      "part": "Trap: Front brake calipers/rotors Series 1 vs Series 2",
      "spec": "S1 Dunlop vs S2 Girling 3-piston; S2 rotors thicker",
      "status": "trap",
      "note": "Series 1 Dunlop calipers are not suited to thicker Series 2 rotors, and Series 2 Girling calipers are a different system - do not mix S1/S2 front brake parts as bolt-ons. Rear brakes are inboard on both.",
      "sources": [
        {
          "label": "Hemmings E-Type Series 1/2 buyers guide",
          "url": "https://www.hemmings.com/stories/buyers-guide-1961-1970-jaguar-e-type-series-1-and-2/"
        },
        {
          "label": "RM Sotheby's 1969 E-Type Series 2 notes",
          "url": "https://rmsothebys.com/auctions/az22/lots/r0029-1969-jaguar-etype-series-2-42litre-roadster/"
        },
        {
          "label": "Jag-lovers S2 rotors on S1 thread",
          "url": "https://forums.jag-lovers.com/t/s2-rotors-on-a-s1-extra-thickness/455485"
        }
      ]
    },
    {
      "code": "PRE70-C31",
      "fits": [
        "ford-f100-61-64"
      ],
      "cat": "Suspension",
      "part": "Front leaf springs (straight axle) — single-vehicle spec, no donor yet",
      "spec": "1961-64 F-100 2WD beam-axle application",
      "status": "spec",
      "note": "Front leaf-spring application is 1961-64 only; 1965+ Twin I-Beam trucks (PRE70-C14) do not take these springs/axle parts. F-250 hardware overlaps in catalog listings - verify capacity/eye sizes.",
      "sources": [
        {
          "label": "Posies 1961-64 Ford truck front leaf springs",
          "url": "https://hotrodhardware.com/products/1961-64-ford-truck-dual-leaf-drop-front-leaf-springs-pair-posies"
        },
        {
          "label": "Dorman leaf-spring bolt application F-100/F-250 1961-64",
          "url": "https://www.dormanproducts.com/gsearch.aspx?type=keyword&origin=keyword&year=1961&brand=MAS"
        }
      ]
    },
    {
      "code": "PRE70-C32",
      "fits": [
        "datsun-510-68-69"
      ],
      "cat": "Wheels",
      "part": "Wheels (bolt pattern) — single-vehicle spec, no donor yet",
      "spec": "4x114.3 (4x4.5in)",
      "status": "spec",
      "note": "510 pattern is 4x114.3. Same pattern appears on early 4-lug Mustang/Falcon, but center bore, stud thread and offset differ - pattern match alone is not a bolt-on claim here.",
      "sources": [
        {
          "label": "Performance Plus 4x114.3 pattern guide",
          "url": "https://www.performanceplustire.com/Blog/4x114-3-bolt-pattern"
        },
        {
          "label": "Datsun 510 wheel fitment",
          "url": "https://tunedrides.com/wheels/datsun-510/"
        }
      ]
    },
    {
      "code": "PRE70-C33",
      "fits": [
        "toyota-fj40-60-69"
      ],
      "cat": "Wheels",
      "part": "Wheels (bolt pattern) — single-vehicle spec, no donor yet",
      "spec": "6x139.7 (6x5.5in)",
      "status": "spec",
      "note": "40 Series hubs are 6x139.7, shared in pattern with later Toyota 6-lug trucks - bore/offset/backspacing still split wheels, and early drum-brake clearance applies. No donor record in Classics yet.",
      "sources": [
        {
          "label": "FJ40 specs: bolt pattern 6x139.7",
          "url": "https://boxytrucks.com/models/land-cruiser/fj40/"
        },
        {
          "label": "Land Cruiser wheel fitment guide",
          "url": "https://www.performanceplustire.com/Blog/how-to-choose-toyota-land-cruiser-aftermarket-wheels-the-ultimate-fitment-guide"
        }
      ]
    },
    {
      "code": "PRE70-C34",
      "fits": [
        "austin-mini-59-69"
      ],
      "cat": "Wheels",
      "part": "Wheels (bolt pattern) — single-vehicle spec, no donor yet",
      "spec": "4x101.6 (4x4in), 3/8in UNF studs",
      "status": "spec",
      "note": "Classic Mini pattern is 4x101.6 - modern MINI 4x100 wheels do NOT bolt on safely despite looking close. Stock Mk1/Mk2 wheels are 10-inch; brake size splits clearance.",
      "sources": [
        {
          "label": "Classic Mini buyers checklist: 4x101.6",
          "url": "https://cerchgarage.com/articles/classic-mini-buyers-checklist"
        },
        {
          "label": "Minilite classic Mini hub/PCD guide",
          "url": "https://minilitewheels.com/ten-inch-minilites-classic-mini-offset-arches-full-lock/"
        }
      ]
    },
    {
      "code": "PRE70-B13",
      "fits": [
        "honda-supercub-ohv-58-67",
        "honda-supercub-ohc-64-69"
      ],
      "cat": "Engine",
      "part": "Trap: Engine internals OHV vs OHC Cub",
      "spec": "OHV C100/C102 vs OHC C65/C70",
      "status": "trap",
      "note": "OHC Cub engines kept the OHV engine's outside dimensions but added cam chain/tensioner/oil pump - internal parts are not interchangeable between OHV and OHC Cubs even though they look alike. Confirm engine type before ordering internals.",
      "sources": [
        {
          "label": "Honda small single history: OHV vs OHC Cub",
          "url": "https://craigtouchton.com/brands/honda/engines/small-single.html"
        },
        {
          "label": "Honda Super Cub C100 guide",
          "url": "https://www.octanefiles.com/motorcycles/honda/super-cub/c100"
        }
      ]
    },
    {
      "code": "PRE70-B14",
      "fits": [
        "honda-cb72-61-68",
        "honda-cb77-61-68",
        "honda-cl72-62-65",
        "honda-cl77-65-68",
        "honda-ca77-60-69"
      ],
      "cat": "Engine",
      "part": "Cam chain / tensioner / guide rollers (250/305 twin family)",
      "spec": "CB/CL/CA 250-305 twins",
      "status": "check",
      "note": "CHECK FIRST: specialist guidance says camchains, guide rollers and tensioners interchange across Dream/Scrambler/Super Hawk, but tensioner bolt pattern changed in 1966 and early/late splits run through the family - match serial number. Pistons/top ends are capacity-specific.",
      "sources": [
        {
          "label": "MrHonda 250-305 rules",
          "url": "https://www.mrhonda.guru/2019/01/honda-250-305s-rules.html"
        },
        {
          "label": "Honda CB77 parts list (OEM numbers)",
          "url": "https://www.bike-parts-honda.pl/thumbs/pdf_url/img/parts_list/0305_CB77_1961/2500_2500/016.pdf"
        }
      ]
    },
    {
      "code": "PRE70-B15",
      "fits": [
        "triumph-t100-63-69"
      ],
      "cat": "Engine",
      "part": "Trap: Pistons/top end year split",
      "spec": "69mm bore; 1958-66 squish-band vs 1967-74 domed",
      "status": "trap",
      "note": "T100 piston sets split at 1967 (head/valve change) - early and late pistons are not a straight swap. C-range 500 parts books/manuals are separate from 650 B-range (T120/TR6) books; do not assume 650 top-end parts fit.",
      "sources": [
        {
          "label": "Bonneville Shop Hepolite piston fitments",
          "url": "https://thebonnevilleshop.com/hepolite/"
        },
        {
          "label": "Classic British Spares Triumph parts-book families",
          "url": "https://www.classicbritishspares.com/pages/free-triumph-bsa-norton-parts-books"
        }
      ]
    },
    {
      "code": "PRE70-B16",
      "fits": [
        "bsa-b44-65-69"
      ],
      "cat": "Transmission",
      "part": "Gearbox high-gear bearing / seal kit (unit-single family)",
      "spec": "Bearing 57-0665; seal kit TBS-61-355",
      "status": "check",
      "note": "CHECK FIRST: one specialist catalog lists the same high-gear bearing across C15/B25/B40/B44/B50 singles and a shared unit-single seal kit, but that is a single seller - needs a parts-book second source before verified. Thread forms split pre/post-1968.",
      "sources": [
        {
          "label": "Bonneville Shop BSA transmission parts",
          "url": "https://thebonnevilleshop.com/bsa-transmission/"
        }
      ]
    },
    {
      "code": "PRE70-B17",
      "fits": [
        "norton-dominator-55-62",
        "norton-atlas-62-68"
      ],
      "cat": "Chassis",
      "part": "Trap: Featherbed wideline vs slimline cycle parts / Atlas engine parts",
      "spec": "Wideline to 1959; slimline from 1960",
      "status": "trap",
      "note": "Tanks/seats are frame-specific across the 1960 wideline-to-slimline change, and most Atlas 750 engine parts do not interchange with smaller Dominator motors despite the shared Featherbed lineage. Capacity-specific barrels/pistons/rods stay with their motor.",
      "sources": [
        {
          "label": "Access Norton Featherbed interchange thread",
          "url": "https://www.accessnorton.com/NortonCommando/organizing-a-featherbed-project.35965/"
        },
        {
          "label": "Norton Dominator featherbed history",
          "url": "https://en.wikipedia.org/wiki/Norton_Dominator"
        }
      ]
    }
  ]
};
if (typeof module !== 'undefined' && module.exports) { module.exports = PRE1970_PILOT; }
