/* Interchange — search, filter and render the Civic / Integra brakes & suspension list. */
(function () {
  "use strict";

  var PARTS = window.HONDA_CIVIC_INTEGRA_BRAKES_SUSPENSION || [];

  var CATS = ["Brakes", "Suspension", "Swaps"];

  var MODELS = [
    { label: "Honda Civic", test: /Civic/i },
    { label: "Acura Integra / RSX", test: /Integra|RSX/i },
    { label: "Honda CR-X / del Sol", test: /CR-X|del Sol/i },
    { label: "Acura ILX", test: /ILX/i },
    { label: "Acura EL / CSX", test: /(^|\W)EL(\W|$)|CSX/i },
    { label: "Honda Domani", test: /Domani/i }
  ];

  var STATUS = [
    { value: "confirmed", label: "Confirmed bolt-on" },
    { value: "unverified", label: "Unverified" },
    { value: "notbolt", label: "Not a bolt-on" }
  ];

  var el = {
    q: document.getElementById("q"),
    cats: document.getElementById("cats"),
    make: document.getElementById("make"),
    model: document.getElementById("model"),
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

  var state = { q: "", cat: "All", model: "", status: "", donors: false };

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

  var INDEX = PARTS.map(function (p) {
    return {
      p: p,
      hay: norm(
        [p.partName, p.partCode, p.category, p.fitsVehicles.join(" "), p.donorVehicles.join(" "), p.notes].join(" ")
      )
    };
  });

  /* ---------- build filter UI ---------- */

  function buildChips() {
    var all = ["All"].concat(CATS);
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

  function buildModels() {
    el.make.innerHTML =
      '<option value="">Any model</option>' +
      MODELS.map(function (m) {
        return '<option value="' + esc(m.label) + '"' + (m.label === state.model ? " selected" : "") + ">" + esc(m.label) + "</option>";
      }).join("");
  }

  function buildStatus() {
    el.model.disabled = false;
    el.model.innerHTML =
      '<option value="">Any status</option>' +
      STATUS.map(function (s) {
        return '<option value="' + s.value + '"' + (s.value === state.status ? " selected" : "") + ">" + s.label + "</option>";
      }).join("");
  }

  /* ---------- filtering ---------- */

  function matches(entry) {
    var p = entry.p;

    if (state.cat === "Brakes" && (p.category !== "Brake" || p.boltOn === false)) return false;
    if (state.cat === "Suspension" && (p.category !== "Suspension" || p.boltOn === false)) return false;
    if (state.cat === "Swaps" && p.boltOn !== false) return false;

    if (state.model && !matchesModel(p, state.model)) return false;

    if (state.status === "confirmed" && !(p.boltOn && !p.uncertain)) return false;
    if (state.status === "unverified" && !p.uncertain) return false;
    if (state.status === "notbolt" && p.boltOn !== false) return false;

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

  function cardHTML(entry, i) {
    var p = entry.p;
    var fits = p.fitsVehicles.length;
    var badge = p.boltOn === false ? "swap" : fits + (fits === 1 ? " fit" : " fits");

    var hook = p.boltOn === false
      ? "Not a bolt-on — a conversion, never a direct fit."
      : "Factory fitment listed below, bolt-on inside that group.";

    var fitBlock =
      '<div class="block">' +
        '<div class="block-label">Factory fitment (' + fits + ")</div>" +
        (fits
          ? '<div class="numbers">' + lines(p.fitsVehicles) + "</div>"
          : '<div class="spec">None — no car in scope was factory-fitted with this.</div>') +
      "</div>";

    var donorBlock = "";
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

    return (
      '<article class="card" data-id="part-' + i + '">' +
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
        '<div class="card-body"><div class="inner"><div class="body-pad">' +
          fitBlock + donorBlock + noteBlock +
        "</div></div></div>" +
      "</article>"
    );
  }

  function render() {
    var out = INDEX.filter(matches);

    el.results.innerHTML = out
      .map(function (e) {
        return cardHTML(e, INDEX.indexOf(e));
      })
      .join("");
    el.empty.hidden = out.length > 0;

    if (!PARTS.length) {
      el.emptyTitle.textContent = "The list is empty";
      el.emptyNote.textContent = "No parts have been added yet.";
      el.emptyReset.hidden = true;
    } else {
      el.emptyTitle.textContent = "Nothing matches that";
      el.emptyNote.textContent = "Try a size (262mm), a code (FRONT-ROTOR-262), or a model (Integra).";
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
    var brakes = PARTS.filter(function (p) {
      return p.category === "Brake";
    }).length;
    var susp = PARTS.filter(function (p) {
      return p.category === "Suspension";
    }).length;
    var swaps = PARTS.filter(function (p) {
      return p.boltOn === false;
    }).length;
    var unverified = PARTS.filter(function (p) {
      return p.uncertain;
    }).length;

    el.stats.innerHTML =
      "<span><b>" + PARTS.length + "</b> entries</span>" +
      "<span><b>" + brakes + "</b> brakes</span>" +
      "<span><b>" + susp + "</b> suspension</span>" +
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

  function resetAll() {
    state.q = "";
    state.cat = "All";
    state.model = "";
    state.status = "";
    state.donors = false;
    el.q.value = "";
    el.cross.checked = false;
    refreshChips();
    buildModels();
    buildStatus();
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
  renderStats();
  render();
})();
