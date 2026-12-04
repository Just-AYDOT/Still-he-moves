import { authEnabled, endSession, signInFailure, startSession } from "@/lib/auth";
import { json, tooMany } from "@/lib/guard";

export async function POST(req: Request) {
  if (!authEnabled()) return json({ error: "Sign-in is not switched on yet.", reason: "off" }, 503);
  if (tooMany(req, "session", 20, 60 * 60 * 1000)) return json({ error: "Too many tries. Please wait a few minutes.", reason: "rate" }, 429);
  const b = (await req.json().catch(() => ({}))) as { idToken?: string };
  if (!b.idToken || typeof b.idToken !== "string" || b.idToken.length > 5000) return json({ error: "Bad request", reason: "bad-request" }, 400);
  try {
    return json({ ok: true, ...(await startSession(b.idToken)) });
  } catch (e) {
    console.error("startSession", e);
    const f = await signInFailure(e);
    return json({ error: f.message, reason: f.reason }, f.status);
  }
}

export async function DELETE() {
  await endSession();
  return json({ ok: true });
}
