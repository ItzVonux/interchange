/* Interchange Garage — sticky header + slide-in menu.
   One copy of the markup for every page: this script puts it at the top of
   <body> so the header cannot drift between the finder and the family pages. */
(function () {
  "use strict";
  if (document.querySelector(".hm-header")) return;

  var PAGE = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (!PAGE) PAGE = "index.html";
  if (PAGE.indexOf(".") < 0) PAGE += ".html";   /* clean URLs: /finder == finder.html */
  /* Car pages live under /cars/ — nav links are root-relative to the site root. */
  var BASE = /\/(cars|bulbs)\/[^/]*$/.test(location.pathname) ? "../" : "";
  var STATS = window.INTERCHANGE_STATS || null;

  var NAV = [
    {
      href: "finder", label: "Parts Finder", sub: "Pick your car, pick the part",
      icon: '<circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/>'
    },
    {
      href: "finder?mode=reverse", label: "Reverse Lookup", sub: "I have the part — what does it fit?",
      icon: '<path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/>'
    },
    {
      href: "finder#vinBox", label: "Decode a VIN", sub: "Not saved, not sent anywhere",
      icon: '<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 11v3M11 11v3M15 11v3"/>'
    },
    {
      href: "cars/", label: "Cars A–Z", sub: "Parts pages by make and model",
      icon: '<path d="M4 16l1.6-5A2 2 0 0 1 7.5 9.5h9A2 2 0 0 1 18.4 11L20 16"/><path d="M3 16h18v4h-2.5M3 20h2.5M8.5 20h7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>'
    },
    {
      href: "bulbs", label: "Bulb Lookup", sub: "Headlight and lamp bulb sockets by car",
      icon: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.7 1 1.5 1 2.5h6c0-1 .2-1.8 1-2.5A6 6 0 0 0 12 3Z"/>'
    },
    {
      href: "fluids", label: "Fluids &amp; Lug Torque", sub: "Oil, coolant, trans fluid — 78 cars so far",
      icon: '<path d="M12 3s6 6.6 6 11a6 6 0 1 1-12 0c0-4.4 6-11 6-11Z"/><path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5"/>'
    },
    {
      href: "swaps", label: "Engine Swaps", sub: "Swap section — never bolt-on",
      icon: '<path d="M5 8h4l2 3h8M5 16h4l2-3M14 5l5 5-5 5"/>'
    },
    {
      href: "junkyards", label: "Junkyards Near You", sub: "967 yards — ZIP not saved, not stored",
      icon: '<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/>'
    },
    {
      href: "bikes", label: "Motorcycles", sub: "403 bikes · 767 entries · bolt-on only",
      icon: '<circle cx="5.5" cy="17" r="3.2"/><circle cx="18.5" cy="17" r="3.2"/><path d="M5.5 17 9 10h4l2.5 4h3M9 10 7.5 6H5M13 10l-1.5-3.5H14"/>'
    },
    {
      href: "classics", label: "Classics 1955–1969", sub: "Tri-Five, Mustang, Camaro, Beetle & more",
      icon: '<path d="M3 17l2-6a2 2 0 0 1 2-1.5h10A2 2 0 0 1 19 11l2 6"/><path d="M3 17h18v3h-2.5M3 20h2.5"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>'
    },
    {
      href: "browse-categories", label: "Browse Categories", sub: "Brakes, wheels, suspension &amp; more",
      icon: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>'
    },
    {
      href: "junkyard-favorites", label: "Junkyard Favorites", sub: "The donor picks everyone hunts",
      icon: '<path d="M12 20.5 4.7 13a4.9 4.9 0 0 1 0-6.9 5 5 0 0 1 7 0l.3.4.3-.4a5 5 0 0 1 7 0 4.9 4.9 0 0 1 0 6.9Z"/>'
    },
    {
      href: "site-roadmap", label: "Site Roadmap", sub: "What&rsquo;s done and what&rsquo;s coming",
      icon: '<path d="M4 19.5v-15"/><path d="M4 5c4-2 8 2 12 0v9c-4 2-8-2-12 0"/>'
    },
    {
      href: "my-garage", label: "My Garage", sub: "Your cars, kept on this device",
      icon: '<path d="M3 20V9.5l5-2.5v13"/><path d="M8 20V4l7 3v13"/><path d="M15 20h6v-9l-3-1.5V20"/><path d="M2 20h20"/>'
    },
    {
      href: "pull-list", label: "Pull list", sub: "What to grab at the yard",
      icon: '<path d="M8 4h9l3 3v13H8z"/><path d="M8 4v16"/><path d="M11 10h6M11 14h6M11 18h4"/><path d="M5.5 7.5 4 9l1.5 1.5M5.5 14 4 15.5 5.5 17"/>'
    },
    {
      href: "submit-a-fit", label: "Submit a Fit", sub: "Bolted it on? Checked before it shows",
      icon: '<path d="M12 5v14M5 12h14"/>'
    },
    {
      href: "report-problem", label: "Report a problem", sub: "Wrong info or a broken page",
      icon: '<path d="M12 4.5 21 20H3z"/><line x1="12" y1="10" x2="12" y2="15"/><circle cx="12" cy="17.6" r=".9" fill="currentColor" stroke="none"/>'
    },
    {
      href: "disclaimer", label: "Disclaimer", sub: "Use at your own risk",
      icon: '<path d="M12 3.5 20 6.5v6c0 4.4-3.2 7.4-8 9-4.8-1.6-8-4.6-8-9v-6Z"/><path d="M12 8.5v4.5"/><circle cx="12" cy="15.8" r=".9" fill="currentColor" stroke="none"/>'
    }
  ];

  var chev = '<svg class="hm-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><polyline points="9 5 16 12 9 19"/></svg>';

  /* Three groups: finding parts, exploring, and the pages that keep your own
     notes (garage, pull list) plus the one for telling me what is wrong. */
  var navHTML = '<div class="hm-nav-label">Find parts</div>' +
      NAV.slice(0, 10).map(itemHTML).join("") +
      '<div class="hm-nav-label">Explore</div>' + NAV.slice(10, 13).map(itemHTML).join("") +
      '<div class="hm-nav-label">Your yard</div>' + NAV.slice(13, 16).map(itemHTML).join("") +
      '<div class="hm-nav-label">Help</div>' + NAV.slice(16).map(itemHTML).join("");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function fmt(n) {
    return Number(n).toLocaleString("en-US");
  }

  function itemHTML(item) {
    var itemPage = item.href.split(/[?#]/)[0];
    if (itemPage && itemPage.indexOf(".") < 0 && itemPage.slice(-1) !== "/") itemPage += ".html";
    var isReverse = /[?&]mode=reverse/.test(location.search);
    var active = ((itemPage === PAGE && !/[?#]/.test(item.href) && !(PAGE === "finder.html" && isReverse)) ||
      (item.href === "finder?mode=reverse" && PAGE === "finder.html" && isReverse) ||
      (BASE && item.href === "cars/" && PAGE === "index.html")) ? " hm-active" : "";
    return '<a class="hm-nav-item' + active + '" href="' + BASE + item.href + '"' +
      (active ? ' aria-current="page"' : "") + ">" +
      '<span class="hm-nav-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      item.icon + "</svg></span>" +
      "<span><span class=\"hm-nav-name\">" + item.label + '</span><span class="hm-nav-sub">' + item.sub + "</span></span>" +
      chev + "</a>";
  }

  var headerHTML =
    '<header class="hm-header" role="banner">' +
      '<div class="hm-left">' +
        '<button class="hm-icon" id="hmMenuBtn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="hmDrawer">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">' +
            '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
        "</button>" +
      "</div>" +
      '<a class="hm-logo" href="' + (BASE || "./") + '" aria-label="Interchange Garage — home">' +
        '<svg class="hm-nut" viewBox="0 0 48 48" aria-hidden="true">' +
          '<path d="M24 3 41 13.5v21L24 45 7 34.5v-21Z" fill="#ff7a1a"/>' +
          '<circle cx="24" cy="24" r="8.5" fill="#101114"/>' +
        "</svg>" +
        '<span><span class="hm-word">Interchange <em>Garage</em></span><span class="hm-tag">Bolt-on parts finder</span></span>' +
      "</a>" +
      '<div class="hm-right">' +
        '<a class="hm-icon" href="' + BASE + 'finder" aria-label="Go to the parts finder">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
            '<circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>' +
        "</a>" +
      "</div>" +
    "</header>";

  var foot = STATS
    ? "<strong>" + fmt(STATS.entries) + "</strong> parts entries · <strong>" + fmt(STATS.verified) +
      "</strong> verified bolt-ons · <strong>" + fmt(STATS.vehicles) + "</strong> vehicles"
    : "<strong>—</strong> parts entries · <strong>—</strong> verified bolt-ons · <strong>—</strong> vehicles";

  /* Page footer make count: from the generated stats, never a typed number. */
  var footMakes = document.getElementById("footMakes");
  if (footMakes && STATS && STATS.makes) footMakes.textContent = fmt(STATS.makes);

  var drawerHTML =
    '<div class="hm-scrim" id="hmScrim"></div>' +
    '<aside class="hm-drawer" id="hmDrawer" role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden="true" inert>' +
      '<div class="hm-drawer-head"><span class="hm-cond">Menu</span>' +
        '<button class="hm-icon" id="hmCloseBtn" type="button" aria-label="Close menu">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">' +
            '<line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>' +
        "</button>" +
      "</div>" +
      "<nav aria-label=\"Site\">" + navHTML + "</nav>" +
      '<div class="hm-drawer-foot">' + foot + "</div>" +
    "</aside>";

  document.body.insertAdjacentHTML("afterbegin",
    '<a class="hm-skip" href="#main">Skip to content</a>' + headerHTML + drawerHTML);

  /* Chip-in lives at the end of the disclaimer strip, right under the
     EN/ES pill in the header — not in the header itself. Pages with no
     disclaimer strip get a slim bar in the same spot under the header. */
  var chip = document.createElement("a");
  chip.className = "hm-donate hm-donate-strip";
  chip.href = "https://donate.stripe.com/eVq3cwezS1Aq02U9Xcb3q00";
  chip.target = "_blank";
  chip.rel = "noopener";
  chip.textContent = "☕ Chip in";
  chip.addEventListener("click", function (e) {
    /* Inside the disclaimer <summary>: open Stripe, never toggle the strip. */
    e.preventDefault(); e.stopPropagation();
    window.open(chip.href, "_blank", "noopener");
  });
  var stripSummary = document.querySelector(".hm-disc-strip > summary");
  if (stripSummary) {
    stripSummary.appendChild(chip);
  } else {
    var chipBar = document.createElement("div");
    chipBar.className = "hm-chipbar";
    chipBar.appendChild(chip);
    var hdr = document.querySelector(".hm-header");
    if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(chipBar, hdr.nextSibling);
  }
  document.documentElement.className += " hm-has-header";

  var drawer = document.getElementById("hmDrawer");
  var scrim = document.getElementById("hmScrim");
  var menuBtn = document.getElementById("hmMenuBtn");
  var closeBtn = document.getElementById("hmCloseBtn");

  function setBackgroundInert(on, keep) {
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (keep.indexOf(el) >= 0) return;
      if (on) el.setAttribute("inert", "");
      else if (el !== drawer || drawer.classList.contains("hm-open")) el.removeAttribute("inert");
    });
  }
  function trapTab(e, box) {
    var focusables = box.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function open() {
    drawer.removeAttribute("inert");
    drawer.classList.add("hm-open");
    scrim.classList.add("hm-open");
    drawer.setAttribute("aria-hidden", "false");
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("hm-locked");
    setBackgroundInert(true, [drawer, scrim]);
    closeBtn.focus();
  }

  function close() {
    drawer.classList.remove("hm-open");
    scrim.classList.remove("hm-open");
    drawer.setAttribute("aria-hidden", "true");
    drawer.setAttribute("inert", "");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("hm-locked");
    setBackgroundInert(false, [drawer, scrim]);
    menuBtn.focus();
  }

  menuBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  scrim.addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (!drawer.classList.contains("hm-open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "Tab") trapTab(e, drawer);
  });

  /* ============ DISCLAIMER GATE ============
     Shown once per browser: the full text has to be accepted before the site
     is usable. The answer is kept in localStorage, so it never asks again.
     The disclaimer page itself is exempt — the text is already on it. */
  var DISC_KEY = "ix.disclaimer.agreed.v2";

  function alreadyAgreed() {
    try { return localStorage.getItem(DISC_KEY) === "1"; } catch (e) { return false; }
  }

  function rememberAgreement() {
    try { localStorage.setItem(DISC_KEY, "1"); } catch (e) { /* private mode */ }
  }

  if (PAGE !== "disclaimer.html" && !alreadyAgreed()) {
    var modal = document.createElement("div");
    modal.className = "hm-disc-modal";
    modal.id = "hmDiscModal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "hmDiscTitle");
    modal.innerHTML =
      '<div class="hm-disc-dialog">' +
        '<p class="hm-disc-kicker">Before you use this site</p>' +
        '<h2 class="hm-disc-title" id="hmDiscTitle">DISCLAIMER — USE AT YOUR OWN RISK</h2>' +
        '<div class="hm-disc-text">' +
          "<p>Interchange Garage lists parts that bolt on directly based on public factory specs, parts catalogues and owner sources. A part being listed as a direct bolt-on fit does not guarantee it will fit your exact car, be in safe or usable condition, or perform safely. Donor parts come from different makes, models, years and trims, and can differ in condition, wear, recalls, options and small variations not shown in published specs.</p>" +
          "<p>Always verify fitment yourself before buying or fitting a part — check the VIN, the OEM part number and the measurements — and have the work done or checked by a qualified mechanic if you are not sure.</p>" +
          "<p>No guarantee the information here is accurate or complete — treat every listing as a starting point and verify it yourself. Brakes, steering and suspension are safety-critical: double-check those extra carefully, and if in doubt, do not fit the part.</p>" +
          "<p>Torque specs on this site are a guide only — confirm them against the factory service manual for your exact car. All make and model names and logos are trademarks of their owners; this site is not affiliated with or endorsed by any car maker.</p>" +
          "<p>The site and its owner provide this information as-is, with no warranty of any kind, and are not liable for any damage, injury, death or loss arising from the use of this site, its information, or any part found through it. By using this site you accept these terms.</p>" +
        "</div>" +
        '<div class="hm-disc-actions">' +
          '<button class="hm-disc-agree" id="hmDiscAgree" type="button">I agree</button>' +
          '<a class="hm-disc-link" href="' + BASE + 'disclaimer">Open the disclaimer page</a>' +
        "</div>" +
      "</div>";

    document.body.appendChild(modal);
    document.body.classList.add("hm-locked");
    setBackgroundInert(true, [modal]);
    modal.addEventListener("keydown", function (e) {
      if (e.key === "Tab") trapTab(e, modal);
    });

    var agreeBtn = modal.querySelector("#hmDiscAgree");
    agreeBtn.focus();
    agreeBtn.addEventListener("click", function () {
      rememberAgreement();
      setBackgroundInert(false, [modal]);
      if (modal.parentNode) modal.parentNode.removeChild(modal);
      document.body.classList.remove("hm-locked");
    });
  }
})();

/* Spanish phase 1: load the EN/ES toggle + dictionary next to this script. */
(function () {
  "use strict";
  if (window.IG_I18N || document.querySelector('script[src*="i18n-es.js"]')) return;
  var cur = document.currentScript;
  var src = cur && cur.src ? cur.src.replace(/header-menu\.js(\?.*)?$/, "i18n-es.js?v=20270101es1") : "i18n-es.js?v=20270101es1";
  var s = document.createElement("script");
  s.src = src;
  s.defer = true;
  document.head.appendChild(s);
})();
