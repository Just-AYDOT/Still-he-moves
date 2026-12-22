import "server-only";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore, type Firestore } from "firebase-admin/firestore";
import { demoActivity, demoPrayers, demoStories } from "./demo";
import { isTestPrayer, isTestStory } from "./seo";
import type { Category, Paper } from "./site";
import type { PrayEvent, Prayer, PrayerStatus, PrayerUpdate, Stats, Story, StoryPrivate, StoryStatus } from "./types";

// Firestore collections: stories, prayers, subscribers.
// Everything is read and written here, on the server, with a service account.
// The Firestore security rules (firestore.rules) deny all access from browsers.

export function isDemo() {
  if (process.env.FIRESTORE_EMULATOR_HOST) return false;
  return !process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_CLIENT_EMAIL || !process.env.FIREBASE_PRIVATE_KEY;
}

let fs: Firestore | null = null;
/** Read an env var, forgiving stray spaces or quote marks copied from the JSON key file. */
function envValue(name: string) {
  return (process.env[name] ?? "").trim().replace(/^["']|["'],?$/g, "").trim();
}

export function adminApp() {
  return (
    getApps()[0] ??
    initializeApp(
      process.env.FIRESTORE_EMULATOR_HOST
        ? { projectId: process.env.FIREBASE_PROJECT_ID || "demo-testimony" }
        : {
            credential: cert({
              projectId: envValue("FIREBASE_PROJECT_ID"),
              clientEmail: envValue("FIREBASE_CLIENT_EMAIL"),
              // Hosting dashboards often store the key with literal "\n"; turn them back into line breaks
              privateKey: envValue("FIREBASE_PRIVATE_KEY").replace(/\\n/g, "\n"),
            }),
          }
    )
  );
}

export function db() {
  if (fs) return fs;
  fs = getFirestore(adminApp());
  return fs;
}

type Doc = FirebaseFirestore.QueryDocumentSnapshot | FirebaseFirestore.DocumentSnapshot;
const iso = (v: unknown): string | null => (v && typeof (v as { toDate?: () => Date }).toDate === "function" ? (v as { toDate: () => Date }).toDate().toISOString() : typeof v === "string" ? v : null);

function toStory(d: Doc): StoryPrivate {
  const x = d.data() ?? {};
  return {
    id: d.id,
    slug: x.slug,
    title: x.title,
    category: x.category,
    city: x.city ?? "",
    paper: x.paper ?? "Ledger",
    author_name: x.author_name ?? "Anonymous",
    language: x.language ?? "English",
    struggle: x.struggle ?? "",
    prayer: x.prayer ?? "",
    turning: x.turning ?? "",
    now: x.now ?? "",
    body: x.body ?? "",
    happened_on: x.happened_on ?? null,
    has_photo: !!x.has_photo,
    photo_id: x.photo_id ?? null,
    pull_quote: x.pull_quote ?? null,
    summary: x.summary ?? null,
    amen_count: x.amen_count ?? 0,
    status: x.status,
    created_at: iso(x.created_at) ?? new Date(0).toISOString(),
    published_at: iso(x.published_at),
    sample: !!x.sample,
    contact: x.contact ?? null,
    consent: !!x.consent,
    admin_note: x.admin_note ?? null,
    reviewed_by: x.reviewed_by ?? null,
  };
}

function toPublic(s: StoryPrivate): Story {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { contact, consent, admin_note, reviewed_by, ...pub } = s;
  return pub;
}

function toUpdates(v: unknown): PrayerUpdate[] {
  return Array.isArray(v) ? v.map((u) => ({ id: String(u.id), text: String(u.text ?? ""), at: iso(u.at) ?? new Date(0).toISOString(), status: u.status ?? "pending" })) : [];
}

function toPrayer(d: Doc): Prayer & { contact: string | null; uid: string | null } {
  const x = d.data() ?? {};
  return { id: d.id, body: x.body, name: x.name ?? "Someone", city: x.city ?? null, pray_count: x.pray_count ?? 0, status: x.status, created_at: iso(x.created_at) ?? new Date(0).toISOString(), sample: !!x.sample, contact: x.contact ?? null, uid: x.uid ?? null, updates: toUpdates(x.updates), answered_at: iso(x.answered_at), story_slug: x.story_slug ?? null };
}

/** What everyone may see: approved updates only, and never the contact or account id. */
function toPublicPrayer(p: Prayer & { contact?: string | null; uid?: string | null }): Prayer {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { contact, uid, ...pub } = p;
  return { ...pub, updates: (p.updates ?? []).filter((u) => u.status === "published") };
}

const newest = <T extends { published_at?: string | null; created_at: string }>(a: T, b: T) => (b.published_at ?? b.created_at).localeCompare(a.published_at ?? a.created_at);

/**
 * While Vercel builds the site, a Firestore problem (wrong key, missing database) should not
 * stop the deploy. Log it loudly and render empty pages; they refresh from the database at runtime.
 * Outside the build, errors are thrown as usual.
 */
async function buildSafe<T>(read: () => Promise<T>, empty: T): Promise<T> {
  try {
    return await read();
  } catch (err) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw err;
    console.error("[firestore] Could not read the database during the build. Check the FIREBASE_* environment variables.", err);
    return empty;
  }
}

// Queries use a single equality filter and sort in memory, so no composite indexes need setting up.
async function publishedStories(): Promise<Story[]> {
  return buildSafe(async () => {
    const snap = await db().collection("stories").where("status", "==", "published").get();
    // Entries made while testing the form stay off every list (they can still be withdrawn in /admin).
    return snap.docs.map((d) => toPublic(toStory(d))).filter((s) => !isTestStory(s)).sort(newest);
  }, []);
}

/* ---------- Stories ---------- */

export async function listStories(opts: { category?: string; q?: string; when?: When; limit?: number } = {}): Promise<Story[]> {
  const limit = opts.limit ?? 60;
  let rows = isDemo() ? demoStories.filter((s) => s.status === "published") : await publishedStories();
  if (opts.category) rows = rows.filter((s) => s.category === opts.category);
  if (opts.when) rows = rows.filter((s) => inWhen(s, opts.when!));
  if (opts.q) {
    const q = opts.q.toLowerCase();
    rows = rows.filter((s) => [s.title, s.city, s.body ?? "", s.struggle, s.prayer, s.turning, s.now].join(" ").toLowerCase().includes(q));
  }
  return rows.slice(0, limit);
}

/* ---------- "When" filter on the feed ---------- */

/** 30d = shared in the last 30 days. A year (or "earlier") = when God did it, as the storyteller gave it, else when it was shared. */
export type When = "30d" | "earlier" | `${number}`;
export const WHEN_EARLIEST = 2;

export function whenOptions(now = new Date()): { value: When; label: string }[] {
  const y = now.getFullYear();
  return [
    { value: "30d", label: "Last 30 days" },
    { value: `${y}` as When, label: `${y}` },
    { value: `${y - 1}` as When, label: `${y - 1}` },
    { value: "earlier", label: `Before ${y - 1}` },
  ];
}

export function parseWhen(v: unknown, now = new Date()): When | undefined {
  return whenOptions(now).find((o) => o.value === v)?.value;
}

function inWhen(s: Story, when: When, now = new Date()) {
  if (when === "30d") {
    const at = Date.parse(s.published_at ?? s.created_at);
    return Number.isFinite(at) && now.getTime() - at <= 30 * 864e5;
  }
  const year = Number((s.happened_on || s.published_at || s.created_at || "").slice(0, 4));
  if (!year) return false;
  return when === "earlier" ? year < now.getFullYear() - 1 : year === Number(when);
}

export async function getStory(slug: string): Promise<Story | null> {
  if (isDemo()) return demoStories.find((s) => s.slug === slug && s.status === "published") ?? null;
  const snap = await db().collection("stories").where("slug", "==", slug).limit(1).get();
  const s = snap.docs[0] ? toStory(snap.docs[0]) : null;
  return s && s.status === "published" ? toPublic(s) : null;
}

export async function relatedStories(story: Story, limit = 3): Promise<Story[]> {
  const all = (await listStories({ limit: 200 })).filter((s) => s.id !== story.id);
  const same = all.filter((s) => s.category === story.category);
  return [...same, ...all.filter((s) => s.category !== story.category)].slice(0, limit);
}

export async function categoryCounts(): Promise<Record<string, number>> {
  const rows = await listStories({ limit: 100000 });
  return rows.reduce<Record<string, number>>((acc, s) => ((acc[s.category] = (acc[s.category] ?? 0) + 1), acc), {});
}

export async function getStats(): Promise<Stats> {
  if (isDemo()) {
    return {
      stories: demoStories.length,
      prayers: demoPrayers.reduce((n, p) => n + p.pray_count, 0),
      answered: demoPrayers.filter((p) => p.status === "answered").length,
      cities: new Set(demoStories.map((s) => s.city)).size,
    };
  }
  return buildSafe(async () => {
    // Plain reads, summed here. Firestore's sum/count queries need extra indexes, which made
    // the home page fail to refresh (it kept showing the zeros from the first deploy).
    const [stories, prayerSnap] = await Promise.all([
      publishedStories(),
      db().collection("prayers").where("status", "in", ["published", "answered"]).get(),
    ]);
    // Sample (test) entries never count towards the public numbers.
    const real = stories.filter((s) => !s.sample);
    const prayers = prayerSnap.docs.map((d) => d.data()).filter((p) => !p.sample);
    return {
      stories: real.length,
      prayers: prayers.reduce((n, p) => n + Number(p.pray_count ?? 0), 0),
      answered: prayers.filter((p) => p.status === "answered").length,
      cities: new Set(real.map((s) => s.city.trim().toLowerCase()).filter(Boolean)).size,
    };
  }, { stories: 0, prayers: 0, answered: 0, cities: 0 });
}

export type NewStory = {
  title: string;
  category: Category;
  city: string;
  paper: Paper;
  author_name: string;
  language: string;
  struggle: string;
  prayer: string;
  turning: string;
  now: string;
  body?: string;
  happened_on?: string | null;
  contact: string | null;
  consent: boolean;
  uid?: string | null;
  from_prayer?: string | null; // the prayer request this testimony answers, if it came from one
};

function slugify(s: string) {
  return (
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 60) || "testimony"
  );
}

