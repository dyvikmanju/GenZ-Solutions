// POST /api/contact: save the enquiry in D1, then email the owner through Resend
const LIMITS = { name: 80, email: 120, phone: 20, audience: 40, plan: 60, technology: 40, startDate: 10, details: 1200 };
const PER_IP_PER_HOUR = 5;
// Stays under Resend's free daily allowance
const TOTAL_PER_DAY = 80;

const reply = (status, body) => Response.json(body, { status });
const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function read(input) {
  const data = {};
  for (const [key, max] of Object.entries(LIMITS)) data[key] = String(input[key] ?? "").trim().slice(0, max);
  return data;
}

function validate(d, consent) {
  const digits = d.phone.replace(/\D/g, "").length;
  if (!d.name) return "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return "Please enter a valid email.";
  if (!/^\+?[\d ()-]+$/.test(d.phone) || digits < 10 || digits > 15) return "Please enter a valid phone number.";
  if (!d.details) return "Please tell us what you need.";
  if (consent !== true) return "Please accept the terms to continue.";
  if (d.startDate && (!/^\d{4}-\d{2}-\d{2}$/.test(d.startDate) || Number.isNaN(Date.parse(d.startDate)))) {
    return "Please choose a valid start date.";
  }
  return null;
}

function calendarLink(d) {
  // Without a preferred date, schedule a follow-up for tomorrow (India time)
  const start = d.startDate
    ? new Date(`${d.startDate}T00:00:00Z`)
    : new Date(Date.now() + 5.5 * 3600e3 + 86400e3);
  const day = (date) => date.toISOString().slice(0, 10).replaceAll("-", "");
  return "https://calendar.google.com/calendar/render?" + new URLSearchParams({
    action: "TEMPLATE",
    text: `${d.startDate ? "Start" : "Follow up"}: ${d.name} (${d.technology})`,
    dates: `${day(start)}/${day(new Date(start.getTime() + 86400e3))}`,
    details: `Phone: ${d.phone}\nEmail: ${d.email}\nPlan: ${d.plan}\n\n${d.details}`,
  });
}

export function buildEmail(d) {
  let number = d.phone.replace(/\D/g, "");
  if (number.length === 10) number = `91${number}`;
  const rows = [
    ["Name", d.name], ["Email", d.email], ["Phone", d.phone], ["I am a", d.audience],
    ["Plan", d.plan], ["Technology", d.technology], ["Preferred start", d.startDate || "Not given"],
  ];
  const button = (href, label, color) =>
    `<a href="${escapeHtml(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:10px 16px;border-radius:8px;background:${color};color:#fff;text-decoration:none;font-weight:600">${label}</a>`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:600px;color:#1f2937">
<h2 style="color:#6d28d9">New enquiry from ${escapeHtml(d.name)}</h2>
<table style="border-collapse:collapse;width:100%">${rows.map(([k, v]) =>
    `<tr><td style="padding:8px;border:1px solid #e5e7eb;background:#f9fafb;font-weight:600">${k}</td><td style="padding:8px;border:1px solid #e5e7eb">${escapeHtml(v)}</td></tr>`).join("")}</table>
<h3>What they want</h3>
<p style="white-space:pre-wrap;background:#f9fafb;padding:12px;border-radius:8px">${escapeHtml(d.details)}</p>
<p>${button(calendarLink(d), "Add to Google Calendar", "#2563eb")}${button(`https://wa.me/${number}`, "WhatsApp", "#16a34a")}${button(`tel:+${number}`, "Call", "#6d28d9")}${button(`mailto:${d.email}`, "Reply by email", "#374151")}</p>
</div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${d.details}\n\nSchedule: ${calendarLink(d)}`;
  return { subject: `New enquiry: ${d.name} - ${d.technology}`.replace(/[\r\n]+/g, " "), html, text };
}

async function notify(env, id, d) {
  if (!env.RESEND_API_KEY) return console.warn("RESEND_API_KEY not set; enquiry saved only", id);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "GenZ Solutions <onboarding@resend.dev>",
      to: [env.NOTIFY_EMAIL],
      reply_to: d.email,
      ...buildEmail(d),
    }),
  });
  if (!res.ok) return console.error("Email failed", id, res.status, await res.text());
  await env.DB.prepare("UPDATE enquiries SET emailed = 1 WHERE id = ?").bind(id).run();
}

export async function onRequestPost({ request, env, waitUntil }) {
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) return reply(403, { error: "Not allowed." });

  let input;
  try {
    input = await request.json();
  } catch {
    return reply(400, { error: "Invalid request." });
  }
  if (!input || typeof input !== "object") return reply(400, { error: "Invalid request." });
  // Hidden field that only bots fill in
  if (input.website) return reply(200, { ok: true });

  const d = read(input);
  const error = validate(d, input.consent);
  if (error) return reply(400, { error });

  const ip = request.headers.get("CF-Connecting-IP") ?? "";
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  const ipHash = [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");

  const recent = await env.DB.prepare(
    "SELECT COUNT(*) AS total, COALESCE(SUM(ip_hash = ?1 AND created_at > datetime('now', '-1 hour')), 0) AS mine FROM enquiries WHERE created_at > datetime('now', '-1 day')"
  ).bind(ipHash).first();
  if (recent.mine >= PER_IP_PER_HOUR || recent.total >= TOTAL_PER_DAY) {
    return reply(429, { error: "Too many enquiries right now. Please message us on WhatsApp." });
  }

  // Privacy policy: enquiries that did not become orders are removed after 12 months
  await env.DB.prepare("DELETE FROM enquiries WHERE status != 'customer' AND created_at < datetime('now', '-12 months')").run();

  const { meta } = await env.DB.prepare(
    "INSERT INTO enquiries (name, email, phone, audience, plan, technology, start_date, details, ip_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
  ).bind(d.name, d.email, d.phone, d.audience, d.plan, d.technology, d.startDate, d.details, ipHash).run();

  waitUntil(notify(env, meta.last_row_id, d));
  return reply(200, { ok: true });
}
