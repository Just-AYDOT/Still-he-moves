import { currentMember } from "@/lib/auth";
import { createReport } from "@/lib/db";
import { clean, json, tooMany } from "@/lib/guard";

export async function POST(req: Request) {
  if (tooMany(req, "report", 10, 60 * 60 * 1000)) return json({ error: "Please try again later." }, 429);
  const b = await req.json().catch(() => null);
  const target = clean(b?.target, 140);
  if (!/^(story|prayer):[\w-]+$/.test(target)) return json({ error: "Bad request" }, 400);
  const me = await currentMember();
  try {
    return json(await createReport({ target, reason: clean(b?.reason, 80) || "Something else", note: clean(b?.note, 500), uid: me?.uid ?? null }));
  } catch (e) {
    console.error("createReport", e);
    return json({ error: "Could not send" }, 500);
  }
}