export async function createStory(input: NewStory, photo?: string | null): Promise<{ ok: true; demo: boolean; id?: string }> {
  if (isDemo()) return { ok: true, demo: true };
  const slug = `${slugify(input.title)}-${Math.random().toString(36).slice(2, 6)}`;
  const ref = await db().collection("stories").add({ ...input, has_photo: !!photo, slug, status: "pending", amen_count: 0, pull_quote: null, admin_note: null, created_at: FieldValue.serverTimestamp(), published_at: null });
  // The photo lives in its own document so feed queries stay light (Firestore documents cap at 1 MB).
  if (photo) await db().collection("story_photos").doc(ref.id).set({ data: photo, created_at: FieldValue.serverTimestamp() });
  return { ok: true, demo: false, id: ref.id };
}

/** A storyteller's photo as bytes, only for a published story unless `any` (team review). */
export async function getStoryPhoto(id: string, any = false): Promise<{ type: string; bytes: Buffer } | null> {
  if (isDemo()) return null;
  const story = await db().collection("stories").doc(id).get();
  if (!story.exists || !story.get("has_photo")) return null;
  if (!any && story.get("status") !== "published") return null;
  const p = await db().collection("story_photos").doc(id).get();
  const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(p.get("data") ?? "");
  return m ? { type: m[1], bytes: Buffer.from(m[2], "base64") } : null;
}

