import "server-only";
import { FieldValue } from "firebase-admin/firestore";
import { cookies } from "next/headers";
import { adminApp, db, isDemo } from "./db";

// Accounts: people sign in with an email link, Google, or (when switched on) a phone code, using Firebase Authentication in the browser. The browser sends
// the one-time ID token to /api/session, which swaps it for a 14-day httpOnly session cookie.
// From then on the server knows who is signed in; the browser never talks to Firestore directly.

const COOKIE = "session";

// Loaded only when needed, so a problem loading Firebase Auth can never take down the pages that just ask "who is this?".
export async function adminAuth() {
  const { getAuth } = await import("firebase-admin/auth");
  return getAuth(adminApp());
}
const DAYS = 14;

/** Sign-in is on once the Firebase web settings are in the hosting environment (see README). */
export function authEnabled() {
  return !isDemo() && !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY && !!process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
}

/** Turns a failed sign-in into a plain message for the visitor and a short reason code for the team.
 *  The last failure is kept (code only, no token or personal data) so /api/health can show it. */
export async function signInFailure(err: unknown): Promise<{ reason: string; message: string; status: number }> {
  const e = err as { code?: string | number; message?: string };
  const code = String(e?.code ?? "");
  const msg = String(e?.message ?? err);
  let reason = "unknown";
  let message = "Something went wrong on our side. Please try again in a minute.";
  let status = 500;
  if (/too old|id-token-expired|auth_time/i.test(msg + code)) {
    reason = "expired"; status = 401;
    message = "That took a little long. Please try once more.";
  } else if (/incorrect "?aud"?|incorrect "?iss"?|audience/i.test(msg)) {
    reason = "project-mismatch";
    message = "Sign-in is set up for a different project. We are fixing it.";
  } else if (/id-token-revoked|user-disabled/i.test(msg + code)) {
    reason = "account-disabled"; status = 403;
    message = "This account can’t sign in right now.";
  } else if (/insufficient-permission|PERMISSION_DENIED|has not been used|is disabled|identitytoolkit/i.test(msg + code)) {
    reason = "server-permission";
    message = "Sign-in isn’t fully switched on yet. We are fixing it.";
  } else if (/argument-error|invalid-id-token|Decoding Firebase ID token failed/i.test(msg + code)) {
    reason = "bad-token"; status = 401;
    message = "Google didn’t send a valid sign-in. Please try again.";
  } else if (/firestore|DEADLINE|UNAVAILABLE|code: ?\d/i.test(msg) || typeof e?.code === "number") {
    reason = "database";
    message = "We couldn’t save your account just now. Please try again.";
  }
  try {
    // Long base64-looking runs are dropped so no token fragment is ever stored.
    const detail = msg.replace(/[A-Za-z0-9_\-.]{40,}/g, "…").slice(0, 300);
    await db().collection("diagnostics").doc("signin").set({ reason, code: code.slice(0, 60), detail, at: FieldValue.serverTimestamp() });
  } catch {}
  return { reason, message, status };
}

export async function lastSignInFailure() {
  try {
    const s = await db().collection("diagnostics").doc("signin").get();
    if (!s.exists) return null;
    const x = s.data() ?? {};
    return { reason: x.reason ?? "", code: x.code ?? "", detail: x.detail ?? "", at: x.at?.toDate?.()?.toISOString?.() ?? null };
  } catch {
    return null;
  }
}

/** Phone codes by SMS need Firebase's paid Blaze plan, so they stay off until NEXT_PUBLIC_AUTH_PHONE=1 is set. */
export function phoneEnabled() {
  return authEnabled() && process.env.NEXT_PUBLIC_AUTH_PHONE === "1";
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
    // Only what we need: the Google name, if any (to suggest a display name). No email, phone number or photo is stored here.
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

/** The sign-in email Firebase holds for a member (we don't copy it into Firestore). Used only to send their own updates. */
export async function memberEmail(uid: string | null | undefined): Promise<string | null> {
  if (!uid || !authEnabled()) return null;
  try {
    return (await (await adminAuth()).getUser(uid)).email ?? null;
  } catch {
    return null;
  }
}
