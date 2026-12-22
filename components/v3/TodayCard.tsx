import type { Today } from "@/lib/daily";
import { site } from "@/lib/site";
import TodayBubble from "./TodayBubble";
import { joinQuotes } from "@/lib/joinQuotes";
import { photoFor, prayerPhotoFor, wordPhotoFor, sized, type VersePhoto, withUtm } from "@/lib/versePhotos";

// Each verse has its own Unsplash photo (lib/versePhotos.ts). A verse the team typed in themselves falls back to the site photos.
const PHOTOS = [
  { src: "/photos/worship.jpg", focus: "50% 22%" },
  { src: "/photos/bedside-prayer.jpg", focus: "50% 30%" },
  { src: "/photos/testimony.jpg", focus: "50% 30%" },
  { src: "/photos/envelope.jpg", focus: "50% 45%" },
];

export default async function TodayCard({ t }: { t: Today }) {
  const { wall } = await joinQuotes();
  const day = Number(t.date.replaceAll("-", "")) || 0;
  // Each card's photo matches its words: the verse's photo, a second photo picked for the word for today,
  // and a photo of people praying on the prayer card. No photo repeats within a day.
  const ph = photoFor(t.ref);
  const pr = prayerPhotoFor(t.ref) ?? ph;
  const wd = wordPhotoFor(t.ref) ?? ph;
  const card = (v: VersePhoto) => ({ src: sized(v, 1080), thumb: sized(v, 200), focus: `${Math.round(v.fx * 100)}% ${Math.round(v.fy * 100)}%`, credit: { by: v.by, profile: withUtm(v.profile), site: withUtm("https://unsplash.com/") } });
  const photos = ph && pr && wd
    ? [card(ph), card(wd), card(pr)]
    : [0, 1, 2].map((k) => ({ ...PHOTOS[(day + k) % PHOTOS.length], thumb: PHOTOS[(day + k) % PHOTOS.length].src }));
  const short = new Date(`${t.date}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).replace(",", "");
  const text = `“${t.verse}”\n${t.ref} (KJV)\n\n${t.reflection}`;
  return <TodayBubble date={t.date} short={short} verse={t.verse} vref={t.ref} reflection={t.reflection} prayer={t.prayer} photos={photos} shareText={text} url={`${site.url}/today`} wall={wall} />;
}
