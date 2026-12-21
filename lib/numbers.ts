import "server-only";
import { db, isDemo } from "./db";
import { demoPrayers, demoStories } from "./demo";
import { isTestPrayer, isTestStory } from "./seo";
import { TAPS, type Tap } from "./track";

// The team's numbers page (/admin?tab=numbers). Totals and weekly counts only, never anything about one visitor.
// Plain reads, counted here: no Firestore count/sum queries (they need extra indexes, see getStats).

export type Week = {
  label: string; // "14 Dec"
  stories: number; published: number; prayers: number; prayed: number; members: number; subscribers: number; shares: number; gives: number;
};
export type Numbers = {
  totals: { stories: number; published: number; pending: number; prayers: number; answered: number; prayed: number; amens: number; members: number; subscribers: number; unsubscribed: number };
  weeks: Week[]; // oldest first
  taps: { key: Tap; label: string; week: number; total: number }[];
  kinds: { kind: string; stories: number; amens: number }[];
  places: { place: string; stories: number }[];
  topStories: { title: string; slug: string; amens: number }[];
  since: string | null; // first day we have tap counts for
};

const WEEKS = 8;
const TZ = "Africa/Lagos";
const dayKey = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: TZ });
const toDate = (v: unknown): Date | null => {
  if (!v) return null;
  if (typeof (v as { toDate?: () => Date }).toDate === "function") return (v as { toDate: () => Date }).toDate();
  const d = new Date(String(v));
  return isNaN(+d) ? null : d;
};

/** Monday 00:00 (Lagos, UTC+1, no DST) of each of the last WEEKS weeks, oldest first. */
function weekStarts(now = new Date()) {
  const lagos = new Date(now.getTime() + 3600_000);
  const dow = (lagos.getUTCDay() + 6) % 7;
  const monday = Date.UTC(lagos.getUTCFullYear(), lagos.getUTCMonth(), lagos.getUTCDate() - dow) - 3600_000;
  return Array.from({ length: WEEKS }, (_, i) => new Date(monday - (WEEKS - 1 - i) * 7 * 86400_000));
}

type Row = Record<string, unknown>;

export async function getNumbers(): Promise<Numbers> {
  const starts = weekStarts();
  const first = starts[0];
  const weekOf = (d: Date | null) => {
    if (!d || d < first) return -1;
    for (let i = WEEKS - 1; i >= 0; i--) if (d >= starts[i]) return i;
    return -1;
  };

  let stories: Row[], prayers: Row[], events: Row[], users: Row[], subs: Row[], counters: Row[];
  if (isDemo()) {
    stories = demoStories as unknown as Row[];
    prayers = demoPrayers as unknown as Row[];
    events = users = subs = counters = [];
  } else {
    const snaps = await Promise.all([
      db().collection("stories").get(),
      db().collection("prayers").get(),
      db().collection("pray_events").where("at", ">=", first).get(),
      db().collection("users").get(),
      db().collection("subscribers").get(),
      db().collection("counters").get(),
    ]);
    [stories, prayers, events, users, subs, counters] = snaps.map((s) => s.docs.map((d) => ({ ...d.data(), _id: d.id })));
  }

  // Sample entries and form tests never count.
  stories = stories.filter((s) => !s.sample && !isTestStory({ title: String(s.title ?? "") }));
  prayers = prayers.filter((p) => !p.sample && !isTestPrayer({ body: String(p.body ?? "") }));
  events = events.filter((e) => !e.sample);

  const weeks: Week[] = starts.map((d) => ({
    label: new Date(d.getTime() + 3600_000).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }),
    stories: 0, published: 0, prayers: 0, prayed: 0, members: 0, subscribers: 0, shares: 0, gives: 0,
  }));
  const bump = (d: Date | null, k: keyof Omit<Week, "label">, n = 1) => { const i = weekOf(d); if (i >= 0) weeks[i][k] += n; };

  const live = stories.filter((s) => s.status === "published");
  for (const s of stories) bump(toDate(s.created_at), "stories");
  for (const s of live) bump(toDate(s.published_at), "published");
  for (const p of prayers) bump(toDate(p.created_at), "prayers");
  for (const e of events) bump(toDate(e.at), "prayed");
  for (const u of users) bump(toDate(u.created_at), "members");
  for (const s of subs) if (!s.unsubscribed) bump(toDate(s.created_at), "subscribers");

  const weekAgo = dayKey(new Date(Date.now() - 6 * 86400_000));
  const tapTotals = Object.fromEntries(Object.keys(TAPS).map((k) => [k, { week: 0, total: 0 }])) as Record<Tap, { week: number; total: number }>;
  for (const c of counters) {
    const day = String(c._id);
    const d = new Date(`${day}T00:00:00+01:00`);
    for (const k of Object.keys(TAPS) as Tap[]) {
      const n = Number(c[k] ?? 0);
      if (!n) continue;
      tapTotals[k].total += n;
      if (day >= weekAgo) tapTotals[k].week += n;
      if (k.startsWith("share_") && k !== "share_open") bump(d, "shares", n);
      if (k === "give_go") bump(d, "gives", n);
    }
  }

  const kinds = new Map<string, { stories: number; amens: number }>();
  const places = new Map<string, { place: string; stories: number }>();
  for (const s of live) {
    const k = String(s.category ?? "Other");
    const row = kinds.get(k) ?? { stories: 0, amens: 0 };
    row.stories++; row.amens += Number(s.amen_count ?? 0);
    kinds.set(k, row);
    const city = String(s.city ?? "").trim();
    if (city) {
      const key = city.toLowerCase();
      const p = places.get(key) ?? { place: city, stories: 0 };
      p.stories++;
      places.set(key, p);
    }
  }

  return {
    totals: {
      stories: stories.length,
      published: live.length,
      pending: stories.filter((s) => s.status === "pending").length,
      prayers: prayers.filter((p) => p.status !== "hidden").length,
      answered: prayers.filter((p) => p.status === "answered").length,
      prayed: prayers.reduce((n, p) => n + Number(p.pray_count ?? 0), 0),
      amens: live.reduce((n, s) => n + Number(s.amen_count ?? 0), 0),
      members: users.length,
      subscribers: subs.filter((s) => !s.unsubscribed).length,
      unsubscribed: subs.filter((s) => s.unsubscribed).length,
    },
    weeks,
    taps: (Object.keys(TAPS) as Tap[]).map((k) => ({ key: k, label: TAPS[k], ...tapTotals[k] })),
    kinds: [...kinds].map(([kind, v]) => ({ kind, ...v })).sort((a, b) => b.amens - a.amens || b.stories - a.stories),
    places: [...places.values()].sort((a, b) => b.stories - a.stories).slice(0, 8),
    topStories: live.map((s) => ({ title: String(s.title), slug: String(s.slug), amens: Number(s.amen_count ?? 0) })).sort((a, b) => b.amens - a.amens).slice(0, 5),
    since: counters.map((c) => String(c._id)).sort()[0] ?? null,
  };
}
