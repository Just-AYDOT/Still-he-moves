import "server-only";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore, type Firestore } from "firebase-admin/firestore";
import { demoActivity, demoPrayers, demoStories } from "./demo";
import type { Category, Paper } from "./site";
import type { PrayEvent, Prayer, PrayerStatus, Stats, Story, StoryPrivate, StoryStatus } from "./types";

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

function db() {
  if (fs) return fs;
  const app =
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
    );
  fs = getFirestore(app);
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
    pull_quote: x.pull_quote ?? null,
    amen_count: x.amen_count ?? 0,
    status: x.status,
    created_at: iso(x.created_at) ?? new Date(0).toISOString(),
    published_at: iso(x.published_at),
    sample: !!x.sample,
    contact: x.contact ?? null,
    consent: !!x.consent,
    admin_note: x.admin_note ?? null,
  };
}

function toPublic(s: StoryPrivate): Story {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { contact, consent, admin_note, ...pub } = s;
  return pub;
}

function toPrayer(d: Doc): Prayer & { contact: string | null } {
  const x = d.data() ?? {};
  return { id: d.id, body: x.body, name: x.name ?? "Someone", city: x.city ?? null, pray_count: x.pray_count ?? 0, status: x.status, created_at: iso(x.created_at) ?? new Date(0).toISOString(), sample: !!x.sample, contact: x.contact ?? null };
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
    return snap.docs.map((d) => toPublic(toStory(d))).sort(newest);
  }, []);
}

/* ---------- Stories ---------- */

export async function listStories(opts: { category?: string; q?: string; limit?: number } = {}): Promise<Story[]> {
  const limit = opts.limit ?? 60;
  let rows = isDemo() ? demoStories.filter((s) => s.status === "published") : await publishedStories();
  if (opts.category) rows = rows.filter((s) => s.category === opts.category);
  if (opts.q) {
    const q = opts.q.toLowerCase();
    rows = rows.filter((s) => [s.title, s.city, s.struggle, s.prayer, s.turning, s.now].join(" ").toLowerCase().includes(q));
  }
  return rows.slice(0, limit);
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
  contact: string | null;
  consent: boolean;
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

export async function createStory(input: NewStory): Promise<{ ok: true; demo: boolean }> {
  if (isDemo()) return { ok: true, demo: true };
  const slug = `${slugify(input.title)}-${Math.random().toString(36).slice(2, 6)}`;
  await db().collection("stories").add({ ...input, slug, status: "pending", amen_count: 0, pull_quote: null, admin_note: null, created_at: FieldValue.serverTimestamp(), published_at: null });
  return { ok: true, demo: false };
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
    return snap.docs.map(toPrayer).map(({ contact, ...p }) => p).sort(newest).slice(0, limit);
  }, [] as Prayer[]);
}

export async function createPrayer(input: { body: string; name: string; city: string | null; contact: string | null }) {
  if (isDemo()) return { ok: true, demo: true };
  await db().collection("prayers").add({ ...input, status: "pending", pray_count: 0, created_at: FieldValue.serverTimestamp() });
  return { ok: true, demo: false };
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
export async function prayActivity(limit = 4): Promise<{ recent: PrayEvent[]; today: number }> {
  if (isDemo()) return demoActivity();
  return buildSafe(async () => {
    const now = new Date();
    const lagos = new Date(now.getTime() + 60 * 60 * 1000);
    const midnight = new Date(Date.UTC(lagos.getUTCFullYear(), lagos.getUTCMonth(), lagos.getUTCDate()) - 60 * 60 * 1000);
    const [recent, today] = await Promise.all([
      db().collection("pray_events").orderBy("at", "desc").limit(limit).get(),
      db().collection("pray_events").where("at", ">=", midnight).limit(500).get(),
    ]);
    return {
      recent: recent.docs.map((d) => ({ prayer_name: d.get("prayer_name") ?? "Someone", at: iso(d.get("at")) ?? now.toISOString() })),
      today: today.size,
    };
  }, { recent: [], today: 0 });
}

/* ---------- Email ---------- */

export async function subscribe(email: string) {
  if (isDemo()) return { ok: true, demo: true };
  const e = email.toLowerCase();
  // Document id is the email (URL-encoded), so signing up twice doesn't create duplicates
  await db().collection("subscribers").doc(encodeURIComponent(e)).set({ email: e, created_at: FieldValue.serverTimestamp() }, { merge: true });
  return { ok: true, demo: false };
}

/* ---------- Admin ---------- */

export async function adminStories(status: StoryStatus): Promise<StoryPrivate[]> {
  if (isDemo()) return [];
  const snap = await db().collection("stories").where("status", "==", status).get();
  return snap.docs.map(toStory).sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 200);
}

export async function adminPrayers(status: PrayerStatus): Promise<(Prayer & { contact: string | null })[]> {
  if (isDemo()) return [];
  const snap = await db().collection("prayers").where("status", "==", status).get();
  return snap.docs.map(toPrayer).sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 200);
}

export async function setStoryStatus(id: string, status: StoryStatus) {
  const patch: Record<string, unknown> = { status };
  if (status === "published") patch.published_at = FieldValue.serverTimestamp();
  await db().collection("stories").doc(id).update(patch);
}

export async function updateStoryText(id: string, fields: Partial<Pick<StoryPrivate, "title" | "struggle" | "prayer" | "turning" | "now" | "pull_quote" | "admin_note">>) {
  await db().collection("stories").doc(id).update(fields);
}

export async function setPrayerStatus(id: string, status: PrayerStatus) {
  await db().collection("prayers").doc(id).update({ status });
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
