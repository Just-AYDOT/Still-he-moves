import { after } from "next/server";
import { currentMember, authEnabled } from "@/lib/auth";
import { notifyNewStory } from "@/lib/notify";
import { createStory } from "@/lib/db";
import { clean, json, tooMany } from "@/lib/guard";
import { CATEGORIES, type Category } from "@/lib/site";

// Anyone can send a testimony, no account needed (tester feedback, Dec 2026).
// Every story still waits in the team's review queue, so nothing goes live unchecked.
const MAX_PHOTO = 950_000; // data URL characters (~700 KB image); the form compresses before sending

function titleFrom(body: string) {
  const first = body.replace(/\s+/g, " ").trim().split(/(?<=[.!?])\s/)[0] ?? "";
  const cut = first.length > 90 ? first.slice(0, first.lastIndexOf(" ", 90)) : first;
  return cut.replace(/[.!?,;:]+$/, "") || "My testimony";
}

export async function POST(req: Request) {
  if (tooMany(req, "story", 5, 60 * 60 * 1000)) return json({ error: "You've sent a few testimonies already. Please try again in an hour." }, 429);
  const b = await req.json().catch(() => null);
  if (!b) return json({ error: "Bad request" }, 400);
  if (clean(b.website, 100)) return json({ ok: true, demo: false }); // honeypot: pretend success

  const me = authEnabled() ? await currentMember().catch(() => null) : null;
  const category = CATEGORIES.includes(b.category) ? (b.category as Category) : null;
  const body = typeof b.body === "string" ? b.body.replace(/\r\n/g, "\n").trim().slice(0, 8000) : "";
  const happened = /^\d{4}-\d{2}(-\d{2})?$/.test(b.happened_on ?? "") ? String(b.happened_on) : null;
  const contact = clean(b.contact, 80) || null;
  const anonymous = b.anonymous !== false;
  const name = anonymous ? "Anonymous" : clean(b.name, 40) || me?.name || "Anonymous";
  const photo = typeof b.photo === "string" && b.photo ? b.photo : null;

  if (body.split(/\s+/).filter(Boolean).length < 10) return json({ error: "Tell us a little more (10 words or more)." }, 400);
  if (!category) return json({ error: "Choose what God did." }, 400);
  if (happened && happened > new Date().toISOString().slice(0, 10)) return json({ error: "That date is in the future." }, 400);
  if (photo && (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(photo) || photo.length > MAX_PHOTO)) return json({ error: "That photo couldn't be added. Try a smaller one, or send without it." }, 400);
  if (b.consent !== true) return json({ error: "Please confirm the consent box." }, 400);

  try {
    const r = await createStory(
      { title: clean(b.title, 140) || titleFrom(body), category, city: clean(b.city, 60), paper: "Plain", author_name: name, language: clean(b.language, 20) || "English", struggle: "", prayer: "", turning: "", now: "", body, happened_on: happened, contact, consent: true, uid: me?.uid ?? null, from_prayer: /^[A-Za-z0-9]{6,40}$/.test(b.from_prayer ?? "") ? String(b.from_prayer) : null },
      photo
    );
    // Emails go out after the reply, so the storyteller never waits on them.
    if (r.id) { const id = r.id; after(() => notifyNewStory(id).catch((e) => console.error("notifyNewStory", e))); }
    return json({ ok: r.ok, demo: r.demo });
  } catch (e) {
    console.error("createStory", e);
    return json({ error: "We couldn't save your testimony just now. Your words are saved on this device; please try again." }, 500);
  }
}
