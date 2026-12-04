import "server-only";
import { FieldValue } from "firebase-admin/firestore";
import { cookies } from "next/headers";
import { adminApp, db, isDemo } from "./db";

// Accounts: people sign in with Google (Firebase Authentication) in the browser. The browser sends
// the one-time ID token to /api/session, which swaps it for a 14-day httpOnly session cookie.
// From then on the server knows who is signed in; the browser never talks to Firestore directly.

const COOKIE = "session";

// Loaded only when needed, so a problem loading Firebase Auth can never take down the pages that just ask "who is this?".
async function adminAuth() {
  const { getAuth } = await import("firebase-admin/auth");
  return getAuth(adminApp());
}
const DAYS = 14;

/** Sign-in is on once the Firebase web settings are in the hosting environment (see README). */
export function authEnabled() {
  return !isDemo() && !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY && !!process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
}

export type Member = { uid: string; name: string; city: string; joined: string; hasProfile: boolean; googleName: string };

export async function startSession(idToken: string) {
  const auth = await adminAuth();
  const decoded = await auth.verifyIdToken(idToken);
  if (Date.now() / 1000 - decoded.auth_time > 5 * 60) throw new Error("Sign-in is too old, please sign in again");
  const cookie = await auth.createSessionCookie(idToken, { expiresIn: DAYS * 24 * 3600 * 1000 });
  (await cookies()).set(COOKIE, cookie, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: DAYS * 24 * 3600 });
  const ref = db().collection("users").doc(decoded.uid);
  const snap = await ref.get();
  if (!snap.exists) {
    // Only what we need: the Google name (to suggest a display name). No email or photo is stored.
    await ref.set({ google_name: String(decoded.name ?? "").slice(0, 60), name: null, city: null, created_at: FieldValue.serverTimestamp() });
  }
  return { hasProfile: !!snap.get("name") };
}

export async function endSession() {
  const jar = await cookies();
  const c = jar.get(COOKIE)?.value;
  jar.delete(COOKIE);
  if (c && authEnabled()) {
    try {
      const auth = await adminAuth();
      const d = await auth.verifySessionCookie(c);
      await auth.revokeRefreshTokens(d.sub);
    } catch {}
  }
}

export async function currentMember(): Promise<Member | null> {
  if (!authEnabled()) return null;
  const c = (await cookies()).get(COOKIE)?.value;
  if (!c) return null;
  try {
    const d = await (await adminAuth()).verifySessionCookie(c, true);
    const snap = await db().collection("users").doc(d.uid).get();
    const x = snap.data() ?? {};
    const created = x.created_at?.toDate?.() as Date | undefined;
    return { uid: d.uid, name: x.name ?? "", city: x.city ?? "", joined: (created ?? new Date()).toISOString(), hasProfile: !!x.name, googleName: x.google_name ?? "" };
  } catch {
    return null;
  }
}

export async function saveProfile(uid: string, name: string, city: string) {
  await db().collection("users").doc(uid).set({ name, city: city || null, updated_at: FieldValue.serverTimestamp() }, { merge: true });
}

/** A short public name from a Google name: "Tolu Adeyemi" → "Tolu A." */
export function suggestName(google: string) {
  const parts = google.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : parts[0];
}
