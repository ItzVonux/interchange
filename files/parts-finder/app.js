/* Interchange — search, filter and render the Honda / Acura vehicle list. */
(function () {
  "use strict";

  var VEHICLES = window.HONDA_VEHICLES || [];

  var CATEGORIES = ["Sedan", "Hatch", "Coupe", "Wagon", "SUV", "MPV & van", "Pickup", "Roadster"];

  var TEST = {
    "Sedan": /sedan|saloon/i,
    "Hatch": /hatch|liftback|tall/i,
    "Coupe": /coupe/i,
    "Wagon": /wagon|estate/i,
    "SUV": /suv|crossover/i,
    "MPV & van": /mpv|minivan|van\b|microvan/i,
    "Pickup": /pickup/i,
    "Roadster": /roadster|targa/i
  };

  var el = {
    q: document.getElementById("q"),
    cats: document.getElementById("cats"),
    make: document.getElementById("make"),
    model: document.getElementById("model"),
    submodel: document.getElementById("submodel"),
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

  var state = { q: "", cat: "All", make: "", model: "", submodel: "", cross: false };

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

  function years(v) {
    return v.yearStart === v.yearEnd ? String(v.yearStart) : v.yearStart + "\u2013" + v.yearEnd;
  }

  function join(list, fallback) {
    return list && list.length ? list.join(" \u00b7 ") : fallback;
  }

  function inCategory(v, cat) {
    var bodies = v.bodyStyles.join(" ");
    return TEST[cat] ? TEST[cat].test(bodies) : false;
  }

  // Pre-compute the searchable text for each vehicle.
  var INDEX = VEHICLES.map(function (v) {
    var hay = norm(
      [
        v.make,
        v.model,
        v.generation,
        v.yearStart,
        v.yearEnd,
        v.chassisCodes.join(" "),
        v.bodyStyles.join(" "),
        v.regions.join(" "),
        v.trims.join(" "),
        v.engines.join(" "),
        v.transmissions.join(" "),
        v.platformSharedWith.join(" "),
        v.notes
      ].join(" ")
    );
    return { v: v, hay: hay };
  });

  /* ---------- build filter UI ---------- */

  function buildChips() {
    var all = ["All"].concat(CATEGORIES);
    el.cats.innerHTML = all
      .map(function (c) {
        return (
          '<button type="button" class="chip" data-cat="' +
          c +
          '" aria-pressed="' +
          (state.cat === c) +
          '">' +
          c +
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

  function buildMakes() {
    var set = {};
    INDEX.forEach(function (e) {
      set[e.v.make] = true;
    });
    var makes = Object.keys(set).sort(function (a, b) {
      return a.localeCompare(b);
    });
    el.make.innerHTML =
      '<option value="">Any make</option>' +
      makes
        .map(function (m) {
          return (
            '<option value="' + m + '"' + (m === state.make ? " selected" : "") + ">" + m + "</option>"
          );
        })
        .join("");
  }

  function buildModels() {
    if (!state.make) {
      el.model.innerHTML = '<option value="">Any model</option>';
      el.model.disabled = true;
      el.model.value = "";
      return;
    }
    el.model.disabled = false;
    var set = {};
    INDEX.forEach(function (e) {
      if (e.v.make === state.make) set[e.v.model] = true;
    });
    var models = Object.keys(set).sort(function (a, b) {
      return a.localeCompare(b);
    });
    el.model.innerHTML =
      '<option value="">Any model</option>' +
      models
        .map(function (m) {
          return (
            '<option value="' +
            m.replace(/"/g, "&quot;") +
            '"' +
            (m === state.model ? " selected" : "") +
            ">" +
            m +
            "</option>"
          );
        })
        .join("");
  }

  // Sub-models are the trim levels listed for the chosen make + model.
  function buildSubmodels() {
    var set = {};
    if (state.make && state.model) {
      INDEX.forEach(function (e) {
        if (e.v.make === state.make && e.v.model === state.model) {
          e.v.trims.forEach(function (t) {
            set[t] = true;
          });
        }
      });
    }
    var subs = Object.keys(set).sort(function (a, b) {
      return a.localeCompare(b);
    });

    if (!subs.length) {
      el.submodel.innerHTML = '<option value="">Any sub-model</option>';
      el.submodel.disabled = true;
      el.submodel.value = "";
      return;
    }

    el.submodel.disabled = false;
    el.submodel.innerHTML =
      '<option value="">Any sub-model</option>' +
      subs
        .map(function (s) {
          return (
            '<option value="' +
            s.replace(/"/g, "&quot;") +
            '"' +
            (s === state.submodel ? " selected" : "") +
            ">" +
            s +
            "</option>"
          );
        })
        .join("");
    el.submodel.value = state.submodel;
  }

  /* ---------- filtering ---------- */

  function matches(entry) {
    var v = entry.v;

    if (state.cat !== "All" && !inCategory(v, state.cat)) return false;
    if (state.cross && v.platformSharedWith.length === 0) return false;
    if (state.make && v.make !== state.make) return false;
    if (state.model && v.model !== state.model) return false;
    if (state.submodel && v.trims.indexOf(state.submodel) === -1) return false;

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

  function slug(v, i) {
    return (
      norm(v.make + "-" + v.model + "-" + v.generation)
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") + "-" + i
    );
  }

  function cardHTML(entry) {
    var v = entry.v;
    var codes = v.chassisCodes.length;
    var badge = codes ? codes + (codes === 1 ? " code" : " codes") : "no code";

    var caution = "";
    if (v.notes || v.uncertain) {
      var text = (v.uncertain ? "Unverified in the source \u2014 confirm by VIN. " : "") + v.notes;
      caution =
        '<div class="callout warn">' + ICON.warn + "<p><strong>Watch out.</strong> " + esc(text.trim()) + "</p></div>";
    }

    var platform = v.platformSharedWith.length
      ? '<div class="callout tip">' + ICON.tip + "<p><strong>Shares its platform with:</strong> " +
        esc(v.platformSharedWith.join(", ")) + ".</p></div>"
      : "";

    return (
      '<article class="card" data-id="' + slug(v, INDEX.indexOf(entry)) + '">' +
        '<button class="card-head" type="button" aria-expanded="false">' +
          '<div class="card-main">' +
            '<div class="cat">' + esc(v.make) +
              '<span class="dot"></span><span class="kind">' + esc(v.generation) + "</span>" +
            "</div>" +
            "<h3>" + esc(v.model) + "</h3>" +
            '<p class="hook">' + esc(years(v) + " \u00b7 " + v.bodyStyles.join(", ")) + "</p>" +
          "</div>" +
          '<div class="card-side">' +
            '<span class="makes' + (codes >= 4 ? " hot" : "") + '">' + badge + "</span>" +
            '<span class="chev">' + ICON.chev + "</span>" +
          "</div>" +
        "</button>" +
        '<div class="card-body"><div class="inner"><div class="body-pad">' +
          '<div class="block">' +
            '<div class="block-label">Chassis codes</div>' +
            '<div class="numbers">' + esc(join(v.chassisCodes, "Not listed in the source")) + "</div>" +
          "</div>" +
          '<div class="block">' +
            '<div class="block-label">Years &amp; body</div>' +
            '<div class="spec">' + esc(years(v) + " \u00b7 " + join(v.bodyStyles, "body not listed")) +
              (v.regions.length ? " \u00b7 " + esc(v.regions.join(", ")) : "") + "</div>" +
          "</div>" +
          '<div class="block">' +
            '<div class="block-label">Engines (' + v.engines.length + ")</div>" +
            '<div class="spec">' + esc(join(v.engines, "Not listed in the source")) + "</div>" +
          "</div>" +
          '<div class="block">' +
            '<div class="block-label">Trims (' + v.trims.length + ")</div>" +
            '<div class="spec">' + esc(join(v.trims, "Not listed in the source")) + "</div>" +
          "</div>" +
          '<div class="block">' +
            '<div class="block-label">Gearboxes</div>' +
            '<div class="spec">' + esc(join(v.transmissions, "Not listed in the source")) + "</div>" +
          "</div>" +
          (caution || platform ? '<div class="block">' + caution + platform + "</div>" : "") +
        "</div></div></div>" +
      "</article>"
    );
  }

  function render() {
    var out = INDEX.filter(matches);

    el.results.innerHTML = out.map(cardHTML).join("");
    el.empty.hidden = out.length > 0;

    if (!VEHICLES.length) {
      el.emptyTitle.textContent = "The list is empty";
      el.emptyNote.textContent = "No vehicles have been added yet. New entries will show up here.";
      el.emptyReset.hidden = true;
    } else {
      el.emptyTitle.textContent = "Nothing matches that";
      el.emptyNote.textContent = "Try a chassis code (EK9), an engine (K24A2), or a model (Accord).";
      el.emptyReset.hidden = false;
    }

    el.count.innerHTML = out.length
      ? "<b>" + out.length + "</b> " + (out.length === 1 ? "entry" : "entries")
      : "No matches";

    Array.prototype.forEach.call(el.results.querySelectorAll(".card"), function (card) {
      var head = card.querySelector(".card-head");
      head.addEventListener("click", function () {
        var open = card.classList.toggle("open");
        head.setAttribute("aria-expanded", String(open));
      });
    });
  }

  function renderStats() {
    var modelSet = {};
    var makesSet = {};
    var codes = 0;
    INDEX.forEach(function (e) {
      modelSet[e.v.model] = true;
      makesSet[e.v.make] = true;
      codes += e.v.chassisCodes.length;
    });
    el.stats.innerHTML =
      "<span><b>" + VEHICLES.length + "</b> vehicle entries</span>" +
      "<span><b>" + Object.keys(modelSet).length + "</b> models</span>" +
      "<span><b>" + codes + "</b> chassis codes</span>" +
      "<span><b>" + Object.keys(makesSet).length + "</b> makes</span>";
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
    state.make = el.make.value;
    state.model = "";
    state.submodel = "";
    buildModels();
    buildSubmodels();
    render();
  });

  el.model.addEventListener("change", function () {
    state.model = el.model.value;
    state.submodel = "";
    buildSubmodels();
    render();
  });

  el.submodel.addEventListener("change", function () {
    state.submodel = el.submodel.value;
    render();
  });

  el.cross.addEventListener("change", function () {
    state.cross = el.cross.checked;
    render();
  });

  function resetAll() {
    state.q = "";
    state.cat = "All";
    state.make = "";
    state.model = "";
    state.submodel = "";
    state.cross = false;
    el.q.value = "";
    el.cross.checked = false;
    refreshChips();
    buildMakes();
    buildModels();
    buildSubmodels();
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
  buildMakes();
  buildModels();
  buildSubmodels();
  renderStats();
  render();
})();
