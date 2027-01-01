/* Interchange — the shared list renderer.
   Every family page sets data-list="GLOBAL_NAME" on <body> and loads its own data file. */
(function () {
  "use strict";

  var GLOBAL = document.body.getAttribute("data-list");
  var PARTS = ((GLOBAL && window[GLOBAL]) || []).slice();
  for (var pi = 2; pi <= 9; pi++) {
    var extra = GLOBAL && window[GLOBAL + "_" + pi];
    if (extra && extra.length) PARTS = PARTS.concat(extra);
  }
  var list = document.getElementById("list");
  var empty = document.getElementById("empty");
  var q = document.getElementById("q");
  var panel = document.getElementById("panel");
  var countline = document.getElementById("countline");

  var CONV = "Conversions";
  var AZ = new Intl.Collator("en", { sensitivity: "base" });
  function az(a, b) { return AZ.compare(String(a), String(b)); }

  var cats = {};
  var order = [];

  PARTS.forEach(function (p) {
    var c = p.boltOn === false ? CONV : p.category || "Other";
    if (!cats[c]) {
      cats[c] = [];
      order.push(c);
    }
    cats[c].push(p);
  });

  /* Categories A-Z, Conversions last — swaps stay visibly separate. */
  order.sort(function (a, b) {
    if (a === CONV) return 1;
    if (b === CONV) return -1;
    return az(a, b);
  });

  function uniqSorted(list) {
    return (list || []).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(az);
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
    });
  }

  function wide() {
    return window.matchMedia("(min-width: 900px)").matches;
  }

  function textOf(p) {
    return [p.partName, p.partCode, p.category, (p.fitsVehicles || []).join(" "),
      (p.donorVehicles || []).join(" "), p.notes || ""].join(" ").toLowerCase();
  }

  function matched(cat, f) {
    var list = !f ? cats[cat].slice()
      : cats[cat].filter(function (p) { return textOf(p).indexOf(f) !== -1; });
    return list.sort(function (a, b) {
      return az(a.partName, b.partName) || az(a.partCode || "", b.partCode || "");
    });
  }

  function legendHTML() {
    return '<p class="panel-kicker">How to read this</p>' +
      '<p class="panel-hint">Pick a part on the left to see what it fits, what else it bolts into, and the notes for it.</p>' +
      '<div class="panel-legend">' +
        '<p><span class="tag">conversion</span>Famous swap, not a direct fit.</p>' +
        '<p><span class="tag grey">Check first</span>Marked uncertain in the source. Check the VIN.</p>' +
        '<p>Fitment lists are a starting point. Confirm by VIN or OEM part number before buying.</p>' +
      "</div>";
  }

  /* A wrong-info link on every part: the form opens with this car and part
     already filled in, so the visitor only has to say what is off. */
  function reportHref(p) {
    var car = (p.fitsVehicles || [])[0] || "";
    return "report-problem?car=" + encodeURIComponent(car) +
      "&part=" + encodeURIComponent(p.partName || "") +
      "&cat=" + encodeURIComponent(p.category || "");
  }

  /* ---------- pull guide ----------
     Only ever rendered from a `pull` object in the data. Nothing here is
     guessed: a part without one gets no section at all. */
  function lbFtOf(note) {
    var m = String(note || "").match(/(\d+(?:\.\d+)?)\s*(?:lb-?ft|ft-?lbs?|ftlbs?)\b/i);
    return m ? m[1] : "";
  }

  /* The row note carries the lb-ft figure plus any caveat behind it; the
     caveat stays visible rather than being thrown away. */
  function noteRest(note) {
    var s = String(note || "");
    if (!lbFtOf(s)) return s.trim();
    s = s.replace(/(\d+(?:\.\d+)?)\s*(?:lb-?ft|ft-?lbs?|ftlbs?)\b/i, "");
    s = s.replace(/^[\s;,./\\\u2014\u2013-]+/, "").replace(/\s{2,}/g, " ");
    return s.trim();
  }

  function torqueHTML(rows) {
    var items = (rows || []).map(function (r) {
      if (!r) return "";
      var val = [];
      if (r.nm != null && r.nm !== "") val.push(esc(r.nm) + " Nm");
      var lbs = lbFtOf(r.note);
      if (lbs) val.push(lbs + " lb-ft");
      var rest = noteRest(r.note);

      var line = "<b>" + esc(r.fastener || "Fastener") + "</b>";
      if (val.length) line += " \u2014 " + val.join(" / ");
      if (rest) line += (/^\(/.test(rest) ? " " : " \u00b7 ") + esc(rest);
      if (r.uncertain) line += ' <span class="tag grey">Check first</span>';
      return "<li>" + line + "</li>";
    }).filter(Boolean).join("");

    return items ? '<ul class="pg-torque">' + items + "</ul>" : "";
  }

  function pullHTML(p) {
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
    if (rows.length) out += torqueHTML(rows);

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

  function reportLink(p) {
    return '<p class="panel-row"><a href="' + esc(reportHref(p)) + '">Wrong info? Tell the site owner →</a></p>';
  }

  /* The heading follows the entry, not its "Check first" tag: a conversion is
     never a direct fit, so it gets its own wording. */
  function donorHeading(p) {
    if (p.boltOn === false) return "Conversion donors — not a direct fit";
    if (p.uncertain) return "Candidate donors — not confirmed";
    return "Also bolts into";
  }

  function panelHTML(p) {
    var out = '<p class="panel-kicker">' + esc(p.category || "Part") + "</p>" +
      '<h2 class="panel-title">' + esc(p.partName) + "</h2>";

    if (p.uncertain) out += '<p class="panel-hint"><span class="tag grey">Check first</span>Check this one by VIN.</p>';
    if (p.boltOn === false) out += '<p class="panel-hint"><span class="tag">conversion</span>Not a direct bolt-on.</p>';
    if (p.partCode) out += '<p class="panel-row"><b>Code:</b> ' + esc(p.partCode) + "</p>";

    if ((p.fitsVehicles || []).length) {
      out += '<p class="panel-row"><b>Fits</b></p><ul class="panel-list">' +
        uniqSorted(p.fitsVehicles).map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("") + "</ul>";
    }
    if ((p.donorVehicles || []).length) {
      out += '<p class="panel-row"><b>' + donorHeading(p) + '</b></p><ul class="panel-list">' +
        uniqSorted(p.donorVehicles).map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("") + "</ul>";
    }
    if (p.notes) out += '<p class="panel-row">' + esc(p.notes) + "</p>";

    out += pullHTML(p);

    return out + reportLink(p) + '<div class="panel-legend"><p>Confirm by VIN or OEM part number before buying.</p></div>';
  }

  function detailHTML(p) {
    var out = '<div class="detail">';
    if (p.partCode) out += "<p><b>Code:</b> " + esc(p.partCode) + "</p>";
    if (p.uncertain) out += '<p><span class="tag grey">Check first</span>Check this one by VIN before buying.</p>';
    if (p.boltOn === false) out += '<p><span class="tag">conversion</span>Not a direct bolt-on.</p>';
    if ((p.fitsVehicles || []).length) {
      out += "<p><b>Fits:</b></p><ul>" + uniqSorted(p.fitsVehicles).map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("") + "</ul>";
    }
    if ((p.donorVehicles || []).length) {
      out += "<p><b>" + donorHeading(p) + ":</b></p><ul>" + uniqSorted(p.donorVehicles).map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("") + "</ul>";
    }
    if (p.notes) out += "<p>" + esc(p.notes) + "</p>";
    out += pullHTML(p);
    out += '<p><a href="' + esc(reportHref(p)) + '">Wrong info? Tell the site owner →</a></p>';
    return out + "</div>";
  }

  function partLabel(p) {
    var tag = "";
    if (p.boltOn === false) tag = ' <span class="tag">conversion</span>';
    if (p.uncertain) tag += ' <span class="tag grey">Check first</span>';
    return esc(p.partName) + tag;
  }

  function partsHTML(parts) {
    return parts.map(function (p, i) {
      return (
        '<button class="row deeper partname" type="button" data-i="' + i + '">' +
          '<span class="sign">+</span>' +
          '<span class="label">' + partLabel(p) + "</span>" +
        "</button>" +
        '<div class="detailwrap" hidden></div>'
      );
    }).join("");
  }

  function bindParts(kids, parts) {
    var rows = kids.querySelectorAll(".partname");
    Array.prototype.forEach.call(rows, function (btn) {
      btn.onclick = function () {
        var part = parts[Number(btn.getAttribute("data-i"))];

        if (wide() && panel) {
          panel.innerHTML = panelHTML(part);
          panel.scrollTop = 0;
          Array.prototype.forEach.call(list.querySelectorAll(".partname.selected"), function (b) {
            b.classList.remove("selected");
          });
          btn.classList.add("selected");
          return;
        }

        var wrap = btn.nextElementSibling;
        if (!wrap.innerHTML) wrap.innerHTML = detailHTML(part);
        var open = wrap.hidden;
        wrap.hidden = !open;
        btn.classList.toggle("open", open);
        btn.querySelector(".sign").textContent = open ? "\u2013" : "+";
      };
    });
  }

  function render(filter) {
    var f = (filter || "").trim().toLowerCase();
    var html = "";
    var total = 0;
    var open = f !== "";

    order.forEach(function (cat) {
      var parts = matched(cat, f);
      if (!parts.length) return;
      total += parts.length;
      html +=
        '<button class="row cat' + (open ? " open" : "") + '" type="button">' +
          '<span class="sign">' + (open ? "\u2013" : "+") + "</span>" +
          '<span class="label"><b>' + esc(cat) + "</b></span>" +
          '<span class="count">' + parts.length + "</span>" +
        "</button>" +
        '<div class="kids"' + (open ? "" : " hidden") + ">" + (open ? partsHTML(parts) : "") + "</div>";
    });

    list.innerHTML = html;
    empty.hidden = total > 0;

    Array.prototype.forEach.call(list.querySelectorAll(".cat"), function (btn) {
      var kids = btn.nextElementSibling;
      var cat = btn.querySelector(".label b").textContent;
      btn.onclick = function () {
        var opening = kids.hidden;
        if (opening && !kids.innerHTML) {
          var parts = matched(cat, f);
          kids.innerHTML = partsHTML(parts);
          bindParts(kids, parts);
        }
        if (opening && !f) {
          Array.prototype.forEach.call(list.querySelectorAll(".cat"), function (other) {
            if (other === btn) return;
            other.nextElementSibling.hidden = true;
            other.classList.remove("open");
            other.querySelector(".sign").textContent = "+";
          });
        }
        kids.hidden = !opening;
        btn.classList.toggle("open", opening);
        btn.querySelector(".sign").textContent = opening ? "\u2013" : "+";
      };
    });

    if (total && f) {
      Array.prototype.forEach.call(list.querySelectorAll(".cat"), function (btn) {
        var kids = btn.nextElementSibling;
        var parts = matched(btn.querySelector(".label b").textContent, f);
        if (!kids.innerHTML) kids.innerHTML = partsHTML(parts);
        bindParts(kids, parts);
      });
    }
  }

  if (countline) {
    countline.textContent = " \u00b7 " + PARTS.length + " parts";
  }

  if (panel && !panel.innerHTML) panel.innerHTML = legendHTML();

  q.addEventListener("input", function () { render(q.value); });
  render("");
})();

