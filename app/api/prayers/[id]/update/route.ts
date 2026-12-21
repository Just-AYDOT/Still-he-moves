import { currentMember } from "@/lib/auth";
import { isDemo, updateMyPrayer } from "@/lib/db";
import { clean, json, tooMany } from "@/lib/guard";

// The person who asked posts an update ("still waiting", "the results came back clear") and/or marks it answered.
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (tooMany(req, "prayer-update", 10, 60 * 60 * 1000)) return json({ error: "Please try again in a little while." }, 429);
  const me = await currentMember().catch(() => null);
  if (!me) return json({ error: "Please sign in first." }, 401);
  const b = await req.json().catch(() => ({}));
  const text = clean(b.text, 400);
  const answered = b.answered === true;
  if (!text && !answered) return json({ error: "Write a short update first." }, 400);
  if (text && text.length < 3) return json({ error: "Write a little more." }, 400);
  if (isDemo()) return json({ ok: true, demo: true });
  const r = await updateMyPrayer((await params).id, me.uid, { text, answered });
  const msg = { "not-found": "We couldn't find that request.", "not-yours": "Only the person who asked can update this request.", "not-live": "This request isn't on the wall yet.", "too-many": "This request has a lot of updates already. Write to us if you need to add more." } as const;
  return r === "ok" ? json({ ok: true, pending: !!text }) : json({ error: msg[r] }, r === "not-yours" ? 403 : 400);
}
