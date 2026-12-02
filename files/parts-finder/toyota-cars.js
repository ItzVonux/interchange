/* Interchange — search, filter and render the Toyota cars parts list. */
(function () {
  "use strict";

  var PARTS = window.TOYOTA_CARS_PARTS || [];

  var CATS = [
    { value: "Engine", label: "Engine" },
    { value: "Transmission", label: "Gearboxes" },
    { value: "Brake", label: "Brakes" },
    { value: "Suspension", label: "Suspension" },
    { value: "Body", label: "Body" },
    { value: "Interior", label: "Interior" },
    { value: "Electrical", label: "Electrical" },
    { value: "Cooling", label: "Cooling" },
    { value: "Exhaust", label: "Exhaust" },
    { value: "Wheels", label: "Wheels" },
    { value: "Swaps", label: "Conversions" }
  ];

  var MODELS = [
    { label: "Toyota 86", test: /Toyota 86 \d/i },
    { label: "Toyota Allion", test: /Toyota Allion/i },
    { label: "Toyota Altezza", test: /Toyota Altezza/i },
    { label: "Toyota Aqua", test: /Toyota Aqua/i },
    { label: "Toyota Aristo", test: /Toyota Aristo/i },
    { label: "Toyota Aurion", test: /Toyota Aurion/i },
    { label: "Toyota Auris", test: /Toyota Auris/i },
    { label: "Toyota Avalon", test: /Toyota Avalon/i },
    { label: "Toyota Avensis", test: /Toyota Avensis/i },
    { label: "Toyota Caldina", test: /Toyota Caldina/i },
    { label: "Toyota Camry", test: /Toyota Camry/i },
    { label: "Toyota Carina", test: /Toyota Carina/i },
    { label: "Toyota Celica", test: /Toyota Celica/i },
    { label: "Toyota Celsior", test: /Toyota Celsior/i },
    { label: "Toyota Century", test: /Toyota Century/i },
    { label: "Toyota Chaser", test: /Toyota Chaser/i },
    { label: "Toyota Copen", test: /Toyota Copen/i },
    { label: "Toyota Corolla", test: /Toyota Corolla \d/i },
    { label: "Toyota Corona", test: /Toyota Corona/i },
    { label: "Toyota Cresta", test: /Toyota Cresta/i },
    { label: "Toyota Crown", test: /Toyota Crown/i },
    { label: "Toyota Curren", test: /Toyota Curren/i },
    { label: "Toyota Cynos / Paseo", test: /Toyota Cynos \/ Paseo/i },
    { label: "Toyota Etios", test: /Toyota Etios/i },
    { label: "Toyota GR Corolla", test: /Toyota GR Corolla/i },
    { label: "Toyota GR86", test: /Toyota GR86/i },
    { label: "Toyota Mark II", test: /Toyota Mark II/i },
    { label: "Toyota Mark X", test: /Toyota Mark X \d/i },
    { label: "Toyota Mark X ZiO", test: /Toyota Mark X ZiO/i },
    { label: "Toyota MR2", test: /Toyota MR2/i },
    { label: "Toyota Premio", test: /Toyota Premio/i },
    { label: "Toyota Prius", test: /Toyota Prius \d/i },
    { label: "Toyota Prius Prime", test: /Toyota Prius Prime/i },
    { label: "Toyota Scion FR-S", test: /Toyota Scion FR-S/i },
    { label: "Toyota Scion iA", test: /Toyota Scion iA/i },
    { label: "Toyota Scion iM", test: /Toyota Scion iM/i },
    { label: "Toyota Scion tC", test: /Toyota Scion tC/i },
    { label: "Toyota Scion xB", test: /Toyota Scion xB/i },
    { label: "Toyota Scion xD", test: /Toyota Scion xD/i },
    { label: "Toyota Scion iQ", test: /Toyota Scion iQ/i },
    { label: "Toyota Sera", test: /Toyota Sera/i },
    { label: "Toyota Soarer", test: /Toyota Soarer/i },
    { label: "Toyota Soluna", test: /Toyota Soluna/i },
    { label: "Toyota Sprinter Carib", test: /Toyota Sprinter Carib/i },
    { label: "Toyota Starlet", test: /Toyota Starlet/i },
    { label: "Toyota Supra", test: /Toyota Supra/i },
    { label: "Toyota Tercel", test: /Toyota Tercel/i },
    { label: "Toyota Vios", test: /Toyota Vios/i },
    { label: "Toyota Yaris", test: /Toyota Yaris/i },
    { label: "Toyota Agya / Wigo", test: /Toyota Agya \/ Wigo/i },
    { label: "Toyota Glanza", test: /Toyota Glanza/i },
    { label: "Toyota Passo", test: /Toyota Passo/i },
    { label: "Toyota Pixis Epoch", test: /Toyota Pixis Epoch/i },
    { label: "Toyota Pixis Joy", test: /Toyota Pixis Joy/i },
    { label: "Toyota Pixis Mega", test: /Toyota Pixis Mega/i },
    { label: "Toyota Pixis Space", test: /Toyota Pixis Space/i },
    { label: "Toyota bB", test: /Toyota bB/i },
    { label: "Toyota Porte", test: /Toyota Porte/i },
    { label: "Toyota Spade", test: /Toyota Spade/i },
    { label: "Toyota Ractis", test: /Toyota Ractis/i },
    { label: "Toyota Raum", test: /Toyota Raum/i },
    { label: "Toyota Tank / Roomy", test: /Toyota Tank \/ Roomy/i }
  ];

  var STATUS = [
    { value: "confirmed", label: "Confirmed bolt-on" },
    { value: "unverified", label: "Unverified" },
    { value: "notbolt", label: "Not a bolt-on" }
  ];

  /* Wheel patterns are read from the part name only. Notes name other patterns in
     warnings ("a 5x120 wheel does NOT bolt onto a 5x114.3 car"), so reading them
     would misfile wheels under a pattern they cannot fit. */
  function lugPatterns(p) {
    var out = [];
    var name = String(p.partName);
    var re = /([45])\s*[x\u00d7]\s*(100|112|114\.3|120)(?![\d.])/gi;
    var m;
    var seen = {};
    while ((m = re.exec(name))) {
      var key = m[1] + "x" + m[2];
      if (!seen[key]) {
        seen[key] = 1;
        out.push(key);
      }
    }
    return out;
  }

  function lugLabel(v) {
    if (v === "4x100") return "4-lug \u2014 4x100";
    if (v === "4x114.3") return "4-lug \u2014 4x114.3";
    if (v === "5x112") return "5-lug \u2014 5x112 (GR Supra, BMW pattern)";
    if (v === "5x114.3") return "5-lug \u2014 5x114.3";
    if (v === "5x120") return "5-lug \u2014 5x120";
    return v;
  }

  var el = {
    q: document.getElementById("q"),
    cats: document.getElementById("cats"),
    make: document.getElementById("make"),
    model: document.getElementById("model"),
    lug: document.getElementById("lug"),
    cross: document.getElementById("crossbrand"),
    reset: document.getElementById("reset"),
    emptyReset: document.getElementById("emptyReset"),
    emptyTitle: document.getElementById("emptyTitle"),
    emptyNote: document.getElementById("emptyNote"),
    results: document.getElementById("results"),
    empty: document.getElementById("empty"),
    count: document.getElementById("count"),
    stats: document.getElementById("stats")
  };

  var state = { q: "", cat: "All", model: "", status: "", lug: "", donors: false };

  /* ---------- helpers ---------- */

  function norm(s) {
    return String(s)
      .toLowerCase()
      .replace(/\u00d7/g, "x")
      .replace(/\s+/g, " ");
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function lines(list) {
    return list
      .map(function (l) {
        return esc(l);
      })
      .join("<br>");
  }

  function vehicleText(p) {
    return p.fitsVehicles.concat(p.donorVehicles).join(" ");
  }

  function matchesModel(p, label) {
    var m = MODELS.filter(function (x) {
      return x.label === label;
    })[0];
    return m ? m.test.test(vehicleText(p)) : false;
  }

  var INDEX = PARTS.map(function (p, i) {
    return {
      p: p,
      i: i,
      lugs: lugPatterns(p),
      hay: norm(
        [p.partName, p.partCode, p.category, p.fitsVehicles.join(" "), p.donorVehicles.join(" "), p.notes].join(" ")
      )
    };
  });

  var LUGS = (function () {
    var seen = {};
    var out = [];
    INDEX.forEach(function (e) {
      e.lugs.forEach(function (v) {
        if (!seen[v]) {
          seen[v] = 1;
          out.push(v);
        }
      });
    });
    out.sort();
    return out;
  })();

  /* ---------- build filter UI ---------- */

  function buildChips() {
    var all = [{ value: "All", label: "All" }].concat(CATS);
    el.cats.innerHTML = all
      .map(function (c) {
        return (
          '<button type="button" class="chip" data-cat="' +
          esc(c.value) +
          '" aria-pressed="' +
          (state.cat === c.value) +
          '">' +
          esc(c.label) +
          "</button>"
        );
      })
      .join("");
  }

  function refreshChips() {
    Array.prototype.forEach.call(el.cats.querySelectorAll(".chip"), function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.cat === state.cat));
    });
  }

  function buildModels() {
    el.make.innerHTML =
      '<option value="">Any model</option>' +
      MODELS.map(function (m) {
        return '<option value="' + esc(m.label) + '"' + (m.label === state.model ? " selected" : "") + ">" + esc(m.label) + "</option>";
      }).join("");
  }

  function buildStatus() {
    el.model.innerHTML =
      '<option value="">Any status</option>' +
      STATUS.map(function (s) {
        return '<option value="' + s.value + '"' + (s.value === state.status ? " selected" : "") + ">" + s.label + "</option>";
      }).join("");
  }

  function buildLugs() {
    el.lug.innerHTML =
      '<option value="">Any pattern</option>' +
      LUGS.map(function (v) {
        return '<option value="' + esc(v) + '"' + (v === state.lug ? " selected" : "") + ">" + esc(lugLabel(v)) + "</option>";
      }).join("");
  }

  /* ---------- filtering ---------- */

  function matches(entry) {
    var p = entry.p;

    if (state.cat === "Swaps" && p.boltOn !== false) return false;
    if (state.cat !== "All" && state.cat !== "Swaps" && (p.category !== state.cat || p.boltOn === false)) return false;

    if (state.model && !matchesModel(p, state.model)) return false;

    if (state.status === "confirmed" && !(p.boltOn && !p.uncertain)) return false;
    if (state.status === "unverified" && !p.uncertain) return false;
    if (state.status === "notbolt" && p.boltOn !== false) return false;

    if (state.lug && entry.lugs.indexOf(state.lug) === -1) return false;

    if (state.donors && p.donorVehicles.length === 0) return false;

    if (state.q) {
      var tokens = norm(state.q).trim().split(" ").filter(Boolean);
      for (var i = 0; i < tokens.length; i++) {
        if (entry.hay.indexOf(tokens[i]) === -1) return false;
      }
    }
    return true;
  }

  /* ---------- rendering ---------- */

  var ICON = {
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 22 20H2L12 3.5Z"/><path d="M12 9.5v4.5M12 17h.01"/></svg>',
    tip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.4.3.5.7.5 1.1V16h6v-1c0-.4.1-.8.5-1.1A6 6 0 0 0 12 3Z"/></svg>'
  };

  function bodyHTML(p) {
    var fits = p.fitsVehicles.length;

    var fitBlock =
      '<div class="block">' +
        '<div class="block-label">Factory fitment (' + fits + ")</div>" +
        (fits
          ? '<div class="numbers">' + lines(p.fitsVehicles) + "</div>"
          : '<div class="spec">None — no car in scope was factory-fitted with this.</div>') +
      "</div>";

    var donorBlock;
    if (p.donorVehicles.length) {
      donorBlock = p.uncertain
        ? '<div class="block"><div class="callout warn">' + ICON.warn +
            "<p><strong>Candidate donors — not confirmed.</strong> The source marks this part unverified, so these are leads to check, not fits. Confirm by VIN or OEM number first: " +
            esc(p.donorVehicles.join(" ")) + "</p></div></div>"
        : '<div class="block"><div class="callout tip">' + ICON.tip +
            "<p><strong>Confirmed bolt-on donors.</strong> " + esc(p.donorVehicles.join(" ")) + "</p></div></div>";
    } else {
      donorBlock =
        '<div class="block">' +
          '<div class="block-label">Donors</div>' +
          '<div class="spec">No extra donors listed — like-for-like inside the fitment list only.</div>' +
        "</div>";
    }

    var heading = p.boltOn === false ? "Not a bolt-on." : p.uncertain ? "Unverified — check by VIN." : "Check before you buy.";

    var noteBlock =
      '<div class="block"><div class="callout warn">' + ICON.warn +
        "<p><strong>" + heading + "</strong> " + esc(p.notes) + "</p></div></div>";

    return fitBlock + donorBlock + noteBlock;
  }

  function cardHTML(entry) {
    var p = entry.p;
    var fits = p.fitsVehicles.length;
    var badge = p.boltOn === false ? "swap" : fits + (fits === 1 ? " fit" : " fits");

    var hook = p.boltOn === false
      ? "Not a bolt-on — a conversion, never a direct fit."
      : "Factory fitment listed below, bolt-on inside that group.";

    return (
      '<article class="card" data-id="part-' + entry.i + '">' +
        '<button class="card-head" type="button" aria-expanded="false">' +
          '<div class="card-main">' +
            '<div class="cat">' + esc(p.category) +
              '<span class="dot"></span><span class="kind">' + esc(p.partCode) + "</span>" +
            "</div>" +
            "<h3>" + esc(p.partName) + "</h3>" +
            '<p class="hook">' + esc(hook) + "</p>" +
          "</div>" +
          '<div class="card-side">' +
            '<span class="makes' + (fits >= 3 ? " hot" : "") + '">' + badge + "</span>" +
            '<span class="chev">' + ICON.chev + "</span>" +
          "</div>" +
        "</button>" +
        '<div class="card-body"><div class="inner"><div class="body-pad" data-body></div></div></div>' +
      "</article>"
    );
  }

  function render() {
    var out = INDEX.filter(matches);

    el.results.innerHTML = out
      .map(function (e) {
        return cardHTML(e);
      })
      .join("");
    el.empty.hidden = out.length > 0;

    if (!PARTS.length) {
      el.emptyTitle.textContent = "The list is empty";
      el.emptyNote.textContent = "No parts have been added yet.";
      el.emptyReset.hidden = true;
    } else {
      el.emptyTitle.textContent = "Nothing matches that";
      el.emptyNote.textContent = "Try a code (2JZ-GTE), a category (Wheels), or a model (Supra).";
      el.emptyReset.hidden = false;
    }

    el.count.innerHTML = out.length
      ? "<b>" + out.length + "</b> " + (out.length === 1 ? "entry" : "entries")
      : "No matches";
  }

  function renderStats() {
    var count = function (c) {
      return PARTS.filter(function (p) {
        return p.category === c && p.boltOn !== false;
      }).length;
    };
    var swaps = PARTS.filter(function (p) {
      return p.boltOn === false;
    }).length;
    var unverified = PARTS.filter(function (p) {
      return p.uncertain;
    }).length;

    el.stats.innerHTML =
      "<span><b>" + PARTS.length + "</b> entries</span>" +
      "<span><b>" + count("Engine") + "</b> engines</span>" +
      "<span><b>" + count("Transmission") + "</b> gearboxes</span>" +
      "<span><b>" + count("Brake") + "</b> brakes</span>" +
      "<span><b>" + count("Suspension") + "</b> suspension</span>" +
      "<span><b>" + count("Body") + "</b> body</span>" +
      "<span><b>" + count("Interior") + "</b> interior</span>" +
      "<span><b>" + count("Electrical") + "</b> electrical</span>" +
      "<span><b>" + count("Cooling") + "</b> cooling</span>" +
      "<span><b>" + count("Exhaust") + "</b> exhaust</span>" +
      "<span><b>" + count("Wheels") + "</b> wheels</span>" +
      "<span><b>" + swaps + "</b> conversions, not bolt-ons</span>" +
      "<span><b>" + unverified + "</b> marked unverified</span>";
  }

  /* ---------- events ---------- */

  var t;
  el.q.addEventListener("input", function () {
    clearTimeout(t);
    var v = el.q.value;
    t = setTimeout(function () {
      state.q = v;
      render();
    }, 60);
  });

  el.cats.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    state.cat = b.dataset.cat;
    refreshChips();
    render();
  });

  el.make.addEventListener("change", function () {
    state.model = el.make.value;
    render();
  });

  el.model.addEventListener("change", function () {
    state.status = el.model.value;
    render();
  });

  el.cross.addEventListener("change", function () {
    state.donors = el.cross.checked;
    render();
  });

  el.lug.addEventListener("change", function () {
    state.lug = el.lug.value;
    render();
  });

  /* Cards fill their body on first open, so 492 entries stay quick to render. */
  el.results.addEventListener("click", function (e) {
    var head = e.target.closest(".card-head");
    if (!head) return;
    var card = head.parentNode;
    if (!card.dataset.filled) {
      var p = PARTS[Number(card.dataset.id.replace("part-", ""))];
      card.querySelector("[data-body]").innerHTML = bodyHTML(p);
      card.dataset.filled = "1";
    }
    var open = card.classList.toggle("open");
    head.setAttribute("aria-expanded", String(open));
  });

  function resetAll() {
    state.q = "";
    state.cat = "All";
    state.model = "";
    state.status = "";
    state.lug = "";
    state.donors = false;
    el.q.value = "";
    el.lug.value = "";
    el.cross.checked = false;
    refreshChips();
    buildModels();
    buildStatus();
    buildLugs();
    render();
    el.q.focus();
  }

  el.reset.addEventListener("click", resetAll);
  el.emptyReset.addEventListener("click", resetAll);

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== el.q) {
      e.preventDefault();
      el.q.focus();
      el.q.select();
    }
    if (e.key === "Escape" && document.activeElement === el.q) {
      el.q.value = "";
      state.q = "";
      render();
      el.q.blur();
    }
  });

  /* ---------- go ---------- */
  buildChips();
  buildModels();
  buildStatus();
  buildLugs();
  renderStats();
  render();
})();
