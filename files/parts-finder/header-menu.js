/* Interchange Garage — sticky header + slide-in menu.
   One copy of the markup for every page: this script puts it at the top of
   <body> so the header cannot drift between the finder and the family pages. */
(function () {
  "use strict";
  if (document.querySelector(".hm-header")) return;

  var PAGE = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  /* Car pages live under /cars/ — nav links are root-relative to the site root. */
  var BASE = /\/(cars|bulbs)\/[^/]*$/.test(location.pathname) ? "../" : "";
  var STATS = window.INTERCHANGE_STATS || null;

  var NAV = [
    {
      href: "finder.html", label: "Parts Finder", sub: "Pick your car, pick the part",
      icon: '<circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/>'
    },
    {
      href: "cars/index.html", label: "Cars A–Z", sub: "Parts pages by make and model",
      icon: '<path d="M4 16l1.6-5A2 2 0 0 1 7.5 9.5h9A2 2 0 0 1 18.4 11L20 16"/><path d="M3 16h18v4h-2.5M3 20h2.5M8.5 20h7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>'
    },
    {
      href: "bulbs.html", label: "Bulb Lookup", sub: "Headlight and lamp bulb sockets by car",
      icon: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.7 1 1.5 1 2.5h6c0-1 .2-1.8 1-2.5A6 6 0 0 0 12 3Z"/>'
    },
    {
      href: "swaps.html", label: "Engine Swaps", sub: "Swap section — never bolt-on",
      icon: '<path d="M5 8h4l2 3h8M5 16h4l2-3M14 5l5 5-5 5"/>'
    },
    {
      href: "junkyards.html", label: "Junkyards Near You", sub: "968 yards — ZIP not saved, not stored",
      icon: '<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/>'
    },
    {
      href: "bikes.html", label: "Motorcycles", sub: "Bike pilot — 28 bikes, bolt-on only",
      icon: '<circle cx="5.5" cy="17" r="3.2"/><circle cx="18.5" cy="17" r="3.2"/><path d="M5.5 17 9 10h4l2.5 4h3M9 10 7.5 6H5M13 10l-1.5-3.5H14"/>'
    },
    {
      href: "browse-categories.html", label: "Browse Categories", sub: "Brakes, wheels, suspension &amp; more",
      icon: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>'
    },
    {
      href: "junkyard-favorites.html", label: "Junkyard Favorites", sub: "The donor picks everyone hunts",
      icon: '<path d="M12 20.5 4.7 13a4.9 4.9 0 0 1 0-6.9 5 5 0 0 1 7 0l.3.4.3-.4a5 5 0 0 1 7 0 4.9 4.9 0 0 1 0 6.9Z"/>'
    },
    {
      href: "site-roadmap.html", label: "Site Roadmap", sub: "What&rsquo;s done and what&rsquo;s coming",
      icon: '<path d="M4 19.5v-15"/><path d="M4 5c4-2 8 2 12 0v9c-4 2-8-2-12 0"/>'
    },
    {
      href: "my-garage.html", label: "My Garage", sub: "Your cars, kept on this device",
      icon: '<path d="M3 20V9.5l5-2.5v13"/><path d="M8 20V4l7 3v13"/><path d="M15 20h6v-9l-3-1.5V20"/><path d="M2 20h20"/>'
    },
    {
      href: "pull-list.html", label: "Pull list", sub: "What to grab at the yard",
      icon: '<path d="M8 4h9l3 3v13H8z"/><path d="M8 4v16"/><path d="M11 10h6M11 14h6M11 18h4"/><path d="M5.5 7.5 4 9l1.5 1.5M5.5 14 4 15.5 5.5 17"/>'
    },
    {
      href: "report-problem.html", label: "Report a problem", sub: "Wrong info or a broken page",
      icon: '<path d="M12 4.5 21 20H3z"/><line x1="12" y1="10" x2="12" y2="15"/><circle cx="12" cy="17.6" r=".9" fill="currentColor" stroke="none"/>'
    },
    {
      href: "disclaimer.html", label: "Disclaimer", sub: "Use at your own risk",
      icon: '<path d="M12 3.5 20 6.5v6c0 4.4-3.2 7.4-8 9-4.8-1.6-8-4.6-8-9v-6Z"/><path d="M12 8.5v4.5"/><circle cx="12" cy="15.8" r=".9" fill="currentColor" stroke="none"/>'
    }
  ];

  var chev = '<svg class="hm-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><polyline points="9 5 16 12 9 19"/></svg>';

  /* Three groups: finding parts, exploring, and the pages that keep your own
     notes (garage, pull list) plus the one for telling me what is wrong. */
  var navHTML = '<div class="hm-nav-label">Find parts</div>' +
      NAV.slice(0, 6).map(itemHTML).join("") +
      '<div class="hm-nav-label">Explore</div>' + NAV.slice(6, 9).map(itemHTML).join("") +
      '<div class="hm-nav-label">Your yard</div>' + NAV.slice(9, 11).map(itemHTML).join("") +
      '<div class="hm-nav-label">Help</div>' + NAV.slice(11).map(itemHTML).join("");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function fmt(n) {
    return Number(n).toLocaleString("en-US");
  }

  function itemHTML(item) {
    var active = (item.href === PAGE || (BASE && item.href === "cars/index.html" && PAGE === "index.html")) ? " hm-active" : "";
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
      '<a class="hm-logo" href="' + BASE + 'index.html" aria-label="Interchange Garage — home">' +
        '<svg class="hm-nut" viewBox="0 0 48 48" aria-hidden="true">' +
          '<path d="M24 3 41 13.5v21L24 45 7 34.5v-21Z" fill="#ff7a1a"/>' +
          '<circle cx="24" cy="24" r="8.5" fill="#101114"/>' +
        "</svg>" +
        '<span><span class="hm-word">Interchange <em>Garage</em></span><span class="hm-tag">Bolt-on parts finder</span></span>' +
      "</a>" +
      '<div class="hm-right">' +
        '<a class="hm-donate" href="https://donate.stripe.com/eVq3cwezS1Aq02U9Xcb3q00" target="_blank" rel="noopener">☕ Chip in</a>' +
        '<a class="hm-icon" href="' + BASE + 'finder.html" aria-label="Go to the parts finder">' +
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
    '<aside class="hm-drawer" id="hmDrawer" role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden="true">' +
      '<div class="hm-drawer-head"><span class="hm-cond">Menu</span>' +
        '<button class="hm-icon" id="hmCloseBtn" type="button" aria-label="Close menu">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">' +
            '<line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>' +
        "</button>" +
      "</div>" +
      "<nav aria-label=\"Site\">" + navHTML + "</nav>" +
      '<div class="hm-drawer-foot">' + foot + "</div>" +
    "</aside>";

  document.body.insertAdjacentHTML("afterbegin", headerHTML + drawerHTML);
  document.documentElement.className += " hm-has-header";

  var drawer = document.getElementById("hmDrawer");
  var scrim = document.getElementById("hmScrim");
  var menuBtn = document.getElementById("hmMenuBtn");
  var closeBtn = document.getElementById("hmCloseBtn");

  function open() {
    drawer.classList.add("hm-open");
    scrim.classList.add("hm-open");
    drawer.setAttribute("aria-hidden", "false");
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("hm-locked");
    closeBtn.focus();
  }

  function close() {
    drawer.classList.remove("hm-open");
    scrim.classList.remove("hm-open");
    drawer.setAttribute("aria-hidden", "true");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("hm-locked");
  }

  menuBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  scrim.addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("hm-open")) close();
  });

  /* ============ DISCLAIMER GATE ============
     Shown once per browser: the full text has to be accepted before the site
     is usable. The answer is kept in localStorage, so it never asks again.
     The disclaimer page itself is exempt — the text is already on it. */
  var DISC_KEY = "ix.disclaimer.agreed.v1";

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
          "<p>The site and its owner provide this information as-is, with no warranty of any kind, and are not liable for any damage, injury, death or loss arising from the use of this site, its information, or any part found through it. By using this site you accept these terms.</p>" +
        "</div>" +
        '<div class="hm-disc-actions">' +
          '<button class="hm-disc-agree" id="hmDiscAgree" type="button">I agree</button>' +
          '<a class="hm-disc-link" href="' + BASE + 'disclaimer.html">Open the disclaimer page</a>' +
        "</div>" +
      "</div>";

    document.body.appendChild(modal);
    document.body.classList.add("hm-locked");

    var agreeBtn = modal.querySelector("#hmDiscAgree");
    agreeBtn.focus();
    agreeBtn.addEventListener("click", function () {
      rememberAgreement();
      if (modal.parentNode) modal.parentNode.removeChild(modal);
      document.body.classList.remove("hm-locked");
    });
  }
})();
