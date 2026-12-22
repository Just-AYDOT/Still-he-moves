import { runPrayerCheckins, runSundayEmail } from "@/lib/followup";
import { getToday } from "@/lib/daily";
import { pingUnsplash } from "@/lib/versePhotos";

// Called once a day by Vercel Cron (see vercel.json). Vercel sends "Authorization: Bearer <CRON_SECRET>".
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return new Response("Not allowed", { status: 401 });
  const force = new URL(req.url).searchParams.get("sunday") === "now";
  const [checkins, sunday, photos] = await Promise.all([
    runPrayerCheckins().catch((e) => ({ error: String(e) })),
    runSundayEmail(new Date(), force).catch((e) => ({ error: String(e) })),
    getToday().then((t) => pingUnsplash(t.ref)).catch((e) => ({ error: String(e) })),
  ]);
  return Response.json({ checkins, sunday, photos });
}
