/* Interchange — the visitor's own browser: My Garage and the pull list.
   Nothing here is shared with anyone; it lives in this browser only, so it is
   still there next visit. Community counts (fit confirmations, problem
   reports) go to the site's own database through /api/.

   This file changes no parts data. */
window.IXStore = (function () {
  "use strict";

  var GARAGE_KEY = "ix.garage.v1";
  var PULL_KEY = "ix.pull.v1";
  var hasStorage = (function () {
    try {
      var k = "ix.test";
      localStorage.setItem(k, "1");
      localStorage.removeItem(k);
      return true;
    } catch (e) {
      return false;
    }
  })();

  function read(key) {
    try {
      var raw = localStorage.getItem(key);
      var list = raw ? JSON.parse(raw) : [];
      return Object.prototype.toString.call(list) === "[object Array]" ? list : [];
    } catch (e) {
      return [];
    }
  }

  function write(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  }

  function carId(car) {
    return [car.make, car.model, car.genIdx || 0].join("|");
  }

  function carTitle(car) {
    return (car.years ? car.years + " " : "") + car.make + " " + car.model;
  }

  /* ---------- My Garage ---------- */
  function garage() { return read(GARAGE_KEY); }

  function inGarage(car) {
    var id = carId(car);
    return garage().some(function (c) { return carId(c) === id; });
  }

  function addToGarage(car) {
    var list = garage();
    if (inGarage(car)) return { ok: true, already: true, list: list };
    list.unshift({
      make: car.make,
      model: car.model,
      genIdx: car.genIdx || 0,
      generation: car.generation || "",
      years: car.years || "",
      sub: car.sub || "",
      trim: car.trim || "",
      nickname: car.nickname || "",
      savedAt: Date.now()
    });
    if (!write(GARAGE_KEY, list)) return { ok: false, error: "storage", list: garage() };
    return { ok: true, already: false, list: list };
  }

  function updateGarage(car, patch) {
    var id = carId(car);
    var list = garage().map(function (c) {
      if (carId(c) !== id) return c;
      var out = {};
      for (var k in c) out[k] = c[k];
      for (var j in patch) out[j] = patch[j];
      return out;
    });
    if (!write(GARAGE_KEY, list)) return { ok: false, error: "storage", list: garage() };
    return { ok: true, list: list };
  }

  function removeFromGarage(car) {
    var id = carId(car);
    var list = garage().filter(function (c) { return carId(c) !== id; });
    if (!write(GARAGE_KEY, list)) return { ok: false, error: "storage", list: garage() };
    return { ok: true, list: list };
  }

  /* ---------- pull list ---------- */
  function pull() { return read(PULL_KEY); }

  function pullId(item) {
    return [item.make, item.model, item.genIdx || 0, item.cat || "", item.part || ""].join("|");
  }

  function inPull(item) {
    var id = pullId(item);
    return pull().some(function (c) { return pullId(c) === id; });
  }

  function addToPull(item) {
    var list = pull();
    if (inPull(item)) return { ok: true, already: true, list: list };
    list.unshift({
      make: item.make,
      model: item.model,
      genIdx: item.genIdx || 0,
      generation: item.generation || "",
      years: item.years || "",
      cat: item.cat || "",
      part: item.part || "",
      code: item.code || "",
      donors: item.donors || [],
      verifiedDonors: item.verifiedDonors || 0,
      tools: item.tools || [],
      sockets: item.sockets || "",
      torque: item.torque || [],
      time: item.time || "",
      difficulty: item.difficulty == null ? "" : item.difficulty,
      done: !!item.done,
      addedAt: Date.now()
    });
    if (!write(PULL_KEY, list)) return { ok: false, error: "storage", list: pull() };
    return { ok: true, already: false, list: list };
  }

  function removeFromPull(item) {
    var id = pullId(item);
    var list = pull().filter(function (c) { return pullId(c) !== id; });
    if (!write(PULL_KEY, list)) return { ok: false, error: "storage", list: pull() };
    return { ok: true, list: list };
  }

  function togglePullDone(item) {
    var id = pullId(item);
    var list = pull().map(function (c) {
      if (pullId(c) !== id) return c;
      var out = {};
      for (var k in c) out[k] = c[k];
      out.done = !c.done;
      out.doneAt = out.done ? Date.now() : 0;
      return out;
    });
    if (!write(PULL_KEY, list)) return { ok: false, error: "storage", list: pull() };
    return { ok: true, list: list };
  }

  function clearDonePull() {
    var list = pull().filter(function (c) { return !c.done; });
    if (!write(PULL_KEY, list)) return { ok: false, error: "storage", list: pull() };
    return { ok: true, list: list };
  }

  function clearPull() {
    if (!write(PULL_KEY, [])) return { ok: false, error: "storage", list: pull() };
    return { ok: true, list: [] };
  }

  /* ---------- the site's own database ---------- */
  function postJSON(url, data) {
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }).then(function (res) {
      return res.json().catch(function () { return { ok: false, error: "bad response" }; })
        .then(function (json) {
          json.status = res.status;
          return json;
        });
    });
  }

  function submitReport(report) {
    return postJSON("/api/report", report);
  }

  function fitCounts(keys) {
    if (!keys || !keys.length) return Promise.resolve({});
    return fetch("/api/fit?keys=" + encodeURIComponent(keys.join(",")))
      .then(function (r) { return r.json(); })
      .then(function (j) { return (j && j.counts) || {}; })
      .catch(function () { return {}; });
  }

  function confirmFit(key) {
    return postJSON("/api/fit", { key: key });
  }

  function submitFit(data) {
    return postJSON("/api/submit-fit", data);
  }

  function qaList(code) {
    if (!code) return Promise.resolve([]);
    return fetch("/api/qa?code=" + encodeURIComponent(code))
      .then(function (r) { return r.json(); })
      .then(function (j) { return (j && j.questions) || []; })
      .catch(function () { return []; });
  }
  function qaAsk(data) { return postJSON("/api/qa", data); }
  function qaAnswer(data) { return postJSON("/api/qa/answer", data); }

  function approvedSubmissions(code) {
    if (!code) return Promise.resolve([]);
    return fetch("/api/submissions?code=" + encodeURIComponent(code))
      .then(function (r) { return r.json(); })
      .then(function (j) { return (j && j.submissions) || []; })
      .catch(function () { return []; });
  }

  return {
    available: hasStorage,
    carId: carId,
    carTitle: carTitle,
    carLink: function (car) {
      return "finder?car=" + encodeURIComponent([car.make, car.model, car.genIdx || 0].join("|"));
    },
    garage: garage,
    inGarage: inGarage,
    addToGarage: addToGarage,
    updateGarage: updateGarage,
    removeFromGarage: removeFromGarage,
    pull: pull,
    pullId: pullId,
    inPull: inPull,
    addToPull: addToPull,
    removeFromPull: removeFromPull,
    togglePullDone: togglePullDone,
    clearDonePull: clearDonePull,
    clearPull: clearPull,
    submitReport: submitReport,
    fitCounts: fitCounts,
    confirmFit: confirmFit,
    submitFit: submitFit,
    approvedSubmissions: approvedSubmissions,
    qaList: qaList,
    qaAsk: qaAsk,
    qaAnswer: qaAnswer
  };
})();
