import { authEnabled, currentMember } from "@/lib/auth";
import { json } from "@/lib/guard";

export const dynamic = "force-dynamic";

export async function GET() {
  const enabled = authEnabled();
  const m = enabled ? await currentMember() : null;
  const res = json({ enabled, signedIn: !!m, name: m?.name || null, hasProfile: !!m?.hasProfile });
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}
