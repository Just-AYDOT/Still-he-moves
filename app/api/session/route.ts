import { authEnabled, endSession, startSession } from "@/lib/auth";
import { json, tooMany } from "@/lib/guard";

export async function POST(req: Request) {
  if (!authEnabled()) return json({ error: "Sign-in is not switched on yet." }, 503);
  if (tooMany(req, "session", 20, 60 * 60 * 1000)) return json({ error: "Please try again in a little while." }, 429);
  const b = (await req.json().catch(() => ({}))) as { idToken?: string };
  if (!b.idToken || typeof b.idToken !== "string" || b.idToken.length > 5000) return json({ error: "Bad request" }, 400);
  try {
    return json({ ok: true, ...(await startSession(b.idToken)) });
  } catch (e) {
    console.error("startSession", e);
    return json({ error: "We couldn’t sign you in. Please try again." }, 401);
  }
}

export async function DELETE() {
  await endSession();
  return json({ ok: true });
}
