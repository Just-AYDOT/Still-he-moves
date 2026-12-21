import { currentMember } from "@/lib/auth";
import { isDemo, setFollow } from "@/lib/db";
import { json, tooMany } from "@/lib/guard";

// "Keep me posted": follows one request (never the person), so its updates and answer show in the member's notifications.
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (tooMany(req, "follow", 60, 60 * 60 * 1000)) return json({ error: "Please try again in a little while." }, 429);
  const me = await currentMember().catch(() => null);
  if (!me) return json({ error: "signin" }, 401);
  const b = await req.json().catch(() => ({}));
  if (isDemo()) return json({ following: b.on !== false });
  const following = await setFollow((await params).id, me.uid, b.on !== false);
  return json({ following });
}
