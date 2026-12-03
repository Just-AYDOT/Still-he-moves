import { currentMember, saveProfile } from "@/lib/auth";
import { clean, json } from "@/lib/guard";

export async function POST(req: Request) {
  const m = await currentMember();
  if (!m) return json({ error: "Please sign in again." }, 401);
  const b = await req.json().catch(() => null);
  const name = clean(b?.name, 40);
  if (name.length < 2) return json({ error: "Add the name you want people to see." }, 400);
  await saveProfile(m.uid, name, clean(b?.city, 60));
  return json({ ok: true });
}
