import type { Today } from "@/lib/daily";
import { site } from "@/lib/site";
import TodayBubble from "./TodayBubble";
import { joinQuotes } from "@/lib/joinQuotes";

// The day's photo rotates through the site photos until the stock set is approved.
const PHOTOS = [
  { src: "/photos/worship.jpg", focus: "50% 22%" },
  { src: "/photos/bedside-prayer.jpg", focus: "50% 30%" },
  { src: "/photos/testimony.jpg", focus: "50% 30%" },
  { src: "/photos/envelope.jpg", focus: "50% 45%" },
];

export default async function TodayCard({ t }: { t: Today }) {
  const { wall } = await joinQuotes();
  const day = Number(t.date.replaceAll("-", "")) || 0;
  const photos = [0, 1, 2].map((k) => PHOTOS[(day + k) % PHOTOS.length]);
  const short = new Date(`${t.date}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).replace(",", "");
  const text = `“${t.verse}”\n${t.ref} (KJV)\n\n${t.reflection}`;
  return <TodayBubble date={t.date} short={short} verse={t.verse} vref={t.ref} reflection={t.reflection} prayer={t.prayer} photos={photos} shareText={text} url={`${site.url}/today`} wall={wall} />;
}
