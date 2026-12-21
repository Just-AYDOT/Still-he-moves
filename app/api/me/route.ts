import { authEnabled, currentMember } from "@/lib/auth";
import { json } from "@/lib/guard";
import { myFollows, myPrayers } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const enabled = authEnabled();
  const m = enabled ? await currentMember() : null;
  // Which wall requests are theirs, and which they asked to be kept posted on (for the wall's buttons).
  const [mine, follows] = m ? await Promise.all([myPrayers(m.uid).then((ps) => ps.map((p) => p.id)).catch(() => []), myFollows(m.uid).catch(() => [])]) : [[], []];
  const res = json({ enabled, signedIn: !!m, name: m?.name || null, hasProfile: !!m?.hasProfile, mine, follows });
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}
