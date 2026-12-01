// Vercel serverless function: receives form submissions and forwards them.
// Configure ONE of these in Vercel > Settings > Environment Variables:
//   RESEND_API_KEY + INQUIRY_TO (+ optional INQUIRY_FROM)  -> emails you via Resend
//   INQUIRY_WEBHOOK                                       -> POSTs JSON (Zapier, Make, Slack, n8n, Google Apps Script...)
const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);

export default async function handler(req, res) {
  // Allow the WordPress site to post here. Set ALLOWED_ORIGIN (e.g. https://sclosr.com) to lock it down.
  res.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGIN || "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};

  if (b.company) return res.status(200).json({ ok: true }); // honeypot: bots fill this, humans never see it

  const lead = {
    name: clean(b.name, 120),
    contact: clean(b.contact, 160),
    stage: clean(b.stage, 80),
    volume: clean(b.volume, 80),
    issue: clean(b.issue, 4000),
    source: clean(b.source || "contact", 40),
    page: clean(b.page, 120),
    at: new Date().toISOString(),
  };
  if (lead.name.length < 2) return res.status(400).json({ error: "Please add your name." });
  if (lead.contact.length < 5) return res.status(400).json({ error: "Please add an email or WhatsApp number." });
  if (lead.issue.length < 10) return res.status(400).json({ error: "Tell me a bit more about what is stuck." });

  const text = [
    `New sclosr inquiry (${lead.source})`,
    `Name: ${lead.name}`,
    `Contact: ${lead.contact}`,
    lead.stage && `Stalls: ${lead.stage}`,
    lead.volume && `Leads/month: ${lead.volume}`,
    `Page: ${lead.page}`,
    "",
    lead.issue,
  ].filter(Boolean).join("\n");

  try {
    const { RESEND_API_KEY, INQUIRY_TO, INQUIRY_FROM, INQUIRY_WEBHOOK } = process.env;
    if (RESEND_API_KEY && INQUIRY_TO) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: INQUIRY_FROM || "sclosr <onboarding@resend.dev>",
          to: INQUIRY_TO.split(",").map((s) => s.trim()),
          reply_to: lead.contact.includes("@") ? lead.contact : undefined,
          subject: `New lead: ${lead.name}`,
          text,
        }),
      });
      if (!r.ok) throw new Error(`resend ${r.status}`);
    } else if (INQUIRY_WEBHOOK) {
      const r = await fetch(INQUIRY_WEBHOOK, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...lead, text }) });
      if (!r.ok) throw new Error(`webhook ${r.status}`);
    } else {
      console.error("Form not configured. Set RESEND_API_KEY + INQUIRY_TO, or INQUIRY_WEBHOOK.\n" + text);
      return res.status(503).json({ error: "The form is not connected yet. Please try again soon." });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "Could not deliver your message. Please try again." });
  }
}
