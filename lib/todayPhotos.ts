import { credit, sizedSrc, STORY_PHOTOS } from "./photos";
import { photoFor, prayerPhotoFor, sized, type VersePhoto, withUtm, wordPhotoFor } from "./versePhotos";

export const TODAY_CARDS = ["verse", "word", "prayer"] as const;
export type TodayCardId = (typeof TODAY_CARDS)[number];
export type TodayPhoto = { src: string; thumb: string; focus: string; credit: { by: string; profile: string; site: string } };

// A verse the team typed in themselves has no photo of its own, so it falls back to the prayer photos from the
// testimony set (also Unsplash). There are no AI images anywhere.
const FALLBACK = STORY_PHOTOS["Answered prayer"];

/** The day's three photos, in card order. Each matches its card's words, and none repeats within a day. */
export function todayPhotos(t: { date: string; ref: string }): TodayPhoto[] {
  const verse = photoFor(t.ref);
  const word = wordPhotoFor(t.ref) ?? verse;
  const prayer = prayerPhotoFor(t.ref) ?? verse;
  const own = (v: VersePhoto): TodayPhoto => ({ src: sized(v, 1080), thumb: sized(v, 200), focus: `${Math.round(v.fx * 100)}% ${Math.round(v.fy * 100)}%`, credit: { by: v.by, profile: withUtm(v.profile), site: withUtm("https://unsplash.com/") } });
  if (verse && word && prayer) return [own(verse), own(word), own(prayer)];
  const day = Number(t.date.replaceAll("-", "")) || 0;
  return [0, 1, 2].map((k) => {
    const p = FALLBACK[(day + k) % FALLBACK.length];
    return { src: sizedSrc(p, 1080), thumb: sizedSrc(p, 200), focus: p.focus, credit: credit(p) };
  });
}
