import { authEnabled, currentMember } from "@/lib/auth";
import { createPrayer, trustedRequester } from "@/lib/db";
import { firstRead } from "@/lib/firstRead";
import { notifyPrayerOnWall } from "@/lib/notify";
import { clean, json, tooMany } from "@/lib/guard";

export async function POST(req: Request) {
  if (tooMany(req, "prayer", 5, 60 * 60 * 1000)) return json({ error: "Please try again in a little while." }, 429);
  const b = await req.json().catch(() => null);
  if (!b) return json({ error: "Bad request" }, 400);
  if (clean(b.website, 100)) return json({ ok: true, demo: false });
  const me = authEnabled() ? await currentMember() : null;
  if (authEnabled() && !me) return json({ error: "Please join or sign in to post a prayer request." }, 401);
  const body = clean(b.body, 600);
  if (body.length < 5) return json({ error: "Tell us a little of what to pray for." }, 400);
  try {
    const city = clean(b.city, 60) || null;
    // Fast-track: trusted members go straight onto the wall when the first read finds nothing to check.
    const fastTrack = firstRead(body, city).length === 0 && (await trustedRequester(me?.uid).catch(() => false));
    const r = await createPrayer({ body, name: b.anonymous === true ? "Someone" : clean(b.name, 40) || me?.name || "Someone", uid: me?.uid ?? null, city, contact: clean(b.contact, 80) || null }, { fastTrack });
    if (r.live && r.id) await notifyPrayerOnWall(r.id).catch((e) => console.error("notifyPrayerOnWall", e));
    return json({ ok: r.ok, demo: r.demo, live: r.live });
  } catch (e) {
    console.error("createPrayer", e);
    return json({ error: "We couldn't post that just now. Please try again." }, 500);
  }
}
