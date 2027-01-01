// "While you're there" parts — roadmap item 3, built 2026-12-22.
// Extra bits worth grabbing at the yard while the corner / system is already apart
// for the part you came for. Rule-based by part type: rules are ordered most-specific
// first; the site uses the first rule in the part's category (or "Any") whose match
// keyword is a substring of the lowercase partName, else categoryFallback[category].
// Coverage (array-parse vs 13,887 entries after 2026-12-22 2-pass fixes; rules unchanged): every entry resolves to a rule or its
// category fallback — see oem-xref-while-youre-there-report-2026-12-22.md.
// Suggestion list only, not a fitment claim: no badges, no torque/spec figures.
// Wave7 2026-12-25: Lighting + Audio category fallbacks added (10 -> 12, all categories).
// Batch3 2026-12-31: Mercedes SBC/Sensotronic keywords added to brake-abs-module;
// new-make (BMW/Mercedes-Benz/MINI/Land Rover/Jaguar/Isuzu/Saab) entries all resolve
// to a rule or category fallback — coverage audited, no make gating needed.
window.WHILE_YOURE_THERE = {
 "version": "1.0.0",
 "generated": "2026-12-22",
 "rules": [
  {
   "id": "brake-abs-module",
   "category": "Brake",
   "match": [
    "abs module",
    "abs pump",
    "abs modulator",
    "hydraulic control unit",
    "abs control",
    "sbc hydraulic",
    "sensotronic"
   ],
   "grab": [
    {
     "part": "ABS module mounting bracket and bolts",
     "why": "brackets are often bent or rusted on the car at home"
    },
    {
     "part": "Brake hard lines at the module",
     "why": "flare nuts seize and round off; spares save a trip"
    },
    {
     "part": "Module wiring connector pigtail",
     "why": "lets you bench-test or repair a damaged plug"
    },
    {
     "part": "Wheel speed sensors",
     "why": "same system, and they fail as often as the module"
    }
   ],
   "note": "Cap every open port right away — dirt or moisture inside a hydraulic unit can kill it."
  },
  {
   "id": "brake-abs-sensor",
   "category": "Brake",
   "match": [
    "abs sensor",
    "wheel speed sensor",
    "abs wheel sensor"
   ],
   "grab": [
    {
     "part": "Sensor mounting bolt",
     "why": "small, easy to lose, often an odd size"
    },
    {
     "part": "Tone ring / reluctor ring if separate",
     "why": "a cracked ring mimics a bad sensor"
    },
    {
     "part": "Wheel hub / bearing on that corner",
     "why": "the ring is built into many hubs and you are already there"
    },
    {
     "part": "Sensor wiring pigtail and clips",
     "why": "harnesses chafe where they flex with the suspension"
    }
   ],
   "note": "Check the sensor tip and ring teeth for damage or metal fuzz before you pay for it."
  },
  {
   "id": "brake-master-cylinder",
   "category": "Brake",
   "match": [
    "master cylinder"
   ],
   "grab": [
    {
     "part": "Brake fluid reservoir and cap",
     "why": "plastic gets brittle and caps get lost"
    },
    {
     "part": "Reservoir level sensor / connector",
     "why": "often sold only with the reservoir"
    },
    {
     "part": "Hard lines off the master cylinder",
     "why": "flare nuts are the first thing to round off"
    },
    {
     "part": "Brake booster",
     "why": "it is right behind it and shares the same studs"
    }
   ],
   "note": "Inspect seals and bore for leaks or pitting; plan on fresh fluid and a full bleed, and bench-bleed before fitting."
  },
  {
   "id": "brake-booster",
   "category": "Brake",
   "match": [
    "brake booster",
    "vacuum booster",
    "booster servo"
   ],
   "grab": [
    {
     "part": "Master cylinder",
     "why": "already unbolted from the booster face"
    },
    {
     "part": "Vacuum hose and check valve",
     "why": "a split hose or stuck valve feels like a bad booster"
    },
    {
     "part": "Booster-to-pedal clevis pin and clip",
     "why": "tiny hardware that stops the whole job if lost"
    },
    {
     "part": "Firewall gasket / seal",
     "why": "old ones tear on removal"
    }
   ],
   "note": "Check the booster shell for brake-fluid damage inside — fluid in there means the master cylinder was leaking too."
  },
  {
   "id": "brake-hose-line",
   "category": "Brake",
   "match": [
    "brake hose",
    "brake line",
    "brake flex",
    "flexible brake"
   ],
   "grab": [
    {
     "part": "Hose retaining clips",
     "why": "they ping off and vanish in gravel"
    },
    {
     "part": "Hard line section it connects to",
     "why": "the flare nut end is usually the rusty part"
    },
    {
     "part": "Caliper banjo bolt and copper washers",
     "why": "washers should be renewed; a spare bolt helps"
    },
    {
     "part": "The hose on the opposite side",
     "why": "rubber hoses age in pairs"
    }
   ],
   "note": "Reject any hose with cracks, bulges, or chafing — rubber brake parts are cheap new and not worth gambling on."
  },
  {
   "id": "brake-caliper",
   "category": "Brake",
   "match": [
    "caliper"
   ],
   "grab": [
    {
     "part": "Caliper bracket and bracket bolts",
     "why": "brackets rust and bolts seize or snap"
    },
    {
     "part": "Slide pins and pin boots",
     "why": "stuck pins are the usual cause of uneven pad wear"
    },
    {
     "part": "Brake hose and banjo bolt",
     "why": "already disconnected at the caliper end"
    },
    {
     "part": "Pad abutment clips / hardware kit",
     "why": "springs and clips go missing or lose tension"
    },
    {
     "part": "Bleeder screw",
     "why": "they snap off; a clean spare is gold"
    }
   ],
   "note": "Check piston boot and seal for tears or leaks; if in doubt, rebuild or buy reman rather than trusting old seals."
  },
  {
   "id": "brake-rotor",
   "category": "Brake",
   "match": [
    "brake rotor",
    "brake disc",
    "front rotor",
    "rear rotor",
    "disc rotor",
    "brake set",
    "disc brake",
    "front brakes",
    "rear brakes",
    "brake disc set",
    "brakes (",
    "brakes —",
    "brakes -"
   ],
   "grab": [
    {
     "part": "Caliper bracket bolts",
     "why": "they have to come out anyway and often seize"
    },
    {
     "part": "Rotor retaining screws",
     "why": "small, soft, and easy to drill out at home"
    },
    {
     "part": "Wheel hub / bearing behind it",
     "why": "exposed once the rotor is off"
    },
    {
     "part": "Dust shield / backing plate",
     "why": "thin steel that rusts through and rattles"
    }
   ],
   "note": "Measure thickness and check for deep scoring or cracks; fit new pads with a used rotor so they bed in evenly."
  },
  {
   "id": "brake-pads",
   "category": "Brake",
   "match": [
    "brake pad",
    "disc pad"
   ],
   "grab": [
    {
     "part": "Pad abutment clips and shims",
     "why": "the hardware is the part you cannot buy by itself everywhere"
    },
    {
     "part": "Slide pins and boots",
     "why": "you are already at the caliper"
    },
    {
     "part": "Wear sensor and its connector",
     "why": "sensors break on removal and trip the dash light"
    },
    {
     "part": "Caliper bracket bolts",
     "why": "spares for the ones that fight you at home"
    }
   ],
   "note": "Pads are a wear item — used ones are spares at best; new pads are cheap and stop better."
  },
  {
   "id": "brake-drum",
   "category": "Brake",
   "match": [
    "brake drum",
    "rear drum"
   ],
   "grab": [
    {
     "part": "Brake shoes and hardware kit (springs, pins, clips)",
     "why": "the whole setup is exposed once the drum is off"
    },
    {
     "part": "Wheel cylinder",
     "why": "it lives inside the drum and leaks with age"
    },
    {
     "part": "Self-adjuster mechanism",
     "why": "small parts that seize solid and get lost"
    },
    {
     "part": "Parking brake lever and cable end",
     "why": "connected right there inside the drum"
    },
    {
     "part": "Backing plate",
     "why": "rusts out and is hard to find new for older cars"
    }
   ],
   "note": "Check the drum for deep grooves and the wheel cylinder boots for fluid; renew shoes and hardware new if you can."
  },
  {
   "id": "brake-parking",
   "category": "Brake",
   "match": [
    "parking brake",
    "handbrake",
    "hand brake",
    "e-brake",
    "emergency brake"
   ],
   "grab": [
    {
     "part": "Parking brake cables, both sides",
     "why": "cables stretch and seize in pairs"
    },
    {
     "part": "Cable equalizer and adjuster hardware",
     "why": "small threaded parts that rust solid"
    },
    {
     "part": "Rear shoes / parking brake shoes",
     "why": "they are what the cable actually pulls"
    },
    {
     "part": "Handbrake lever / pedal assembly",
     "why": "ratchets wear and handles break"
    }
   ],
   "note": "Make sure the donor car is chocked and supported before you release anything holding it."
  },
  {
   "id": "susp-sway-link",
   "category": "Suspension",
   "match": [
    "sway bar link",
    "stabilizer link",
    "anti-roll link",
    "anti roll link",
    "drop link",
    "end link"
   ],
   "grab": [
    {
     "part": "Link nuts and washers",
     "why": "the studs spin; spare nuts save the day"
    },
    {
     "part": "The link on the other side",
     "why": "they wear and clunk in pairs"
    },
    {
     "part": "Sway bar bushings and brackets",
     "why": "same bar, already within reach"
    },
    {
     "part": "Strut / control arm mounting tab hardware",
     "why": "where the link bolts up is often rusty"
    }
   ]
  },
  {
   "id": "susp-sway-bar",
   "category": "Suspension",
   "match": [
    "sway bar",
    "stabilizer bar",
    "anti-roll bar",
    "anti roll bar"
   ],
   "grab": [
    {
     "part": "Sway bar bushings and clamp brackets",
     "why": "brackets rust thin and bushings split"
    },
    {
     "part": "End links, both sides",
     "why": "they have to come off to free the bar"
    },
    {
     "part": "Bracket bolts",
     "why": "small bolts into the subframe love to snap"
    },
    {
     "part": "Subframe section it mounts to, if removable",
     "why": "mounting points rot out on rust-belt cars"
    }
   ]
  },
  {
   "id": "susp-strut-shock",
   "category": "Suspension",
   "match": [
    "strut",
    "shock absorber",
    "damper",
    "shocks / springs",
    "suspension set",
    "front suspension",
    "rear suspension",
    "suspension (",
    "coilover",
    "coil-over"
   ],
   "grab": [
    {
     "part": "Strut mount / top mount and bearing",
     "why": "mounts clunk and bearings get notchy with age"
    },
    {
     "part": "Coil spring on that strut",
     "why": "already compressed on the assembly; springs snap from rust"
    },
    {
     "part": "Bump stop and dust boot",
     "why": "rubber crumbles and is often sold only in a kit"
    },
    {
     "part": "Lower strut bolts / camber bolts",
     "why": "eccentric bolts seize and are dealer-only on some cars"
    },
    {
     "part": "Sway bar link on that corner",
     "why": "it bolts to the strut on many cars"
    }
   ],
   "note": "Never undo the top nut on a loaded coil spring without a proper spring compressor — a loose spring can kill. Grab the whole assembly instead."
  },
  {
   "id": "susp-spring",
   "category": "Suspension",
   "match": [
    "coil spring",
    "leaf spring",
    "suspension spring",
    "road spring"
   ],
   "grab": [
    {
     "part": "Strut / shock on that corner",
     "why": "a tired damper lets the new spring bounce"
    },
    {
     "part": "Upper and lower spring seats / insulators",
     "why": "rubber pads rot and cause squeaks"
    },
    {
     "part": "Leaf spring shackles, hangers, and U-bolts",
     "why": "hardware rusts worse than the spring itself"
    },
    {
     "part": "The spring on the other side",
     "why": "springs sag in pairs; one new, one old sits crooked"
    }
   ],
   "note": "Use a proper spring compressor on coil springs and support the axle before unbolting leaf springs — stored energy bites."
  },
  {
   "id": "susp-control-arm",
   "category": "Suspension",
   "match": [
    "control arm",
    "wishbone",
    "a-arm",
    "trailing arm",
    "lateral link",
    "toe link",
    "suspension arms",
    "torsion beam"
   ],
   "grab": [
    {
     "part": "Control arm bolts and eccentric / cam washers",
     "why": "alignment hardware seizes in the bushing sleeves"
    },
    {
     "part": "Ball joint at the outer end",
     "why": "already separated to free the arm"
    },
    {
     "part": "Sway bar link",
     "why": "it often bolts straight to the arm"
    },
    {
     "part": "Subframe mounting bolts",
     "why": "spares for snapped or rounded ones"
    }
   ],
   "note": "Check bushings for torn rubber before paying — a used arm with dead bushings is no upgrade."
  },
  {
   "id": "susp-ball-joint",
   "category": "Suspension",
   "match": [
    "ball joint"
   ],
   "grab": [
    {
     "part": "Castle nut and cotter pin",
     "why": "the pin is single-use and the nut gets chewed up"
    },
    {
     "part": "Control arm it presses / bolts into",
     "why": "the joint may only come out with the arm"
    },
    {
     "part": "Steering knuckle",
     "why": "the tapered hole can oval out from a loose joint"
    },
    {
     "part": "Tie rod end on that corner",
     "why": "same corner, same age, same wear"
    }
   ],
   "note": "Check for play and a torn boot; a worn ball joint is a safety part — new is cheap insurance."
  },
  {
   "id": "susp-tie-rod",
   "category": "Suspension",
   "match": [
    "tie rod",
    "track rod"
   ],
   "grab": [
    {
     "part": "Inner tie rod (if you came for the outer, and vice versa)",
     "why": "both ends wear together"
    },
    {
     "part": "Steering rack boot / bellows and clamps",
     "why": "a torn boot is what kills the inner joint"
    },
    {
     "part": "Jam nut / lock nut",
     "why": "it rusts solid to the threads"
    },
    {
     "part": "Castle nut and cotter pin",
     "why": "easy to lose, needed to finish the job"
    }
   ],
   "note": "Count threads or measure before removal to get alignment close, then get a proper alignment after."
  },
  {
   "id": "susp-hub-bearing",
   "category": "Suspension",
   "match": [
    "wheel hub",
    "hub bearing",
    "wheel bearing",
    "hub assembly",
    "steering knuckle",
    "spindle",
    "upright",
    "halfshaft",
    "hub / wheel"
   ],
   "grab": [
    {
     "part": "Axle nut",
     "why": "often a one-time-use staked nut"
    },
    {
     "part": "ABS / wheel speed sensor on that corner",
     "why": "it reads off the hub and breaks on removal"
    },
    {
     "part": "Brake rotor and caliper bracket bolts",
     "why": "already off to reach the hub"
    },
    {
     "part": "Dust shield / backing plate",
     "why": "rusts away behind the hub"
    },
    {
     "part": "Wheel studs",
     "why": "threads get damaged by cross-threaded lug nuts"
    }
   ],
   "note": "Spin the hub by hand — any roughness, play, or rumble means leave it. Support the car on stands, never just a jack."
  },
  {
   "id": "susp-steering-rack",
   "category": "Suspension",
   "match": [
    "steering rack",
    "rack and pinion",
    "steering box",
    "steering gear"
   ],
   "grab": [
    {
     "part": "Inner and outer tie rods",
     "why": "they come with the rack and wear with it"
    },
    {
     "part": "Rack boots / bellows and clamps",
     "why": "torn boots let grit into the rack seals"
    },
    {
     "part": "Power steering lines and fittings at the rack",
     "why": "fittings corrode and lines chafe"
    },
    {
     "part": "Steering column coupler / intermediate shaft",
     "why": "u-joints get notchy and it is already disconnected"
    },
    {
     "part": "Rack mounting bushings and clamps",
     "why": "rubber perishes and lets the rack shift"
    }
   ],
   "note": "Check boots for fluid inside — fluid in a boot means the rack seals are leaking. Cap the line ports to keep dirt out."
  },
  {
   "id": "susp-subframe",
   "category": "Suspension",
   "match": [
    "subframe",
    "crossmember",
    "k-member"
   ],
   "grab": [
    {
     "part": "Subframe mounting bolts and washers",
     "why": "big bolts that snap or round off"
    },
    {
     "part": "Control arms still bolted to it",
     "why": "easier to take the whole thing than fight each bolt"
    },
    {
     "part": "Steering rack if mounted on it",
     "why": "already sitting on the subframe"
    },
    {
     "part": "Engine / transmission mounts on it",
     "why": "rubber mounts tear with age and are right there"
    },
    {
     "part": "Sway bar and brackets",
     "why": "usually bolted to the subframe"
    }
   ],
   "note": "Support the engine/transmission before dropping a subframe that carries them, and check the donor subframe for rust-through at the mounts."
  },
  {
   "id": "wheels-spare",
   "category": "Wheels",
   "match": [
    "spare wheel",
    "space saver",
    "space-saver",
    "donut spare",
    "spare tire",
    "spare tyre"
   ],
   "grab": [
    {
     "part": "Jack and lug wrench / tool kit",
     "why": "they live with the spare and go missing"
    },
    {
     "part": "Spare hold-down bolt / wing nut",
     "why": "small part that keeps it from rattling"
    },
    {
     "part": "Valve stem cap and a valve core tool",
     "why": "spares sit flat for years"
    },
    {
     "part": "Full-size matching wheel if one is in the yard",
     "why": "a real spare beats a donut on a long drive"
    }
   ],
   "note": "Check the date code and sidewalls — an old spare can look fine and still blow out. Inflate before you need it."
  },
  {
   "id": "wheels-tpms",
   "category": "Wheels",
   "match": [
    "tpms",
    "tire pressure sensor",
    "tyre pressure sensor",
    "pressure monitoring"
   ],
   "grab": [
    {
     "part": "Valve stem / service kit for that sensor",
     "why": "seals and cores are the leak points"
    },
    {
     "part": "The other sensors on the car",
     "why": "batteries die around the same age"
    },
    {
     "part": "Sensor mounting nut and washer",
     "why": "small hardware, easy to drop in the tire machine"
    },
    {
     "part": "Matching wheel if the sensor is seized in",
     "why": "sometimes the wheel is cheaper than the fight"
    }
   ],
   "note": "Sensor batteries are not replaceable on most types — an old sensor may be near dead even if it reads today."
  },
  {
   "id": "wheels-center-cap",
   "category": "Wheels",
   "match": [
    "center cap",
    "centre cap",
    "hubcap",
    "wheel cap",
    "lug cover",
    "hub cap"
   ],
   "grab": [
    {
     "part": "Caps off the other wheels",
     "why": "they fall off one at a time; spares match"
    },
    {
     "part": "Lug nuts under the cap",
     "why": "hidden lugs rust and swell under covers"
    },
    {
     "part": "Retaining clips / springs for the cap",
     "why": "the clip is usually what actually broke"
    },
    {
     "part": "Wheel lock key if it is in the car",
     "why": "worthless to the yard, priceless to you"
    }
   ]
  },
  {
   "id": "wheels-lug",
   "category": "Wheels",
   "match": [
    "lug nut",
    "lug bolt",
    "wheel nut",
    "wheel stud",
    "locking lug",
    "wheel lock"
   ],
   "grab": [
    {
     "part": "Wheel studs from that hub",
     "why": "damaged studs are why lug nuts get replaced"
    },
    {
     "part": "Lug nuts off the other wheels",
     "why": "a full matching set beats mixed nuts"
    },
    {
     "part": "Wheel lock key",
     "why": "check the glovebox and trunk; you will need it"
    },
    {
     "part": "Center cap",
     "why": "it covers the lugs and clips break on removal"
    }
   ],
   "note": "Match thread pitch, seat type (cone/ball/flat), and length — the wrong seat can loosen a wheel."
  },
  {
   "id": "wheels-wheel",
   "category": "Wheels",
   "match": [
    "alloy wheel",
    "steel wheel",
    "wheel rim",
    "rim",
    "wheel"
   ],
   "grab": [
    {
     "part": "Lug nuts / lug bolts for that wheel",
     "why": "seat type and length vary by wheel"
    },
    {
     "part": "Center cap",
     "why": "caps are wheel-specific and always missing"
    },
    {
     "part": "TPMS sensor in the wheel",
     "why": "already mounted; saves buying one"
    },
    {
     "part": "Matching wheels off the same car",
     "why": "a set matches in finish and offset"
    },
    {
     "part": "Spare wheel and tool kit",
     "why": "same car, same bolt pattern"
    }
   ],
   "note": "Check for bends, cracks, and curb damage on the inner lip, and confirm bolt pattern, offset, and center bore match your car."
  },
  {
   "id": "engine-turbo",
   "category": "Engine",
   "match": [
    "turbocharger",
    "turbo"
   ],
   "grab": [
    {
     "part": "Oil feed and return lines",
     "why": "lines coke up and fittings are turbo-specific"
    },
    {
     "part": "Coolant lines if water-cooled",
     "why": "banjo fittings and crush washers are odd sizes"
    },
    {
     "part": "Exhaust manifold / downpipe flange hardware",
     "why": "heat-cycled nuts and studs snap"
    },
    {
     "part": "Wastegate actuator and vacuum hoses",
     "why": "actuators fail and hoses bake hard"
    },
    {
     "part": "Intake piping and couplers",
     "why": "boots split and clamps rust"
    }
   ],
   "note": "Spin the compressor wheel by hand — it should turn free with minimal shaft play and no oil pooling in the housings."
  },
  {
   "id": "engine-supercharger",
   "category": "Engine",
   "match": [
    "supercharger",
    "supercharged",
    "kompressor"
   ],
   "grab": [
    {
     "part": "Drive belt and tensioner / idler pulleys",
     "why": "belt routing and pulley sizes are blower-specific"
    },
    {
     "part": "Intake manifold / adapter plate under it",
     "why": "often part of the supercharger setup"
    },
    {
     "part": "Bypass valve and vacuum hoses",
     "why": "small parts that make it idle right"
    },
    {
     "part": "Mounting brackets and bolts",
     "why": "brackets are the hard part to find later"
    },
    {
     "part": "Fuel injectors and tune-related sensors",
     "why": "factory blown setups use bigger injectors"
    }
   ],
   "note": "Turn it by hand and listen for grinding; check rotors for coating damage before paying core-plus money."
  },
  {
   "id": "engine-throttle-body",
   "category": "Engine",
   "match": [
    "throttle body"
   ],
   "grab": [
    {
     "part": "Throttle position sensor / idle air control valve",
     "why": "they cause the idle problems blamed on the body"
    },
    {
     "part": "Intake boot / coupler and clamps",
     "why": "rubber boots crack and leak unmetered air"
    },
    {
     "part": "Throttle cable and bracket (cable type)",
     "why": "cables fray and brackets bend"
    },
    {
     "part": "Mounting bolts and gasket surface hardware",
     "why": "small bolts round off in aluminum"
    }
   ],
   "note": "Check the throttle plate moves free and the bore is not scored; electronic types may need a relearn after fitting."
  },
  {
   "id": "engine-sensor",
   "category": "Engine",
   "match": [
    "crankshaft position sensor",
    "camshaft position sensor",
    "knock sensor",
    "map sensor",
    "maf sensor",
    "mass air flow",
    "air flow meter",
    "coolant temp sensor",
    "temperature sensor",
    "oil pressure sensor",
    "throttle position sensor"
   ],
   "grab": [
    {
     "part": "Sensor mounting bolt",
     "why": "small bolt, big headache if dropped"
    },
    {
     "part": "Wiring pigtail and connector",
     "why": "half of sensor faults are really wiring faults"
    },
    {
     "part": "Matching sensors on the same engine",
     "why": "same age, same heat cycles, cheap spares"
    },
    {
     "part": "Reluctor / tone ring if accessible",
     "why": "a damaged ring gives a dead-sensor signal"
    }
   ],
   "note": "Match part numbers exactly — sensors that look identical can read completely differently."
  },
  {
   "id": "engine-mount",
   "category": "Engine",
   "match": [
    "engine mount",
    "motor mount"
   ],
   "grab": [
    {
     "part": "Mount bracket and through-bolt",
     "why": "brackets crack and bolts seize in sleeves"
    },
    {
     "part": "The other engine / transmission mounts",
     "why": "they tear in sequence once one lets go"
    },
    {
     "part": "Subframe bolts nearby",
     "why": "you are already under there with the engine lifted"
    },
    {
     "part": "Heat shields around the mount",
     "why": "shields rot off and cook the new rubber"
    }
   ],
   "note": "Support the engine securely before unbolting a mount — never trust a jack alone while your hands are in there."
  },
  {
   "id": "engine-timing",
   "category": "Engine",
   "match": [
    "timing chain",
    "timing belt",
    "timing cover",
    "camshaft",
    "crankshaft",
    "timing gear",
    "timing sprocket"
   ],
   "grab": [
    {
     "part": "Chain guides and tensioner",
     "why": "guides wear out before the chain does"
    },
    {
     "part": "Crank sprocket and woodruff key",
     "why": "the key is tiny and stops the whole job"
    },
    {
     "part": "Timing cover and its bolts",
     "why": "covers crack and bolts are mixed lengths"
    },
    {
     "part": "Cam / crank position sensors",
     "why": "they read off the timing parts you are holding"
    },
    {
     "part": "VVT solenoid / phaser hardware",
     "why": "phaser bolts are often one-time-use"
    }
   ],
   "note": "Belts, tensioners, and guides are wear items — used ones are pattern spares only; fit new timing parts on an interference engine."
  },
  {
   "id": "engine-oil-pan-pump",
   "category": "Engine",
   "match": [
    "oil pump",
    "oil pan",
    "sump pan"
   ],
   "grab": [
    {
     "part": "Oil pickup tube and screen",
     "why": "a clogged screen starves a good pump"
    },
    {
     "part": "Oil pan bolts",
     "why": "a full set beats hunting odd lengths"
    },
    {
     "part": "Dipstick and tube",
     "why": "tubes rust and dipsticks get lost"
    },
    {
     "part": "Oil pressure sensor",
     "why": "it threads into the same oil gallery area"
    },
    {
     "part": "Drain plug and washer",
     "why": "threads strip; a spare plug is cheap"
    }
   ],
   "note": "Check the pan for dents near the pickup and sludge inside — sludge tells you how the donor engine was treated."
  },
  {
   "id": "engine-ignition-coil",
   "category": "Engine",
   "match": [
    "ignition coil",
    "coil pack",
    "coil-on-plug",
    "coil on plug",
    "spark plug"
   ],
   "grab": [
    {
     "part": "The rest of the coils on that engine",
     "why": "they fail in sequence at the same age"
    },
    {
     "part": "Spark plug boots / wires",
     "why": "boots tear and arc to the head"
    },
    {
     "part": "Coil mounting bolts",
     "why": "small bolts seize in valve covers"
    },
    {
     "part": "Coil wiring pigtails",
     "why": "connector locks snap with heat cycles"
    }
   ],
   "note": "Look for cracks, carbon tracking, and oil in the plug wells — oil kills coils and means the valve cover gasket is leaking."
  },
  {
   "id": "engine-fuel-filter",
   "category": "Engine",
   "match": [
    "fuel filter"
   ],
   "grab": [
    {
     "part": "Filter bracket / clamp and bolt",
     "why": "brackets rust away around the filter"
    },
    {
     "part": "Fuel line sections and quick-connect clips",
     "why": "the line ends are what usually break"
    },
    {
     "part": "Banjo bolts and crush washers (if fitted)",
     "why": "washers are single-use sealing parts"
    }
   ],
   "note": "Depressurize before cracking lines, and honestly price a new filter first — this is one part that is usually cheap new."
  },
  {
   "id": "engine-fuel-pump",
   "category": "Engine",
   "match": [
    "fuel pump",
    "fuel tank"
   ],
   "grab": [
    {
     "part": "Pump hanger / sender assembly and lock ring",
     "why": "lock rings rust and senders fail with the pump"
    },
    {
     "part": "Fuel level sender",
     "why": "it shares the assembly and the wiring"
    },
    {
     "part": "In-tank filter sock / strainer",
     "why": "a clogged sock starves a good pump"
    },
    {
     "part": "Wiring connector pigtail",
     "why": "terminals corrode inside the plug"
    },
    {
     "part": "Tank straps if the tank is down",
     "why": "straps rust through and are model-specific"
    },
    {
     "part": "Filler neck and cap",
     "why": "necks rust and caps get lost"
    }
   ],
   "note": "Depressurize the system, disconnect the battery, and keep sparks and drop lights away — you are working in fuel vapor."
  },
  {
   "id": "engine-fuel-injector",
   "category": "Engine",
   "match": [
    "fuel injector",
    "injector",
    "fuel rail"
   ],
   "grab": [
    {
     "part": "The full set of injectors",
     "why": "matched flow matters; singles are spares"
    },
    {
     "part": "Fuel rail and pressure regulator / damper",
     "why": "the rail is already in your hands"
    },
    {
     "part": "Injector clips and O-rings",
     "why": "clips ping off and old O-rings leak"
    },
    {
     "part": "Injector wiring pigtails",
     "why": "connector locks get brittle with heat"
    }
   ],
   "note": "Depressurize the fuel system before opening it, keep dirt out of the rail, and fit new O-rings — old ones leak fuel on a hot engine."
  },
  {
   "id": "engine-intake-manifold",
   "category": "Engine",
   "match": [
    "intake manifold",
    "inlet manifold",
    "air intake",
    "airbox",
    "air box",
    "air filter housing",
    "intake hose",
    "intake tube"
   ],
   "grab": [
    {
     "part": "Throttle body",
     "why": "bolted right to it and shares the gasket"
    },
    {
     "part": "Fuel rail and injectors",
     "why": "they sit in the manifold on most engines"
    },
    {
     "part": "MAP / intake air temp sensors",
     "why": "small sensors that get left behind"
    },
    {
     "part": "Vacuum hoses, PCV valve, and fittings",
     "why": "plastic fittings snap and hoses bake hard"
    },
    {
     "part": "Manifold bolts and spacers",
     "why": "shouldered bolts are hard to match later"
    },
    {
     "part": "MAF sensor and airbox clips (airbox pull)",
     "why": "the sensor is often the expensive part of the assembly"
    }
   ],
   "note": "Check plastic manifolds for cracks around bolt holes and coolant crossover leaks."
  },
  {
   "id": "engine-cylinder-head",
   "category": "Engine",
   "match": [
    "cylinder head",
    "valve cover",
    "rocker cover"
   ],
   "grab": [
    {
     "part": "Camshaft(s), caps, and hardware",
     "why": "caps are machined to that head; keep them together"
    },
    {
     "part": "Valve cover and bolts",
     "why": "covers warp and crack; bolts are shouldered oddballs"
    },
    {
     "part": "Intake and exhaust manifolds",
     "why": "already unbolted from the head"
    },
    {
     "part": "Head bolts if reusable type",
     "why": "spares, though many are one-time stretch bolts"
    },
    {
     "part": "Cam / crank sensors and VVT solenoids",
     "why": "they live in the head and fail with age"
    }
   ],
   "note": "Check heads for cracks between valve seats, warped deck, and scored cam journals (machine-shop check before fitting); check plastic valve covers for cracks and warping, and always fit a new gasket."
  },
  {
   "id": "engine-long-block",
   "category": "Engine",
   "match": [
    "long block",
    "short block",
    "engine assembly",
    "complete engine",
    "crate engine",
    "engine block",
    "engine",
    "diesel",
    "petrol",
    "v6",
    "v8",
    "flat-four",
    "flat-six",
    "rotary"
   ],
   "grab": [
    {
     "part": "Engine wiring harness and ECU",
     "why": "a swap is only easy with the matching electronics"
    },
    {
     "part": "Engine mounts and brackets",
     "why": "mounts tear and brackets are engine-specific"
    },
    {
     "part": "Intake, throttle body, and fuel rail with injectors",
     "why": "top-end parts get separated and lost"
    },
    {
     "part": "Alternator, starter, and accessory brackets",
     "why": "already bolted on; brackets are the hard part"
    },
    {
     "part": "Flexplate / flywheel and its bolts",
     "why": "bolt pattern must match your transmission"
    }
   ],
   "note": "Turn it over by hand, check oil and coolant for mixing, and look for sludge under the oil cap before you commit."
  },
  {
   "id": "elec-alternator",
   "category": "Electrical",
   "match": [
    "alternator"
   ],
   "grab": [
    {
     "part": "Alternator mounting bolts and bracket",
     "why": "brackets crack and bolts are odd lengths"
    },
    {
     "part": "Charge wire terminal nut and boot",
     "why": "the boot prevents shorts; the nut is easy to lose"
    },
    {
     "part": "Wiring connector pigtail",
     "why": "locks get brittle from engine heat"
    },
    {
     "part": "Drive belt and tensioner / idler pulleys",
     "why": "the belt is already off; pulleys wear with it"
    }
   ],
   "note": "Disconnect the battery first — the charge wire is live. Spin the pulley and check for bearing noise or a seized clutch pulley."
  },
  {
   "id": "elec-starter",
   "category": "Electrical",
   "match": [
    "starter motor",
    "starter"
   ],
   "grab": [
    {
     "part": "Starter mounting bolts",
     "why": "long shouldered bolts that are hard to match"
    },
    {
     "part": "Solenoid trigger wire connector",
     "why": "the small spade connector corrodes and breaks"
    },
    {
     "part": "Battery cable end / terminal hardware",
     "why": "cable ends corrode where they meet the starter"
    },
    {
     "part": "Heat shield if fitted",
     "why": "shields rot off and cook the replacement"
    }
   ],
   "note": "Disconnect the battery before touching the main cable, and check the pinion gear teeth for chewing."
  },
  {
   "id": "elec-battery",
   "category": "Electrical",
   "match": [
    "battery"
   ],
   "grab": [
    {
     "part": "Battery hold-down clamp and J-bolts",
     "why": "clamps rust away and batteries must be secured"
    },
    {
     "part": "Battery tray",
     "why": "trays rot from acid and hold the hold-down"
    },
    {
     "part": "Terminal clamps / cable ends",
     "why": "clamps stretch and corrode"
    },
    {
     "part": "Battery insulation blanket / cover",
     "why": "model-specific and usually thrown away"
    }
   ],
   "note": "Check the date code and case for swelling or cracks; a yard battery is a gamble unless it load-tests good."
  },
  {
   "id": "elec-ecu",
   "category": "Electrical",
   "match": [
    "ecu",
    "engine computer",
    "pcm",
    "ecm",
    "control module",
    "body control"
   ],
   "grab": [
    {
     "part": "Wiring harness connectors / pigtails",
     "why": "pins corrode and locks break"
    },
    {
     "part": "ECU mounting bracket",
     "why": "brackets are model-specific"
    },
    {
     "part": "Immobilizer module / key and ignition lock set if paired",
     "why": "many ECUs will not run without their matched parts"
    },
    {
     "part": "Matching sensors from the same car",
     "why": "the ECU expects those exact sensor types"
    }
   ],
   "note": "Match part numbers exactly and check for water damage or burnt pins; some modules need programming to your car."
  },
  {
   "id": "elec-harness",
   "category": "Electrical",
   "match": [
    "wiring harness",
    "engine harness",
    "loom"
   ],
   "grab": [
    {
     "part": "Connector pigtails for sensors you own",
     "why": "individual plugs are the usual failure"
    },
    {
     "part": "Fuse / relay box it plugs into",
     "why": "terminals corrode in the box, not just the loom"
    },
    {
     "part": "Harness clips, brackets, and grommets",
     "why": "clips break on removal and cause chafing"
    },
    {
     "part": "Ground straps and ground bolts",
     "why": "bad grounds mimic expensive module faults"
    }
   ],
   "note": "Inspect for cut wires, melted insulation, and green corrosion at connectors before paying harness money."
  },
  {
   "id": "elec-fuse-box",
   "category": "Electrical",
   "match": [
    "fuse box",
    "fuse panel",
    "relay box",
    "power distribution"
   ],
   "grab": [
    {
     "part": "Relays and fuses in it",
     "why": "a pocketful of matching relays is cheap insurance"
    },
    {
     "part": "Fuse box cover / lid",
     "why": "lids crack, get lost, and keep water out"
    },
    {
     "part": "Connector pigtails underneath",
     "why": "terminals burn and melt in the box"
    },
    {
     "part": "Mounting bracket and bolts",
     "why": "brackets are model-specific"
    }
   ],
   "note": "Disconnect the battery first and check the underside for melted terminals or water tracks."
  },
  {
   "id": "elec-headlight",
   "category": "Electrical",
   "match": [
    "headlight",
    "headlamp",
    "taillight",
    "tail light",
    "fog light",
    "fog lamp",
    "indicator",
    "turn signal"
   ],
   "grab": [
    {
     "part": "Bulb holders / sockets and pigtails",
     "why": "sockets melt and corrode; pigtails repair them"
    },
    {
     "part": "Mounting tabs hardware / screws",
     "why": "tabs break and screws are model-specific"
    },
    {
     "part": "The matching light on the other side",
     "why": "lenses fade in pairs; one new-looking light stands out"
    },
    {
     "part": "Headlight adjuster screws / motors",
     "why": "adjusters seize and snap"
    },
    {
     "part": "Seals / gaskets behind the lamp",
     "why": "old seals leak and fog the lens"
    }
   ],
   "note": "Check lens for cracks and housing tabs before paying; moisture inside means the seal is already gone."
  },
  {
   "id": "elec-cluster",
   "category": "Electrical",
   "match": [
    "instrument cluster",
    "gauge cluster",
    "speedometer",
    "instrument panel cluster"
   ],
   "grab": [
    {
     "part": "Cluster wiring pigtails",
     "why": "connector locks break with age"
    },
    {
     "part": "Dash trim bezel around the cluster",
     "why": "trim clips break and bezels are model-specific"
    },
    {
     "part": "Cluster mounting screws",
     "why": "small screws vanish into dash vents"
    },
    {
     "part": "Headlight / dimmer switch nearby",
     "why": "same dash area, same age"
    }
   ],
   "note": "Mileage and immobilizer data may live in the cluster — check what your car needs before swapping."
  },
  {
   "id": "elec-window",
   "category": "Electrical",
   "match": [
    "window motor",
    "window regulator",
    "power window"
   ],
   "grab": [
    {
     "part": "Window switch on that door",
     "why": "switches fail as often as motors"
    },
    {
     "part": "Door glass if it is already loose",
     "why": "glass clips break; a spare pane is cheap"
    },
    {
     "part": "Regulator mounting bolts / rivets hardware",
     "why": "rivets must be drilled; bolts are easier"
    },
    {
     "part": "Door wiring pigtail",
     "why": "wires break where they flex into the door"
    },
    {
     "part": "Weatherstrip / window channel",
     "why": "hard channels overload the motor"
    }
   ],
   "note": "Support the glass before unbolting the regulator so it does not drop and shatter inside the door."
  },
  {
   "id": "elec-lock-actuator",
   "category": "Electrical",
   "match": [
    "lock actuator",
    "door lock",
    "central locking"
   ],
   "grab": [
    {
     "part": "Door latch assembly",
     "why": "actuator and latch are often one unit"
    },
    {
     "part": "Lock rods and plastic rod clips",
     "why": "clips snap and rods bend"
    },
    {
     "part": "Door handle (inner and outer)",
     "why": "already exposed with the panel off"
    },
    {
     "part": "Door wiring pigtail",
     "why": "flex-point wire breaks kill locks and windows"
    }
   ]
  },
  {
   "id": "elec-mirror",
   "category": "Electrical",
   "match": [
    "power mirror",
    "electric mirror",
    "mirror motor",
    "heated mirror"
   ],
   "grab": [
    {
     "part": "Mirror glass",
     "why": "glass pops off and cracks; spares match"
    },
    {
     "part": "Mirror switch on the door / dash",
     "why": "the switch fails as often as the motor"
    },
    {
     "part": "Mirror housing / cap in your color",
     "why": "painted caps are color-specific"
    },
    {
     "part": "Wiring pigtail in the door",
     "why": "connector pins corrode"
    }
   ]
  },
  {
   "id": "elec-wiper-blower",
   "category": "Electrical",
   "match": [
    "wiper motor",
    "wiper linkage",
    "blower motor",
    "heater fan motor",
    "horn"
   ],
   "grab": [
    {
     "part": "Wiper linkage / transmission arms",
     "why": "linkage bushings wear out with the motor"
    },
    {
     "part": "Wiper arms and pivot nuts",
     "why": "splines strip and arms get bent"
    },
    {
     "part": "Blower resistor / speed controller",
     "why": "it is what actually fails on most blower faults"
    },
    {
     "part": "Mounting bolts and rubber grommets",
     "why": "grommets perish and cause vibration"
    }
   ]
  },
  {
   "id": "elec-ignition-switch",
   "category": "Electrical",
   "match": [
    "ignition switch",
    "ignition lock",
    "key cylinder"
   ],
   "grab": [
    {
     "part": "Key(s) for that lock set",
     "why": "a lock without keys is scrap"
    },
    {
     "part": "Door / trunk lock cylinders from the same car",
     "why": "one key for the whole car"
    },
    {
     "part": "Steering column shroud / trim",
     "why": "trim clips break getting to the switch"
    },
    {
     "part": "Immobilizer ring / antenna around the lock",
     "why": "paired electronics may need it to start"
    }
   ],
   "note": "Disconnect the battery; airbag wiring lives in the column — do not probe yellow connectors."
  },
  {
   "id": "cool-ac-compressor",
   "category": "Cooling",
   "match": [
    "ac compressor",
    "a/c compressor",
    "air conditioning compressor",
    "air con compressor"
   ],
   "grab": [
    {
     "part": "Compressor mounting bracket and bolts",
     "why": "brackets are engine-specific"
    },
    {
     "part": "AC line fittings / manifold block on the compressor",
     "why": "fitting styles vary by year"
    },
    {
     "part": "Clutch connector pigtail",
     "why": "wiring bakes near the exhaust"
    },
    {
     "part": "Drive belt and tensioner",
     "why": "belt is already off"
    },
    {
     "part": "Condenser and receiver-drier from the same car",
     "why": "a failed compressor sheds debris through the system"
    }
   ],
   "note": "Refrigerant must be recovered with proper equipment, not vented. Cap the ports immediately — moisture ruins compressors."
  },
  {
   "id": "cool-ac-condenser",
   "category": "Cooling",
   "match": [
    "ac condenser",
    "a/c condenser",
    "condenser"
   ],
   "grab": [
    {
     "part": "Receiver-drier / accumulator",
     "why": "it should be renewed whenever the system is opened"
    },
    {
     "part": "Condenser fan and shroud",
     "why": "fans fail and shrouds crack"
    },
    {
     "part": "AC lines and fittings at the condenser",
     "why": "fittings corrode and O-rings are size-specific"
    },
    {
     "part": "Mounting brackets and rubber isolators",
     "why": "isolators perish and let it rattle"
    }
   ],
   "note": "Refrigerant must be recovered properly, not vented. Check fins for stone damage and oily leak spots."
  },
  {
   "id": "cool-radiator",
   "category": "Cooling",
   "match": [
    "radiator",
    "expansion tank",
    "overflow tank",
    "coolant reservoir",
    "intercooler"
   ],
   "grab": [
    {
     "part": "Cooling fan and shroud assembly",
     "why": "it bolts to the radiator and motors wear out"
    },
    {
     "part": "Upper and lower radiator hoses",
     "why": "already disconnected; hoses age in pairs"
    },
    {
     "part": "Radiator cap",
     "why": "caps lose pressure rating and cause overheating"
    },
    {
     "part": "Overflow / expansion tank and its hose",
     "why": "tanks crack and yellow with heat"
    },
    {
     "part": "Radiator mounting rubbers and brackets",
     "why": "rubbers perish and brackets rust"
    }
   ],
   "note": "Check for green/white crust at seams, bent fins, and transmission cooler fittings; check plastic tanks for cracks at hose necks and intercoolers for oil pooling. Flush before fitting."
  },
  {
   "id": "cool-fan",
   "category": "Cooling",
   "match": [
    "cooling fan",
    "radiator fan",
    "condenser fan",
    "fan shroud",
    "electric fan"
   ],
   "grab": [
    {
     "part": "Fan relay and fuse from the fuse box",
     "why": "relays fail as often as motors"
    },
    {
     "part": "Fan wiring pigtail",
     "why": "connectors melt from motor current"
    },
    {
     "part": "Shroud mounting clips / bolts",
     "why": "clips break and shrouds rattle"
    },
    {
     "part": "Coolant temp sensor / fan switch",
     "why": "it is what tells the fan to run"
    }
   ],
   "note": "Spin the blade by hand for bearing roughness, and keep fingers clear — electric fans can start with the key off on some cars."
  },
  {
   "id": "cool-water-pump",
   "category": "Cooling",
   "match": [
    "water pump",
    "coolant pump"
   ],
   "grab": [
    {
     "part": "Thermostat and housing",
     "why": "same system, usually nearby, cheap to renew"
    },
    {
     "part": "Pump pulley and bolts",
     "why": "pulleys are model-specific"
    },
    {
     "part": "Timing belt / chain tensioner if pump is timing-driven",
     "why": "you are already in there; belts are wear items"
    },
    {
     "part": "Coolant hoses at the pump",
     "why": "hose ends swell and split at clamps"
    },
    {
     "part": "Pump mounting bolts",
     "why": "mixed lengths that corrode in the block"
    }
   ],
   "note": "Check the weep hole for coolant crust and the shaft for play; fit a new gasket and fresh coolant."
  },
  {
   "id": "cool-thermostat-hose",
   "category": "Cooling",
   "match": [
    "thermostat",
    "radiator hose",
    "coolant hose",
    "heater hose"
   ],
   "grab": [
    {
     "part": "Thermostat housing / water outlet",
     "why": "plastic housings crack and warp"
    },
    {
     "part": "Hose clamps in the right sizes",
     "why": "spring clamps lose tension; spares help"
    },
    {
     "part": "Coolant temp sensor in the housing",
     "why": "it threads in right there"
    },
    {
     "part": "The other main hose",
     "why": "hoses age together"
    }
   ],
   "note": "Hoses and thermostats are cheap new — used ones are emergency spares. Never open a hot cooling system."
  },
  {
   "id": "cool-heater-core",
   "category": "Cooling",
   "match": [
    "heater core",
    "heater matrix"
   ],
   "grab": [
    {
     "part": "Heater hoses and firewall grommets",
     "why": "hoses split at the core pipes"
    },
    {
     "part": "Heater control valve if fitted",
     "why": "valves stick and leak"
    },
    {
     "part": "Blower motor and resistor",
     "why": "the dash is already apart"
    },
    {
     "part": "HVAC box clips, screws, and foam seals",
     "why": "small hardware that stops rattles"
    },
    {
     "part": "Blend door actuator",
     "why": "actuators fail and live on the same box"
    }
   ],
   "note": "Pressure-check or at least inspect for coolant crust and sweet smell — a leaking core fogs the windshield and soaks carpet."
  },
  {
   "id": "trans-torque-converter",
   "category": "Transmission",
   "match": [
    "torque converter"
   ],
   "grab": [
    {
     "part": "Flexplate and flexplate bolts",
     "why": "bolt pattern must match the converter"
    },
    {
     "part": "Converter-to-flexplate bolts / nuts",
     "why": "small hardware that drops into the bellhousing"
    },
    {
     "part": "Transmission front pump seal area hardware",
     "why": "you are already at the bellhousing"
    },
    {
     "part": "Bellhousing bolts and dowel pins",
     "why": "dowels seize and bolts are mixed lengths"
    },
    {
     "part": "Starter motor",
     "why": "it meshes with the flexplate ring gear"
    }
   ],
   "note": "Keep the converter seated and capped so it does not drain or take in dirt; check fluid for burnt smell or metal."
  },
  {
   "id": "trans-clutch",
   "category": "Transmission",
   "match": [
    "clutch"
   ],
   "grab": [
    {
     "part": "Flywheel",
     "why": "it should be resurfaced or matched to the clutch"
    },
    {
     "part": "Release / throwout bearing and fork",
     "why": "bearings wear with the clutch"
    },
    {
     "part": "Clutch slave / master cylinder and line",
     "why": "hydraulics fail around the same mileage"
    },
    {
     "part": "Pilot bearing / bushing",
     "why": "tiny part, big job to go back for"
    },
    {
     "part": "Bellhousing bolts and dowels",
     "why": "spares for snapped bolts"
    }
   ],
   "note": "A used clutch disc is a spare at best — check thickness, springs, and oil contamination, and price a new kit first."
  },
  {
   "id": "trans-flywheel",
   "category": "Transmission",
   "match": [
    "flywheel",
    "flexplate"
   ],
   "grab": [
    {
     "part": "Flywheel / flexplate bolts",
     "why": "often one-time-use and hard to match"
    },
    {
     "part": "Clutch kit or torque converter it mates to",
     "why": "they wear as a matched set"
    },
    {
     "part": "Starter motor",
     "why": "ring gear teeth and starter pinion wear together"
    },
    {
     "part": "Crankshaft rear seal retainer hardware",
     "why": "exposed once the flywheel is off"
    },
    {
     "part": "Bellhousing inspection plate / dust shield",
     "why": "thin plates rust and get left off"
    }
   ],
   "note": "Check ring gear teeth and friction surface for heat cracks; dual-mass flywheels should not have excessive free play."
  },
  {
   "id": "trans-driveshaft",
   "category": "Transmission",
   "match": [
    "driveshaft",
    "drive shaft",
    "prop shaft",
    "propshaft",
    "propeller shaft"
   ],
   "grab": [
    {
     "part": "U-joints / CV joint at each end",
     "why": "joints wear and cause vibration"
    },
    {
     "part": "Center support bearing and bracket",
     "why": "rubber mounts sag and tear"
    },
    {
     "part": "Flange bolts and nuts",
     "why": "special bolts that round off"
    },
    {
     "part": "Slip yoke",
     "why": "splines wear and seals leak there"
    },
    {
     "part": "Heat shields above the shaft",
     "why": "shields rust and rattle"
    }
   ],
   "note": "Mark flange orientation before removal to keep balance, and check joints for play or notchiness."
  },
  {
   "id": "trans-axle-cv",
   "category": "Transmission",
   "match": [
    "cv axle",
    "cv joint",
    "half shaft",
    "halfshaft",
    "drive axle",
    "axle shaft"
   ],
   "grab": [
    {
     "part": "Axle nut",
     "why": "often one-time-use staked hardware"
    },
    {
     "part": "Axle seal at the transmission / differential",
     "why": "seals leak once the axle is disturbed"
    },
    {
     "part": "The axle on the other side",
     "why": "boots age and split in pairs"
    },
    {
     "part": "Wheel hub / bearing on that corner",
     "why": "already apart to free the axle"
    },
    {
     "part": "CV boot clamps",
     "why": "clamps are size-specific"
    }
   ],
   "note": "Check boots for splits and joints for clicking play; support the car on stands and catch transmission fluid that escapes."
  },
  {
   "id": "trans-differential",
   "category": "Transmission",
   "match": [
    "differential",
    "diff carrier",
    "rear axle assembly",
    "front axle assembly"
   ],
   "grab": [
    {
     "part": "Axle shafts / CV axles",
     "why": "they plug into the diff and wear with it"
    },
    {
     "part": "Driveshaft flange bolts",
     "why": "special hardware that rounds off"
    },
    {
     "part": "Diff mounting bushings and bolts",
     "why": "bushings tear and bolts seize"
    },
    {
     "part": "Vent tube / breather",
     "why": "plugged vents push oil past seals"
    },
    {
     "part": "ABS / speed sensor in the housing",
     "why": "sensors break on removal"
    }
   ],
   "note": "Check gear ratio tags match your car, spin for roughness, and look at the oil for metal glitter."
  },
  {
   "id": "trans-transfer-case",
   "category": "Transmission",
   "match": [
    "transfer case",
    "transfer box"
   ],
   "grab": [
    {
     "part": "Front and rear driveshaft flange hardware",
     "why": "bolts are special and seize"
    },
    {
     "part": "Shift motor / actuator and wiring",
     "why": "motors fail and leave it stuck in one range"
    },
    {
     "part": "Transmission-to-transfer-case adapter / bolts",
     "why": "adapters are model-specific"
    },
    {
     "part": "Mount / crossmember under it",
     "why": "rubber mounts tear"
    },
    {
     "part": "Speed sensors in the case",
     "why": "small sensors that break off"
    }
   ],
   "note": "Check fluid for burnt smell or metal, and confirm spline counts and ratio match before hauling it home."
  },
  {
   "id": "trans-shifter",
   "category": "Transmission",
   "match": [
    "shifter",
    "shift linkage",
    "gear lever",
    "shift cable",
    "selector cable"
   ],
   "grab": [
    {
     "part": "Shift cables / linkage rods and bushings",
     "why": "bushings crumble and cause sloppy shifts"
    },
    {
     "part": "Shifter base / housing and bolts",
     "why": "plastic housings crack"
    },
    {
     "part": "Shift knob and boot / trim",
     "why": "trim is model-specific and gets torn"
    },
    {
     "part": "Neutral safety / range switch",
     "why": "it lives on the linkage path"
    },
    {
     "part": "Cable retaining clips",
     "why": "clips ping off and vanish"
    }
   ]
  },
  {
   "id": "trans-mount",
   "category": "Transmission",
   "match": [
    "transmission mount",
    "gearbox mount",
    "trans mount"
   ],
   "grab": [
    {
     "part": "Crossmember it bolts to",
     "why": "crossmembers rust at the mount holes"
    },
    {
     "part": "Mount through-bolts and nuts",
     "why": "bolts seize in the rubber sleeve"
    },
    {
     "part": "Engine mounts",
     "why": "mounts tear in sequence"
    },
    {
     "part": "Heat shields nearby",
     "why": "shields cook rubber when they fall off"
    }
   ],
   "note": "Support the transmission securely before unbolting the mount."
  },
  {
   "id": "trans-assembly",
   "category": "Transmission",
   "match": [
    "transmission",
    "gearbox",
    "transaxle",
    "manual",
    "automatic",
    "cvt",
    "dsg",
    "tiptronic",
    "s tronic",
    "dual-clutch",
    "dual clutch"
   ],
   "grab": [
    {
     "part": "Torque converter or clutch + flywheel",
     "why": "matched to that transmission"
    },
    {
     "part": "Transmission mount and crossmember",
     "why": "mounts tear and crossmembers rust"
    },
    {
     "part": "Wiring harness, range switch, and speed sensors",
     "why": "electronics must match the unit"
    },
    {
     "part": "Cooler lines and fittings (automatic)",
     "why": "fittings corrode and lines chafe"
    },
    {
     "part": "Shifter / shift cables and linkage",
     "why": "cable ends and bushings are model-specific"
    },
    {
     "part": "Bellhousing bolts, dowels, and inspection plate",
     "why": "hardware that stops a swap cold if missing"
    }
   ],
   "note": "Check fluid color and smell, look for metal in the pan if you can, and confirm gear ratios / spline counts match your car."
  },
  {
   "id": "exh-o2-sensor",
   "category": "Exhaust",
   "match": [
    "oxygen sensor",
    "o2 sensor",
    "lambda sensor",
    "air fuel ratio sensor"
   ],
   "grab": [
    {
     "part": "Sensor wiring pigtail and heat sleeve",
     "why": "wires bake and chafe on heat shields"
    },
    {
     "part": "The other O2 sensors on that exhaust",
     "why": "same age, same heat cycles"
    },
    {
     "part": "Exhaust bung / flange hardware nearby",
     "why": "threads gall in rusty pipes"
    }
   ],
   "note": "Use the correct socket and penetrating oil — sensors snap off in rusty bungs. Match part numbers; look-alikes read differently."
  },
  {
   "id": "exh-manifold",
   "category": "Exhaust",
   "match": [
    "exhaust manifold",
    "header"
   ],
   "grab": [
    {
     "part": "Manifold studs and nuts",
     "why": "heat-cycled hardware snaps"
    },
    {
     "part": "Heat shield and its bolts",
     "why": "shields rust off and cook nearby parts"
    },
    {
     "part": "O2 sensor in the manifold",
     "why": "already in your hands; sensors age together"
    },
    {
     "part": "Downpipe flange bolts / springs",
     "why": "spring bolts rust solid"
    },
    {
     "part": "EGR pipe / fittings if fitted",
     "why": "small pipes crack at the flare"
    }
   ],
   "note": "Check cast manifolds for cracks between runners and a warped flange face."
  },
  {
   "id": "exh-catalytic",
   "category": "Exhaust",
   "match": [
    "catalytic converter",
    "cat converter"
   ],
   "grab": [
    {
     "part": "O2 sensors before and after the cat",
     "why": "they monitor it and age with it"
    },
    {
     "part": "Flange bolts, springs, and gaskets hardware",
     "why": "exhaust hardware rusts to nothing"
    },
    {
     "part": "Heat shields",
     "why": "shields keep floor and lines from cooking"
    },
    {
     "part": "Exhaust hangers nearby",
     "why": "rubber hangers tear with age"
    }
   ],
   "note": "Check the substrate is intact (no rattle, no melted or hollow core) and confirm it is legal to fit used where you live."
  },
  {
   "id": "exh-muffler",
   "category": "Exhaust",
   "match": [
    "muffler",
    "silencer",
    "resonator"
   ],
   "grab": [
    {
     "part": "Exhaust hangers and rubber isolators",
     "why": "hangers tear and drop the system"
    },
    {
     "part": "Flange bolts / clamp hardware",
     "why": "clamps rust solid and must be cut"
    },
    {
     "part": "Tailpipe section and tip",
     "why": "tips are model-specific trim"
    },
    {
     "part": "Heat shield above it",
     "why": "shields rust and rattle"
    }
   ],
   "note": "Shake it — loose baffles rattle; check seams and inlet/outlet pipes for rust-through."
  },
  {
   "id": "exh-pipe",
   "category": "Exhaust",
   "match": [
    "exhaust pipe",
    "downpipe",
    "mid pipe",
    "midpipe",
    "tailpipe",
    "exhaust system",
    "flex pipe",
    "flexpipe"
   ],
   "grab": [
    {
     "part": "Exhaust hangers and rubber isolators",
     "why": "they hold the whole system up"
    },
    {
     "part": "Flange bolts, spring bolts, and clamps",
     "why": "hardware is the part that always fights"
    },
    {
     "part": "O2 sensor in that section",
     "why": "easier to remove on the bench than under the car"
    },
    {
     "part": "Heat shields along the pipe",
     "why": "shields protect floor, lines, and tank"
    }
   ],
   "note": "Check flex sections for fraying and pipes for thin, flaky rust — solid-looking pipe can be paper thin."
  },
  {
   "id": "int-airbag",
   "category": "Interior",
   "match": [
    "airbag",
    "air bag",
    "srs module"
   ],
   "grab": [
    {
     "part": "Steering wheel / dash trim the bag mounts in",
     "why": "trim is color- and model-specific"
    },
    {
     "part": "Clock spring / spiral cable (wheel airbag)",
     "why": "it connects the bag and wears with steering turns"
    },
    {
     "part": "Airbag mounting bolts / clips",
     "why": "special hardware, easy to lose"
    },
    {
     "part": "SRS wiring pigtail (undamaged only)",
     "why": "connectors are unique to the system"
    }
   ],
   "note": "Safety: never fit a deployed, crash-damaged, or water-damaged airbag, and disconnect the battery and wait per the maker instructions before handling one. When in doubt, buy new / certified."
  },
  {
   "id": "int-seat-belt",
   "category": "Interior",
   "match": [
    "seat belt",
    "seatbelt",
    "belt buckle",
    "belt retractor"
   ],
   "grab": [
    {
     "part": "Buckle / stalk that matches that belt",
     "why": "buckle and tongue must match"
    },
    {
     "part": "Belt anchor bolts and spacers",
     "why": "shouldered safety bolts are specific"
    },
    {
     "part": "Pillar trim the belt passes through",
     "why": "trim clips break and colors must match"
    },
    {
     "part": "Belt height adjuster hardware",
     "why": "sliders wear and jam"
    }
   ],
   "note": "Safety: never reuse belts or pretensioners from a crashed car or with frayed webbing, deployed pretensioners, or a locked retractor."
  },
  {
   "id": "int-steering-wheel",
   "category": "Interior",
   "match": [
    "steering wheel"
   ],
   "grab": [
    {
     "part": "Clock spring / spiral cable",
     "why": "it sits right behind the wheel"
    },
    {
     "part": "Steering wheel controls / switches",
     "why": "buttons wear and are wheel-specific"
    },
    {
     "part": "Column shroud / trim",
     "why": "clips break getting the wheel off"
    },
    {
     "part": "Wheel center bolt / nut",
     "why": "often one-time-use hardware"
    }
   ],
   "note": "Disconnect the battery and follow airbag precautions before removing a wheel with an airbag; mark wheel position so it goes back straight."
  },
  {
   "id": "int-seat",
   "category": "Interior",
   "match": [
    "seat"
   ],
   "grab": [
    {
     "part": "Seat rails / sliders and mounting bolts",
     "why": "rails rust and bolts are safety hardware"
    },
    {
     "part": "Seat belt buckle on that seat",
     "why": "buckles mount to the seat on many cars"
    },
    {
     "part": "Seat wiring pigtails (power / heater / airbag)",
     "why": "connectors under seats get kicked and corrode"
    },
    {
     "part": "Headrest",
     "why": "headrests get separated and lost"
    },
    {
     "part": "Matching seat from the other side",
     "why": "fabric fades in pairs"
    }
   ],
   "note": "Check for deployed seat airbags and bent rails from a crash; disconnect the battery before unplugging seat airbag wiring."
  },
  {
   "id": "int-door-panel",
   "category": "Interior",
   "match": [
    "door panel",
    "door card",
    "door trim"
   ],
   "grab": [
    {
     "part": "Panel clips and screws",
     "why": "clips break every time a panel comes off"
    },
    {
     "part": "Window / lock switches in the panel",
     "why": "switches fail and are trim-specific"
    },
    {
     "part": "Inner door handle and bezel",
     "why": "handles crack at the pivot"
    },
    {
     "part": "Speaker behind the panel",
     "why": "already exposed; cones rot with age"
    },
    {
     "part": "Moisture barrier / vapor sheet",
     "why": "torn barriers let water into the cabin"
    }
   ]
  },
  {
   "id": "int-dashboard",
   "category": "Interior",
   "match": [
    "dashboard",
    "dash panel",
    "dash pad"
   ],
   "grab": [
    {
     "part": "Instrument cluster",
     "why": "it comes out with the dash work"
    },
    {
     "part": "Dash vents and trim pieces",
     "why": "vents break and are model-specific"
    },
    {
     "part": "Glove box and its latch / hinges",
     "why": "latches snap and doors sag"
    },
    {
     "part": "HVAC controls / radio bezel",
     "why": "trim surrounds are color-specific"
    },
    {
     "part": "Dash mounting bolts and clips",
     "why": "mixed hardware that stops rattles"
    }
   ],
   "note": "Check for a deployed passenger airbag or cracked airbag cover — that dash is done. Disconnect the battery before dash wiring."
  },
  {
   "id": "body-door-hardware",
   "category": "Body",
   "match": [
    "door handle",
    "door hinge",
    "door latch",
    "door check",
    "trunk latch",
    "hood latch",
    "tailgate handle"
   ],
   "grab": [
    {
     "part": "Lock cylinder and key if in the handle",
     "why": "a handle with its key keeps one-key convenience"
    },
    {
     "part": "Latch rods and plastic clips",
     "why": "clips snap and rods bend"
    },
    {
     "part": "Mounting bolts / nuts",
     "why": "small hardware inside the door shell"
    },
    {
     "part": "Door check strap",
     "why": "checks wear and let doors swing into fenders"
    },
    {
     "part": "Handle gasket / seal",
     "why": "old seals leak water into the door"
    }
   ]
  },
  {
   "id": "body-mirror",
   "category": "Body",
   "match": [
    "side mirror",
    "door mirror",
    "wing mirror",
    "mirror assembly"
   ],
   "grab": [
    {
     "part": "Mirror glass",
     "why": "glass cracks and pops off its backing"
    },
    {
     "part": "Mirror cap / housing in your color",
     "why": "painted caps save a paint job"
    },
    {
     "part": "Mounting nuts / bolts and foam seal",
     "why": "seals stop wind noise and water leaks"
    },
    {
     "part": "Mirror switch if power",
     "why": "switches fail as often as motors"
    },
    {
     "part": "Wiring pigtail in the door",
     "why": "connector pins corrode"
    }
   ]
  },
  {
   "id": "body-glass",
   "category": "Body",
   "match": [
    "windshield",
    "windscreen",
    "door glass",
    "window glass",
    "rear glass",
    "quarter glass",
    "back glass",
    "side glass"
   ],
   "grab": [
    {
     "part": "Window regulator / motor for that glass",
     "why": "already exposed with the glass out"
    },
    {
     "part": "Weatherstrip / window channel seals",
     "why": "hard seals scratch glass and leak"
    },
    {
     "part": "Glass mounting clips / brackets",
     "why": "clips break and are glass-specific"
    },
    {
     "part": "Trim / molding around the glass",
     "why": "moldings bend and clips snap on removal"
    }
   ],
   "note": "Wear gloves and eye protection; tempered glass shatters into the door. Check for chips, scratches, and delamination before paying."
  },
  {
   "id": "body-lights",
   "category": "Body",
   "match": [
    "headlight assembly",
    "tail light assembly",
    "taillight assembly",
    "lamp assembly",
    "side marker",
    "grille",
    "grill"
   ],
   "grab": [
    {
     "part": "Bulb sockets and wiring pigtails",
     "why": "sockets melt and corrode"
    },
    {
     "part": "Mounting screws, clips, and brackets",
     "why": "tabs break; hardware is model-specific"
    },
    {
     "part": "Matching lamp / trim on the other side",
     "why": "lenses and chrome fade in pairs"
    },
    {
     "part": "Grille clips and emblem",
     "why": "clips snap and emblems get pried off"
    }
   ],
   "note": "Check all mounting tabs — a lamp with broken tabs will never sit right."
  },
  {
   "id": "body-hood",
   "category": "Body",
   "match": [
    "hood",
    "bonnet"
   ],
   "grab": [
    {
     "part": "Hood hinges and hinge bolts",
     "why": "hinges bend in front hits"
    },
    {
     "part": "Hood latch and safety catch",
     "why": "latches rust and stick"
    },
    {
     "part": "Hood struts / prop rod and clip",
     "why": "struts go weak; prop clips break"
    },
    {
     "part": "Washer nozzles and hose",
     "why": "nozzles clog and hose bakes hard"
    },
    {
     "part": "Hood insulation pad and clips",
     "why": "pads tear and clips are single-use"
    }
   ],
   "note": "Check the underside frame for rust and prior repair; support the hood so it cannot fall while unbolting hinges."
  },
  {
   "id": "body-fender",
   "category": "Body",
   "match": [
    "fender",
    "front wing",
    "quarter panel"
   ],
   "grab": [
    {
     "part": "Fender mounting bolts and clips",
     "why": "bolts rust and clips break"
    },
    {
     "part": "Inner fender liner / splash shield",
     "why": "liners tear and let salt into the structure"
    },
    {
     "part": "Side marker light and pigtail",
     "why": "it mounts in the fender"
    },
    {
     "part": "Mud flap / trim molding",
     "why": "trim is color- and model-specific"
    }
   ],
   "note": "Check the lower rear edge and wheel arch lip for rust-through — that is where fenders die first."
  },
  {
   "id": "body-bumper",
   "category": "Body",
   "match": [
    "bumper"
   ],
   "grab": [
    {
     "part": "Bumper reinforcement bar / crash bar",
     "why": "bars rust and bend behind the cover"
    },
    {
     "part": "Foam absorber",
     "why": "foam crumbles and is cover-specific"
    },
    {
     "part": "Mounting brackets and clips",
     "why": "brackets bend; clips are single-use"
    },
    {
     "part": "Fog lights / trim inserts in the cover",
     "why": "inserts pop out and get lost"
    },
    {
     "part": "Parking sensors and harness if fitted",
     "why": "sensors are color-matched and pricey"
    }
   ],
   "note": "Check cover tabs and mounting ears — torn tabs mean it will never line up."
  },
  {
   "id": "body-trunk-tailgate",
   "category": "Body",
   "match": [
    "trunk lid",
    "tailgate",
    "hatch",
    "liftgate",
    "boot lid"
   ],
   "grab": [
    {
     "part": "Hinges and hinge bolts",
     "why": "hinges bend and bolts are model-specific"
    },
    {
     "part": "Latch and striker hardware",
     "why": "latches wear and strikers groove"
    },
    {
     "part": "Lift struts / gas springs",
     "why": "weak struts drop hatches on heads"
    },
    {
     "part": "Wiring harness into the lid / hatch",
     "why": "wires break at the hinge flex point"
    },
    {
     "part": "Spoiler / trim / emblems",
     "why": "trim is color-specific and clips break"
    }
   ],
   "note": "Prop the lid or hatch securely before removing struts or hinges — they are heavier than they look."
  },
  {
   "id": "body-door",
   "category": "Body",
   "match": [
    "door shell",
    "front door",
    "rear door",
    "door"
   ],
   "grab": [
    {
     "part": "Door hinges and check strap",
     "why": "hinge pins wear and doors sag"
    },
    {
     "part": "Window regulator, motor, and glass",
     "why": "a complete door saves swapping guts"
    },
    {
     "part": "Lock actuator, latch, and handles",
     "why": "already inside the shell"
    },
    {
     "part": "Door wiring harness",
     "why": "harness must match your options"
    },
    {
     "part": "Weatherstrip seals",
     "why": "seals tear and are door-specific"
    },
    {
     "part": "Mirror on that door",
     "why": "color-matched and already mounted"
    }
   ],
   "note": "Check the bottom seam for rust-through and confirm wiring/options match your car before hauling a whole door home."
  }
 ],
 "categoryFallback": {
  "Engine": {
   "grab": [
    {
     "part": "Mounting bolts, brackets, and spacers for that part",
     "why": "hardware is model-specific and stops the job if missing"
    },
    {
     "part": "Wiring connector pigtail",
     "why": "locks get brittle from engine heat"
    },
    {
     "part": "Hoses / lines that connect to it",
     "why": "ends split where they clamp on"
    },
    {
     "part": "Heat shields around it",
     "why": "shields rot off and cook nearby parts"
    }
   ],
   "note": "Disconnect the battery before electrical work and let a hot engine cool before opening fuel or coolant connections."
  },
  "Transmission": {
   "grab": [
    {
     "part": "Mounting bolts, dowels, and brackets",
     "why": "mixed-length hardware is hard to match later"
    },
    {
     "part": "Wiring pigtails and sensors on the case",
     "why": "connectors corrode and sensors break off"
    },
    {
     "part": "Mount / crossmember hardware",
     "why": "rubber mounts tear with age"
    },
    {
     "part": "Seals where shafts pass through",
     "why": "disturbed seals usually start leaking"
    }
   ],
   "note": "Support the transmission securely, catch the fluid, and check it for burnt smell or metal before trusting the part."
  },
  "Brake": {
   "grab": [
    {
     "part": "Mounting bolts and clips for that corner",
     "why": "brake hardware seizes and rounds off"
    },
    {
     "part": "Brake hose and banjo bolt",
     "why": "already disconnected at that corner"
    },
    {
     "part": "Dust shield / backing plate",
     "why": "thin steel rusts through and rattles"
    },
    {
     "part": "ABS / wheel speed sensor wiring",
     "why": "harnesses chafe where they flex"
    }
   ],
   "note": "Inspect seals, boots, and rubber before reuse; renew wear items new where sensible and bleed the system after any hydraulic work."
  },
  "Suspension": {
   "grab": [
    {
     "part": "Mounting bolts, nuts, and eccentric washers",
     "why": "alignment hardware seizes in bushing sleeves"
    },
    {
     "part": "The matching part on the other side",
     "why": "suspension wears in pairs"
    },
    {
     "part": "Bushings, boots, and dust covers",
     "why": "rubber perishes before metal wears"
    },
    {
     "part": "Sway bar link on that corner",
     "why": "links clunk and are already within reach"
    }
   ],
   "note": "Support the car on stands on solid ground, never just a jack, and plan on an alignment after suspension work."
  },
  "Electrical": {
   "grab": [
    {
     "part": "Wiring connector pigtail",
     "why": "half of electrical faults are really connector faults"
    },
    {
     "part": "Mounting bracket, screws, and clips",
     "why": "small hardware is model-specific"
    },
    {
     "part": "Matching relay / fuse from the fuse box",
     "why": "cheap spares that match your car"
    },
    {
     "part": "Ground strap / ground bolt nearby",
     "why": "bad grounds mimic module failures"
    }
   ],
   "note": "Disconnect the battery before unplugging modules or anything near airbag wiring (yellow connectors)."
  },
  "Cooling": {
   "grab": [
    {
     "part": "Hoses and clamps that connect to it",
     "why": "hose ends swell and split at clamps"
    },
    {
     "part": "Mounting brackets and rubber isolators",
     "why": "rubbers perish and brackets rust"
    },
    {
     "part": "Coolant temp sensor / fan switch nearby",
     "why": "sensors age with the system"
    },
    {
     "part": "Cap / reservoir hardware",
     "why": "caps lose pressure rating with age"
    }
   ],
   "note": "Never open a hot cooling system, and refrigerant must be recovered with proper equipment, not vented."
  },
  "Wheels": {
   "grab": [
    {
     "part": "Lug nuts / bolts for that wheel",
     "why": "seat type and length vary by wheel"
    },
    {
     "part": "Center cap",
     "why": "caps are wheel-specific and always missing"
    },
    {
     "part": "TPMS sensor if fitted",
     "why": "already mounted in the wheel"
    },
    {
     "part": "Matching wheel off the same car",
     "why": "a set matches in finish and offset"
    }
   ],
   "note": "Confirm bolt pattern, offset, center bore, and lug seat type match your car before paying."
  },
  "Interior": {
   "grab": [
    {
     "part": "Trim clips and screws",
     "why": "clips break on every trim removal"
    },
    {
     "part": "Switches / controls in that trim piece",
     "why": "switches fail and are trim-specific"
    },
    {
     "part": "Wiring pigtails behind it",
     "why": "connector locks get brittle"
    },
    {
     "part": "Matching trim from the other side",
     "why": "colors fade in pairs"
    }
   ],
   "note": "Disconnect the battery before unplugging airbag or seat-belt pretensioner wiring, and never reuse deployed or crash-damaged safety parts."
  },
  "Body": {
   "grab": [
    {
     "part": "Mounting bolts, clips, and brackets",
     "why": "clips are single-use and brackets bend"
    },
    {
     "part": "Trim, moldings, and emblems on that panel",
     "why": "trim is color- and model-specific"
    },
    {
     "part": "Weatherstrip / seals",
     "why": "old seals tear and leak"
    },
    {
     "part": "Lights / wiring that mount in the panel",
     "why": "sockets corrode and pigtails repair them"
    }
   ],
   "note": "Check mounting tabs and lower seams for rust-through or torn plastic before paying panel money."
  },
  "Exhaust": {
   "grab": [
    {
     "part": "Flange bolts, spring bolts, and clamps",
     "why": "exhaust hardware rusts to nothing"
    },
    {
     "part": "Rubber hangers and isolators",
     "why": "hangers tear and drop the system"
    },
    {
     "part": "Heat shields",
     "why": "shields protect floor, lines, and tank"
    },
    {
     "part": "O2 sensor in that section",
     "why": "easier to remove on the bench"
    }
   ],
   "note": "Let it cool fully first, and check pipes for thin, flaky rust that looks solid from outside."
  },
  "Lighting": {
   "grab": [
    {
     "part": "Bulbs / LED modules from the same lamp",
     "why": "spares matched to the housing, and the old ones are often why the lamp was pulled"
    },
    {
     "part": "Socket and wiring pigtail with connector",
     "why": "heat-brittled sockets and corroded pins cause repeat failures"
    },
    {
     "part": "Mounting clips, screws and adjusters",
     "why": "small hardware breaks on removal and is hard to source alone"
    },
    {
     "part": "Ballast/igniter or LED driver where fitted, plus rear caps and seals",
     "why": "the electronics and seals decide whether the lamp stays dry and lit"
    }
   ],
   "note": "Disconnect the battery first — HID igniters use very high voltage. Do not touch halogen/HID bulb glass with bare hands, keep rear caps and seals with the lamp, and check aim after fitting."
  },
  "Audio": {
   "grab": [
    {
     "part": "Wiring connector pigtail",
     "why": "lets you bench-test the unit and repair a damaged plug in your car"
    },
    {
     "part": "Mounting brackets, cage and screws",
     "why": "model-specific hardware is often missing from used units"
    },
    {
     "part": "Speaker adapter rings/spacers and trim clips",
     "why": "factory speakers rarely match aftermarket mounting holes, and clips break"
    },
    {
     "part": "Antenna adapter and amplifier fuse/relay where fitted",
     "why": "small parts that stop a finished install working"
    }
   ],
   "note": "Disconnect the battery before unplugging anything. Many factory head units and amps need an anti-theft code, coding or component protection in the new car — get the code/VIN details from the donor if you can."
  }
 }
};
