import "server-only";
import { FieldValue } from "firebase-admin/firestore";
import { db, isDemo } from "./db";
import { site } from "./site";

// Automated emails go out through Resend (https://resend.com). Zoho keeps the inboxes people write to;
// replies to these emails land there (stories@ for storytellers, hello@ for everything else).
// Off until RESEND_API_KEY is set, so nothing is sent from previews or local runs by accident.
export const emailEnabled = () => !!process.env.RESEND_API_KEY;
const FROM = () => process.env.EMAIL_FROM || `${site.name} <${site.email.hello}>`;

export const isEmail = (s: string | null | undefined) => !!s && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());

export async function sendEmail(msg: { to: string; subject: string; html: string; text: string; replyTo?: string; tag?: string; headers?: Record<string, string> }) {
  if (!emailEnabled()) return { ok: false, skipped: true, status: 0, detail: "RESEND_API_KEY not set" };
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
        headers: msg.headers,
      }),
    });
    const detail = res.ok ? "" : (await res.text()).slice(0, 300);
    if (!res.ok) console.error("sendEmail", msg.tag, res.status, detail);
    await note(res.ok, res.status, detail, msg.tag);
    return { ok: res.ok, status: res.status, detail };
  } catch (e) {
    console.error("sendEmail", msg.tag, e);
    await note(false, 0, String(e).slice(0, 300), msg.tag);
    return { ok: false, status: 0, detail: String(e).slice(0, 300) };
  }
}

/** Keeps the last send result in diagnostics/email so /api/health can say why mail isn't arriving. No addresses stored. */
async function note(ok: boolean, status: number, detail: string, tag?: string) {
  if (isDemo()) return;
  try { await db().collection("diagnostics").doc("email").set({ [ok ? "lastOk" : "lastFailure"]: { status, detail, tag: tag ?? "", at: FieldValue.serverTimestamp() } }, { merge: true }); } catch {}
}

export async function emailHealth() {
  const from = (process.env.EMAIL_FROM ?? "").trim();
  const fromDomain = (from.match(/@([^>\s]+)/)?.[1] ?? "").toLowerCase();
  const out: Record<string, unknown> = {
    switchedOn: emailEnabled(),
    keyLooksRight: (process.env.RESEND_API_KEY ?? "").trim().startsWith("re_"),
    fromSet: !!from,
    fromDomain: fromDomain || null,
    fromIsOurDomain: !from || fromDomain === "stillhemoves.com",
    cronSecretSet: !!(process.env.CRON_SECRET ?? "").trim(),
  };
  try {
    const s = isDemo() ? null : await db().collection("diagnostics").doc("email").get();
    const x = (s?.exists ? s.data() : null) ?? {};
    const at = (v: { at?: { toDate?: () => Date } } | undefined) => v?.at?.toDate?.()?.toISOString?.() ?? null;
    out.lastOk = x.lastOk ? { ...x.lastOk, at: at(x.lastOk) } : null;
    out.lastFailure = x.lastFailure ? { ...x.lastFailure, at: at(x.lastFailure) } : null;
  } catch {}
  return out;
}

/** Up to 100 emails in one call (Resend batch). Used for the Sunday email. Returns how many Resend accepted. */
export async function sendBatch(msgs: { to: string; subject: string; html: string; text: string; tag?: string; headers?: Record<string, string> }[]) {
  if (!emailEnabled() || !msgs.length) return 0;
  let sent = 0;
  for (let i = 0; i < msgs.length; i += 100) {
    const chunk = msgs.slice(i, i + 100).map((m) => ({
      from: FROM(), to: [m.to], subject: m.subject, html: m.html, text: m.text, reply_to: site.email.hello,
      tags: m.tag ? [{ name: "kind", value: m.tag }] : undefined, headers: m.headers,
    }));
    try {
      const res = await fetch("https://api.resend.com/emails/batch", {
        method: "POST",
        headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
        body: JSON.stringify(chunk),
      });
      if (res.ok) sent += chunk.length;
      else console.error("sendBatch", res.status, (await res.text()).slice(0, 300));
    } catch (e) {
      console.error("sendBatch", e);
    }
  }
  return sent;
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
  const INKBG = "#19120f", QUIET = "#aaa3a0", LINK = "#eae3e0", RULE = "#473d3a";
  const link = (label: string, path: string) => `<a href="${site.url}${path}" style="color:${LINK};text-decoration:none">${label}</a>`;
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"></head>
<body style="margin:0;padding:0;background:#f4ecea">
<span style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(opts.preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4ecea"><tr><td align="center" style="padding:28px 12px 36px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;border-collapse:separate;border-radius:20px;overflow:hidden;background:#ffffff">
<tr><td bgcolor="${W}" style="background:${W};padding:30px 28px 28px"><a href="${site.url}" style="text-decoration:none;display:inline-block"><img src="${site.url}/email/lockup-light.png" width="267" height="62" alt="Still He Moves · Every testimony is proof." style="display:block;border:0;width:267px;height:62px;font:700 22px ${serif};color:#fff8f6"></a></td></tr>
<tr><td style="padding:34px 28px 14px">
<h1 style="margin:0 0 18px;font:700 27px/1.2 ${serif};color:${INK}">${esc(opts.heading)}</h1>
${parts.join("\n")}
</td></tr>
<tr><td bgcolor="${INKBG}" align="center" style="background:${INKBG};padding:34px 24px 0">
<p style="margin:0 0 6px;font:700 22px/1.25 ${serif};color:#fff8f6">Has God done something for you?</p>
<p style="margin:0 0 6px;font:15px/1.5 ${sans};color:#d7cfcd">Tell it plainly. It becomes a stone on the altar.</p>
<img src="${site.url}/email/altar.gif" width="280" height="200" alt="" style="display:block;border:0;width:280px;height:200px;margin:0 auto">
<p style="margin:2px 0 26px;font:italic 15px/1.4 ${serif};color:${QUIET}">Each stone is a testimony someone gave.</p>
</td></tr>
<tr><td bgcolor="${INKBG}" style="background:${INKBG};padding:0 28px"><div style="height:1px;line-height:1px;font-size:1px;background:${RULE}">&nbsp;</div></td></tr>
<tr><td bgcolor="${INKBG}" align="center" style="background:${INKBG};padding:20px 24px 28px;font:14px/1.6 ${sans};color:${QUIET}">
<p style="margin:0 0 12px;font:600 14px ${sans}">${link("Testimonies", "/stories")} &nbsp;·&nbsp; ${link("Prayer wall", "/prayer-wall")} &nbsp;·&nbsp; ${link("How we check", "/how-we-check")}</p>
<p style="margin:0 0 12px;font:13px/1.6 ${sans};color:${QUIET}">${esc(opts.footer)}</p>
<p style="margin:0;font:13px/1.6 ${sans};color:${QUIET}"><a href="mailto:${site.email.hello}" style="color:${LINK};text-decoration:none">${site.email.hello}</a> &nbsp;·&nbsp; © ${new Date().getFullYear()} ${esc(site.name)}</p>
</td></tr>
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
