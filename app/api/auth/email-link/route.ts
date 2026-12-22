import { adminAuth, authEnabled } from "@/lib/auth";
import { emailEnabled, isEmail, layout, sendEmail } from "@/lib/email";
import { clean, json, tooMany } from "@/lib/guard";
import { site } from "@/lib/site";

// Sends the email-link sign-in in our own design. Firebase makes the one-time link; Resend delivers it.
// Answers { sent: false } whenever it can't, and the browser then falls back to Firebase's own (plain) email.
const safeNext = (n: string) => (n.startsWith("/") && !n.startsWith("//") ? n : "/stories");

function origin(req: Request) {
  const allowed = new Set([new URL(site.url).origin, "https://stillhemoves.com", "https://www.stillhemoves.com", "https://still-he-moves.vercel.app"]);
  const o = req.headers.get("origin") ?? "";
  return allowed.has(o) ? o : new URL(site.url).origin;
}

// Email is a way back in, not a way to join (person, 2026-12-22): new people join with Google (or phone, once on).
// So the link only goes to an address that already has an account.
export async function POST(req: Request) {
  if (!authEnabled()) return json({ sent: false });
  if (tooMany(req, "email-link", 5, 10 * 60 * 1000)) return json({ sent: false });
  const b = await req.json().catch(() => ({}));
  const email = clean(b.email, 200);
  if (!isEmail(email)) return json({ sent: false });
  try {
    await (await adminAuth()).getUserByEmail(email);
  } catch (e) {
    if ((e as { code?: string })?.code === "auth/user-not-found") return json({ sent: false, reason: "no-account" });
    console.error("email-link lookup", e);
    return json({ sent: false, reason: "lookup-failed" });
  }
  if (!emailEnabled()) return json({ sent: false });
  const url = `${origin(req)}/join/email?next=${encodeURIComponent(safeNext(clean(b.next, 300)))}`;
  try {
    const link = await (await adminAuth()).generateSignInWithEmailLink(email, { url, handleCodeInApp: true });
    const mail = layout({
      preheader: "Tap the button to sign in. No password needed.",
      heading: "Your sign-in link",
      blocks: [
        { p: `Tap the button below to sign in to ${site.name} as ${email}. No password needed.` },
        { button: { label: `Sign in to ${site.name}`, href: link } },
        { small: "The link works once and expires after a few hours. Open it on the same phone or computer where you asked for it." },
        { small: "Didn't ask for this? You can ignore this email. Nobody can sign in without the link." },
      ],
      footer: `Sent because someone asked to sign in to ${site.name} with this email address.`,
    });
    const r = await sendEmail({ to: email, subject: `Sign in to ${site.name}`, ...mail, tag: "sign-in-link" });
    return json({ sent: !!r.ok });
  } catch (e) {
    console.error("email-link", e);
    return json({ sent: false });
  }
}
