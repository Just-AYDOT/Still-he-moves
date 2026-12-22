import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { FieldValue } from "firebase-admin/firestore";
import { cookies } from "next/headers";
import { adminAuth, authEnabled } from "./auth";
import { db, isDemo } from "./db";

// Two ways into /admin:
//  - the owner: the team password (ADMIN_PASSWORD). Can do everything, including adding and removing reviewers.
//  - a reviewer: a volunteer signed in with their own Still He Moves account whose email the owner added on the Team tab.
//    Reviewers can check and publish, but can't manage the team or load sample data.
// Every approval records who made it (see logReview), so the team can see who checked what.

const COOKIE = "admin_session";

export type Reviewer = { kind: "owner" | "reviewer"; name: string; email: string | null };
export type ReviewerRow = { email: string; name: string; added_at: string | null; active: boolean };

function token() {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return null;
  return createHmac("sha256", pw).update("testimony-admin-v1").digest("hex");
}

async function isOwner() {
  const t = token();
  if (!t) return false;
  const c = (await cookies()).get(COOKIE)?.value;
  if (!c || c.length !== t.length) return false;
  return timingSafeEqual(Buffer.from(c), Buffer.from(t));
}

/** Who is on the team page right now, or null. */
export async function whoReviews(): Promise<Reviewer | null> {
  if (await isOwner()) return { kind: "owner", name: "Team lead", email: null };
  const s = await signedInEmail();
  if (!s) return null;
  const r = await reviewerByEmail(s.email);
  return r && r.active ? { kind: "reviewer", name: r.name || s.email, email: s.email } : null;
}

export async function isAdmin() {
  return !!(await whoReviews().catch(() => null));
}

/** The verified email of the signed-in member, from their session cookie. Null when nobody is signed in. */
export async function signedInEmail(): Promise<{ email: string; uid: string } | null> {
  if (!authEnabled()) return null;
  const c = (await cookies()).get("session")?.value;
  if (!c) return null;
  try {
    const d = await (await adminAuth()).verifySessionCookie(c, true);
    let email = typeof d.email === "string" ? d.email : "";
    if (!email) email = (await (await adminAuth()).getUser(d.uid)).email ?? "";
    return email ? { email: email.toLowerCase(), uid: d.uid } : null;
  } catch {
    return null;
  }
}

function reviewerId(email: string) {
  return encodeURIComponent(email.trim().toLowerCase());
}

async function reviewerByEmail(email: string): Promise<ReviewerRow | null> {
  if (isDemo()) return null;
  const s = await db().collection("reviewers").doc(reviewerId(email)).get();
  if (!s.exists) return null;
  return { email: s.get("email"), name: s.get("name") ?? "", added_at: s.get("added_at")?.toDate?.()?.toISOString?.() ?? null, active: s.get("active") !== false };
}

export async function listReviewers(): Promise<ReviewerRow[]> {
  if (isDemo()) return [];
  const snap = await db().collection("reviewers").get();
  return snap.docs
    .map((s) => ({ email: s.get("email"), name: s.get("name") ?? "", added_at: s.get("added_at")?.toDate?.()?.toISOString?.() ?? null, active: s.get("active") !== false }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function addReviewer(email: string, name: string) {
  const e = email.trim().toLowerCase();
  await db().collection("reviewers").doc(reviewerId(e)).set({ email: e, name: name.trim().slice(0, 60), active: true, added_at: FieldValue.serverTimestamp() }, { merge: true });
}

export async function setReviewerActive(email: string, active: boolean) {
  await db().collection("reviewers").doc(reviewerId(email)).set({ active }, { merge: true });
}

/** One line per decision: who, what, on which post. Read back on the Team tab. */
export async function logReview(who: Reviewer, action: string, target: string) {
  if (isDemo()) return;
  await db()
    .collection("review_log")
    .add({ at: FieldValue.serverTimestamp(), who: who.name, email: who.email, action, target })
    .catch((e) => console.error("logReview", e));
}

export type ReviewLogRow = { at: string; who: string; action: string; target: string };

/** Decisions in the last `days` days, newest first (single-field range query, no index needed). */
export async function recentReviews(days = 7): Promise<ReviewLogRow[]> {
  if (isDemo()) return [];
  const since = new Date(Date.now() - days * 864e5);
  const snap = await db().collection("review_log").where("at", ">=", since).limit(1000).get();
  return snap.docs
    .map((d) => ({ at: d.get("at")?.toDate?.()?.toISOString?.() ?? "", who: d.get("who") ?? "", action: d.get("action") ?? "", target: d.get("target") ?? "" }))
    .sort((a, b) => b.at.localeCompare(a.at));
}

export async function logIn(password: string) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || password.length !== pw.length || !timingSafeEqual(Buffer.from(password), Buffer.from(pw))) return false;
  (await cookies()).set(COOKIE, token()!, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 14 });
  return true;
}

export async function logOut() {
  (await cookies()).delete(COOKIE);
}