export async function removeStoryPhoto(id: string) {
  await db().collection("story_photos").doc(id).delete();
  await db().collection("stories").doc(id).update({ has_photo: false });
}

async function bump(collection: string, id: string, field: string, allowed: string[]): Promise<number | null> {
  const ref = db().collection(collection).doc(id);
  return db().runTransaction(async (t) => {
    const snap = await t.get(ref);
    if (!snap.exists || !allowed.includes(snap.get("status"))) return null;
    const next = (snap.get(field) ?? 0) + 1;
    t.update(ref, { [field]: FieldValue.increment(1) });
    return next;
  });
}

export async function addAmen(id: string): Promise<number | null> {
  if (isDemo()) return null;
  return bump("stories", id, "amen_count", ["published"]);
}

/* ---------- Prayer wall ---------- */

export async function listPrayers(limit = 60): Promise<Prayer[]> {
  if (isDemo()) return demoPrayers;
  return buildSafe(async () => {
    const snap = await db().collection("prayers").where("status", "in", ["published", "answered"]).get();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return snap.docs.map(toPrayer).map(toPublicPrayer).filter((p) => !isTestPrayer(p)).sort(newest).slice(0, limit);
  }, [] as Prayer[]);
}

/** Fast-track: a member whose first FAST_TRACK_AFTER requests were approved, and none hidden, is trusted.
 *  Their next requests go up at once, as long as the automatic first read finds nothing to check.
 *  A report on a fast-tracked request takes it down again until someone on the team reads it. */
