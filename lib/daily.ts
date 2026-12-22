import "server-only";
import { db, isDemo, listStories } from "./db";
import { DAILY, type Daily } from "./dailyList";
import type { Story } from "./types";

// "Today": a verse, a short reflection, a one-line prayer and one featured testimony.
// Each day takes the next entry from lib/dailyList.ts; the team can replace any day in /admin (Firestore daily/{YYYY-MM-DD}).

export type Today = Daily & { date: string; story: Story | null; custom: boolean; pinned: string | null };

const TZ = "Africa/Lagos";
export const dayKey = (d = new Date()) => d.toLocaleDateString("en-CA", { timeZone: TZ });
const dayNumber = (key: string) => Math.floor(Date.parse(`${key}T00:00:00Z`) / 864e5);

export function defaultFor(key: string): Daily {
  return DAILY[((dayNumber(key) % DAILY.length) + DAILY.length) % DAILY.length];
}

type Override = Partial<Daily> & { story_slug?: string | null };

export async function overrideFor(key: string): Promise<Override | null> {
  if (isDemo()) return null;
  try {
    const snap = await db().collection("daily").doc(key).get();
    return snap.exists ? (snap.data() as Override) : null;
  } catch {
    return null;
  }
}

export async function getToday(key = dayKey()): Promise<Today> {
  const [o, stories] = await Promise.all([overrideFor(key), listStories({ limit: 200 })]);
  const base = defaultFor(key);
  // Real testimonies first; samples only when there is nothing else (preview).
  const pool = stories.filter((s) => !s.sample).length ? stories.filter((s) => !s.sample) : stories;
  const ordered = [...pool].sort((a, b) => a.id.localeCompare(b.id));
  const picked = o?.story_slug ? pool.find((s) => s.slug === o.story_slug) : null;
  const story = picked ?? (ordered.length ? ordered[dayNumber(key) % ordered.length] : null);
  return {
    ref: o?.ref || base.ref,
    verse: o?.verse || base.verse,
    reflection: o?.reflection || base.reflection,
    prayer: o?.prayer || base.prayer,
    date: key,
    story,
    custom: !!o,
    pinned: picked ? picked.slug : null,
  };
}

export async function saveOverride(key: string, o: Override) {
  await db().collection("daily").doc(key).set({ ...o, updated_at: new Date() });
}

export async function clearOverride(key: string) {
  await db().collection("daily").doc(key).delete();
}

export const prettyDay = (key: string) => new Date(`${key}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
