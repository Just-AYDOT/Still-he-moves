import "server-only";
import { tagged } from "./utm";
import { memberEmail } from "./auth";
import { db, isDemo } from "./db";
import { emailEnabled, isEmail, layout, sendEmail } from "./email";
import { isTestStory } from "./seo";
import { site } from "./site";
import { firstRead, hasSafetyFlag } from "./firstRead";
import { wants } from "./prefs";

// The moments Still He Moves sends an email (person's pick, Dec 2026):
//  1. a note to stories@ for every new testimony, so the team sees it without checking /admin
//  2. "We got your testimony" to a storyteller who left an email (or is signed in)
//  3. "It's live" when the team publishes it (sent once)
//  4. "Your request is on the wall" when the team shows a prayer request on the wall (sent once)
// Every send is best-effort: a failed email never blocks saving or publishing.

const on = () => emailEnabled() && !isDemo();

/** Who to write to: the contact they typed if it is an email, otherwise their sign-in email. */
async function addressFor(contact: unknown, uid: unknown): Promise<string | null> {
  if (typeof contact === "string" && isEmail(contact)) return contact.trim();
  return memberEmail(typeof uid === "string" ? uid : null);
}

const excerpt = (s: string, n = 600) => (s.length > n ? s.slice(0, s.lastIndexOf(" ", n)) + "…" : s);

/** Claims a "sent" flag on a document so each email goes once, even if the button is pressed twice. */
async function claimOnce(collection: string, id: string, flag: string): Promise<Record<string, unknown> | null> {
  const ref = db().collection(collection).doc(id);
  return db().runTransaction(async (t) => {
    const snap = await t.get(ref);
    if (!snap.exists || snap.get(flag)) return null;
    t.update(ref, { [flag]: new Date() });
    return snap.data() ?? null;
  });
}

export async function notifyNewStory(id: string) {
  if (!on()) return;
  const snap = await db().collection("stories").doc(id).get();
  const s = snap.data();
  if (!s) return;
  const title = String(s.title ?? "");
  const text = String(s.body || [s.struggle, s.prayer, s.turning, s.now].filter(Boolean).join("\n\n"));
  const to = await addressFor(s.contact, s.uid);
  const jobs: Promise<unknown>[] = [];
  const flags = firstRead(title, text);

  // 1. The team
  const team = layout({
    preheader: `${s.category} · ${s.author_name}`,
    heading: `${hasSafetyFlag(flags) ? "Safety check first. " : ""}New testimony: ${title}`,
    blocks: [
      { rows: [["Kind", String(s.category)], ["Name shown", String(s.author_name)], ["Happened", String(s.happened_on || "not given")], ["Contact", String(s.contact || "none given")], ["Photo", s.has_photo ? "yes" : "no"], ["First read", flags.length ? flags.map((f) => (f.level === "safety" ? `SAFETY: ${f.label}` : f.label)).join(" ") : "Nothing flagged"]] },
      { quote: excerpt(text) },
      { button: { label: "Review it in /admin", href: `${site.url}/admin` } },
      { small: isTestStory({ title }) ? "This looks like a test entry." : "Nothing goes live until someone on the team publishes it." },
    ],
    footer: `Sent to ${site.email.stories} for every new testimony on ${site.name}.`,
  });
  jobs.push(sendEmail({ to: site.email.stories, subject: `${hasSafetyFlag(flags) ? "[Safety] " : ""}New testimony: ${title}`, ...team, replyTo: to ?? undefined, tag: "team-new-story" }));

  // 2. The storyteller (members can turn these off in their notification settings)
  if (to && (await wants(s.uid, "email_mine"))) {
    const mail = layout({
      preheader: "A person on our team will read it before it goes live.",
      heading: "We got your testimony",
      blocks: [
        { p: "Thank you for telling what God did. Your testimony is with our team now." },
        { p: "Someone will read it before it goes live, and may write or call to check a detail. We'll email you as soon as it's on Still He Moves." },
        { quote: excerpt(text, 280) },
        { small: `Want to change something, or take it back? Just reply to this email.` },
      ],
      footer: `You're getting this because you shared a testimony on ${site.name}. We only email you about your own testimony.`,
    });
    jobs.push(sendEmail({ to, subject: "We got your testimony", ...mail, replyTo: site.email.stories, tag: "story-received" }));
  }
  await Promise.allSettled(jobs);
}

export async function notifyStoryLive(id: string) {
  if (!on()) return;
  const s = await claimOnce("stories", id, "live_emailed_at");
  if (!s || s.status !== "published") return;
  const to = await addressFor(s.contact, s.uid);
  if (!to || !(await wants(s.uid, "email_mine"))) return;
  const url = tagged(`${site.url}/stories/${s.slug}`, "email", "email", "story-live");
  const mail = layout({
    preheader: "Share it with someone who needs to hear it.",
    heading: "Your testimony is live",
    blocks: [
      { p: `“${s.title}” is now on Still He Moves for anyone who needs to read it.` },
      { button: { label: "See your testimony", href: url } },
      { p: "Share it with someone who is still waiting on God. On the page, tap Share to send it on WhatsApp or save a picture for your Status." },
      { small: "You can ask us to take it down at any time. Just reply to this email." },
    ],
    footer: `You're getting this because you shared a testimony on ${site.name}.`,
  });
  await sendEmail({ to, subject: "Your testimony is live", ...mail, replyTo: site.email.stories, tag: "story-live" });
}

export async function notifyPrayerOnWall(id: string) {
  if (!on()) return;
  const p = await claimOnce("prayers", id, "wall_emailed_at");
  if (!p || p.status !== "published") return;
  const to = await addressFor(p.contact, p.uid);
  if (!to || !(await wants(p.uid, "email_mine"))) return;
  const mail = layout({
    preheader: "People can pray for you now.",
    heading: "Your request is on the prayer wall",
    blocks: [
      { p: "Your prayer request is on the wall now, and people can pray for you." },
      { quote: excerpt(String(p.body ?? ""), 280) },
      { button: { label: "See the prayer wall", href: `${site.url}/prayer-wall` } },
      { p: "When God answers, come back and tell us what He did. Your story could be the one someone else needs." },
      { small: "Want it taken down? Just reply to this email." },
    ],
    footer: `You're getting this because you posted a prayer request on ${site.name}.`,
  });
  await sendEmail({ to, subject: "Your request is on the prayer wall", ...mail, tag: "prayer-on-wall" });
}
