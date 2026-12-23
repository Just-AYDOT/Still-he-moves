import { dayKey, getToday } from "@/lib/daily";
import { todayImage } from "@/lib/shareImage";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Today's verse on Still He Moves";

export default async function OG({ params }: { params: Promise<{ date: string }> }) {
  const d = (await params).date;
  const key = /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= dayKey() ? d : dayKey();
  return todayImage(await getToday(key));
}
