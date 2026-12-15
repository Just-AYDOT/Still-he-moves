import "server-only";
import { site } from "./site";

// Automated emails go out through Resend (https://resend.com). Zoho keeps the inboxes people write to;
// replies to these emails land there (stories@ for storytellers, hello@ for everything else).
// Off until RESEND_API_KEY is set, so nothing is sent from previews or local runs by accident.
export const emailEnabled = () => !!process.env.RESEND_API_KEY;
const FROM = () => process.env.EMAIL_FROM || `${site.name} <${site.email.hello}>`;

export const isEmail = (s: string | null | undefined) => !!s && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());

export async function sendEmail(msg: { to: string; subject: string; html: string; text: string; replyTo?: string; tag?: string }) {
  if (!emailEnabled()) return { ok: false, skipped: true };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: FROM(),
        to: [msg.to],
        subject: msg.subject,
        html: msg.html,
        text: msg.text,
        reply_to: msg.replyTo ?? site.email.hello,
        tags: msg.tag ? [{ name: "kind", value: msg.tag }] : undefined,
      }),
    });
    if (!res.ok) console.error("sendEmail", msg.tag, res.status, (await res.text()).slice(0, 300));
    return { ok: res.ok };
  } catch (e) {
    console.error("sendEmail", msg.tag, e);
    return { ok: false };
  }
}

/* ---------- One plain, branded layout ---------- */

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type Block = { p?: string; quote?: string; button?: { label: string; href: string }; small?: string; rows?: [string, string][] };

/** Builds the HTML and plain-text versions from the same blocks. Text in blocks is plain text (escaped here). */
export function layout(opts: { preheader: string; heading: string; blocks: Block[]; footer: string }) {
  const W = "#6e1a37", INK = "#19120f", MUTED = "#625855", LINE = "#eae3e0";
  const serif = "'Charis SIL', Georgia, 'Times New Roman', serif";
  const sans = "'Fira Sans', -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
  const parts = opts.blocks.map((b) => {
    if (b.p) return `<p style="margin:0 0 16px;font:16px/1.6 ${sans};color:${INK}">${esc(b.p)}</p>`;
    if (b.quote) return `<p style="margin:0 0 20px;padding:14px 18px;border-left:3px solid ${W};background:#fff8f6;font:italic 17px/1.55 ${serif};color:${INK}">${esc(b.quote).replace(/\n/g, "<br>")}</p>`;
    if (b.button) return `<p style="margin:8px 0 22px"><a href="${esc(b.button.href)}" style="display:inline-block;background:${W};color:#fff8f6;text-decoration:none;font:600 16px ${sans};padding:13px 24px;border-radius:999px">${esc(b.button.label)}</a></p>`;
    if (b.rows) return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 18px;font:15px/1.5 ${sans};color:${INK}">${b.rows.map(([k, v]) => `<tr><td style="padding:3px 16px 3px 0;color:${MUTED};vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:3px 0">${esc(v)}</td></tr>`).join("")}</table>`;
    if (b.small) return `<p style="margin:0 0 12px;font:14px/1.55 ${sans};color:${MUTED}">${esc(b.small)}</p>`;
    return "";
  });
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light only"></head>
<body style="margin:0;padding:0;background:#fff8f6">
<span style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(opts.preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fff8f6"><tr><td align="center" style="padding:28px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
<tr><td style="padding:0 2px 16px"><a href="${site.url}" style="text-decoration:none"><img src="${site.url}/email/logo.png" width="207" height="46" alt="Still He Moves" style="display:block;border:0;height:46px;width:207px;font:700 22px ${serif};color:${W}"></a></td></tr>
<tr><td style="background:#ffffff;border:1px solid ${LINE};border-radius:18px;padding:28px 26px 10px">
<h1 style="margin:0 0 18px;font:700 26px/1.2 ${serif};color:${INK}">${esc(opts.heading)}</h1>
${parts.join("\n")}
</td></tr>
<tr><td style="padding:18px 6px 0;font:13px/1.55 ${sans};color:${MUTED}">${esc(opts.footer)}</td></tr>
<tr><td style="padding:18px 6px 4px"><img src="${site.url}/email/mark.png" width="33" height="32" alt="" style="display:block;border:0;width:33px;height:32px"></td></tr>
</table></td></tr></table></body></html>`;
  const text = [
    opts.heading,
    "",
    ...opts.blocks.flatMap((b) => {
      if (b.p) return [b.p, ""];
      if (b.quote) return [`"${b.quote}"`, ""];
      if (b.button) return [`${b.button.label}: ${b.button.href}`, ""];
      if (b.rows) return [...b.rows.map(([k, v]) => `${k}: ${v}`), ""];
      if (b.small) return [b.small, ""];
      return [];
    }),
    "--",
    opts.footer,
  ].join("\n");
  return { html, text };
}