export const FAST_TRACK_AFTER = 2;

export async function trustedRequester(uid: string | null | undefined): Promise<boolean> {
  if (!uid || isDemo()) return false;
  const snap = await db().collection("prayers").where("uid", "==", uid).get();
  const statuses = snap.docs.map((d) => String(d.get("status")));
  if (statuses.includes("hidden")) return false;
  return statuses.filter((s) => s === "published" || s === "answered").length >= FAST_TRACK_AFTER;
}

export async function createPrayer(input: { body: string; name: string; city: string | null; contact: string | null; uid?: string | null }, opts: { fastTrack?: boolean } = {}) {
  if (isDemo()) return { ok: true, demo: true, live: false };
  const live = !!opts.fastTrack;
  const ref = await db().collection("prayers").add({ ...input, status: live ? "published" : "pending", fast_track: live, pray_count: 0, created_at: FieldValue.serverTimestamp() });
  return { ok: true, demo: false, id: ref.id, live };
}

export async function prayFor(id: string): Promise<number | null> {
  if (isDemo()) return null;
  const next = await bump("prayers", id, "pray_count", ["published", "answered"]);
  if (next !== null) {
    // One row per prayer prayed, for the Live card and the flame field. Holds no personal data
    // about the person praying; only the public name shown on the request.
    const req = await db().collection("prayers").doc(id).get();
    await db().collection("pray_events").add({ prayer_id: id, prayer_name: req.get("name") ?? "Someone", sample: !!req.get("sample"), at: FieldValue.serverTimestamp() }).catch(() => {});
  }
  return next;
}

/** Most recent prayers prayed (newest first), and how many were prayed since midnight Lagos time. */
export async function prayActivity(limit = 4): Promise<{ recent: PrayEvent[]; today: number; week: number }> {
  if (isDemo()) return demoActivity();
  return buildSafe(async () => {
    const now = new Date();
    const lagos = new Date(now.getTime() + 60 * 60 * 1000);
    const midnight = new Date(Date.UTC(lagos.getUTCFullYear(), lagos.getUTCMonth(), lagos.getUTCDate()) - 60 * 60 * 1000);
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const [recent, today, week] = await Promise.all([
      db().collection("pray_events").orderBy("at", "desc").limit(limit).get(),
      db().collection("pray_events").where("at", ">=", midnight).limit(500).get(),
      db().collection("pray_events").where("at", ">=", weekAgo).limit(500).get(),
    ]);
    return {
      recent: recent.docs.map((d) => ({ prayer_name: d.get("prayer_name") ?? "Someone", at: iso(d.get("at")) ?? now.toISOString() })),
      today: today.size,
      week: week.size,
    };
  }, { recent: [], today: 0, week: 0 });
}

/* ---------- Email ---------- */

export async function subscribe(email: string) {
  if (isDemo()) return { ok: true, demo: true };
  const e = email.toLowerCase();
  // Document id is the email (URL-encoded), so signing up twice doesn't create duplicates
  await db().collection("subscribers").doc(encodeURIComponent(e)).set({ email: e, created_at: FieldValue.serverTimestamp(), unsubscribed: false }, { merge: true });
  return { ok: true, demo: false };
}

/* ---------- Admin ---------- */

export async function adminStories(status: StoryStatus): Promise<StoryPrivate[]> {
  if (isDemo()) return [];
  const snap = await db().collection("stories").where("status", "==", status).get();
  return snap.docs.map(toStory).sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 200);
}

export type AdminPrayer = Prayer & { contact: string | null; reviewed_by: string | null; fast_track: boolean; pulled_by_report: boolean };

export async function adminPrayers(status: PrayerStatus): Promise<AdminPrayer[]> {
  if (isDemo()) return [];
  const snap = await db().collection("prayers").where("status", "==", status).get();
  return snap.docs
    .map((d) => ({ ...toPrayer(d), reviewed_by: d.get("reviewed_by") ?? null, fast_track: !!d.get("fast_track"), pulled_by_report: !!d.get("pulled_by_report") }))
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 200);
}

