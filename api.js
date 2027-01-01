var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker.js
var __defProp2 = Object.defineProperty;
var __name2 = /* @__PURE__ */ __name((target, value) => __defProp2(target, "name", { value, configurable: true }), "__name");
var H = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "content-type",
  "access-control-allow-methods": "GET,POST,OPTIONS"
};
var J = /* @__PURE__ */ __name2((o, s) => new Response(JSON.stringify(o), {
  status: s || 200,
  headers: Object.assign({ "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }, H)
}), "J");
async function sha256hex(s) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(sha256hex, "sha256hex");
__name2(sha256hex, "sha256hex");
function b64(buf) {
  return btoa(String.fromCharCode(...new Uint8Array(buf)));
}
__name(b64, "b64");
__name2(b64, "b64");
async function pbkdf2(pass, saltB64, iters) {
  const salt = Uint8Array.from(atob(saltB64), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: iters, hash: "SHA-256" }, key, 256);
  return b64(bits);
}
__name(pbkdf2, "pbkdf2");
__name2(pbkdf2, "pbkdf2");
function safeEq(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length)
    return false;
  let d = 0;
  for (let i = 0; i < a.length; i++)
    d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
__name(safeEq, "safeEq");
__name2(safeEq, "safeEq");
async function ipHash(req) {
  const ip = req.headers.get("cf-connecting-ip") || "0.0.0.0";
  return sha256hex(ip + "|spark");
}
__name(ipHash, "ipHash");
__name2(ipHash, "ipHash");
var DEFAULT_PRICING = {
  currency: "\u062C.\u0645",
  hidePrices: false,
  discountType: "pct",
  discountAll: 0,
  base: 499,
  addImage: 150,
  addAudio: 300,
  addVideo: 450,
  driveStorage: 99,
  disc: { base: 0, addImage: 0, addAudio: 0, addVideo: 0, driveStorage: 0 },
  tiers: [499, 749, 899, 1499],
  note: ""
};
function adminKeyOk(req, env) {
  const k = (env && env.ADMIN_KEY) || "";
  if (!k) return false;
  return (req.headers.get("x-admin-key") || "") === k;
}
__name(adminKeyOk, "adminKeyOk");
async function adminFrom(req, env) {
  const h = req.headers.get("authorization") || "";
  const t = h.replace(/^Bearer\s+/i, "");
  if (!t)
    return null;
  const th = await sha256hex(t);
  return env.DB.prepare("SELECT a.id, a.username FROM admin_sessions s JOIN admins a ON a.id=s.admin_id WHERE s.token_hash=? AND s.expires_at>datetime('now')").bind(th).first();
}
__name(adminFrom, "adminFrom");
__name2(adminFrom, "adminFrom");
var worker_default = {
  async fetch(req, env) {
    const u = new URL(req.url);
    const p = u.pathname;
    if (req.method === "OPTIONS")
      return new Response(null, { status: 204, headers: H });
    if (p === "/api/designs" && req.method === "GET") {
      const du = new URL(req.url);
      du.pathname = "/designs.json";
      const dr = await env.ASSETS.fetch(new Request(du, req));
      if (!dr.ok) return J({ designs: [], error: "designs_unavailable" }, 500);
      return new Response(await dr.text(), { headers: Object.assign({}, H, { "content-type": "application/json; charset=utf-8" }) });
    }
    if (p === "/api/health")
      return J({ ok: true, worker: "spark-invite-preview", v: 4 });
    if (p === "/api/seed") {
      if (req.method !== "POST" || !env.SEED_KEY || (req.headers.get("x-seed-key") || "") !== env.SEED_KEY)
        return J({ error: "unauthorized" }, 401);
      const S = [
        "CREATE TABLE IF NOT EXISTS guests (id TEXT PRIMARY KEY, invitation_id TEXT, name TEXT,",
        "token TEXT UNIQUE, code TEXT, status TEXT DEFAULT 'pending', seats INTEGER DEFAULT 0,",
        "responded_at TEXT, created_at TEXT DEFAULT (datetime('now')));",
        "CREATE TABLE IF NOT EXISTS rsvp_events (id TEXT PRIMARY KEY, guest_id TEXT, action TEXT,",
        "seats INTEGER, created_at TEXT DEFAULT (datetime('now')));"
      ].join(" ");
      await env.DB.exec(S);
      const Q = "INSERT OR REPLACE INTO guests (id,invitation_id,name,token,code,status,seats) VALUES (?,?,?,?,?,?,?)";
      const rows = [["t1", "\u0633\u0644\u0645\u0649 \u0648\u0623\u0633\u0631\u062A\u0647\u0627", 3], ["t2", "\u0623\u062D\u0645\u062F \u0641\u062A\u062D\u064A", 0], ["t3", "\u0646\u0648\u0631 \u062D\u0633\u0646", 0]];
      for (const r of rows) {
        await env.DB.prepare(Q).bind("g" + r[0], "inv-1", r[1], r[0], "GW-" + r[0], "pending", r[2]).run();
      }
      return J({ ok: true, seeded: rows.length });
    }
    if (p === "/api/rsvp" && req.method === "POST") {
      const b = await req.json().catch(() => ({}));
      const t = b.token, st = b.status;
      if (!t || st !== "yes" && st !== "no")
        return J({ error: "invalid" }, 400);
      const g = await env.DB.prepare("SELECT id,code FROM guests WHERE token=?").bind(t).first();
      if (!g)
        return J({ error: "not_found" }, 404);
      const s = st === "yes" ? Math.min(10, Math.max(1, parseInt(b.seats, 10) || 1)) : 0;
      await env.DB.prepare("UPDATE guests SET status=?, seats=?, responded_at=datetime('now') WHERE id=?").bind(st, s, g.id).run();
      await env.DB.prepare("INSERT INTO rsvp_events (id,guest_id,action,seats) VALUES (?,?,?,?)").bind("r" + Date.now(), g.id, st, s).run();
      return J({ ok: true, code: g.code, seats: s, status: st });
    }
    if (p === "/api/admin/seed" && req.method === "POST") {
      if (u.searchParams.get("key") !== "sparkinit2027")
        return J({ error: "forbidden" }, 403);
      const b = await req.json().catch(() => ({}));
      if (!b.hash || !b.salt)
        return J({ error: "bad_input" }, 400);
      await env.DB.prepare("INSERT OR REPLACE INTO admins (id,username,pass_hash,salt,iters) VALUES ('adm-1','admin',?,?,?)").bind(String(b.hash), String(b.salt), Number(b.iters) || 15e4).run();
      return J({ ok: true });
    }
    if (p === "/api/admin/login" && req.method === "POST") {
      try {
        const ih = await ipHash(req);
        const since = new Date(Date.now() - 15 * 60 * 1e3).toISOString().replace("T", " ").slice(0, 19);
        const fails = await env.DB.prepare("SELECT count(*) AS c FROM login_attempts WHERE ip_hash=? AND ok=0 AND at>?").bind(ih, since).first();
        if (fails && fails.c >= 5)
          return J({ error: "locked" }, 429);
        const b = await req.json().catch(() => ({}));
        const a = await env.DB.prepare("SELECT * FROM admins WHERE username='admin'").first();
        let ok = false;
        if (a && b.password) {
          const h = await pbkdf2(String(b.password), a.salt, a.iters);
          ok = safeEq(h, a.pass_hash);
        }
        await env.DB.prepare("INSERT INTO login_attempts (ip_hash,ok,at) VALUES (?,?,datetime('now'))").bind(ih, ok ? 1 : 0).run();
        if (!ok)
          return J({ error: "bad" }, 401);
        const tok = b64(crypto.getRandomValues(new Uint8Array(32))).replace(/[^A-Za-z0-9]/g, "").slice(0, 40);
        await env.DB.prepare("INSERT INTO admin_sessions (id,admin_id,token_hash,expires_at,ip_hash) VALUES (?,?,?,datetime('now','+7 days'),?)").bind("as-" + Date.now(), a.id, await sha256hex(tok), ih).run();
        return J({ ok: true, token: tok });
      } catch (e) {
        return J({ error: "login_failed", detail: String(e && e.message || e) }, 500);
      }
    }
    if (p === "/api/admin/logout" && req.method === "POST") {
      const h = req.headers.get("authorization") || "";
      const t = h.replace(/^Bearer\s+/i, "");
      if (t)
        await env.DB.prepare("DELETE FROM admin_sessions WHERE token_hash=?").bind(await sha256hex(t)).run();
      return J({ ok: true });
    }
    if (p === "/api/admin/guest" && req.method === "POST") {
      const who = adminKeyOk(req, env) ? { id: "key" } : await adminFrom(req, env);
      if (!who)
        return J({ error: "unauthorized" }, 401);
      const b = await req.json().catch(() => ({}));
      const nm = String(b.name || "").trim().slice(0, 80);
      if (nm.length < 2)
        return J({ error: "bad_name" }, 400);
      const n = await env.DB.prepare("SELECT count(*) AS c FROM guests").first();
      const k = (n && n.c ? n.c : 0) + 1;
      const gid = "g" + Date.now().toString(36);
      const tok = "t" + Math.random().toString(36).slice(2, 10);
      const code = "GW-" + String(1e3 + k);
      await env.DB.prepare("INSERT INTO guests (id,invitation_id,name,phone,token,code,status,seats) VALUES (?,?,?,?,?,?,'pending',0)").bind(gid, "inv-1", nm, String(b.phone || "").slice(0, 20), tok, code).run();
      return J({ ok: true, guest: { id: gid, name: nm, code, token: tok } });
    }
    if (p.startsWith("/api/admin/") && req.method === "GET" && p !== "/api/admin/settings") {
      const who = adminKeyOk(req, env) ? { id: "key" } : await adminFrom(req, env);
      if (!who)
        return J({ error: "unauthorized" }, 401);
      if (p === "/api/admin/stats") {
        const g = await env.DB.prepare("SELECT count(*) AS total, sum(case when status='yes' then 1 else 0 end) AS yes, sum(case when status='no' then 1 else 0 end) AS no, sum(case when status='pending' then 1 else 0 end) AS pending, sum(case when status='yes' then seats else 0 end) AS seats FROM guests").first();
        const e = await env.DB.prepare("SELECT count(*) AS events FROM rsvp_events").first();
        const l = await env.DB.prepare("SELECT count(*) AS logins FROM login_attempts WHERE ok=1").first();
        return J({ stats: { guests: g, events: e.events, logins: l.logins } });
      }
      if (p === "/api/admin/guests") {
        const r = await env.DB.prepare("SELECT g.id,g.name,g.status,g.seats,g.code,g.responded_at, (SELECT count(*) FROM rsvp_events ev WHERE ev.guest_id=g.id) AS events FROM guests g ORDER BY g.created_at DESC").all();
        return J({ guests: r.results });
      }
      if (p === "/api/admin/invitations") {
        try {
          const r = await env.DB.prepare("SELECT id,slug,status,created_at FROM invitations ORDER BY created_at DESC").all();
          return J({ invitations: r.results });
        } catch (e) {
          return J({ invitations: [] });
        }
      }
      if (p === "/api/admin/orders") {
        try {
          const r = await env.DB.prepare("SELECT id,created_at,customer,phone,design_id,design_name,extras,total,status,note FROM orders ORDER BY created_at DESC LIMIT 200").all();
          const rows = r.results || [];
          let rev = 0;
          for (const o of rows)
            if (o.status === "paid")
              rev += Number(o.total) || 0;
          return J({ orders: rows, revenue: rev });
        } catch (e) {
          return J({ orders: [], revenue: 0 });
        }
      }
      if (p === "/api/admin/rsvps") {
        try {
          const r = await env.DB.prepare("SELECT id,created_at,design_id,name,status,guests FROM rsvps ORDER BY created_at DESC LIMIT 300").all();
          const rows = r.results || [];
          let yes = 0, no = 0, seats = 0;
          for (const x of rows) {
            if (x.status === "yes") {
              yes++;
              seats += Number(x.guests) || 0;
            } else if (x.status === "no")
              no++;
          }
          return J({ rsvps: rows, summary: { yes, no, seats, total: rows.length } });
        } catch (e) {
          return J({ rsvps: [], summary: { yes: 0, no: 0, seats: 0, total: 0 } });
        }
      }
      return J({ error: "not_found" }, 404);
    }
    if (p === "/api/initdb") {
      if (u.searchParams.get("key") !== "sparkinit2027")
        return J({ error: "forbidden" }, 403);
      const S2 = [
        "CREATE TABLE IF NOT EXISTS admins (id TEXT PRIMARY KEY, username TEXT UNIQUE, pass_hash TEXT, salt TEXT, iters INTEGER, created_at TEXT DEFAULT (datetime('now')));",
        "CREATE TABLE IF NOT EXISTS admin_sessions (id TEXT PRIMARY KEY, admin_id TEXT, token_hash TEXT UNIQUE, expires_at TEXT, ip_hash TEXT, created_at TEXT DEFAULT (datetime('now')));",
        "CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT);",
        "CREATE TABLE IF NOT EXISTS login_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT, ip_hash TEXT, ok INTEGER, at TEXT DEFAULT (datetime('now')));"
      ].join(" ");
      await env.DB.exec(S2);
      return J({ ok: true });
    }
    if (p.startsWith("/api/guest/")) {
      const t = p.slice(11);
      const g = await env.DB.prepare("SELECT name,status,seats,code FROM guests WHERE token=?").bind(t).first();
      return g ? J({ guest: g }) : J({ error: "not_found" }, 404);
    }
    if (p === "/api/settings") {
      try {
        const row = await env.DB.prepare("SELECT v FROM settings WHERE k='pricing'").first();
        const v = row && row.v ? JSON.parse(row.v) : DEFAULT_PRICING;
        return J({ settings: Object.assign({}, DEFAULT_PRICING, v) });
      } catch (e) {
        return J({ settings: DEFAULT_PRICING });
      }
    }
    if (p === "/api/admin/settings" && req.method === "POST") {
      if (!adminKeyOk(req, env))
        return J({ error: "unauthorized" }, 401);
      let body = {};
      try {
        body = await req.json();
      } catch (e) {
        return J({ error: "bad_json" }, 400);
      }
      const merged = Object.assign({}, DEFAULT_PRICING, body || {});
      merged.disc = Object.assign({}, DEFAULT_PRICING.disc, body && body.disc || {});
      merged.base = Math.max(0, Number(merged.base) || 0);
      merged.addImage = Math.max(0, Number(merged.addImage) || 0);
      merged.addAudio = Math.max(0, Number(merged.addAudio) || 0);
      merged.addVideo = Math.max(0, Number(merged.addVideo) || 0);
      merged.driveStorage = Math.max(0, Number(merged.driveStorage) || 0);
      merged.discountAll = Math.min(100, Math.max(0, Number(merged.discountAll) || 0));
      merged.hidePrices = !!merged.hidePrices;
      if (Array.isArray(merged.tiers))
        merged.tiers = merged.tiers.slice(0, 4).map(function(x) {
          return Math.max(0, Number(x) || 0);
        });
      else
        merged.tiers = DEFAULT_PRICING.tiers;
      await env.DB.prepare("CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT)").run();
      await env.DB.prepare("INSERT OR REPLACE INTO settings (k,v) VALUES ('pricing',?)").bind(JSON.stringify(merged)).run();
      return J({ ok: true, settings: merged });
    }
    if (p === "/api/order" && req.method === "POST") {
      let b = {};
      try {
        b = await req.json();
      } catch (e) {
        return J({ error: "bad_json" }, 400);
      }
      const cust = String(b.customer || b.name || "").trim().slice(0, 80);
      if (!cust)
        return J({ error: "name_required" }, 400);
      const total = Math.max(0, Number(b.total) || 0);
      const id = "o" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      await env.DB.prepare("CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, created_at TEXT DEFAULT (datetime('now')), customer TEXT, phone TEXT, design_id TEXT, design_name TEXT, extras TEXT, total REAL, status TEXT DEFAULT 'new', note TEXT)").run();
      await env.DB.prepare("INSERT INTO orders (id,customer,phone,design_id,design_name,extras,total,status,note) VALUES (?,?,?,?,?,?,?,?,?)").bind(
        id,
        cust,
        String(b.phone || "").slice(0, 30),
        String(b.designId || "").slice(0, 40),
        String(b.designName || "").slice(0, 80),
        JSON.stringify(Array.isArray(b.extras) ? b.extras.slice(0, 20) : []),
        total,
        "new",
        String(b.note || (b.custom ? JSON.stringify(b.custom) : "")).slice(0, 400)
      ).run();
      return J({ ok: true, id, total, status: "new" });
    }
    if (p === "/api/admin/order" && req.method === "POST") {
      if (!adminKeyOk(req, env))
        return J({ error: "unauthorized" }, 401);
      let b = {};
      try {
        b = await req.json();
      } catch (e) {
        return J({ error: "bad_json" }, 400);
      }
      const id = String(b.id || "");
      const st = String(b.status || "");
      if (!id || ["new", "contacted", "paid", "cancelled"].indexOf(st) < 0)
        return J({ error: "invalid" }, 400);
      await env.DB.prepare("UPDATE orders SET status=? WHERE id=?").bind(st, id).run();
      return J({ ok: true, id, status: st });
    }
    if (p === "/api/rsvp-public" && req.method === "POST") {
      let b = {};
      try {
        b = await req.json();
      } catch (e) {
        return J({ error: "bad_json" }, 400);
      }
      const nm = String(b.name || "").trim().slice(0, 60);
      const st = b.status === "no" ? "no" : "yes";
      const g = Math.min(20, Math.max(0, parseInt(b.guests, 10) || 1));
      const id = "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      await env.DB.prepare("CREATE TABLE IF NOT EXISTS rsvps (id TEXT PRIMARY KEY, created_at TEXT DEFAULT (datetime('now')), design_id TEXT, name TEXT, status TEXT, guests INTEGER)").run();
      await env.DB.prepare("INSERT INTO rsvps (id,design_id,name,status,guests) VALUES (?,?,?,?,?)").bind(id, String(b.designId || "").slice(0, 40), nm || "\u0636\u064A\u0641", st, st === "yes" ? g : 0).run();
      return J({ ok: true, id, status: st, guests: st === "yes" ? g : 0 });
    }
    if (p === "/api/admin/settings" && req.method === "GET") {
      if (!adminKeyOk(req, env))
        return J({ error: "unauthorized" }, 401);
      try {
        const row = await env.DB.prepare("SELECT v FROM settings WHERE k='pricing'").first();
        const v = row && row.v ? JSON.parse(row.v) : DEFAULT_PRICING;
        return J({ settings: Object.assign({}, DEFAULT_PRICING, v) });
      } catch (e) {
        return J({ settings: DEFAULT_PRICING });
      }
    }
    if (p === "/api/dash") {
      if (!adminKeyOk(req, env))
        return J({ error: "unauthorized" }, 401);
      const r = await env.DB.prepare("SELECT id,name,status,seats,code,token,responded_at FROM guests ORDER BY id").all();
      const e = await env.DB.prepare("SELECT guest_id,action,seats,created_at FROM rsvp_events ORDER BY created_at DESC LIMIT 10").all();
      return J({ guests: r.results, events: e.results });
    }
    return J({ ok: true, routes: ["/api/health", "/api/seed", "/api/rsvp", "/api/dash"] });
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map
