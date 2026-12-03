/* Interchange — home page: every make, then model, then generation. */
(function () {
  "use strict";

  var VEHICLES = []
    .concat(window.HONDA_VEHICLES || [])
    .concat(window.TOYOTA_VEHICLES || []);

  /* Which parts list a model belongs to. Names are the model strings used in the data. */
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
    "UX": "lexus.html"
  };

  var list = document.getElementById("list");
  var empty = document.getElementById("empty");
  var q = document.getElementById("q");
  var panel = document.getElementById("panel");

  var byKey = {};
  var makes = [];

  VEHICLES.forEach(function (v) {
    var key = v.make + "|" + v.model;
    if (!byKey[key]) {
      byKey[key] = { make: v.make, model: v.model, gens: [] };
      makes.push(byKey[key]);
    }
    byKey[key].gens.push(v);
  });

  var makeOrder = [];
  var makeMap = {};

  makes.forEach(function (m) {
    if (!makeMap[m.make]) {
      makeMap[m.make] = { name: m.make, models: [] };
      makeOrder.push(makeMap[m.make]);
    }
    makeMap[m.make].models.push(m);
  });

  var shownGens = {};

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function wide() {
    return window.matchMedia("(min-width: 900px)").matches;
  }

  function years(g) {
    return g.yearStart === g.yearEnd ? String(g.yearStart) : g.yearStart + "\u2013" + g.yearEnd;
  }

  function genText(m, g) {
    return [m.make, m.model, g.generation, years(g), (g.chassisCodes || []).join(" "),
      (g.engines || []).join(" "), g.notes || ""].join(" ").toLowerCase();
  }

  function hintHTML() {
    return '<p class="panel-kicker">How to read this</p>' +
      '<p class="panel-hint">Every make and model, 1990 onwards. Pick a make, then a model, then a generation to see its details here.</p>' +
      '<div class="panel-legend">' +
        '<p>Fitment lists are a starting point, not a guarantee. Confirm by VIN or OEM part number.</p>' +
        '<p>Shared platforms are candidate donors only. Conversions are never direct fits.</p>' +
      "</div>";
  }

  function genPanelHTML(m, g) {
    var page = PAGES[m.model];
    var rows = [
      ["Years", years(g)],
      ["Chassis", (g.chassisCodes || []).join(" / ")],
      ["Engines", (g.engines || []).join(" / ")],
      ["Body styles", (g.bodyStyles || []).join(" / ")],
      ["Regions", (g.regions || []).join(" / ")],
      ["Trims", (g.trims || []).join(" / ")],
      ["Platform shared with", (g.platformSharedWith || []).join(" / ")]
    ].filter(function (r) { return r[1]; });

    var out = '<p class="panel-kicker">' + esc(m.make) + " \u00b7 " + esc(m.model) + "</p>" +
      '<h2 class="panel-title">' + esc(g.generation) + "</h2>";

    if (g.uncertain) out += '<p class="panel-hint"><span class="tag grey">unverified</span>Details for this generation are marked uncertain.</p>';

    out += rows.map(function (r) {
      return '<p class="panel-row"><b>' + r[0] + ":</b> " + esc(r[1]) + "</p>";
    }).join("");

    if (g.notes) out += '<p class="panel-row">' + esc(g.notes) + "</p>";
    if (page) out += '<p class="panel-row"><a class="more" href="' + page + '">Open the parts list \u203a</a></p>';

    return out + '<div class="panel-legend"><p>Confirm by VIN before buying anything that stops or steers a car.</p></div>';
  }

  function genRow(m, g, index) {
    var all = g.chassisCodes || [];
    var codes = all.slice(0, 3).join(" / ") + (all.length > 3 ? " +" + (all.length - 3) : "");
    var engines = (g.engines || []).length;
    var page = PAGES[m.model];
    return (
      '<div class="row deeper gen" data-key="' + esc(m.make + "|" + m.model) + '" data-gen="' + index + '">' +
        '<span class="sign">+</span>' +
        '<span class="label"><b>' + esc(g.generation) + "</b>" +
          '<span class="sub">' + years(g) + (codes ? " \u00b7 " + esc(codes) : "") +
            (engines ? " \u00b7 " + engines + " engines" : "") + "</span>" +
        "</span>" +
        (page ? '<a class="more" href="' + page + '">Parts \u203a</a>' : "") +
      "</div>" +
      '<div class="detailwrap" hidden></div>'
    );
  }

  function modelBlock(m, open, gens) {
    var key = m.make + "|" + m.model;
    var shown = gens || m.gens;
    var first = Math.min.apply(null, shown.map(function (g) { return g.yearStart; }));
    var last = Math.max.apply(null, shown.map(function (g) { return g.yearEnd; }));
    shownGens[key] = shown;
    return (
      '<button class="row deep expand' + (open ? " open" : "") + '" type="button" data-model="' + esc(key) + '">' +
        '<span class="sign">' + (open ? "\u2013" : "+") + "</span>" +
        '<span class="label"><b>' + esc(m.model) + "</b>" +
          '<span class="sub">' + shown.length + (shown.length === 1 ? " generation" : " generations") +
            " \u00b7 " + first + "\u2013" + last + "</span>" +
        "</span>" +
      "</button>" +
      '<div class="kids"' + (open ? "" : " hidden") + ">" +
        shown.map(function (g, i) { return genRow(m, g, i); }).join("") +
      "</div>"
    );
  }

  function render(filter) {
    var f = (filter || "").trim().toLowerCase();
    var html = "";
    var shown = 0;
    var openAll = f !== "";

    makeOrder.forEach(function (group) {
      var models = group.models.filter(function (m) {
        return !f || m.gens.some(function (g) { return genText(m, g).indexOf(f) !== -1; });
      });
      if (!models.length) return;
      shown++;

      var vehicles = models.reduce(function (n, m) { return n + m.gens.length; }, 0);

      html +=
        '<button class="row expand' + (openAll ? " open" : "") + '" type="button" data-make="' + esc(group.name) + '">' +
          '<span class="sign">' + (openAll ? "\u2013" : "+") + "</span>" +
          '<span class="label"><b>' + esc(group.name) + "</b>" +
            '<span class="sub">' + models.length + (models.length === 1 ? " model" : " models") +
              " \u00b7 " + vehicles + (vehicles === 1 ? " vehicle" : " vehicles") + "</span>" +
          "</span>" +
        "</button>" +
        '<div class="kids"' + (openAll ? "" : " hidden") + ">" +
          models.map(function (m) {
            var hitGens = f ? m.gens.filter(function (g) { return genText(m, g).indexOf(f) !== -1; }) : m.gens;
            return modelBlock(m, openAll && hitGens.length > 0, hitGens);
          }).join("") +
        "</div>";
    });

    list.innerHTML = html;
    empty.hidden = shown > 0;
  }

  function genFor(row) {
    var key = row.getAttribute("data-key");
    var index = Number(row.getAttribute("data-gen"));
    var model = byKey[key];
    var gens = shownGens[key] || model.gens;
    return { model: model, g: gens[index] };
  }

  function selectGen(row) {
    var found = genFor(row);
    var model = found.model;
    var g = found.g;
    if (!g || !panel) return;
    panel.innerHTML = genPanelHTML(model, g);
    panel.scrollTop = 0;
    Array.prototype.forEach.call(list.querySelectorAll(".row.gen.selected"), function (r) {
      r.classList.remove("selected");
    });
    row.classList.add("selected");
  }

  list.addEventListener("click", function (e) {
    if (e.target.closest("a")) return;

    var gen = e.target.closest ? e.target.closest(".row.gen") : null;
    if (gen) {
      if (wide()) {
        selectGen(gen);
        return;
      }
      var found = genFor(gen);
      if (!found.g) return;
      var page = found.model && PAGES[found.model.model];
      if (page) {
        window.location.href = page;
        return;
      }
      var wrap = gen.nextElementSibling;
      if (!wrap || !wrap.classList.contains("detailwrap")) return;
      if (!wrap.innerHTML) wrap.innerHTML = genPanelHTML(found.model, found.g);
      var opening = wrap.hidden;
      wrap.hidden = !opening;
      gen.classList.toggle("open", opening);
      gen.querySelector(".sign").textContent = opening ? "\u2013" : "+";
      return;
    }

    var row = e.target.closest ? e.target.closest(".row.expand") : null;
    if (!row) return;
    var kids = row.nextElementSibling;
    if (!kids || !kids.classList.contains("kids")) return;
    var opening = kids.hidden;
    kids.hidden = !opening;
    row.classList.toggle("open", opening);
    row.querySelector(".sign").textContent = opening ? "\u2013" : "+";
  });

  if (panel && !panel.innerHTML) panel.innerHTML = hintHTML();

  q.addEventListener("input", function () { render(q.value); });
  render("");
})();