export async function setStoryStatus(id: string, status: StoryStatus, by?: string) {
  const patch: Record<string, unknown> = { status };
  if (by) Object.assign(patch, { reviewed_by: by, reviewed_at: FieldValue.serverTimestamp() });
  if (status === "published") patch.published_at = FieldValue.serverTimestamp();
  const ref = db().collection("stories").doc(id);
  await ref.update(patch);
  // A testimony that answers a prayer request closes the loop on the wall: the request shows as answered
  // with a link to the story. Withdrawing the story takes the link away again.
  const story = await ref.get();
  const from = story.get("from_prayer");
  if (!from) return;
  const pref = db().collection("prayers").doc(String(from));
  await db().runTransaction(async (t) => {
    const p = await t.get(pref);
    if (!p.exists || !["published", "answered"].includes(p.get("status"))) return;
    if (status === "published") {
      const upd: Record<string, unknown> = { story_slug: story.get("slug"), status: "answered" };
      if (!p.get("answered_at")) upd.answered_at = FieldValue.serverTimestamp();
      t.update(pref, upd);
    } else if (p.get("story_slug") === story.get("slug")) t.update(pref, { story_slug: null });
  }).catch((e) => console.error("link story to prayer", e));
}

export async function updateStoryText(id: string, fields: Partial<Pick<StoryPrivate, "title" | "summary" | "body" | "struggle" | "prayer" | "turning" | "now" | "pull_quote" | "admin_note" | "photo_id">>) {
  await db().collection("stories").doc(id).update(fields);
}

export async function setPrayerStatus(id: string, status: PrayerStatus, by?: string) {
  const patch: Record<string, unknown> = { status, pulled_by_report: false };
  if (by) Object.assign(patch, { reviewed_by: by, reviewed_at: FieldValue.serverTimestamp() });
  await db().collection("prayers").doc(id).update(patch);
}

export async function subscriberCount(): Promise<number> {
  if (isDemo()) return 0;
  const snap = await db().collection("subscribers").count().get();
  return snap.data().count;
}

/* ---------- Connection check (no secrets are ever returned) ---------- */

export type DbCheck = { ok: boolean; mode: "preview" | "live"; problem: string | null; fix: string | null; settings: Record<string, boolean> };

export async function checkDatabase(): Promise<DbCheck> {
  if (isDemo()) return { ok: false, mode: "preview", problem: "One or more FIREBASE_* settings are missing in Vercel.", fix: "Add FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY in Vercel, then redeploy.", settings: {} };

  const projectId = envValue("FIREBASE_PROJECT_ID");
  const email = envValue("FIREBASE_CLIENT_EMAIL");
  const key = envValue("FIREBASE_PRIVATE_KEY").replace(/\\n/g, "\n");
  const settings = {
    projectIdLooksRight: /^[a-z][a-z0-9-]{4,29}$/.test(projectId),
    emailIsServiceAccount: /@[a-z0-9-]+\.iam\.gserviceaccount\.com$/.test(email),
    emailMatchesProject: email.endsWith(`@${projectId}.iam.gserviceaccount.com`),
    keyHasBegin: key.includes("-----BEGIN PRIVATE KEY-----"),
    keyHasEnd: key.includes("-----END PRIVATE KEY-----"),
    keyHasLineBreaks: key.split("\n").length > 3,
  };

  try {
    await db().collection("stories").limit(1).get();
    return { ok: true, mode: "live", problem: null, fix: null, settings };
  } catch (err) {
    const e = err as { code?: number | string; message?: string };
    const msg = String(e?.message ?? err);
    console.error("[firestore] connection check failed", err);
    let problem = "Firestore refused the connection for a reason this check doesn't recognise.";
    let fix = "Look in Vercel Logs for '[firestore] connection check failed'.";
    if (/parse private key|DECODER|PEM|asn1|private key/i.test(msg) || !settings.keyHasBegin || !settings.keyHasEnd) {
      problem = "The private key in FIREBASE_PRIVATE_KEY can't be read.";
      fix = "Copy the whole private_key value from the Firebase key file, from -----BEGIN PRIVATE KEY----- to -----END PRIVATE KEY-----, into Vercel and redeploy.";
    } else if (e.code === 5 || /NOT_FOUND|database .* does not exist/i.test(msg)) {
      problem = "There is no Firestore database in this Firebase project yet.";
      fix = "In the Firebase console open Build > Firestore Database > Create database (Production mode), then try again. No redeploy needed.";
    } else if (e.code === 7 || /PERMISSION_DENIED|has not been used|is disabled/i.test(msg)) {
      problem = /has not been used|is disabled/i.test(msg) ? "The Firestore API is switched off for this project." : "The service account isn't allowed to use Firestore in this project.";
      fix = "Check FIREBASE_PROJECT_ID matches the project the key came from, and that Firestore is created in that project.";
    } else if (e.code === 16 || /invalid_grant|UNAUTHENTICATED|invalid JWT|account not found/i.test(msg)) {
      problem = "Google rejected the key: it doesn't match the client email, or it was deleted.";
      fix = "Make a new key (Firebase > Project settings > Service accounts > Generate new private key) and copy project_id, client_email and private_key from that one file into Vercel, then redeploy.";
    }
    return { ok: false, mode: "live", problem, fix, settings };
  }
}

