// Interchange backend: fit confirmations + problem reports + owner inbox.
// Static site is served from the ASSETS binding; /api/* runs here first.
const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json" } });

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function ownerHash(env) {
  const row = await env.DB.prepare("SELECT value FROM meta WHERE key = 'owner_pass_hash'").first();
  return row ? row.value : null;
}

async function isOwner(request, env) {
  const key = request.headers.get("x-owner-key") || "";
  const hash = await ownerHash(env);
  return !!hash && key.length > 0 && (await sha256(key)) === hash;
}

const clip = (v, n) => String(v == null ? "" : v).slice(0, n);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (!path.startsWith("/api/")) return env.ASSETS.fetch(request);
    try {
      // --- fit confirmations ---
      if (path === "/api/fit" && request.method === "GET") {
        const keys = (url.searchParams.get("keys") || "").split(",").filter(Boolean).slice(0, 50);
        const counts = {};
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
        const body = await request.json().catch(() => ({}));
        const key = clip(body.key, 200);
        if (!key) return json({ ok: false, error: "Missing part key." }, 400);
        const row = await env.DB.prepare(
          "INSERT INTO fits (key, count) VALUES (?, 1) ON CONFLICT(key) DO UPDATE SET count = count + 1 RETURNING count"
        ).bind(key).first();
        return json({ ok: true, count: row.count });
      }

      // --- problem reports ---
      if (path === "/api/report" && request.method === "POST") {
        const b = await request.json().catch(() => ({}));
        const body = clip(b.body, 4000).trim();
        if (body.length < 5) return json({ ok: false, error: "Please write a sentence or two." }, 400);
        await env.DB.prepare(
          "INSERT INTO reports (topic, car, part, body, contact, page) VALUES (?, ?, ?, ?, ?, ?)"
        ).bind(clip(b.topic, 100), clip(b.car, 200), clip(b.part, 200), body, clip(b.contact, 200), clip(b.page, 300)).run();
        return json({ ok: true });
      }
      if (path === "/api/report" && request.method === "DELETE") {
        if (!(await isOwner(request, env))) return json({ ok: false, error: "Unauthorized." }, 401);
        const id = parseInt(url.searchParams.get("id") || "", 10);
        if (!id) return json({ ok: false, error: "Missing id." }, 400);
        await env.DB.prepare("DELETE FROM reports WHERE id = ?").bind(id).run();
        return json({ ok: true });
      }

      // --- owner inbox ---
      if (path === "/api/owner/status" && request.method === "GET") {
        return json({ ok: true, claimed: !!(await ownerHash(env)) });
      }
      if (path === "/api/owner/claim" && request.method === "POST") {
        if (await ownerHash(env)) return json({ ok: false, error: "Passphrase already set." }, 409);
        const b = await request.json().catch(() => ({}));
        const pass = String(b.pass || "");
        if (pass.length < 8) return json({ ok: false, error: "Use at least 8 characters." }, 400);
        await env.DB.prepare("INSERT INTO meta (key, value) VALUES ('owner_pass_hash', ?)")
          .bind(await sha256(pass)).run();
        return json({ ok: true });
      }
      if (path === "/api/reports" && request.method === "GET") {
        if (!(await isOwner(request, env))) return json({ ok: false, error: "Unauthorized." }, 401);
        const limit = Math.min(parseInt(url.searchParams.get("limit") || "500", 10) || 500, 1000);
        const total = await env.DB.prepare("SELECT COUNT(*) AS n FROM reports").first();
        const { results } = await env.DB.prepare(
          "SELECT id, topic, car, part, body, contact, page, created_at FROM reports ORDER BY id DESC LIMIT ?"
        ).bind(limit).all();
        return json({ ok: true, total: total.n, reports: results });
      }
      if (path === "/api/reports.csv" && request.method === "GET") {
        if (!(await isOwner(request, env))) return json({ ok: false, error: "Unauthorized." }, 401);
        const { results } = await env.DB.prepare(
          "SELECT id, topic, car, part, body, contact, page, created_at FROM reports ORDER BY id DESC LIMIT 1000"
        ).all();
        const esc = (v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
        const csv = ["id,topic,car,part,body,contact,page,created_at",
          ...results.map((r) => [r.id, r.topic, r.car, r.part, r.body, r.contact, r.page, r.created_at].map(esc).join(","))].join("\n");
        return new Response(csv, { headers: { "content-type": "text/csv", "content-disposition": "attachment; filename=reports.csv" } });
      }

      return json({ ok: false, error: "Not found." }, 404);
    } catch (e) {
      return json({ ok: false, error: "Database error." }, 500);
    }
  },
};
