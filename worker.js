const H = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': 'content-type',
  'access-control-allow-methods': 'GET,POST,OPTIONS'
};
const J = (o, s) => new Response(JSON.stringify(o), {
  status: s || 200,
  headers: Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }, H)
});

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    const p = u.pathname;
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });

    if (p === '/api/health') return J({ ok: true, worker: 'spark-invite-preview', v: 3 });

    if (p === '/api/seed') {
      const S = [
        "CREATE TABLE IF NOT EXISTS guests (id TEXT PRIMARY KEY, invitation_id TEXT, name TEXT,",
        "token TEXT UNIQUE, code TEXT, status TEXT DEFAULT 'pending', seats INTEGER DEFAULT 0,",
        "responded_at TEXT, created_at TEXT DEFAULT (datetime('now')));",
        "CREATE TABLE IF NOT EXISTS rsvp_events (id TEXT PRIMARY KEY, guest_id TEXT, action TEXT,",
        "seats INTEGER, created_at TEXT DEFAULT (datetime('now')));"
      ].join(' ');
      await env.DB.exec(S);
      const Q = "INSERT OR IGNORE INTO guests (id,invitation_id,name,token,code,status,seats) VALUES (?,?,?,?,?,?,?)";
      const rows = [['t1', 'Salma and family', 3], ['t2', 'Ahmed Fathy', 0], ['t3', 'Nour Hassan', 0]];
      for (const r of rows) {
        await env.DB.prepare(Q).bind('g' + r[0], 'inv-1', r[1], r[0], 'GW-' + r[0], 'pending', r[2]).run();
      }
      return J({ ok: true, seeded: rows.length });
    }

    if (p === '/api/rsvp' && req.method === 'POST') {
      const b = await req.json().catch(() => ({}));
      const t = b.token, st = b.status;
      if (!t || (st !== 'yes' && st !== 'no')) return J({ error: 'invalid' }, 400);
      const g = await env.DB.prepare('SELECT id,code FROM guests WHERE token=?').bind(t).first();
      if (!g) return J({ error: 'not_found' }, 404);
      const s = st === 'yes' ? Math.min(10, Math.max(1, parseInt(b.seats, 10) || 1)) : 0;
      await env.DB.prepare('UPDATE guests SET status=?, seats=?, responded_at=datetime(\'now\') WHERE id=?').bind(st, s, g.id).run();
      await env.DB.prepare('INSERT INTO rsvp_events (id,guest_id,action,seats) VALUES (?,?,?,?)').bind('r' + Date.now(), g.id, st, s).run();
      return J({ ok: true, code: g.code, seats: s, status: st });
    }

    if (p === '/api/dash') {
      const r = await env.DB.prepare('SELECT id,name,status,seats,code,responded_at FROM guests ORDER BY id').all();
      const e = await env.DB.prepare('SELECT guest_id,action,seats,created_at FROM rsvp_events ORDER BY created_at DESC LIMIT 10').all();
      return J({ guests: r.results, events: e.results });
    }

    return J({ ok: true, routes: ['/api/health', '/api/seed', '/api/rsvp', '/api/dash'] });
  }
};
