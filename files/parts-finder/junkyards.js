/* Interchange Garage — junkyards near you.
   Pure no-save: ZIP/location live in memory for this page only. No
   localStorage, sessionStorage or cookies; searching sends nothing anywhere
   (yards + ZIP centers are baked into junkyards-data.js). Only a tap on
   Directions / map / a yard or chain link leaves for Google or that site. */
(function(){
  "use strict";
  var form = document.getElementById("searchForm");
  var zipInput = document.getElementById("zipInput");
  var geoBtn = document.getElementById("geoBtn");
  var statusLine = document.getElementById("statusLine");
  var resultsHead = document.getElementById("resultsHead");
  var resultsTitle = document.getElementById("resultsTitle");
  var resultsSub = document.getElementById("resultsSub");
  var yardList = document.getElementById("yardList");
  var mapToggle = document.getElementById("mapToggle");
  var mapWrap = document.getElementById("mapWrap");
  var mapFrame = document.getElementById("mapFrame");

  var radiusMi = 50;
  var activeFilter = "all";
  var origin = null;          /* {lat, lon, label, zip} — memory only, never stored */
  var chainYards = [];        /* chain yards within radius */
  var indepYards = [];        /* independent snapshot yards within radius */
  var nearestChain = [];      /* closest chain yards regardless of radius */
  var searchToken = 0;        /* stale-response guard */
  var mapOpen = false;

  function esc(s){
    return String(s == null ? "" : s)
      .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
      .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  }
  function haversineMi(lat1, lon1, lat2, lon2){
    var R = 3958.8, p = Math.PI / 180;
    var a = Math.sin((lat2-lat1)*p/2) * Math.sin((lat2-lat1)*p/2) +
            Math.cos(lat1*p) * Math.cos(lat2*p) *
            Math.sin((lon2-lon1)*p/2) * Math.sin((lon2-lon1)*p/2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  }

  /* ---------- copy buttons ---------- */
  function copyText(text, btn){
    function done(ok){
      if (!btn) return;
      var old = btn.textContent;
      btn.textContent = ok ? "Copied ✓" : "Copy failed";
      btn.classList.toggle("copied", ok);
      setTimeout(function(){ btn.textContent = old; btn.classList.remove("copied"); }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){ done(true); }, function(){ fallback(); });
    } else { fallback(); }
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.focus(); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch(e){ ok = false; }
      document.body.removeChild(ta); done(ok);
    }
  }
  document.addEventListener("click", function(e){
    var btn = e.target.closest ? e.target.closest("[data-copy]") : null;
    if (btn) copyText(btn.getAttribute("data-copy"), btn);
  });
  document.getElementById("customCopy").addEventListener("click", function(){
    var v = document.getElementById("customDonor").value.trim();
    if (!v){ document.getElementById("customDonor").focus(); return; }
    copyText(v, this);
  });

  /* ---------- status line (never blocks results) ---------- */
  function setStatus(html, warn){
    statusLine.className = "statusline show" + (warn ? " warn" : "");
    statusLine.innerHTML = html;
  }
  function hideStatus(){ statusLine.className = "statusline"; statusLine.innerHTML = ""; }

  /* ---------- built-in yards (chain list + independent snapshot) ---------- */
  function computeYards(){
    var chain = window.JY_SEED.map(function(r){
      return {
        name: r[0], chain: r[1], street: r[2], city: r[3], state: r[4], zip: r[5],
        lat: r[6], lon: r[7], phone: r[8], hours: r[9], url: r[10],
        address: r[2] + ", " + r[3] + ", " + r[4] + " " + r[5],
        type: "selfserve", source: "chain",
        dist: haversineMi(origin.lat, origin.lon, r[6], r[7])
      };
    }).sort(function(a, b){ return a.dist - b.dist; });
    chainYards = chain.filter(function(y){ return y.dist <= radiusMi; });
    nearestChain = chain.slice(0, 3);
    indepYards = [];
    for (var i = 0; i < window.JY_SNAPSHOT.length; i++){
      var r = window.JY_SNAPSHOT[i];
      var d = haversineMi(origin.lat, origin.lon, r[4], r[5]);
      if (d > radiusMi) continue;
      indepYards.push({
        name: r[0], chain: "", address: r[1] || "", city: r[2] || "", state: r[3] || "",
        lat: r[4], lon: r[5], type: r[6], phone: r[7] || "", hours: r[8] || "",
        url: r[9] || "", source: "independent", dist: d
      });
    }
    indepYards.sort(function(a, b){ return a.dist - b.dist; });
  }

  /* ---------- ZIP lookup (baked-in table, no server) ---------- */
  var zipTable = null;
  function decodeZipTable(){
    if (zipTable) return zipTable;
    zipTable = {};
    var bin = atob(window.JY_ZIP_B64), pos = 0, zip = 0, lat = 0, lon = 0;
    function readVarint(){
      var result = 0, shift = 0, b;
      do { b = bin.charCodeAt(pos++); result |= (b & 0x7f) << shift; shift += 7; } while (b & 0x80);
      return result;
    }
    function unzig(n){ return (n & 1) ? -((n + 1) >> 1) : (n >> 1); }
    while (pos < bin.length){
      zip += readVarint();
      lat += unzig(readVarint());
      lon += unzig(readVarint());
      zipTable[zip] = [lat / 100, lon / 100];
    }
    return zipTable;
  }
  function lookupZip(zip){
    var hit = decodeZipTable()[parseInt(zip, 10)];
    if (!hit) return null;
    return { lat: hit[0], lon: hit[1], label: "ZIP " + zip, zip: zip };
  }

  /* ---------- card rendering ---------- */
  var BADGES = {
    selfserve: { cls: "selfserve", text: "Likely self-serve" },
    salvage:   { cls: "salvage",   text: "Salvage / wrecking" },
    scrap:     { cls: "scrap",     text: "Scrap — call first" }
  };

  function inventoryLink(y){
    var chain = y.chain || "";
    var n = y.name.toLowerCase();
    if (chain === "Pull-A-Part" || n.indexOf("pull-a-part") !== -1)
      return { label: "Search Pull-A-Part inventory", url: "https://www.pullapart.com/inventory" };
    if (chain === "U Pull & Pay" || n.indexOf("u pull") !== -1)
      return { label: "Search U Pull & Pay inventory", url: "https://www.upullandpay.com/inventory" };
    if (chain === "Pick-n-Pull" || n.indexOf("pick-n-pull") !== -1){
      var z = origin && origin.zip ? "&zip=" + encodeURIComponent(origin.zip) : "";
      return { label: "Search Pick-n-Pull inventory",
               url: "https://www.picknpull.com/check-inventory/vehicle-search?distance=500&make=0&model=0&year=" + z };
    }
    if (chain === "Pick Your Part" || n.indexOf("pick your part") !== -1)
      return { label: "Search this yard's inventory", url: y.url || "https://www.pyp.com/locations/" };
    return null;
  }
  function fullAddress(y){
    var where = [y.city, y.state].filter(Boolean).join(", ");
    if (!y.address) return where;
    var a = y.address, lower = a.toLowerCase();
    var hasCity = y.city && lower.indexOf(y.city.toLowerCase()) !== -1;
    var hasState = y.state && new RegExp("\\b" + y.state + "\\b").test(a);
    if (hasCity && hasState) return a;
    if (!where) return a;
    var zipTail = a.match(/^(.*?)[,\s]+(\d{5}(?:-\d{4})?)\s*$/);
    if (zipTail) return zipTail[1] + ", " + where + " " + zipTail[2];
    return a + ", " + where;
  }
  function directionsUrl(y){
    var addr = fullAddress(y);
    var dest = addr ? (y.name + ", " + addr) : (y.lat.toFixed(6) + "," + y.lon.toFixed(6));
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(dest);
  }
  function detailRow(k, v){
    return '<div class="detail"><div class="k">' + k + '</div><div class="v">' + v + "</div></div>";
  }

  function yardCard(y){
    var badge = BADGES[y.type];
    var card = document.createElement("article");
    card.className = "yard";
    var where = [y.city, y.state].filter(Boolean).join(", ");
    var head = document.createElement("button");
    head.className = "yard-head";
    head.type = "button";
    head.setAttribute("aria-expanded", "false");
    head.innerHTML =
      '<span class="yard-main">' +
        '<span class="yard-name">' + esc(y.name) + "</span>" +
        '<span class="yard-meta"><span class="badge ' + badge.cls + '">' + badge.text + "</span>" +
        ((y.source === "chain" || /pick your part|lkq self service/i.test(y.name)) ? '<span class="badge source">Chain yard</span>' : '<span class="badge source">Independent</span>') +
        "<span>" + esc(where) + "</span>" +
        "</span></span>" +
      '<span class="yard-dist"><span class="mi">' + y.dist.toFixed(1) + '</span><br><span class="unit">mi away</span></span>' +
      '<svg class="chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

    var rows = "";
    rows += detailRow("Address", y.address ? esc(fullAddress(y))
      : esc(fullAddress(y)) + ' <span class="missing">— street address not in the built-in list; use Directions or call ahead.</span>');
    rows += detailRow("Hours", y.hours
      ? esc(y.hours) + (y.source === "chain"
          ? ' <span class="missing">(seasonal — check the yard page for current hours)</span>' : "")
      : '<span class="missing">' + (y.source === "chain"
          ? "Check the yard page — hours are seasonal and change."
          : "Not listed — call ahead.") + "</span>");
    if (y.phone){
      rows += detailRow("Phone", '<a href="tel:' + esc(y.phone.replace(/[^+0-9]/g, "")) + '">' + esc(y.phone) + "</a>");
    } else {
      rows += detailRow("Phone", '<span class="missing">' + (y.source === "chain"
        ? "See the yard page."
        : "Not listed — call ahead.") + "</span>");
    }

    var inv = inventoryLink(y);
    var actions = '<div class="yard-actions">';
    if (inv) actions += '<a class="action-link primary" href="' + esc(inv.url) + '" target="_blank" rel="noopener">' + esc(inv.label) + "</a>";
    actions += '<a class="action-link" href="' + esc(directionsUrl(y)) + '" target="_blank" rel="noopener">Directions</a>';
    if (y.source === "chain" && (y.chain === "Pull-A-Part" || y.chain === "U Pull & Pay")){
      actions += '<a class="action-link" href="' + esc(y.url) + '" target="_blank" rel="noopener">Yard page</a>';
    } else if (y.source === "chain" && y.chain === "Pick-n-Pull"){
      actions += '<a class="action-link" href="https://row52.com/Yards/GetYardList" target="_blank" rel="noopener">Row52 alerts</a>';
    } else if (y.source === "independent" && y.url){
      actions += '<a class="action-link" href="' + esc(y.url) + '" target="_blank" rel="noopener">Website</a>';
    }
    actions += "</div>";

    var note = "";
    if (y.type === "scrap"){
      note = '<p class="call-note">This looks like a scrap/recycling yard in the built-in list. It may not sell car parts or let you pull your own — call first so you don\'t waste a trip.</p>';
    } else if (y.source === "independent" && (!y.phone || !y.hours)){
      note = '<p class="call-note">Some details aren\'t in the built-in list. Call ahead (or check the yard\'s site) to confirm hours and that they\'re self-serve before driving out.</p>';
    }

    var body = document.createElement("div");
    body.className = "yard-body";
    body.innerHTML = rows + actions + note;
    head.addEventListener("click", function(){
      var open = card.classList.toggle("open");
      head.setAttribute("aria-expanded", open ? "true" : "false");
    });
    card.appendChild(head);
    card.appendChild(body);
    return card;
  }

  function render(){
    if (!origin) return;
    var combined = chainYards.concat(indepYards).sort(function(a, b){ return a.dist - b.dist; });
    resultsHead.className = "results-head show";
    resultsTitle.textContent = combined.length === 1 ? "1 yard found" : combined.length + " yards found";
    resultsSub.textContent = "Within " + radiusMi + " miles of " + origin.label + " — " +
      chainYards.length + (chainYards.length === 1 ? " chain yard" : " chain yards") +
      " + " + indepYards.length + (indepYards.length === 1 ? " independent yard" : " independent yards") +
      " from the built-in list (checked December 23, 2026). Closest first; distances are straight-line — " +
      "driving will be longer. Tap a yard for address, hours, inventory search, and directions.";
    updateMap();

    var shown = combined.filter(function(y){
      return activeFilter === "all" || y.type === activeFilter;
    });
    yardList.innerHTML = "";
    var frag = document.createDocumentFragment();

    if (shown.length === 0){
      var note = document.createElement("div");
      note.className = "section-note";
      if (combined.length > 0){
        note.innerHTML = '<span class="big">None in this category</span><p>No yards here match that filter. Tap \u201cAll yards\u201d to see everything found.</p>';
      } else {
        note.innerHTML = '<span class="big">No yards found within ' + radiusMi + ' miles</span>' +
          "<p>That doesn't mean there are none — small independent yards are spotty in free data, and chain yards cluster around bigger towns. " +
          (radiusMi < 75 ? "Try a wider radius, check " : "Check ") +
          "the chain locators below, and see the closest chain yards under this note. Coverage is thin in the rural South and West and most of New England, and some states have no yards in the list yet.</p>" +
          (radiusMi < 75 ? '<div class="retry-row"><button class="btn-ghost" type="button" id="widenBtn">Widen to 75 miles</button></div>' : "");
      }
      frag.appendChild(note);
    } else {
      shown.forEach(function(y){ frag.appendChild(yardCard(y)); });
    }

    if (chainYards.length === 0 && nearestChain.length){
      var h = document.createElement("div");
      h.className = "section-note";
      h.innerHTML = '<span class="big">Closest chain yards</span><p>Farther than ' + radiusMi +
        ' miles, but these are the nearest self-serve chain yards in the built-in list — worth knowing before a parts run.</p>';
      frag.appendChild(h);
      nearestChain.forEach(function(y){ frag.appendChild(yardCard(y)); });
    } else if (combined.length > 0 && combined.length <= 4){
      var thin = document.createElement("div");
      thin.className = "section-note";
      thin.innerHTML = '<span class="big">Coverage is thin out here</span>' +
        "<p>Only " + combined.length + (combined.length === 1 ? " yard" : " yards") +
        " showed up within " + radiusMi + " miles in the built-in list. There are almost certainly more — " +
        "they just aren't in the free data it was built from. Check the chain locators below and widen the radius if you're willing to drive.</p>";
      frag.appendChild(thin);
    }
    yardList.appendChild(frag);
    var widen = document.getElementById("widenBtn");
    if (widen) widen.addEventListener("click", function(){ setRadius(75); });
  }

  /* ---------- map embed (free, no key) ---------- */
  function mapSrc(){
    var q = origin.zip
      ? "salvage yard near " + origin.zip
      : "salvage yard near " + origin.lat.toFixed(5) + "," + origin.lon.toFixed(5);
    return "https://www.google.com/maps?q=" + encodeURIComponent(q) + "&output=embed";
  }
  function updateMap(){
    if (mapOpen && origin){
      var src = mapSrc();
      if (mapFrame.getAttribute("src") !== src) mapFrame.setAttribute("src", src);
    }
  }
  mapToggle.addEventListener("click", function(){
    mapOpen = !mapOpen;
    mapWrap.className = "map-wrap" + (mapOpen ? " show" : "");
    mapToggle.textContent = mapOpen ? "Hide map" : "Show map";
    mapToggle.setAttribute("aria-pressed", mapOpen ? "true" : "false");
    mapToggle.setAttribute("aria-expanded", mapOpen ? "true" : "false");
    updateMap();
  });

  /* ---------- search flow ---------- */
  var dataState = window.JY_SEED ? "ready" : "idle", dataWaiters = [];
  function loadData(cb){
    if (dataState === "ready") { cb(); return; }
    dataWaiters.push(cb);
    if (dataState === "loading") return;
    dataState = "loading";
    var s = document.createElement("script");
    s.src = "junkyards-data.js?v=20270101p3";
    s.onload = function(){ dataState = "ready"; var w = dataWaiters; dataWaiters = []; w.forEach(function(fn){ fn(); }); };
    s.onerror = function(){ dataState = "idle"; dataWaiters = []; setStatus('<span><strong>Yard list did not load.</strong> Check your connection and try again.</span>', true); };
    document.head.appendChild(s);
  }
  if ("requestIdleCallback" in window) requestIdleCallback(function(){ loadData(function(){}); }, { timeout: 3000 });

  function startSearch(org){
    origin = org;
    searchToken++;
    computeYards();         /* instant — everything is built into the page */
    hideStatus();
    render();
    if (org.zip){
      document.getElementById("chainPickNPull").href =
        "https://www.picknpull.com/locations/search-results;zip=" + encodeURIComponent(org.zip) + ";div=All;distance=100";
    }
  }

  form.addEventListener("submit", function(e){
    e.preventDefault();
    var zip = zipInput.value.trim();
    if (!/^\d{5}$/.test(zip)){
      setStatus('<span><strong>Check that ZIP</strong> — enter a 5-digit US ZIP code.</span>', true);
      zipInput.focus();
      return;
    }
    if (dataState !== "ready") { setStatus('<span>Loading the yard list…</span>'); loadData(function(){ form.dispatchEvent(new Event("submit", { cancelable: true })); }); return; }
    var org = lookupZip(zip);
    if (!org){
      setStatus('<span><strong>ZIP not in the built-in table.</strong> ZIP ' + esc(zip) +
        ' may be a PO-box-only or brand-new ZIP. Try a nearby town\'s ZIP, or tap \u201cUse my location\u201d instead.</span>', true);
      zipInput.focus();
      return;
    }
    startSearch(org);
  });

  geoBtn.addEventListener("click", function(){
    if (!("geolocation" in navigator)){
      setStatus('<span><strong>Location not available</strong> in this browser. Type your ZIP instead — it works just as well.</span>', true);
      return;
    }
    setStatus('<span class="spinner" aria-hidden="true"></span><span>Getting your location… your browser will ask permission. It\'s used once for this search and never saved.</span>');
    navigator.geolocation.getCurrentPosition(function(pos){
      loadData(function(){ startSearch({
        lat: pos.coords.latitude,
        lon: pos.coords.longitude,
        label: "your current location",
        zip: null
      }); });
    }, function(){
      setStatus('<span><strong>No location permission.</strong> That\'s fine — type your ZIP above instead. Nothing was saved either way.</span>', true);
    }, { timeout: 15000, maximumAge: 0 });
  });

  /* ---------- radius + filters ---------- */
  var pills = document.querySelectorAll(".pill[data-radius]");
  function setRadius(mi){
    radiusMi = mi;
    pills.forEach(function(x){
      x.setAttribute("aria-pressed", x.getAttribute("data-radius") === String(mi) ? "true" : "false");
    });
    if (origin){
      searchToken++;
      computeYards();       /* instant re-render at new radius */
      render();
    }
  }
  pills.forEach(function(p){
    p.addEventListener("click", function(){
      var mi = parseInt(p.getAttribute("data-radius"), 10);
      if (mi !== radiusMi) setRadius(mi);
    });
  });

  var chips = document.querySelectorAll(".filter-chip[data-filter]");
  chips.forEach(function(c){
    c.addEventListener("click", function(){
      activeFilter = c.getAttribute("data-filter");
      chips.forEach(function(x){ x.setAttribute("aria-pressed", x === c ? "true" : "false"); });
      render();
    });
  });

  zipInput.addEventListener("focus", function(){ zipInput.select(); });

  /* Donor helper auto-filled from the finder part view: donor car names only
     ride in the URL (part/car/donors) — never a ZIP or location. */
  (function donorFromPart(){
    var q = new URLSearchParams(location.search);
    var donors = (q.get("donors") || "").split("|").map(function(s){ return s.trim(); })
      .filter(Boolean).slice(0, 12);
    if (!donors.length) return;
    var part = (q.get("part") || "").slice(0, 120);
    var car = (q.get("car") || "").slice(0, 120);
    var rows = donors.map(function(d){
      var status = "";
      if (/~v$/.test(d)) { status = "Verified bolt-on donor"; d = d.slice(0, -2); }
      else if (/~c$/.test(d)) { status = "Check first donor"; d = d.slice(0, -2); }
      d = d.slice(0, 100);
      return '<div class="copy-line" style="margin-top:8px">' +
        '<div class="copy-text">' + esc(d) +
        (status ? ' <span style="color:var(--faint);font-weight:500">(' + status + ")</span>" : "") +
        '</div><button class="btn-copy" type="button" data-copy="' + esc(d) + '" aria-label="Copy donor car ' + esc(d) + '">Copy</button></div>';
    }).join("");
    document.getElementById("donorFromPart").innerHTML =
      '<div class="donor-row"><div class="part">For your part' +
      (part ? ": " + esc(part) : "") + (car ? " (" + esc(car) + ")" : "") + "</div>" +
      '<div class="donors">These donor cars came from the finder. Copy one, then paste it ' +
      "into a yard's inventory search below. Check first still means compare the spec " +
      "before you pull.</div>" + rows + "</div>";
    var ex = document.getElementById("donorExamples");
    if (ex) ex.hidden = true;
  })();

  yardList.innerHTML = '<div class="section-note"><span class="big">Enter your ZIP to see yards</span>' +
    "<p>Closest first, straight-line distance, from the built-in list of 968 yards " +
    "(checked December 2026). Your ZIP is matched on this page only — it is not saved, " +
    "not stored, and not sent anywhere by searching.</p></div>";
})();