/* ---------- Sample (test) entries, loaded and removed from /admin ---------- */

export async function sampleCount(): Promise<number> {
  if (isDemo()) return 0;
  const [a, b] = await Promise.all([db().collection("stories").where("sample", "==", true).get(), db().collection("prayers").where("sample", "==", true).get()]);
  return a.size + b.size;
}

export async function loadSamples() {
  if (isDemo()) return 0;
  const { sampleStories, samplePrayers } = await import("./samples");
  const batch = db().batch();
  const now = Date.now();
  sampleStories.forEach((st, i) => {
    const at = new Date(now - (i * 26 + 2) * 3600 * 1000);
    batch.set(db().collection("stories").doc(), { ...st, slug: `${slugify(st.title)}-sample`, status: "published", sample: true, contact: null, consent: true, admin_note: "Sample entry for testing", created_at: at, published_at: at });
  });
  samplePrayers.forEach((pr, i) => {
    const at = new Date(now - (i * 5 + 1) * 3600 * 1000);
    batch.set(db().collection("prayers").doc(), { ...pr, sample: true, contact: null, created_at: at });
  });
  await batch.commit();
  return sampleStories.length + samplePrayers.length;
}

export async function removeSamples() {
  if (isDemo()) return 0;
  let n = 0;
  for (const col of ["stories", "prayers", "pray_events"]) {
    const snap = await db().collection(col).where("sample", "==", true).get();
    for (let i = 0; i < snap.docs.length; i += 400) {
      const batch = db().batch();
      snap.docs.slice(i, i + 400).forEach((d) => batch.delete(d.ref));
      await batch.commit();
    }
    if (col !== "pray_events") n += snap.size;
  }
  return n;
}

/* ---------- Member pages: profile and notifications ---------- */

export type MyStory = { id: string; slug: string; title: string; status: StoryStatus; amen_count: number; created_at: string; published_at: string | null };
export type MyPrayer = Prayer;
export type Note = { kind: "prayed" | "live" | "answered" | "review" | "update"; text: string; sub: string; at: string; href: string };

