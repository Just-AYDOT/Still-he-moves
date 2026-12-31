import { isAdmin } from "@/lib/admin";
import { dayKey, getToday } from "@/lib/daily";
import { SHAPES, type Shape, todayCardImage } from "@/lib/todayCards";
import { TODAY_CARDS, type TodayCardId } from "@/lib/todayPhotos";

export const runtime = "nodejs";

// /today/2026-12-31/card/verse-status.jpg (or word-, prayer-; -post for the 4:5 feed size).
// Days that aren't out yet are for the team only, so they can prepare posts ahead.
export async function GET(_req: Request, { params }: { params: Promise<{ date: string; card: string }> }) {
  const { date, card: file } = await params;
  const [card, shape] = file.replace(/\.jpg$/, "").split("-") as [TodayCardId, Shape];
  const known = TODAY_CARDS.includes(card) && Object.hasOwn(SHAPES, shape ?? "");
  if (!known || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) return new Response("Not found", { status: 404 });
  const early = date > dayKey();
  if (early && !(await isAdmin())) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });

  const jpg = await todayCardImage(await getToday(date), card, shape);
  return new Response(new Uint8Array(jpg), {
    headers: {
      "Content-Type": "image/jpeg",
      // Short, because the team can still change the day's words in /admin.
      "Cache-Control": early ? "private, no-store" : "public, max-age=300, s-maxage=600",
      "Content-Disposition": `inline; filename="still-he-moves-${date}-${card}.jpg"`,
    },
  });
}
