import { currentMember } from "@/lib/auth";
import { json, tooMany } from "@/lib/guard";
import { getPrefs, PREF_KEYS, savePrefs, type Prefs } from "@/lib/prefs";

export const dynamic = "force-dynamic";

export async function GET() {
  const me = await currentMember();
  if (!me) return json({ error: "Please sign in." }, 401);
  return json({ prefs: await getPrefs(me.uid) });
}

export async function POST(req: Request) {
  if (tooMany(req, "prefs", 30, 60 * 1000)) return json({ error: "Please try again in a moment." }, 429);
  const me = await currentMember();
  if (!me) return json({ error: "Please sign in." }, 401);
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return json({ error: "Bad request" }, 400);
  const current = await getPrefs(me.uid);
  const next = { ...current } as Prefs;
  for (const k of PREF_KEYS) if (typeof b[k] === "boolean") next[k] = b[k];
  try {
    const r = await savePrefs(me.uid, next);
    return json({ ok: true, prefs: { ...next, sunday: r.sunday }, noEmail: r.noEmail });
  } catch (e) {
    console.error("savePrefs", e);
    return json({ error: "We couldn’t save that. Please try again." }, 500);
  }
}
