/* Interchange Garage — Spanish phase 1 (UI chrome, menus, picker, disclaimer,
   category + part-name dictionary). Entry notes stay in English and are
   labelled as such; only the labels around them translate.
   Preference: localStorage "ig.lang" ("en"|"es"), ?lang=es|en overrides and
   saves. First visit with a Spanish browser language starts in Spanish. */
(function () {
  "use strict";
  var KEY = "ig.lang";
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var q = null;
  try { q = new URLSearchParams(location.search).get("lang"); } catch (e) {}
  var lang = (q === "es" || q === "en") ? q : saved();
  if (q === "es" || q === "en") save(q);
  if (lang !== "es" && lang !== "en") {
    lang = /^es\b/i.test(navigator.language || "") ? "es" : "en";
  }

  /* ---------- exact strings (UI chrome, menus, picker, disclaimer) ---------- */
  var EXACT = {
    /* header / drawer */
    "Skip to content": "Saltar al contenido",
    "Bolt-on parts finder": "Buscador de piezas intercambiables",
    "☕ Chip in": "☕ Colaborar",
    "Menu": "Menú",
    "Find parts": "Buscar piezas",
    "Explore": "Explorar",
    "Your yard": "Tu taller",
    "Help": "Ayuda",
    "Parts Finder": "Buscador de piezas",
    "Pick your car, pick the part": "Elige tu coche, elige la pieza",
    "Reverse Lookup": "Búsqueda inversa",
    "I have the part — what does it fit?": "Tengo la pieza — ¿en qué coches encaja?",
    "Decode a VIN": "Decodificar un VIN",
    "Not saved, not sent anywhere": "No se guarda ni se envía a ningún sitio",
    "Cars A–Z": "Coches A–Z",
    "Parts pages by make and model": "Páginas de piezas por marca y modelo",
    "Bulb Lookup": "Buscador de bombillas",
    "Headlight and lamp bulb sockets by car": "Casquillos de faros y luces por coche",
    "Fluids & Lug Torque": "Fluidos y par de apriete de ruedas",
    "Fluids & lug torque": "Fluidos y par de apriete de ruedas",
    "Oil, coolant, trans fluid — 78 cars so far": "Aceite, refrigerante, líquido de transmisión — 78 coches por ahora",
    "Engine Swaps": "Cambios de motor",
    "Engine swaps": "Cambios de motor",
    "Swap section — never bolt-on": "Sección de cambios — nunca es montaje directo",
    "Junkyards Near You": "Desguaces cerca de ti",
    "Junkyards near you": "Desguaces cerca de ti",
    "967 yards — ZIP not saved, not stored": "967 desguaces — el código postal no se guarda",
    "Motorcycles": "Motocicletas",
    "403 bikes · 767 entries · bolt-on only": "403 motos · 767 registros · solo montaje directo",
    "Classics 1955–1969": "Clásicos 1955–1969",
    "Tri-Five, Mustang, Camaro, Beetle & more": "Tri-Five, Mustang, Camaro, Beetle y más",
    "Browse Categories": "Explorar categorías",
    "Browse categories": "Explorar categorías",
    "Brakes, wheels, suspension & more": "Frenos, ruedas, suspensión y más",
    "Junkyard Favorites": "Favoritos del desguace",
    "The donor picks everyone hunts": "Las piezas donantes que todos buscan",
    "Site Roadmap": "Hoja de ruta del sitio",
    "Site roadmap": "Hoja de ruta del sitio",
    "What’s done and what’s coming": "Lo que está hecho y lo que viene",
    "My Garage": "Mi garaje",
    "Your cars, kept on this device": "Tus coches, guardados en este dispositivo",
    "Pull list": "Lista de recogida",
    "What to grab at the yard": "Qué recoger en el desguace",
    "Submit a Fit": "Enviar una compatibilidad",
    "Bolted it on? Checked before it shows": "¿Lo montaste? Se revisa antes de publicarse",
    "Report a problem": "Informar de un problema",
    "Wrong info or a broken page": "Información incorrecta o una página rota",
    "Disclaimer": "Aviso legal",
    "Use at your own risk": "Úsalo bajo tu propia responsabilidad",
    "Open menu": "Abrir menú",
    "Close menu": "Cerrar menú",
    "Go to the parts finder": "Ir al buscador de piezas",
    "Interchange Garage — home": "Interchange Garage — inicio",
    "Site menu": "Menú del sitio",
    "Site": "Sitio",
    /* disclaimer gate + strip + page (safety text, translated in full) */
    "Before you use this site": "Antes de usar este sitio",
    "DISCLAIMER — USE AT YOUR OWN RISK": "AVISO LEGAL — ÚSALO BAJO TU PROPIA RESPONSABILIDAD",
    "I agree": "Acepto",
    "Open the disclaimer page": "Abrir la página del aviso legal",
    "⚠️ Use at your own risk — tap to read the disclaimer": "⚠️ Úsalo bajo tu propia responsabilidad — toca para leer el aviso legal",
    "Read the full disclaimer.": "Leer el aviso legal completo.",
    "Use at your own risk. Parts listed here bolt on based on public specs, but that does not mean they are safe on your car. Parts come from different makes, models and years, and condition, wear and trim differences vary. Always check the fit yourself — by VIN, part number and measurements — and have a qualified mechanic check it if you are not sure. We are not responsible for any damage, injury or loss from using these parts or this information. No warranty that the information here is accurate or complete. Brakes, steering and suspension are safety-critical — double-check those extra carefully, and if in doubt, do not fit the part.":
      "Úsalo bajo tu propia responsabilidad. Las piezas listadas aquí se montan directamente según especificaciones públicas, pero eso no significa que sean seguras en tu coche. Las piezas vienen de marcas, modelos y años distintos, y el estado, el desgaste y las diferencias de versión varían. Comprueba siempre tú mismo que encaja — por el VIN, el número de pieza y las medidas — y haz que un mecánico cualificado lo revise si no estás seguro. No somos responsables de ningún daño, lesión o pérdida por usar estas piezas o esta información. No hay garantía de que la información aquí sea exacta o completa. Los frenos, la dirección y la suspensión son críticos para la seguridad — revísalos con especial cuidado y, si tienes alguna duda, no montes la pieza.",
    "Interchange Garage lists parts that bolt on directly based on public factory specs, parts catalogues and owner sources. A part being listed as a direct bolt-on fit does not guarantee it will fit your exact car, be in safe or usable condition, or perform safely. Donor parts come from different makes, models, years and trims, and can differ in condition, wear, recalls, options and small variations not shown in published specs.":
      "Interchange Garage lista piezas que se montan directamente según especificaciones públicas de fábrica, catálogos de piezas y fuentes de propietarios. Que una pieza aparezca como montaje directo no garantiza que encaje en tu coche exacto, que esté en un estado seguro o utilizable, ni que funcione con seguridad. Las piezas donantes vienen de marcas, modelos, años y versiones distintos, y pueden diferir en estado, desgaste, llamadas a revisión, opciones y pequeñas variaciones que no aparecen en las especificaciones publicadas.",
    "Interchange Garage Parts Finder lists parts that bolt on directly based on public factory specs, parts catalogs and owner sources. A part being listed as a direct bolt-on fit does not guarantee it will fit your exact car, be in safe or usable condition, or perform safely. Donor parts come from different makes, models, years and trims, and can differ in condition, wear, recalls, options and small variations not shown in published specs.":
      "El buscador de piezas de Interchange Garage lista piezas que se montan directamente según especificaciones públicas de fábrica, catálogos de piezas y fuentes de propietarios. Que una pieza aparezca como montaje directo no garantiza que encaje en tu coche exacto, que esté en un estado seguro o utilizable, ni que funcione con seguridad. Las piezas donantes vienen de marcas, modelos, años y versiones distintos, y pueden diferir en estado, desgaste, llamadas a revisión, opciones y pequeñas variaciones que no aparecen en las especificaciones publicadas.",
    "Always verify fitment yourself before buying or fitting a part — check the VIN, the OEM part number and the measurements — and have the work done or checked by a qualified mechanic if you are not sure.":
      "Verifica siempre tú mismo la compatibilidad antes de comprar o montar una pieza — comprueba el VIN, el número de pieza OEM y las medidas — y haz que un mecánico cualificado haga o revise el trabajo si no estás seguro.",
    "No guarantee the information here is accurate or complete — treat every listing as a starting point and verify it yourself. Brakes, steering and suspension are safety-critical: double-check those extra carefully, and if in doubt, do not fit the part.":
      "No hay garantía de que la información aquí sea exacta o completa — trata cada registro como un punto de partida y verifícalo tú mismo. Los frenos, la dirección y la suspensión son críticos para la seguridad: revísalos con especial cuidado y, si tienes alguna duda, no montes la pieza.",
    "Torque specs on this site are a guide only — confirm them against the factory service manual for your exact car. All make and model names and logos are trademarks of their owners; this site is not affiliated with or endorsed by any car maker.":
      "Los pares de apriete de este sitio son solo una guía — confírmalos en el manual de servicio de fábrica de tu coche exacto. Todos los nombres y logotipos de marcas y modelos son marcas registradas de sus propietarios; este sitio no está afiliado a ningún fabricante de coches ni cuenta con su respaldo.",
    "The site and its owner provide this information as-is, with no warranty of any kind, and are not liable for any damage, injury, death or loss arising from the use of this site, its information, or any part found through it. By using this site you accept these terms.":
      "El sitio y su propietario proporcionan esta información tal cual, sin garantía de ningún tipo, y no son responsables de ningún daño, lesión, muerte o pérdida que surja del uso de este sitio, de su información o de cualquier pieza encontrada a través de él. Al usar este sitio aceptas estas condiciones.",
    "No promises on the information itself: we work hard to check our sources and get this right, but there is no warranty that anything on this site is accurate, complete, or up to date. Specs change, trims differ, and mistakes happen. Treat every listing as a starting point to verify yourself, not as a guarantee.":
      "Sin promesas sobre la información en sí: trabajamos duro para comprobar nuestras fuentes y hacerlo bien, pero no hay garantía de que nada en este sitio sea exacto, completo o esté actualizado. Las especificaciones cambian, las versiones difieren y los errores ocurren. Trata cada registro como un punto de partida que debes verificar tú mismo, no como una garantía.",
    "Brakes, steering and suspension are safety-critical — if those are wrong, somebody can get hurt or killed. For parts like those, double-check everything extra carefully: part numbers, measurements, and the condition of the donor part. If there is any doubt at all, do not fit it, and have a qualified mechanic check the work before the vehicle goes back on the road.":
      "Los frenos, la dirección y la suspensión son críticos para la seguridad — si algo de eso está mal, alguien puede resultar herido o morir. En piezas como esas, revísalo todo con especial cuidado: números de pieza, medidas y el estado de la pieza donante. Si tienes la más mínima duda, no la montes y haz que un mecánico cualificado revise el trabajo antes de que el vehículo vuelva a la carretera.",
    "Torque specs and pull-guide steps on this site are a guide only. Always confirm torque specs and procedures against the factory service manual for your exact vehicle before you tighten anything down.":
      "Los pares de apriete y los pasos de las guías de extracción de este sitio son solo una guía. Confirma siempre los pares de apriete y los procedimientos en el manual de servicio de fábrica de tu vehículo exacto antes de apretar nada.",
    "All make and model names, logos, and part numbers are trademarks of their owners. Interchange Garage is not affiliated with, sponsored by, or endorsed by any car maker or parts brand — those names are used only to tell you what a part fits.":
      "Todos los nombres y logotipos de marcas y modelos, y los números de pieza, son marcas registradas de sus propietarios. Interchange Garage no está afiliado a ningún fabricante de coches o marca de piezas, ni patrocinado ni respaldado por ellos — esos nombres se usan solo para decirte en qué encaja una pieza.",
    "Back to the finder": "Volver al buscador",
    "Parts Finder / Disclaimer": "Buscador de piezas / Aviso legal",
    /* badges / verdicts (safety labels) */
    "✓ Verified bolt-on": "✓ Montaje directo verificado",
    "Verified bolt-on": "Montaje directo verificado",
    "CHECK FIRST": "COMPRUEBA ANTES",
    "Check first": "Comprueba antes",
    "Swap — not bolt-on": "Cambio — no es montaje directo",
    "Check first — what to compare:": "Comprueba antes — qué comparar:",
    "full notes": "notas completas",
    "Sources:": "Fuentes:",
    "Sources not recorded on this entry — verify by VIN or OEM part number.":
      "Fuentes no registradas en este registro — verifica por el VIN o el número de pieza OEM.",
    "Sources not recorded on this entry — treat the badge as the claim and verify by VIN or OEM part number.":
      "Fuentes no registradas en este registro — trata la etiqueta como la afirmación y verifica por el VIN o el número de pieza OEM.",
    "Fitment sources not recorded separately on this entry — the sources recorded here are pull-guide (removal) sources, not fitment evidence. See the notes for this part and verify by VIN or OEM part number.":
      "Las fuentes de compatibilidad no están registradas por separado en este registro — las fuentes registradas aquí son de la guía de extracción (desmontaje), no una prueba de compatibilidad. Consulta las notas de esta pieza y verifica por el VIN o el número de pieza OEM.",
    "donor": "donante",
    "donors": "donantes",
    /* categories */
    "Engine": "Motor",
    "Transmission": "Transmisión",
    "Brake": "Frenos",
    "Brakes": "Frenos",
    "Suspension": "Suspensión",
    "Wheels": "Ruedas",
    "Cooling": "Refrigeración",
    "Electrical": "Electricidad",
    "Lighting": "Iluminación",
    "Audio": "Audio",
    "Body": "Carrocería",
    "Interior": "Interior",
    "Exhaust": "Escape",
    "Lighting / Audio": "Iluminación / Audio",
    /* picker / finder */
    "Your car": "Tu coche",
    "The car you're working on —": "El coche en el que estás trabajando —",
    "not the donor.": "no el donante.",
    "Make": "Marca",
    "Model": "Modelo",
    "Years / generation": "Años / generación",
    "Sub-model / body": "Submodelo / carrocería",
    "Trim": "Versión",
    "Pick your exact sub-model and trim. Parts are listed at generation level unless an entry says otherwise — trim-specific differences stay CHECK FIRST, so compare the spec on the card.":
      "Elige tu submodelo y versión exactos. Las piezas se listan por generación salvo que un registro diga otra cosa — las diferencias según la versión quedan como COMPRUEBA ANTES, así que compara la especificación de la tarjeta.",
    "Spec plate —": "Placa de especificaciones —",
    "Check before you buy": "Comprueba antes de comprar",
    "Save to my Garage": "Guardar en mi garaje",
    "The part you need": "La pieza que necesitas",
    "Search, or open a system": "Busca, o abre un sistema",
    "and tap the part.": "y toca la pieza.",
    "What fits": "Qué encaja",
    "Verified = 2+ independent sources.": "Verificado = 2 o más fuentes independientes.",
    "CHECK FIRST = compare the spec on the card.": "COMPRUEBA ANTES = compara la especificación de la tarjeta.",
    "Still check trim and VIN.": "Comprueba igualmente la versión y el VIN.",
    "Verified bolt-ons only": "Solo montajes directos verificados",
    "Swaps & conversions — not bolt-on": "Cambios y conversiones — no es montaje directo",
    "These do not bolt straight on. They are listed so you know the difference.":
      "Esto no se monta directamente. Se lista para que conozcas la diferencia.",
    "Part number results": "Resultados por número de pieza",
    "Clear": "Borrar",
    "Search": "Buscar",
    "Popular pulls:": "Extracciones populares:",
    "Find parts for my car": "Buscar piezas para mi coche",
    "Reverse lookup — I have the part": "Búsqueda inversa — tengo la pieza",
    "Reverse lookup": "Búsqueda inversa",
    "Search the yard list…": "Busca en la lista del desguace…",
    "How to search": "Cómo buscar",
    "Search by car, chassis code, part code or part number": "Busca por coche, código de chasis, código de pieza o número de pieza",
    "Filter makes": "Filtrar marcas",
    "Search parts for this car — try “alternator” or “brake pads”…": "Buscar piezas para este coche — prueba «alternador» o «pastillas de freno»…",
    "Search part types — try “brake pads” or “alternator”…": "Buscar tipos de pieza — prueba «pastillas de freno» o «alternador»…",
    "Filter makes — try “Ford” or “Toyota”…": "Filtrar marcas — prueba «Ford» o «Toyota»…",
    "Try \"1999 Civic Si brakes\", a part code, or a part number like \"33980\".": "Prueba «1999 Civic Si frenos», un código de pieza o un número de pieza como «33980».",
    "Search parts for this car": "Buscar piezas para este coche",
    "Search part types": "Buscar tipos de pieza",
    "Part systems and parts": "Sistemas y piezas",
    "Parts lists by make": "Listas de piezas por marca",
    "Change make": "Cambiar de marca",
    "Close makes ▴": "Cerrar marcas ▴",
    "Coming soon": "Próximamente",
    "Not listed in the data": "No aparece en los datos",
    "Chassis code": "Código de chasis",
    "Engine codes": "Códigos de motor",
    "Gearbox codes": "Códigos de caja de cambios",
    "See what fits ↓": "Ver qué encaja ↓",
    "How to read a result": "Cómo leer un resultado",
    "Three labels — and the disclaimer still applies.": "Tres etiquetas — y el aviso legal sigue aplicando.",
    "Two sources agree — still check yours": "Dos fuentes coinciden — comprueba igualmente el tuyo",
    "Confirmed by two or more independent sources — parts catalogs, factory specs, owner forums. Same part, same mounting, same place on the car. Still check your trim and VIN before you buy.":
      "Confirmado por dos o más fuentes independientes — catálogos de piezas, especificaciones de fábrica, foros de propietarios. Misma pieza, mismo montaje, mismo lugar en el coche. Comprueba igualmente tu versión y tu VIN antes de comprar.",
    "Not proven yet — verify the spec": "Aún no está probado — verifica la especificación",
    "Looks right on paper but not fully proven. The card shows the spec to compare — rotor diameter, bolt pattern, bore — before you hand over cash.":
      "Parece correcto sobre el papel, pero no está totalmente probado. La tarjeta muestra la especificación que debes comparar — diámetro del disco, patrón de tornillos, diámetro central — antes de pagar.",
    "Different job entirely": "Un trabajo completamente distinto",
    "Engine swaps and conversions live in their own section with mounts, wiring and ECU notes. They never show up mixed into bolt-on results.":
      "Los cambios de motor y las conversiones viven en su propia sección, con notas sobre soportes, cableado y ECU. Nunca aparecen mezclados en los resultados de montaje directo.",
    "Open the engine swaps section →": "Abrir la sección de cambios de motor →",
    "Read this before you buy.": "Lee esto antes de comprar.",
    "Factory fitment and donor lists are a starting point, not a guarantee. Generation, market, trim and mid-year changes break “fits” claims — a US Accord is not a Euro/JDM Accord, and a 5×120 wheel never bolts onto a 5×114.3 car. Most entries are marked unverified: confirm by VIN or OEM part number. Conversions are never direct fits.":
      "La compatibilidad de fábrica y las listas de donantes son un punto de partida, no una garantía. La generación, el mercado, la versión y los cambios a mitad de año rompen las afirmaciones de que algo «encaja» — un Accord de EE. UU. no es un Accord europeo/JDM, y una rueda 5×120 nunca se monta en un coche 5×114.3. La mayoría de los registros están marcados como no verificados: confirma por el VIN o el número de pieza OEM. Las conversiones nunca son montaje directo.",
    "Factory fitment and donor lists are a starting point, not a guarantee. Generation, market, trim and mid-year changes break “fits” claims — a US Accord is not a Euro/JDM Accord, and a 5×120 wheel never bolts onto a 5×114.3 car. Anything not proven yet is marked CHECK FIRST: confirm by VIN or OEM part number. Conversions are never direct fits.":
      "La compatibilidad de fábrica y las listas de donantes son un punto de partida, no una garantía. La generación, el mercado, la versión y los cambios a mitad de año rompen las afirmaciones de que algo «encaja» — un Accord de EE. UU. no es un Accord europeo/JDM, y una rueda 5×120 nunca se monta en un coche 5×114.3. Todo lo que aún no está probado está marcado COMPRUEBA ANTES: confirma por el VIN o el número de pieza OEM. Las conversiones nunca son montaje directo.",
    "This finder needs JavaScript. The full parts lists are still readable:":
      "Este buscador necesita JavaScript. Las listas completas de piezas siguen siendo legibles:",
    /* VIN / photo / junkyard boxes */
    "Got a VIN? Decode it here": "¿Tienes un VIN? Decodifícalo aquí",
    "Vehicle identification number": "Número de identificación del vehículo",
    "17-character VIN": "VIN de 17 caracteres",
    "Decode": "Decodificar",
    "Decoded in your browser only. Your VIN is not saved and not sent anywhere — close the page and it is gone.":
      "Se decodifica solo en tu navegador. Tu VIN no se guarda ni se envía a ningún sitio — cierra la página y desaparece.",
    "Got the part in your hand? Read the number off a photo": "¿Tienes la pieza en la mano? Lee el número desde una foto",
    "Take a photo": "Hacer una foto",
    "Choose a photo": "Elegir una foto",
    "Got your donor car? Find a yard near you": "¿Ya tienes tu coche donante? Encuentra un desguace cerca de ti",
    "Junkyards near you →": "Desguaces cerca de ti →",
    /* pull guide labels */
    "Pull guide": "Guía de extracción",
    "Sockets:": "Vasos:",
    "SAE sockets:": "Vasos SAE:",
    "Tools:": "Herramientas:",
    "Time:": "Tiempo:",
    "Difficulty:": "Dificultad:",
    "Fastener": "Tornillo",
    "Part numbers:": "Números de pieza:",
    "(cross-reference numbers recorded for this part — compare before buying)":
      "(números de referencia cruzada registrados para esta pieza — compara antes de comprar)",
    /* homepage */
    "Home garage parts reference · goal: 1970 to now, coverage varies by make":
      "Referencia de piezas de garaje casero · objetivo: de 1970 a hoy, la cobertura varía según la marca",
    "Find the part.": "Encuentra la pieza.",
    "Pull it off another car.": "Sácala de otro coche.",
    "Pick your car, pick the part you need, and see which other cars carry a part that bolts on in the same place — bolt-on only, no cutting, no adapters. Verified means two or more independent sources agree; anything unproven stays CHECK FIRST.":
      "Elige tu coche, elige la pieza que necesitas y mira qué otros coches llevan una pieza que se monta en el mismo lugar — solo montaje directo, sin cortes ni adaptadores. Verificado significa que dos o más fuentes independientes coinciden; todo lo no probado queda como COMPRUEBA ANTES.",
    "Coverage varies by make — classics pilot starts 1955, depth from 1970, pure EVs excluded for now.":
      "La cobertura varía según la marca — el piloto de clásicos empieza en 1955, con profundidad desde 1970; los eléctricos puros están excluidos por ahora.",
    "Search by car, part, chassis code or part number": "Busca por coche, pieza, código de chasis o número de pieza",
    "FIND PARTS": "BUSCAR PIEZAS",
    "What is in the list": "Qué hay en la lista",
    "Cars": "Coches",
    "Car generations in the main list": "Generaciones de coches en la lista principal",
    "Parts entries": "Registros de piezas",
    "Verified, CHECK FIRST and swaps in the data": "Verificados, COMPRUEBA ANTES y cambios en los datos",
    "Verified": "Verificados",
    "Verified bolt-ons: two or more independent sources": "Montajes directos verificados: dos o más fuentes independientes",
    "Makes": "Marcas",
    "Makes with parts lists in the picker": "Marcas con listas de piezas en el selector",
    "From the donor board": "Del tablón de donantes",
    "Popular pulls": "Extracciones populares",
    "Tap a card to open it in the finder with the car and part already picked.":
      "Toca una tarjeta para abrirla en el buscador con el coche y la pieza ya elegidos.",
    "More in the garage": "Más en el garaje",
    "Everything else, in one place.": "Todo lo demás, en un solo lugar.",
    "I have the part — what does it fit?": "Tengo la pieza — ¿en qué coches encaja?",
    "Not saved, not sent anywhere": "No se guarda ni se envía a ningún sitio",
    "Bulb lookup": "Buscador de bombillas",
    "Fluids & lug torque": "Fluidos y par de apriete de ruedas",
    "Classics 1955–1969": "Clásicos 1955–1969",
    "Browse cars A–Z": "Explorar coches A–Z",
    "Every make and generation": "Cada marca y generación",
    "Three labels. The disclaimer still applies.": "Tres etiquetas. El aviso legal sigue aplicando.",
    "Two or more independent sources agree": "Dos o más fuentes independientes coinciden",
    "Same part, same mounting. Still check your trim and VIN.": "Misma pieza, mismo montaje. Comprueba igualmente tu versión y tu VIN.",
    "Not proven yet": "Aún no está probado",
    "Not fully proven. Compare the spec on the card before you buy.":
      "No está totalmente probado. Compara la especificación de la tarjeta antes de comprar.",
    "Different job": "Un trabajo distinto",
    "Needs mounts, wiring or fabrication. Kept separate, always.":
      "Necesita soportes, cableado o fabricación. Siempre por separado.",
    "Got a part to pull?": "¿Tienes una pieza que recoger?",
    "Find parts →": "Buscar piezas →",
    "Parts finder": "Buscador de piezas",
    "Roadmap": "Hoja de ruta",
    "Open the finder": "Abrir el buscador",
    "Site links": "Enlaces del sitio",
    /* generic chrome */
    "Home": "Inicio",
    "Back": "Atrás",
    "Next": "Siguiente",
    "Close": "Cerrar",
    "Open": "Abrir",
    "Save": "Guardar",
    "Saved": "Guardado",
    "Remove": "Eliminar",
    "Delete": "Eliminar",
    "Edit": "Editar",
    "Add": "Añadir",
    "Yes": "Sí",
    "No": "No",
    "All": "Todo",
    "None": "Ninguno",
    "Loading…": "Cargando…",
    "Show more": "Mostrar más",
    "Show less": "Mostrar menos",
    "See all": "Ver todo",
    "Year": "Año",
    "Years": "Años",
    "Generation": "Generación",
    "Part": "Pieza",
    "Parts": "Piezas",
    "Category": "Categoría",
    "Categories": "Categorías",
    "Language": "Idioma"
  };

  /* ---------- phrase dictionary (part names + UI fragments) ----------
     Longest match wins at runtime. Codes, makes, models, sizes and part
     numbers are left untouched. Warnings inside part names are translated. */
  var PHRASES = [
    ["front brake pads", "pastillas de freno delanteras"],
    ["rear brake pads", "pastillas de freno traseras"],
    ["front brake rotor", "disco de freno delantero"],
    ["rear brake rotor", "disco de freno trasero"],
    ["front brake disc", "disco de freno delantero"],
    ["rear brake disc", "disco de freno trasero"],
    ["front brake calipers", "pinzas de freno delanteras"],
    ["rear brake calipers", "pinzas de freno traseras"],
    ["front brake caliper", "pinza de freno delantera"],
    ["rear brake caliper", "pinza de freno trasera"],
    ["front brakes", "frenos delanteros"],
    ["rear brakes", "frenos traseros"],
    ["front struts", "amortiguadores delanteros"],
    ["rear struts", "amortiguadores traseros"],
    ["front shocks", "amortiguadores delanteros"],
    ["rear shocks", "amortiguadores traseros"],
    ["front springs", "muelles delanteros"],
    ["rear springs", "muelles traseros"],
    ["front suspension", "suspensión delantera"],
    ["rear suspension", "suspensión trasera"],
    ["front wheel bearing", "rodamiento de rueda delantera"],
    ["rear wheel bearing", "rodamiento de rueda trasera"],
    ["front hub", "buje delantero"],
    ["rear hub", "buje trasero"],
    ["vented", "ventilado"],
    ["solid", "sólido"],
    ["try", "prueba"],
    ["or", "o"],
    ["size varies by trim — measure yours first", "el tamaño varía según la versión — mide el tuyo primero"],
    ["size varies by trim - measure yours first", "el tamaño varía según la versión — mide el tuyo primero"],
    ["match caliper", "debe coincidir con la pinza"],
    ["check yours first", "comprueba el tuyo primero"],
    ["measure yours first", "mide el tuyo primero"],
    ["verify by VIN", "verifica por el VIN"],
    ["verify by vin", "verifica por el VIN"],
    ["match disc diameter", "debe coincidir el diámetro del disco"],
    ["match disc size", "debe coincidir el tamaño del disco"],
    ["carriers are separate, size-specific", "los soportes son aparte, según el tamaño"],
    ["size-specific", "según el tamaño"],
    ["discs on some trims, drums on others", "discos en algunas versiones, tambores en otras"],
    ["not bolt-on", "no es montaje directo"],
    ["bolt-on only", "solo montaje directo"],
    ["direct bolt-on", "montaje directo"],
    ["bolt-on", "montaje directo"],
    ["swap — not bolt-on", "cambio — no es montaje directo"],
    ["engine swap", "cambio de motor"],
    ["long block", "bloque largo"],
    ["short block", "bloque corto"],
    ["cylinder head", "culata"],
    ["head gasket", "junta de culata"],
    ["timing belt", "correa de distribución"],
    ["timing chain", "cadena de distribución"],
    ["water pump", "bomba de agua"],
    ["fuel pump", "bomba de combustible"],
    ["oil pump", "bomba de aceite"],
    ["power steering pump", "bomba de dirección asistida"],
    ["power steering", "dirección asistida"],
    ["steering rack", "cremallera de dirección"],
    ["steering column", "columna de dirección"],
    ["steering wheel", "volante"],
    ["tie rod end", "rótula de dirección"],
    ["tie rod", "barra de dirección"],
    ["control arm", "brazo de suspensión"],
    ["lower control arm", "brazo inferior de suspensión"],
    ["upper control arm", "brazo superior de suspensión"],
    ["ball joint", "rótula de suspensión"],
    ["wheel bearing", "rodamiento de rueda"],
    ["wheel hub", "buje de rueda"],
    ["hub bearing", "rodamiento del buje"],
    ["centre bore", "diámetro central"],
    ["center bore", "diámetro central"],
    ["bolt pattern", "patrón de tornillos"],
    ["lug nuts", "tuercas de rueda"],
    ["lug nut", "tuerca de rueda"],
    ["wheel nuts", "tuercas de rueda"],
    ["wheel studs", "espárragos de rueda"],
    ["alloy wheels", "llantas de aleación"],
    ["alloy wheel", "llanta de aleación"],
    ["steel wheels", "llantas de acero"],
    ["steel wheel", "llanta de acero"],
    ["spare wheel", "rueda de repuesto"],
    ["brake rotor", "disco de freno"],
    ["brake rotors", "discos de freno"],
    ["brake disc", "disco de freno"],
    ["brake discs", "discos de freno"],
    ["brake pads", "pastillas de freno"],
    ["brake pad", "pastilla de freno"],
    ["brake calipers", "pinzas de freno"],
    ["brake caliper", "pinza de freno"],
    ["caliper carriers", "soportes de pinza"],
    ["caliper carrier", "soporte de pinza"],
    ["brake drum", "tambor de freno"],
    ["brake drums", "tambores de freno"],
    ["brake master cylinder", "cilindro maestro de freno"],
    ["master cylinder", "cilindro maestro"],
    ["brake booster", "servofreno"],
    ["brake hose", "latiguillo de freno"],
    ["brake hoses", "latiguillos de freno"],
    ["parking brake", "freno de estacionamiento"],
    ["handbrake", "freno de mano"],
    ["wheel-speed sensor", "sensor de velocidad de rueda"],
    ["wheel speed sensor", "sensor de velocidad de rueda"],
    ["abs sensor", "sensor ABS"],
    ["shock absorber", "amortiguador"],
    ["shock absorbers", "amortiguadores"],
    ["coil spring", "muelle helicoidal"],
    ["coil springs", "muelles helicoidales"],
    ["leaf spring", "ballesta"],
    ["leaf springs", "ballestas"],
    ["strut mount", "soporte del amortiguador"],
    ["struts", "amortiguadores"],
    ["strut", "amortiguador"],
    ["shocks", "amortiguadores"],
    ["shock", "amortiguador"],
    ["springs", "muelles"],
    ["spring", "muelle"],
    ["sway bar", "barra estabilizadora"],
    ["anti-roll bar", "barra estabilizadora"],
    ["stabilizer bar", "barra estabilizadora"],
    ["subframe", "subchasis"],
    ["axle shaft", "palier"],
    ["drive shaft", "árbol de transmisión"],
    ["driveshaft", "árbol de transmisión"],
    ["cv axle", "palier"],
    ["cv joint", "junta homocinética"],
    ["differential", "diferencial"],
    ["transfer case", "caja de transferencia"],
    ["gearbox", "caja de cambios"],
    ["transmission", "transmisión"],
    ["transaxle", "transmisión"],
    ["automatic transmission", "transmisión automática"],
    ["manual transmission", "transmisión manual"],
    ["clutch kit", "kit de embrague"],
    ["clutch", "embrague"],
    ["flywheel", "volante motor"],
    ["torque converter", "convertidor de par"],
    ["alternator", "alternador"],
    ["starter motor", "motor de arranque"],
    ["starter", "motor de arranque"],
    ["ignition coil", "bobina de encendido"],
    ["ignition coils", "bobinas de encendido"],
    ["spark plugs", "bujías"],
    ["spark plug", "bujía"],
    ["fuel injector", "inyector de combustible"],
    ["fuel injectors", "inyectores de combustible"],
    ["throttle body", "cuerpo de mariposa"],
    ["intake manifold", "colector de admisión"],
    ["exhaust manifold", "colector de escape"],
    ["turbocharger", "turbocompresor"],
    ["turbo", "turbo"],
    ["intercooler", "intercooler"],
    ["radiator fan", "ventilador del radiador"],
    ["cooling fan", "ventilador de refrigeración"],
    ["radiator", "radiador"],
    ["thermostat", "termostato"],
    ["heater core", "radiador de calefacción"],
    ["air conditioning compressor", "compresor de aire acondicionado"],
    ["a/c compressor", "compresor de aire acondicionado"],
    ["condenser", "condensador"],
    ["evaporator", "evaporador"],
    ["oil cooler", "enfriador de aceite"],
    ["transmission cooler", "enfriador de transmisión"],
    ["headlight", "faro delantero"],
    ["headlights", "faros delanteros"],
    ["tail light", "piloto trasero"],
    ["taillight", "piloto trasero"],
    ["tail lights", "pilotos traseros"],
    ["fog light", "faro antiniebla"],
    ["fog lights", "faros antiniebla"],
    ["turn signal", "intermitente"],
    ["side mirror", "retrovisor lateral"],
    ["door mirror", "retrovisor de puerta"],
    ["window regulator", "elevalunas"],
    ["window motor", "motor del elevalunas"],
    ["door handle", "manilla de puerta"],
    ["door lock", "cerradura de puerta"],
    ["front bumper", "parachoques delantero"],
    ["rear bumper", "parachoques trasero"],
    ["bumper", "parachoques"],
    ["front fender", "aleta delantera"],
    ["fender", "aleta"],
    ["hood", "capó"],
    ["bonnet", "capó"],
    ["trunk lid", "tapa del maletero"],
    ["tailgate", "portón trasero"],
    ["windshield", "parabrisas"],
    ["windscreen", "parabrisas"],
    ["wiper motor", "motor del limpiaparabrisas"],
    ["wiper blade", "escobilla limpiaparabrisas"],
    ["instrument cluster", "cuadro de instrumentos"],
    ["speedometer", "velocímetro"],
    ["seat belt", "cinturón de seguridad"],
    ["airbag", "airbag"],
    ["air bag", "airbag"],
    ["front seat", "asiento delantero"],
    ["rear seat", "asiento trasero"],
    ["center console", "consola central"],
    ["centre console", "consola central"],
    ["glove box", "guantera"],
    ["dashboard", "salpicadero"],
    ["door panel", "panel de puerta"],
    ["headliner", "techo interior"],
    ["carpet", "moqueta"],
    ["speaker", "altavoz"],
    ["speakers", "altavoces"],
    ["amplifier", "amplificador"],
    ["radio", "radio"],
    ["antenna", "antena"],
    ["battery", "batería"],
    ["wiring harness", "mazo de cables"],
    ["engine harness", "mazo de cables del motor"],
    ["ecu", "ECU"],
    ["oxygen sensor", "sensor de oxígeno"],
    ["o2 sensor", "sensor de oxígeno"],
    ["mass air flow sensor", "sensor de flujo de aire"],
    ["maf sensor", "sensor MAF"],
    ["crankshaft position sensor", "sensor de posición del cigüeñal"],
    ["camshaft position sensor", "sensor de posición del árbol de levas"],
    ["knock sensor", "sensor de detonación"],
    ["temperature sensor", "sensor de temperatura"],
    ["oil pressure sensor", "sensor de presión de aceite"],
    ["fuel tank", "depósito de combustible"],
    ["fuel filter", "filtro de combustible"],
    ["oil filter", "filtro de aceite"],
    ["air filter", "filtro de aire"],
    ["cabin filter", "filtro de habitáculo"],
    ["exhaust system", "sistema de escape"],
    ["muffler", "silenciador"],
    ["catalytic converter", "catalizador"],
    ["exhaust pipe", "tubo de escape"],
    ["downpipe", "tubo de bajada"],
    ["engine mount", "soporte del motor"],
    ["engine mounts", "soportes del motor"],
    ["transmission mount", "soporte de la transmisión"],
    ["motor mount", "soporte del motor"],
    ["crankshaft", "cigüeñal"],
    ["camshaft", "árbol de levas"],
    ["piston", "pistón"],
    ["pistons", "pistones"],
    ["connecting rod", "biela"],
    ["oil pan", "cárter de aceite"],
    ["valve cover", "tapa de válvulas"],
    ["intake", "admisión"],
    ["exhaust", "escape"],
    ["engine", "motor"],
    ["motors", "motores"],
    ["motor", "motor"],
    ["front", "delantero"],
    ["rear", "trasero"],
    ["left", "izquierdo"],
    ["right", "derecho"],
    ["driver side", "lado del conductor"],
    ["passenger side", "lado del pasajero"],
    ["upper", "superior"],
    ["lower", "inferior"],
    ["inner", "interior"],
    ["outer", "exterior"],
    ["assembly", "conjunto"],
    ["pair", "par"],
    ["set", "juego"],
    ["kit", "kit"],
    ["only", "solo"],
    ["with", "con"],
    ["without", "sin"],
    ["and", "y"],
    ["for", "para"],
    ["from", "de"],
    ["into", "en"],
    ["cars", "coches"],
    ["car", "coche"],
    ["vehicles", "vehículos"],
    ["vehicle", "vehículo"],
    ["makes", "marcas"],
    ["models", "modelos"],
    ["model", "modelo"],
    ["years", "años"],
    ["year", "año"],
    ["generation", "generación"],
    ["generations", "generaciones"],
    ["trim", "versión"],
    ["trims", "versiones"],
    ["parts entries", "registros de piezas"],
    ["verified bolt-ons", "montajes directos verificados"],
    ["verified", "verificado"],
    ["unverified", "no verificado"],
    ["check first", "comprueba antes"],
    ["donors shown for", "donantes mostrados para"],
    ["donor", "donante"],
    ["donors", "donantes"],
    ["shown", "mostrados"],
    ["hidden", "ocultos"],
    ["results", "resultados"],
    ["result", "resultado"],
    ["search", "buscar"],
    ["pick", "elige"],
    ["choose", "elige"],
    ["select", "selecciona"],
    ["open", "abrir"],
    ["close", "cerrar"],
    ["clear", "borrar"],
    ["back", "volver"],
    ["next", "siguiente"],
    ["save", "guardar"],
    ["saved", "guardado"],
    ["remove", "eliminar"],
    ["add", "añadir"],
    ["all", "todo"],
    ["none", "ninguno"],
    ["other", "otro"],
    ["others", "otros"],
    ["same", "mismo"],
    ["different", "distinto"],
    ["new", "nuevo"],
    ["used", "usado"],
    ["full list", "lista completa"],
    ["see the full list", "ver la lista completa"],
    ["part number", "número de pieza"],
    ["part numbers", "números de pieza"],
    ["part code", "código de pieza"],
    ["chassis code", "código de chasis"],
    ["notes", "notas"],
    ["note", "nota"],
    ["sources", "fuentes"],
    ["source", "fuente"],
    ["warning", "advertencia"],
    ["caution", "precaución"],
    ["danger", "peligro"],
    ["safety-critical", "crítico para la seguridad"],
    ["do not fit", "no lo montes"],
    ["before you buy", "antes de comprar"],
    ["before buying", "antes de comprar"],
    ["compare before buying", "compara antes de comprar"],
    ["measure", "mide"],
    ["diameter", "diámetro"],
    ["bore", "diámetro central"],
    ["offset", "desplazamiento"],
    ["wheel", "rueda"],
    ["wheels", "ruedas"],
    ["rim", "llanta"],
    ["rims", "llantas"],
    ["tyre", "neumático"],
    ["tire", "neumático"],
    ["hub", "buje"],
    ["hubs", "bujes"],
    ["bearing", "rodamiento"],
    ["bearings", "rodamientos"],
    ["rotor", "disco"],
    ["rotors", "discos"],
    ["disc", "disco"],
    ["discs", "discos"],
    ["pads", "pastillas"],
    ["caliper", "pinza"],
    ["calipers", "pinzas"],
    ["drum", "tambor"],
    ["drums", "tambores"],
    ["brake", "freno"],
    ["brakes", "frenos"],
    ["suspension", "suspensión"],
    ["steering", "dirección"],
    ["cooling", "refrigeración"],
    ["electrical", "electricidad"],
    ["lighting", "iluminación"],
    ["body", "carrocería"],
    ["interior", "interior"],
    ["bulb", "bombilla"],
    ["bulbs", "bombillas"],
    ["socket", "casquillo"],
    ["sockets", "casquillos"],
    ["fluids", "fluidos"],
    ["fluid", "fluido"],
    ["oil", "aceite"],
    ["coolant", "refrigerante"],
    ["lug torque", "par de apriete de ruedas"],
    ["torque", "par de apriete"],
    ["junkyards", "desguaces"],
    ["junkyard", "desguace"],
    ["motorcycles", "motocicletas"],
    ["motorcycle", "motocicleta"],
    ["bikes", "motos"],
    ["bike", "moto"],
    ["classics", "clásicos"],
    ["classic", "clásico"],
    ["roadmap", "hoja de ruta"],
    ["garage", "garaje"],
    ["finder", "buscador"],
    ["lookup", "búsqueda"],
    ["browse", "explorar"],
    ["categories", "categorías"],
    ["category", "categoría"],
    ["system", "sistema"],
    ["systems", "sistemas"],
    ["part", "pieza"],
    ["parts", "piezas"],
    ["fits", "encaja en"],
    ["fit", "encaje"],
    ["fitment", "compatibilidad"],
    ["compatible", "compatible"],
    ["applications", "aplicaciones"],
    ["application", "aplicación"],
    ["factory", "de fábrica"],
    ["standard", "estándar"],
    ["optional", "opcional"],
    ["early", "temprano"],
    ["late", "tardío"],
    ["base", "base"],
    ["sport", "deportivo"],
    ["diesel", "diésel"],
    ["petrol", "gasolina"],
    ["gasoline", "gasolina"],
    ["hybrid", "híbrido"],
    ["automatic", "automático"],
    ["manual", "manual"],
    ["speed", "velocidades"],
    ["cylinder", "cilindro"],
    ["cylinders", "cilindros"],
    ["door", "puerta"],
    ["doors", "puertas"],
    ["sedan", "berlina"],
    ["hatchback", "hatchback"],
    ["coupe", "cupé"],
    ["convertible", "descapotable"],
    ["wagon", "familiar"],
    ["truck", "camioneta"],
    ["trucks", "camionetas"],
    ["van", "furgoneta"],
    ["vans", "furgonetas"],
    ["north america", "Norteamérica"],
    ["south america", "Sudamérica"],
    ["europe", "Europa"],
    ["japan", "Japón"],
    ["korea", "Corea"],
    ["china", "China"],
    ["canada", "Canadá"],
    ["mexico", "México"],
    ["australia", "Australia"],
    ["generation", "generación"],
    ["gen", "gen."],
    ["match", "debe coincidir"],
    ["matches", "coincide"],
    ["varies", "varía"],
    ["size", "tamaño"],
    ["sizes", "tamaños"],
    ["type", "tipo"],
    ["types", "tipos"],
    ["code", "código"],
    ["codes", "códigos"],
    ["number", "número"],
    ["numbers", "números"],
    ["check", "comprueba"],
    ["first", "primero"],
    ["your", "tu"],
    ["yours", "el tuyo"],
    ["you", "tú"],
    ["this", "esto"],
    ["that", "eso"],
    ["these", "estos"],
    ["those", "esos"],
    ["here", "aquí"],
    ["there", "allí"],
    ["more", "más"],
    ["less", "menos"],
    ["most", "la mayoría"],
    ["some", "algunos"],
    ["any", "cualquiera"],
    ["each", "cada"],
    ["every", "cada"],
    ["still", "todavía"],
    ["already", "ya"],
    ["yet", "todavía"],
    ["now", "ahora"],
    ["today", "hoy"],
    ["free", "gratis"],
    ["built in a home garage", "hecho en un garaje casero"],
    ["chip in for the garage", "colabora con el garaje"],
    ["saved you a yard trip", "te ahorró un viaje al desguace"]
  ];

  /* ---------- engine ---------- */
  var NOTE_SEL = "#yardTip, .checknote, .swap > p, .pg-note, .tipmore p";
  var SKIP_SEL = "script, style, code, pre, textarea, .ig-lang, .ig-note-lang";
  var tracked = [];           /* {node, orig} text nodes we changed */
  var trackedAttrs = [];      /* {el, attr, orig} */
  var observer = null;
  var applying = false;

  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  var phraseRes = PHRASES.slice().sort(function (a, b) { return b[0].length - a[0].length; })
    .map(function (p) {
      var re;
      try { re = new RegExp("(?<![A-Za-z])" + escRe(p[0]) + "(?![A-Za-z])", "gi"); }
      catch (e) { re = new RegExp("\\b" + escRe(p[0]) + "\\b", "gi"); }
      return [re, p[1]];
    });

  function translateText(t) {
    var m = t.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m || !m[2]) return t;
    var core = m[2];
    if (Object.prototype.hasOwnProperty.call(EXACT, core)) return m[1] + EXACT[core] + m[3];
    /* Skip pure numbers / codes / sizes. */
    if (!/[A-Za-z]{2,}/.test(core)) return t;
    var out = core;
    for (var i = 0; i < phraseRes.length; i++) {
      phraseRes[i][0].lastIndex = 0;
      out = out.replace(phraseRes[i][0], function (hit) {
        var rep = phraseRes[i][1];
        if (/^[A-Z]/.test(hit) && /^[a-záéíóúñ]/.test(rep)) rep = rep.charAt(0).toUpperCase() + rep.slice(1);
        if (hit === hit.toUpperCase() && hit.length > 2) rep = rep.toUpperCase();
        return rep;
      });
    }
    return m[1] + out + m[3];
  }

  function inNote(node) {
    var el = node.parentElement;
    if (!el || !el.closest) return false;
    var note = el.closest(NOTE_SEL);
    if (!note) return false;
    /* Labels inside notes still translate; the note text itself does not. */
    var label = el.closest("b, summary, strong");
    return !(label && note.contains(label));
  }

  function processTextNode(node) {
    if (!node.nodeValue || !node.nodeValue.trim()) return;
    var p = node.parentElement;
    if (!p || (p.closest && p.closest(SKIP_SEL))) return;
    if (inNote(node)) return;
    var next = translateText(node.nodeValue);
    if (next !== node.nodeValue) {
      tracked.push({ node: node, orig: node.nodeValue });
      node.nodeValue = next;
    }
  }

  function processAttrs(root) {
    var els = root.querySelectorAll ? root.querySelectorAll("[placeholder],[aria-label],[title]") : [];
    Array.prototype.forEach.call(els, function (el) {
      if (el.closest && el.closest(SKIP_SEL)) return;
      ["placeholder", "aria-label", "title"].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (!v) return;
        var next = translateText(v);
        if (next !== v) { trackedAttrs.push({ el: el, attr: attr, orig: v }); el.setAttribute(attr, next); }
      });
    });
  }

  function labelNotes(root) {
    if (!root.querySelectorAll) return;
    Array.prototype.forEach.call(root.querySelectorAll(NOTE_SEL), function (el) {
      if (!el.textContent.trim() || el.querySelector(".ig-note-lang")) return;
      var tag = document.createElement("span");
      tag.className = "ig-note-lang";
      tag.textContent = "Nota en inglés: ";
      tag.setAttribute("lang", "es");
      el.insertBefore(tag, el.firstChild);
    });
  }

  function processTree(root) {
    if (!root) return;
    if (root.nodeType === 3) { processTextNode(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(processTextNode);
    if (root.querySelectorAll) { processAttrs(root); labelNotes(root); }
  }

  function applyEs() {
    applying = true;
    document.documentElement.lang = "es";
    if (document.title) {
      var t = translateText(document.title);
      if (t !== document.title) { trackedAttrs.push({ el: null, attr: "title", orig: document.title }); document.title = t; }
    }
    processTree(document.body);
    applying = false;
    if (!observer && window.MutationObserver) {
      observer = new MutationObserver(function (muts) {
        if (applying || lang !== "es") return;
        applying = true;
        muts.forEach(function (mu) {
          Array.prototype.forEach.call(mu.addedNodes, function (node) { processTree(node); });
          if (mu.type === "characterData") processTextNode(mu.target);
        });
        applying = false;
      });
      observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  function restoreEn() {
    if (observer) { observer.disconnect(); observer = null; }
    tracked.forEach(function (r) { if (r.node.isConnected) r.node.nodeValue = r.orig; });
    tracked = [];
    trackedAttrs.forEach(function (r) {
      if (r.el) r.el.setAttribute(r.attr, r.orig); else document.title = r.orig;
    });
    trackedAttrs = [];
    Array.prototype.forEach.call(document.querySelectorAll(".ig-note-lang"), function (el) { el.remove(); });
    document.documentElement.lang = "en";
  }

  function setLang(next) {
    if (next === lang) return;
    lang = next;
    save(lang);
    if (lang === "es") applyEs(); else restoreEn();
    paintToggle();
  }

  /* ---------- toggle in the sticky header ---------- */
  var style = document.createElement("style");
  style.textContent =
    ".ig-lang{display:inline-flex;align-items:center;gap:2px;margin-right:6px;border:1px solid rgba(255,255,255,.28);" +
    "border-radius:999px;padding:2px;background:rgba(0,0,0,.25)}" +
    ".ig-lang button{appearance:none;border:0;background:transparent;color:#f3f1ec;font:700 12px/1 Barlow,system-ui,sans-serif;" +
    "letter-spacing:.04em;padding:5px 8px;border-radius:999px;cursor:pointer}" +
    ".ig-lang button[aria-pressed=\"true\"]{background:#ff7a1a;color:#101114}" +
    ".ig-lang button:focus-visible{outline:2px solid #ff7a1a;outline-offset:2px}" +
    ".ig-note-lang{display:inline-block;font-weight:700;font-size:.82em;letter-spacing:.02em;" +
    "text-transform:uppercase;opacity:.75;margin-right:4px}" +
    "@media (max-width:520px){.ig-lang{margin-right:2px}.ig-lang button{padding:5px 6px}}";
  document.head.appendChild(style);

  var toggle = document.createElement("span");
  toggle.className = "ig-lang";
  toggle.setAttribute("role", "group");
  toggle.setAttribute("aria-label", "Language / Idioma");
  toggle.innerHTML =
    '<button type="button" data-ig-lang="en" aria-pressed="false">EN</button>' +
    '<button type="button" data-ig-lang="es" aria-pressed="false">ES</button>';
  toggle.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-ig-lang]") : null;
    if (b) setLang(b.getAttribute("data-ig-lang"));
  });

  function paintToggle() {
    Array.prototype.forEach.call(toggle.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-ig-lang") === lang ? "true" : "false");
    });
  }

  function mount() {
    var right = document.querySelector(".hm-right");
    if (right && !right.querySelector(".ig-lang")) right.insertBefore(toggle, right.firstChild);
    paintToggle();
    if (lang === "es") applyEs();
  }

  window.IG_I18N = { get lang() { return lang; }, setLang: setLang, translate: translateText };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
