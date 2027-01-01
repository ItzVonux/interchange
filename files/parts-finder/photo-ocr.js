/* Photo part-number search: read in this browser only.
   The photo is never uploaded, saved, or sent anywhere. The OCR reader
   library itself downloads from a pinned CDN on first use (about 7 MB),
   then the browser caches it. Nothing about the photo leaves the device. */
(function () {
  "use strict";
  var takeBtn = document.getElementById("photoTakeBtn");
  var chooseBtn = document.getElementById("photoChooseBtn");
  var takeInput = document.getElementById("photoTakeInput");
  var chooseInput = document.getElementById("photoChooseInput");
  var status = document.getElementById("photoStatus");
  var result = document.getElementById("photoResult");
  if (!takeBtn || !chooseBtn || !takeInput || !chooseInput) return;

  var CDN = "https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/";
  var scriptPromise = null;
  var workerPromise = null;

  function say(text) { if (status) status.textContent = text || ""; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>\"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function loadReader() {
    if (window.Tesseract) return Promise.resolve();
    if (!scriptPromise) {
      scriptPromise = new Promise(function (resolve, reject) {
        var s = document.createElement("script");
        s.src = CDN + "tesseract.min.js";
        s.onload = resolve;
        s.onerror = function () { scriptPromise = null; reject(new Error("reader load")); };
        document.head.appendChild(s);
      });
    }
    return scriptPromise;
  }

  function getWorker() {
    if (!workerPromise) {
      workerPromise = loadReader().then(function () {
        return window.Tesseract.createWorker("eng", 1, {
          workerPath: CDN + "worker.min.js",
          corePath: "https://cdn.jsdelivr.net/npm/tesseract.js-core@7.0.0",
          langPath: "https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng@1.0.0/4.0.0_best_int",
          cacheMethod: "none",
          logger: function (m) {
            if (m && m.status === "recognizing text") {
              say("Reading the photo… " + Math.round((m.progress || 0) * 100) + "%");
            }
          }
        });
      }).catch(function (e) { workerPromise = null; throw e; });
    }
    return workerPromise;
  }

  function candidatesFrom(text) {
    var seen = {}, out = [];
    function add(raw) {
      var c = String(raw || "").toUpperCase().replace(/[^A-Z0-9.\/-]/g, "").replace(/^[.\/-]+|[.\/-]+$/g, "");
      var norm = c.replace(/[^A-Z0-9]/g, "");
      if (norm.length < 4 || norm.length > 24) return;
      if (!/\d/.test(norm)) return;
      if (seen[norm]) return;
      seen[norm] = true;
      out.push(c);
    }
    var lines = String(text || "").toUpperCase().split(/\n+/);
    lines.forEach(function (line) {
      var toks = line.match(/[A-Z0-9][A-Z0-9.\/-]{2,}/g) || [];
      toks.forEach(add);
      for (var i = 0; i + 1 < toks.length; i++) add(toks[i] + toks[i + 1]);
      add(line.replace(/\s+/g, ""));
    });
    return out.slice(0, 12);
  }

  function showCandidates(cands, note) {
    if (!result) return;
    if (!cands.length) {
      result.innerHTML = "<p>Couldn't read a part number from that photo. Get closer so the number fills the frame, avoid glare, and try again — or type the number into the search box above.</p>";
      return;
    }
    result.innerHTML =
      "<p><b>Check the number before you search</b> — photo reading can mix up 0/O and 1/I. Tap the right one, or fix it and search.</p>" +
      (note ? "<p>" + esc(note) + "</p>" : "") +
      '<div class="photochips">' + cands.map(function (c) {
        return '<button type="button" class="chipbtn" data-photo-num="' + esc(c) + '">' + esc(c) + "</button>";
      }).join("") + "</div>" +
      '<div class="hg-padrow"><div class="hg-padfield"><input id="photoNumInput" type="text" value="' + esc(cands[0]) +
      '" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Part number read from photo" /></div>' +
      '<button type="button" id="photoSearchBtn">Search this number</button></div>';
    function search(num) {
      var input = document.getElementById("searchInput");
      var form = document.getElementById("searchForm");
      if (!input || !form || !num) return;
      input.value = num;
      form.dispatchEvent(new Event("submit", { cancelable: true }));
      input.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    Array.prototype.forEach.call(result.querySelectorAll("[data-photo-num]"), function (b) {
      b.addEventListener("click", function () { search(b.getAttribute("data-photo-num")); });
    });
    document.getElementById("photoSearchBtn").addEventListener("click", function () {
      search(document.getElementById("photoNumInput").value.trim());
    });
  }

  function prepCanvas(file) {
    function draw(source, w, h) {
      var scale = Math.min(1, 2000 / Math.max(w, h));
      var canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      var ctx = canvas.getContext("2d");
      ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
      var img = ctx.getImageData(0, 0, canvas.width, canvas.height);
      var d = img.data;
      for (var i = 0; i < d.length; i += 4) {
        var g = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        g = Math.max(0, Math.min(255, (g - 128) * 1.35 + 128));
        d[i] = d[i + 1] = d[i + 2] = g;
      }
      ctx.putImageData(img, 0, 0);
      return canvas;
    }
    if (window.createImageBitmap) {
      return createImageBitmap(file, { imageOrientation: "from-image" }).then(function (bmp) {
        var c = draw(bmp, bmp.width, bmp.height);
        if (bmp.close) bmp.close();
        return c;
      }).catch(function () { return prepViaImg(file, draw); });
    }
    return prepViaImg(file, draw);
  }

  function prepViaImg(file, draw) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try { resolve(draw(img, img.naturalWidth, img.naturalHeight)); }
        catch (e) { reject(e); }
        URL.revokeObjectURL(url);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("decode")); };
      img.src = url;
    });
  }

  function tryBarcode(canvas) {
    if (!("BarcodeDetector" in window)) return Promise.resolve([]);
    try {
      var det = new window.BarcodeDetector({
        formats: ["code_128", "code_39", "code_93", "data_matrix", "qr_code", "upc_a", "upc_e", "ean_13"]
      });
      return det.detect(canvas).then(function (codes) {
        return (codes || []).map(function (c) { return c.rawValue; }).filter(Boolean);
      }).catch(function () { return []; });
    } catch (e) { return Promise.resolve([]); }
  }

  function handle(file) {
    if (!file) return;
    say("Loading the reader — about 7 MB the first time, then it's cached…");
    if (result) result.innerHTML = "";
    prepCanvas(file).then(function (canvas) {
      return tryBarcode(canvas).then(function (barcodes) {
        return getWorker().then(function (worker) {
          say("Reading the photo…");
          return worker.setParameters({ tessedit_pageseg_mode: "11" })
            .then(function () { return worker.recognize(canvas); })
            .then(function (res) {
              var cands = candidatesFrom(res && res.data && res.data.text);
              barcodes.forEach(function (b) {
                candidatesFrom(b).forEach(function (c) {
                  if (cands.indexOf(c) < 0) cands.unshift(c);
                });
              });
              say("");
              showCandidates(cands.slice(0, 12),
                barcodes.length ? "A barcode was also read — check it is the part number, not the box UPC." : "");
            });
        });
      });
    }).catch(function () {
      say("");
      if (result) {
        result.innerHTML = "<p>The photo reader didn't load (or that photo type can't be opened here). Check your connection and try again, or type the number into the search box above — that always works.</p>";
      }
    });
  }

  takeBtn.addEventListener("click", function () { takeInput.click(); });
  chooseBtn.addEventListener("click", function () { chooseInput.click(); });
  [takeInput, chooseInput].forEach(function (input) {
    input.addEventListener("change", function () {
      var f = input.files && input.files[0];
      input.value = "";
      handle(f);
    });
  });
  window.addEventListener("pagehide", function () {
    if (workerPromise) {
      workerPromise.then(function (w) { return w.terminate(); }).catch(function () {});
      workerPromise = null;
    }
  });
})();
