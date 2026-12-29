// ConfigSeal founding waitlist — Cloudflare Pages Function.
// Stores signups in Workers KV (binding: WAITLIST). No PII is logged.
const ROLES = new Set(["msp", "consultant", "internal", "other"]);
const VENDORS = new Set(["cisco-ios", "cisco-asa", "fortigate", "mikrotik", "paloalto", "sophos"]);
const LANGS = new Set(["en", "es", "pt-br", "de", "fr", "ar"]);
const MAX_BODY = 4096;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== "POST") {
    return json({ ok: false, error: "method_not_allowed" }, 405);
  }
  const len = Number(request.headers.get("content-length") || 0);
  if (len > MAX_BODY) return json({ ok: false, error: "too_large" }, 413);

  let data;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return json({ ok: false, error: "too_large" }, 413);
    data = JSON.parse(text);
  } catch {
    return json({ ok: false, error: "bad_json" }, 400);
  }

  // Honeypot: bots fill hidden fields; humans never see it. Pretend success.
  if (data.company_website) return json({ ok: true });

  const email = String(data.email || "").trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return json({ ok: false, error: "invalid_email" }, 400);
  }
  const role = ROLES.has(data.role) ? data.role : null;
  if (!role) return json({ ok: false, error: "invalid_role" }, 400);
  const vendors = Array.isArray(data.vendors)
    ? [...new Set(data.vendors.filter((v) => VENDORS.has(v)))].slice(0, 6)
    : [];
  const lang = LANGS.has(data.lang) ? data.lang : "en";
  const utm = {};
  if (data.utm && typeof data.utm === "object") {
    for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
      const v = String(data.utm[k] || "").slice(0, 80);
      if (v) utm[k] = v;
    }
  }

  if (!env.WAITLIST) return json({ ok: false, error: "not_configured" }, 500);

  // Idempotent: an existing signup keeps its original timestamp.
  const existing = await env.WAITLIST.get(email);
  if (existing) return json({ ok: true, duplicate: true });

  const record = { email, role, vendors, lang, utm, ts: new Date().toISOString() };
  await env.WAITLIST.put(email, JSON.stringify(record));
  return json({ ok: true });
}
