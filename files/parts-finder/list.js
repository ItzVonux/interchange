/* Interchange — the shared list renderer.
   Every family page sets data-list="GLOBAL_NAME" on <body> and loads its own data file. */
(function () {
  "use strict";

  var GLOBAL = document.body.getAttribute("data-list");
  var PARTS = (GLOBAL && window[GLOBAL]) || [];
  var list = document.getElementById("list");
  var empty = document.getElementById("empty");
  var q = document.getElementById("q");
  var panel = document.getElementById("panel");
  var countline = document.getElementById("countline");

  var ORDER = ["Engine", "Transmission", "Brake", "Suspension", "Body", "Interior", "Electrical", "Cooling", "Exhaust", "Wheels"];
  var CONV = "Conversions";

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

  order.sort(function (a, b) {
    var ai = a === CONV ? 999 : ORDER.indexOf(a);
    var bi = b === CONV ? 999 : ORDER.indexOf(b);
    if (ai === -1) ai = 50;
    if (bi === -1) bi = 50;
    return ai - bi;
  });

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
    if (!f) return cats[cat].slice();
    return cats[cat].filter(function (p) { return textOf(p).indexOf(f) !== -1; });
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
    return "report-problem.html?car=" + encodeURIComponent(car) +
      "&part=" + encodeURIComponent(p.partName || "") +
      "&cat=" + encodeURIComponent(p.category || "");
  }

  function reportLink(p) {
    return '<p class="panel-row"><a href="' + esc(reportHref(p)) + '">Wrong info? Tell the site owner →</a></p>';
  }

  function panelHTML(p) {
    var out = '<p class="panel-kicker">' + esc(p.category || "Part") + "</p>" +
      '<h2 class="panel-title">' + esc(p.partName) + "</h2>";

    if (p.uncertain) out += '<p class="panel-hint"><span class="tag grey">Check first</span>Check this one by VIN.</p>';
    if (p.boltOn === false) out += '<p class="panel-hint"><span class="tag">conversion</span>Not a direct bolt-on.</p>';
    if (p.partCode) out += '<p class="panel-row"><b>Code:</b> ' + esc(p.partCode) + "</p>";

    if ((p.fitsVehicles || []).length) {
      out += '<p class="panel-row"><b>Fits</b></p><ul class="panel-list">' +
        p.fitsVehicles.map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("") + "</ul>";
    }
    if ((p.donorVehicles || []).length) {
      out += '<p class="panel-row"><b>' + (p.uncertain ? "Candidate donors — not confirmed" : "Also bolts into") + '</b></p><ul class="panel-list">' +
        p.donorVehicles.map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("") + "</ul>";
    }
    if (p.notes) out += '<p class="panel-row">' + esc(p.notes) + "</p>";

    return out + reportLink(p) + '<div class="panel-legend"><p>Confirm by VIN or OEM part number before buying.</p></div>';
  }

  function detailHTML(p) {
    var out = '<div class="detail">';
    if (p.partCode) out += "<p><b>Code:</b> " + esc(p.partCode) + "</p>";
    if (p.uncertain) out += '<p><span class="tag grey">Check first</span>Check this one by VIN before buying.</p>';
    if (p.boltOn === false) out += '<p><span class="tag">conversion</span>Not a direct bolt-on.</p>';
    if ((p.fitsVehicles || []).length) {
      out += "<p><b>Fits:</b></p><ul>" + p.fitsVehicles.map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("") + "</ul>";
    }
    if ((p.donorVehicles || []).length) {
      out += "<p><b>" + (p.uncertain ? "Candidate donors — not confirmed:" : "Also bolts into:") + "</b></p><ul>" + p.donorVehicles.map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("") + "</ul>";
    }
    if (p.notes) out += "<p>" + esc(p.notes) + "</p>";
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

