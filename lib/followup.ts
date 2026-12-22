import "server-only";
import { tagged } from "./utm";
import type { DocumentReference } from "firebase-admin/firestore";
import { memberEmail } from "./auth";
import { db, isDemo } from "./db";
import { emailEnabled, isEmail, layout, sendBatch, sendEmail } from "./email";
import { isTestPrayer, isTestStory } from "./seo";
import { site } from "./site";
import { sign } from "./tokens";
import { wants } from "./prefs";

// Scheduled emails, run once a day by Vercel Cron (vercel.json → /api/cron/daily):
//  • 30 days after a prayer request goes up: "Has God answered?" (once per request)
//  • Sundays: one checked testimony to everyone on the Sunday list (once per Sunday)
// Both are off until RESEND_API_KEY is set, and never run on previews (demo mode).

const DAY = 86_400_000;
const on = () => emailEnabled() && !isDemo();
const toDate = (v: unknown): Date | null => (v && typeof (v as { toDate?: () => Date }).toDate === "function" ? (v as { toDate: () => Date }).toDate() : v instanceof Date ? v : null);
const excerpt = (s: string, n: number) => (s.length > n ? s.slice(0, s.lastIndexOf(" ", n)) + "…" : s);

/* ---------- 30-day "Has God answered?" ---------- */

export async function runPrayerCheckins(now = new Date()) {
  if (!on()) return { sent: 0, skipped: "email off" };
  // One field in the query (no composite index needed); the 30–45 day window is checked here.
  // The 15-day window means old requests are never emailed in a burst when this first goes live.
  const snap = await db().collection("prayers").where("status", "==", "published").get();
  let sent = 0;
  for (const doc of snap.docs) {
    const p = doc.data();
    const at = toDate(p.created_at);
    if (!at || p.checkin_emailed_at || p.sample) continue;
    const age = now.getTime() - at.getTime();
    if (age < 30 * DAY || age > 45 * DAY) continue;
    if (isTestPrayer({ body: String(p.body ?? "") })) continue;
    const to = typeof p.contact === "string" && isEmail(p.contact) ? p.contact.trim() : await memberEmail(typeof p.uid === "string" ? p.uid : null);
    // Claim first, so a retry or a second run never sends twice.
    await doc.ref.update({ checkin_emailed_at: now });
    if (!to || !(await wants(p.uid, "email_checkin"))) continue;
    const t = sign("answered", doc.id);
    const n = Number(p.pray_count ?? 0);
    const mail = layout({
      preheader: "A month ago you asked for prayer. We've been thinking of you.",
      heading: "Has God answered?",
      blocks: [
        { p: `A month ago you asked for prayer on ${site.name}.${n > 0 ? ` Since then, ${n === 1 ? "someone has" : `${n} people have`} prayed for you.` : ""}` },
        { quote: excerpt(String(p.body ?? ""), 240) },
        { p: "Has God answered? If He has, tell us what He did. Your story could be the one someone else is waiting to read." },
        { button: { label: "Yes, God answered", href: `${site.url}/api/prayers/answered?id=${doc.id}&t=${t}` } },
        { p: "Still waiting? You're not forgotten. Your request stays on the wall, and people are still praying." },
        { small: "Psalm 27:14. Wait on the Lord: be of good courage, and he shall strengthen thine heart." },
      ],
      footer: `You're getting this once, because you posted a prayer request on ${site.name}.`,
    });
    const r = await sendEmail({ to, subject: "Has God answered?", ...mail, tag: "prayer-checkin" });
    if (r.ok) sent++;
  }
  return { sent };
}

/* ---------- Sunday testimony ---------- */

/** The testimony for this Sunday: never sent before, most Amens among the last 3 weeks, else the newest unsent. */
async function pickSundayStory(now: Date) {
  const snap = await db().collection("stories").where("status", "==", "published").get();
  const rows = snap.docs
    .map((d) => ({ ...(d.data() as Record<string, unknown>), ref: d.ref }) as Record<string, unknown> & { ref: DocumentReference })
    .filter((s) => !s.sample && !s.sunday_sent_at && !isTestStory({ title: String(s.title ?? "") }));
  const pub = (s: Record<string, unknown>) => toDate(s.published_at)?.getTime() ?? 0;
  const recent = rows.filter((s) => now.getTime() - pub(s) < 21 * DAY).sort((a, b) => Number(b.amen_count ?? 0) - Number(a.amen_count ?? 0));
  return recent[0] ?? rows.sort((a, b) => pub(b) - pub(a))[0] ?? null;
}

export async function runSundayEmail(now = new Date(), force = false) {
  if (!on()) return { sent: 0, skipped: "email off" };
  if (!force && now.getUTCDay() !== 0) return { sent: 0, skipped: "not Sunday" };
  // One run per Sunday: create() fails if today's record exists.
  const day = now.toISOString().slice(0, 10);
  try {
    await db().collection("sunday_emails").doc(day).create({ started_at: now });
  } catch {
    return { sent: 0, skipped: "already sent today" };
  }
  const story = await pickSundayStory(now);
  if (!story) return { sent: 0, skipped: "no new testimony" };
  const subs = (await db().collection("subscribers").get()).docs.map((d) => d.data()).filter((s) => isEmail(String(s.email)) && !s.unsubscribed);
  const title = String(story.title ?? "");
  const text = String(story.body || [story.struggle, story.turning, story.now].filter(Boolean).join("\n\n"));
  const url = tagged(`${site.url}/stories/${story.slug}`, "email", "email", "sunday");
  const msgs = subs.map((s) => {
    const email = String(s.email);
    const unsub = `${site.url}/api/unsubscribe?e=${encodeURIComponent(email)}&t=${sign("unsub", email)}`;
    const mail = layout({
      preheader: excerpt(text, 110),
      heading: title,
      blocks: [
        { small: `${story.category} · told by ${story.author_name}` },
        { quote: excerpt(text, 700) },
        { button: { label: "Read the whole testimony", href: url } },
        { p: "Know someone who needs this today? Forward it, or share it from the page." },
        { small: `Don't want the Sunday email any more? Unsubscribe: ${unsub}` },
      ],
      footer: `You're getting this because you asked for one testimony every Sunday from ${site.name}.`,
    });
    return {
      to: email, subject: title, ...mail, tag: "sunday",
      headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
    };
  });
  const sent = await sendBatch(msgs);
  await story.ref.update({ sunday_sent_at: now });
  await db().collection("sunday_emails").doc(day).set({ story: story.ref.id, title, to: subs.length, sent, done_at: new Date() }, { merge: true });
  return { sent, story: title };
}
