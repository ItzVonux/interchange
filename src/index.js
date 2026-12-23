// Interchange backend: fit confirmations + problem reports + owner inbox.
// Static site is served from the ASSETS binding; /api/* runs here first.
//
// Hardening (2026-12-23 deep audit): per-IP rate limits, owner-auth
// lockout, CSV formula-injection neutralization, security headers +
// no-store on every /api response, limit clamp, body-size cap,
// Content-Type check, topic allowlist. API contract is unchanged.
//
// Rate-limit state is an in-memory Map. Workers run many isolates, so a
// limit is per-isolate, not global: a distributed attacker can exceed it
// in aggregate, but casual/scripted single-source abuse (the audit's
// threat) is throttled without a schema change. If stronger guarantees
// are ever needed, move these counters to a D1 table or the Workers
// rate-limit binding.

const SEC_HEADERS = {
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "no-referrer",
  "content-security-policy": "default-src 'none'; frame-ancestors 'none'",
  "cross-origin-resource-policy": "same-origin",
};

const json = (obj, status = 200, extraHeaders) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...SEC_HEADERS, ...(extraHeaders || {}) },
  });

const tooMany = (retryAfterSec) =>
  json(
    { ok: false, error: "Too many requests. Try again later." },
    429,
    { "retry-after": String(Math.max(1, Math.ceil(retryAfterSec))) }
  );

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Constant-time-ish compare for equal-length hex hashes (avoids leaking
// how many leading characters matched through response timing).
function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function ownerHash(env) {
  const row = await env.DB.prepare("SELECT value FROM meta WHERE key = 'owner_pass_hash'").first();
  return row ? row.value : null;
}

function clientIp(request) {
  const cf = request.headers.get("cf-connecting-ip");
  if (cf) return cf;
  const xff = request.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return "unknown";
}

// --- in-memory rate limiting (per isolate; see header note) ---
const HOUR = 60 * 60 * 1000;
const buckets = new Map(); // "name:ip" -> { count, resetAt }

// Returns 0 when allowed, else seconds until the window resets.
function rateLimit(name, ip, max, windowMs) {
  const now = Date.now();
  if (buckets.size > 10000) {
    for (const [k, v] of buckets) if (v.resetAt <= now) buckets.delete(k);
  }
  const key = name + ":" + ip;
  let b = buckets.get(key);
  if (!b || b.resetAt <= now) {
    b = { count: 0, resetAt: now + windowMs };
    buckets.set(key, b);
  }
  b.count++;
  return b.count > max ? (b.resetAt - now) / 1000 : 0;
}

// --- owner auth throttle: 5 failed attempts per IP -> 15 min lockout ---
const AUTH_MAX_FAILS = 5;
const AUTH_LOCK_MS = 15 * 60 * 1000;
const authFails = new Map(); // ip -> { fails, windowStart, lockUntil }

// Returns { ok } or { locked: secondsRemaining }.
async function checkOwner(request, env) {
  const ip = clientIp(request);
  const now = Date.now();
  const rec = authFails.get(ip);
  if (rec && rec.lockUntil > now) return { ok: false, locked: (rec.lockUntil - now) / 1000 };

  const key = request.headers.get("x-owner-key") || "";
  const hash = await ownerHash(env);
  const ok = !!hash && key.length > 0 && timingSafeEqual(await sha256(key), hash);
  if (ok) {
    authFails.delete(ip);
    return { ok: true };
  }
  // Only count attempts that actually presented a key; a missing header
  // is a plain 401 and shouldn't lock the owner out via stray requests.
  if (key.length > 0) {
    const r = rec && now - rec.windowStart < AUTH_LOCK_MS
      ? rec
      : { fails: 0, windowStart: now, lockUntil: 0 };
    r.fails++;
    if (r.fails >= AUTH_MAX_FAILS) {
      r.lockUntil = now + AUTH_LOCK_MS;
      r.fails = 0;
      console.error("owner auth lockout for ip", ip);
    }
    authFails.set(ip, r);
  }
  return { ok: false };
}

const clip = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");

const MAX_BODY_BYTES = 16 * 1024;

// Reads a JSON POST body with Content-Type + size enforcement.
// Returns { body } on success or { response } with the error to send.
async function readJsonBody(request) {
  const ct = (request.headers.get("content-type") || "").toLowerCase();
  if (!ct.includes("application/json")) {
    return { response: json({ ok: false, error: "Expected application/json." }, 415) };
  }
  const declared = parseInt(request.headers.get("content-length") || "", 10);
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
    return { response: json({ ok: false, error: "Request too large." }, 413) };
  }
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) {
    return { response: json({ ok: false, error: "Request too large." }, 413) };
  }
  try {
    const body = JSON.parse(text || "{}");
    return { body: body && typeof body === "object" ? body : {} };
  } catch {
    return { body: {} };
  }
}

const TOPICS = new Set([
  "Wrong info",
  "Button or page not working",
  "Missing car or part",
  "Feature request",
  "Something else",
]);