export async function myStories(uid: string): Promise<MyStory[]> {
  const snap = await db().collection("stories").where("uid", "==", uid).get();
  return snap.docs.map((d) => toStory(d)).map((s) => ({ id: s.id, slug: s.slug, title: s.title, status: s.status, amen_count: s.amen_count, created_at: s.created_at, published_at: s.published_at })).sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function myPrayers(uid: string): Promise<MyPrayer[]> {
  const snap = await db().collection("prayers").where("uid", "==", uid).get();
  // The owner also sees their own updates that are still waiting for the team.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  return snap.docs.map(toPrayer).map(({ contact, uid: _u, ...p }) => p).sort((a, b) => b.created_at.localeCompare(a.created_at));
}

/** Notifications are worked out from what happened, so there is nothing extra to store. */
export async function notesFor(uid: string, show: { prayed?: boolean; followed?: boolean } = {}): Promise<Note[]> {
  const [stories, prayers] = await Promise.all([myStories(uid), myPrayers(uid)]);
  const notes: Note[] = [];
  for (const s of stories) {
    if (s.status === "published") notes.push({ kind: "live", text: "Your testimony is live", sub: `“${s.title}” is on the feed. ${s.amen_count} ${s.amen_count === 1 ? "Amen" : "Amens"} so far.`, at: s.published_at ?? s.created_at, href: `/stories/${s.slug}` });
    else if (s.status === "pending") notes.push({ kind: "review", text: "Our team is reading your testimony", sub: `“${s.title}”. We may call you to check a detail before it goes live.`, at: s.created_at, href: "/profile" });
  }
  const ids = prayers.map((p) => p.id);
  const byId = new Map(prayers.map((p) => [p.id, p]));
  for (let i = 0; show.prayed !== false && i < ids.length; i += 30) {
    const snap = await db().collection("pray_events").where("prayer_id", "in", ids.slice(i, i + 30)).get();
    // Group taps per request per day: "5 people prayed for your request"
    const groups = new Map<string, { id: string; n: number; at: string }>();
    for (const d of snap.docs) {
      const at = iso(d.get("at")) ?? new Date().toISOString();
      const key = `${d.get("prayer_id")}:${at.slice(0, 10)}`;
      const g = groups.get(key) ?? { id: d.get("prayer_id"), n: 0, at };
      g.n += 1;
      if (at > g.at) g.at = at;
      groups.set(key, g);
    }
    for (const g of groups.values()) {
      const p = byId.get(g.id);
      notes.push({ kind: "prayed", text: g.n === 1 ? "Someone prayed for your request" : `${g.n} people prayed for your request`, sub: p ? `“${p.body.slice(0, 90)}${p.body.length > 90 ? "…" : ""}”` : "", at: g.at, href: "/prayer-wall" });
    }
  }
  for (const p of prayers) {
    if (p.status === "answered") {
      notes.push(p.story_slug
        ? { kind: "answered", text: "Your answered prayer is now a testimony", sub: "It is linked from your request on the wall, so everyone who prayed can read it.", at: p.answered_at ?? p.created_at, href: `/stories/${p.story_slug}` }
        : { kind: "answered", text: "Your request is marked answered", sub: "Praise God. Would you tell the story? It helps someone still waiting.", at: p.answered_at ?? p.created_at, href: answeredShareHref(p.id) });
    }
    for (const u of p.updates ?? []) if (u.status === "published") notes.push({ kind: "update", text: "Your update is on the wall", sub: `“${short(u.text)}”`, at: u.at, href: `/prayer-wall#p-${p.id}` });
  }
  // Requests this member asked to be kept posted on.
  for (const p of show.followed === false ? [] : await followedPrayers(uid)) {
    const about = `“${short(p.body)}”`;
    for (const u of p.updates ?? []) notes.push({ kind: "update", text: `${p.name} shared an update`, sub: `${about} · ${short(u.text)}`, at: u.at, href: `/prayer-wall#p-${p.id}` });
    if (p.status === "answered") notes.push({ kind: "answered", text: `God answered ${p.name === "Someone" ? "a request" : `${p.name}’s request`} you prayed for`, sub: about, at: p.answered_at ?? p.created_at, href: `/prayer-wall#p-${p.id}` });
    if (p.story_slug) notes.push({ kind: "live", text: "Their testimony is live", sub: about, at: p.answered_at ?? p.created_at, href: `/stories/${p.story_slug}` });
  }
  return notes.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 60);
}

const short = (t: string, n = 90) => (t.length > n ? `${t.slice(0, t.lastIndexOf(" ", n) > 40 ? t.lastIndexOf(" ", n) : n)}…` : t);

/** Where "Tell the story" goes: the write sheet as an Answered prayer, tied to this request. */
export const answeredShareHref = (id: string) => `/share?category=${encodeURIComponent("Answered prayer")}&from=${encodeURIComponent(id)}`;

/* ---------- Prayer journey: updates, answered, "Keep me posted" ---------- */

const followId = (prayer: string, uid: string) => `${prayer}_${uid}`;

/**
 * The person who asked posts an update and/or marks the request answered.
 * Marking answered shows at once (it is only a badge). Written updates wait for the team, like everything else on the wall.
 */
