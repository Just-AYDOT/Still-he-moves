import type { Today } from "@/lib/daily";
import { site } from "@/lib/site";
import TodayBubble from "./TodayBubble";
import { joinQuotes } from "@/lib/joinQuotes";
import { todayPhotos } from "@/lib/todayPhotos";

export default async function TodayCard({ t }: { t: Today }) {
  const { wall } = await joinQuotes();
  const short = new Date(`${t.date}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).replace(",", "");
  const text = `“${t.verse}”\n${t.ref} (KJV)\n\n${t.reflection}`;
  return <TodayBubble date={t.date} short={short} verse={t.verse} vref={t.ref} reflection={t.reflection} prayer={t.prayer} photos={todayPhotos(t)} shareText={text} url={`${site.url}/t/${t.date}`} wall={wall} />;
}