// CSV cell: quote/escape, and neutralize spreadsheet formula injection by
// prefixing a single quote when the first non-space char is = + - @ \t \r.
function csvEsc(v) {
  let s = String(v == null ? "" : v);
  if (/^\s*[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}

const KNOWN_PATHS = new Set([
  "/api/fit",
  "/api/report",
  "/api/owner/status",
  "/api/owner/claim",
  "/api/reports",
  "/api/reports.csv",
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (!path.startsWith("/api/")) return env.ASSETS.fetch(request);
    const ip = clientIp(request);
    try {
      // --- fit confirmations ---
      if (path === "/api/fit" && request.method === "GET") {
        const keys = (url.searchParams.get("keys") || "").split(",").filter(Boolean).slice(0, 50);
        const counts = Object.create(null);
        if (keys.length) {
          const marks = keys.map(() => "?").join(",");
          const { results } = await env.DB.prepare(
            `SELECT key, count FROM fits WHERE key IN (${marks})`
          ).bind(...keys).all();
          for (const r of results) counts[r.key] = r.count;
        }
        return json({ ok: true, counts });
      }
      if (path === "/api/fit" && request.method === "POST") {
        const wait = rateLimit("fit", ip, 60, HOUR);
        if (wait) return tooMany(wait);
        const { body, response } = await readJsonBody(request);
        if (response) return response;
        const key = clip(body.key, 200);
        if (!key || /[,\u0000-\u001f\u007f]/.test(key)) {
          return json({ ok: false, error: "Missing part key." }, 400);
        }
        const row = await env.DB.prepare(
          "INSERT INTO fits (key, count) VALUES (?, 1) ON CONFLICT(key) DO UPDATE SET count = count + 1 RETURNING count"
        ).bind(key).first();
        return json({ ok: true, count: row.count });
      }

      // --- problem reports ---
      if (path === "/api/report" && request.method === "POST") {
        const wait = rateLimit("report", ip, 5, HOUR);
        if (wait) return tooMany(wait);
        const { body: b, response } = await readJsonBody(request);
        if (response) return response;
        const body = clip(b.body, 4000).trim();
        if (body.length < 5) return json({ ok: false, error: "Please write a sentence or two." }, 400);
        const topic = TOPICS.has(b.topic) ? b.topic : "Something else";
        const page = clip(b.page, 300);
        await env.DB.prepare(
          "INSERT INTO reports (topic, car, part, body, contact, page) VALUES (?, ?, ?, ?, ?, ?)"
        ).bind(topic, clip(b.car, 200), clip(b.part, 200), body, clip(b.contact, 200),
               page.startsWith("/") ? page : "").run();
        return json({ ok: true });
      }
      if (path === "/api/report" && request.method === "DELETE") {
        const auth = await checkOwner(request, env);
        if (auth.locked) return tooMany(auth.locked);
        if (!auth.ok) return json({ ok: false, error: "Unauthorized." }, 401);
        const idRaw = url.searchParams.get("id") || "";
        if (!/^\d+$/.test(idRaw) || parseInt(idRaw, 10) < 1) {
          return json({ ok: false, error: "Missing id." }, 400);
        }
        const res = await env.DB.prepare("DELETE FROM reports WHERE id = ?")
          .bind(parseInt(idRaw, 10)).run();
        return json({ ok: true, deleted: !!(res && res.meta && res.meta.changes > 0) });
      }

      // --- owner inbox ---
      if (path === "/api/owner/status" && request.method === "GET") {
        return json({ ok: true, claimed: !!(await ownerHash(env)) });
      }
      if (path === "/api/owner/claim" && request.method === "POST") {
        const wait = rateLimit("claim", ip, 5, HOUR);
        if (wait) return tooMany(wait);
        if (await ownerHash(env)) return json({ ok: false, error: "Passphrase already set." }, 409);
        const { body: b, response } = await readJsonBody(request);
        if (response) return response;
        const pass = typeof b.pass === "string" ? b.pass : "";
        if (pass.length < 8) return json({ ok: false, error: "Use at least 8 characters." }, 400);
        if (pass.length > 256) return json({ ok: false, error: "Passphrase too long." }, 400);
        await env.DB.prepare("INSERT INTO meta (key, value) VALUES ('owner_pass_hash', ?)")
          .bind(await sha256(pass)).run();
        return json({ ok: true });
      }
      if (path === "/api/reports" && request.method === "GET") {
        const auth = await checkOwner(request, env);
        if (auth.locked) return tooMany(auth.locked);
        if (!auth.ok) return json({ ok: false, error: "Unauthorized." }, 401);
        const parsed = parseInt(url.searchParams.get("limit") || "500", 10);
        const limit = Math.max(1, Math.min(Number.isFinite(parsed) ? parsed : 500, 1000));
        const total = await env.DB.prepare("SELECT COUNT(*) AS n FROM reports").first();
        const { results } = await env.DB.prepare(
          "SELECT id, topic, car, part, body, contact, page, created_at FROM reports ORDER BY id DESC LIMIT ?"
        ).bind(limit).all();
        return json({ ok: true, total: total.n, reports: results });
      }
      if (path === "/api/reports.csv" && request.method === "GET") {
        const auth = await checkOwner(request, env);
        if (auth.locked) return tooMany(auth.locked);
        if (!auth.ok) return json({ ok: false, error: "Unauthorized." }, 401);
        const { results } = await env.DB.prepare(
          "SELECT id, topic, car, part, body, contact, page, created_at FROM reports ORDER BY id DESC LIMIT 1000"
        ).all();
        const csv = ["id,topic,car,part,body,contact,page,created_at",
          ...results.map((r) => [r.id, r.topic, r.car, r.part, r.body, r.contact, r.page, r.created_at].map(csvEsc).join(","))].join("\n");
        return new Response(csv, {
          headers: {
            "content-type": "text/csv; charset=utf-8",
            "content-disposition": "attachment; filename=reports.csv",
            ...SEC_HEADERS,
          },
        });
      }

      if (KNOWN_PATHS.has(path)) return json({ ok: false, error: "Method not allowed." }, 405);
      return json({ ok: false, error: "Not found." }, 404);
    } catch (e) {
      console.error("api error", path, e && e.message);
      return json({ ok: false, error: "Database error." }, 500);
    }
  },
};