export async function updateMyPrayer(id: string, uid: string, input: { text: string; answered: boolean }): Promise<"ok" | "not-found" | "not-yours" | "not-live" | "too-many"> {
  const ref = db().collection("prayers").doc(id);
  return db().runTransaction(async (t) => {
    const snap = await t.get(ref);
    if (!snap.exists) return "not-found";
    if (snap.get("uid") !== uid) return "not-yours";
    const status = snap.get("status");
    if (status !== "published" && status !== "answered") return "not-live";
    const updates = toUpdates(snap.get("updates"));
    const patch: Record<string, unknown> = {};
    if (input.text) {
      if (updates.length >= 12) return "too-many";
      const raw = (snap.get("updates") ?? []) as unknown[];
      patch.updates = [...raw, { id: Math.random().toString(36).slice(2, 10), text: input.text, at: new Date(), status: "pending" }];
    }
    if (input.answered && status === "published") { patch.status = "answered"; patch.answered_at = FieldValue.serverTimestamp(); }
    if (Object.keys(patch).length) t.update(ref, patch);
    return "ok";
  });
}

export async function setFollow(id: string, uid: string, on: boolean) {
  const ref = db().collection("prayer_follows").doc(followId(id, uid));
  if (on) {
    const p = await db().collection("prayers").doc(id).get();
    if (!p.exists || !["published", "answered"].includes(p.get("status"))) return false;
    await ref.set({ prayer_id: id, uid, at: FieldValue.serverTimestamp() });
    return true;
  }
  await ref.delete();
  return false;
}

export async function myFollows(uid: string): Promise<string[]> {
  if (isDemo()) return [];
  const snap = await db().collection("prayer_follows").where("uid", "==", uid).get();
  return snap.docs.map((d) => String(d.get("prayer_id")));
}

async function followedPrayers(uid: string): Promise<Prayer[]> {
  const ids = await myFollows(uid);
  if (!ids.length) return [];
  const docs = await db().getAll(...ids.slice(0, 100).map((i) => db().collection("prayers").doc(i)));
  return docs.filter((d) => d.exists && ["published", "answered"].includes(d.get("status"))).map((d) => toPublicPrayer(toPrayer(d)));
}

/** The team's queue of written updates still waiting. */
export async function pendingPrayerUpdates(): Promise<{ prayer: Prayer; update: PrayerUpdate }[]> {
  if (isDemo()) return [];
  const snap = await db().collection("prayers").where("status", "in", ["published", "answered"]).get();
  const out: { prayer: Prayer; update: PrayerUpdate }[] = [];
  for (const d of snap.docs) {
    const p = toPrayer(d);
    for (const u of p.updates ?? []) if (u.status === "pending") out.push({ prayer: toPublicPrayer(p), update: u });
  }
  return out.sort((a, b) => a.update.at.localeCompare(b.update.at));
}

export async function setPrayerUpdateStatus(prayerId: string, updateId: string, status: "published" | "hidden") {
  const ref = db().collection("prayers").doc(prayerId);
  await db().runTransaction(async (t) => {
    const snap = await t.get(ref);
    const raw = (snap.get("updates") ?? []) as Record<string, unknown>[];
    t.update(ref, { updates: raw.map((u) => (u.id === updateId ? { ...u, status } : u)) });
  });
}

/* ---------- Reports ---------- */

export async function createReport(input: { target: string; reason: string; note: string; uid: string | null }) {
  if (isDemo()) return { ok: true, demo: true };
  await db().collection("reports").add({ ...input, status: "open", created_at: FieldValue.serverTimestamp() });
  // A fast-tracked request that someone reports comes down until a person on the team has read it.
  const [kind, id] = input.target.split(":");
  if (kind === "prayer" && id) {
    const ref = db().collection("prayers").doc(id);
    await db().runTransaction(async (t) => {
      const p = await t.get(ref);
      if (p.exists && p.get("fast_track") && p.get("status") === "published") t.update(ref, { status: "pending", pulled_by_report: true });
    }).catch((e) => console.error("pull reported prayer", e));
  }
  return { ok: true, demo: false };
}

export async function openReports(): Promise<{ id: string; target: string; reason: string; note: string; created_at: string }[]> {
  const snap = await db().collection("reports").where("status", "==", "open").get();
  return snap.docs.map((d) => ({ id: d.id, target: d.get("target"), reason: d.get("reason"), note: d.get("note") ?? "", created_at: iso(d.get("created_at")) ?? "" })).sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function closeReport(id: string) {
  await db().collection("reports").doc(id).update({ status: "closed" });
}
