import "server-only";
import { FieldValue } from "firebase-admin/firestore";
import { memberEmail } from "./auth";
import { db, isDemo } from "./db";

// What each member hears from us. Stored on users/{uid}.prefs; anything not set is on.
// The Sunday email lives on the subscribers list (keyed by email), so it works for people without an account too.
export type Prefs = {
  app_prayed: boolean; // "5 people prayed for your request"
  app_followed: boolean; // news on requests they asked to be kept posted on
  email_mine: boolean; // their own testimony and requests: received, live, on the wall
  email_checkin: boolean; // the 30-day "Has God answered?"
  sunday: boolean; // one testimony every Sunday
};

export const DEFAULT_PREFS: Prefs = { app_prayed: true, app_followed: true, email_mine: true, email_checkin: true, sunday: false };
export const PREF_KEYS = Object.keys(DEFAULT_PREFS) as (keyof Prefs)[];

function subId(email: string) {
  return encodeURIComponent(email.trim().toLowerCase());
}

/** A member's settings. Missing values fall back to the defaults (everything on, Sunday email only if subscribed). */
export async function getPrefs(uid: string | null | undefined): Promise<Prefs> {
  if (!uid || isDemo()) return { ...DEFAULT_PREFS };
  const snap = await db().collection("users").doc(uid).get().catch(() => null);
  const saved = (snap?.get("prefs") ?? {}) as Partial<Prefs>;
  const out: Prefs = { ...DEFAULT_PREFS };
  for (const k of PREF_KEYS) if (typeof saved[k] === "boolean") out[k] = saved[k] as boolean;
  // Sunday reflects the subscribers list, which is the source of truth for that email.
  const email = await memberEmail(uid);
  if (email) {
    const sub = await db().collection("subscribers").doc(subId(email)).get().catch(() => null);
    out.sunday = !!sub?.exists && !sub.get("unsubscribed");
  }
  return out;
}

/** Whether one kind of email may go to this member. People without an account (contact email only) get the defaults. */
export async function wants(uid: unknown, key: "email_mine" | "email_checkin"): Promise<boolean> {
  if (typeof uid !== "string" || !uid) return true;
  return (await getPrefs(uid).catch(() => DEFAULT_PREFS))[key];
}

export async function savePrefs(uid: string, next: Prefs) {
  const { sunday, ...rest } = next;
  await db().collection("users").doc(uid).set({ prefs: rest, prefs_updated_at: FieldValue.serverTimestamp() }, { merge: true });
  const email = await memberEmail(uid);
  if (!email) return { sunday: false, noEmail: true };
  const ref = db().collection("subscribers").doc(subId(email));
  if (sunday) await ref.set({ email: email.toLowerCase(), unsubscribed: false, created_at: FieldValue.serverTimestamp() }, { merge: true });
  else {
    const s = await ref.get();
    if (s.exists) await ref.set({ unsubscribed: true, unsubscribed_at: new Date() }, { merge: true });
  }
  return { sunday, noEmail: false };
}
