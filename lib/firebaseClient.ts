"use client";
import { getApps, initializeApp } from "firebase/app";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signOut, sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink,
  RecaptchaVerifier, signInWithPhoneNumber, type ConfirmationResult, type Auth,
} from "firebase/auth";

// Browser side of sign-in (Google, email link, phone code). Only used to get a one-time ID token; the server keeps the session.
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: authDomain(),
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Use our own domain for the Google step (proxied in next.config.ts), so the sign-in window and the site share
// storage. Local development keeps Firebase's own domain.
function authDomain() {
  const fallback = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
  if (typeof window === "undefined" || process.env.NEXT_PUBLIC_AUTH_OWN_DOMAIN === "0") return fallback;
  const h = window.location.host;
  return /^(localhost|127\.0\.0\.1)(:|$)/.test(h) ? fallback : h;
}

export class SignInError extends Error {
  constructor(message: string, public reason: string) { super(message); }
}

// Plain words for the browser-side failures Firebase reports.
const CLIENT_ERRORS: Record<string, [string, string]> = {
  "auth/popup-closed-by-user": ["closed", "The Google window closed before it finished."],
  "auth/cancelled-popup-request": ["closed", "The Google window closed before it finished."],
  "auth/user-cancelled": ["closed", "The Google window closed before it finished."],
  "auth/popup-blocked": ["popup-blocked", "Your browser blocked the Google window. Allow pop-ups for this site, then try again."],
  "auth/network-request-failed": ["offline", "Your connection dropped. Check it and try again."],
  "auth/unauthorized-domain": ["unauthorized-domain", "Sign-in isn’t switched on for this web address yet. We are fixing it."],
  "auth/operation-not-allowed": ["provider-off", "This way of signing in isn’t switched on yet. Please use another one for now."],
  "auth/invalid-email": ["bad-email", "That email address doesn’t look right. Check it and try again."],
  "auth/missing-email": ["bad-email", "Type your email address first."],
  "auth/invalid-action-code": ["link-used", "This sign-in link has already been used or is too old. Ask for a new one."],
  "auth/expired-action-code": ["link-expired", "This sign-in link has expired. Ask for a new one."],
  "auth/quota-exceeded": ["quota", "We’ve sent too many sign-in messages today. Please try again tomorrow, or use Google."],
  "auth/too-many-requests": ["rate", "Too many tries. Please wait a few minutes and try again."],
  "auth/invalid-phone-number": ["bad-phone", "That phone number doesn’t look right. Check the country and the number."],
  "auth/missing-phone-number": ["bad-phone", "Type your phone number first."],
  "auth/invalid-verification-code": ["wrong-code", "That code is not right. Check the text message and try again."],
  "auth/code-expired": ["code-expired", "This code has expired. Codes last a few minutes. Ask for a new one."],
  "auth/captcha-check-failed": ["captcha", "We couldn’t check that you’re a person. Please try again."],
  "auth/billing-not-enabled": ["provider-off", "Phone sign-in isn’t switched on yet. Use email or Google for now."],
  "auth/invalid-api-key": ["bad-config", "Sign-in is set up wrong on our side. We are fixing it."],
  "auth/api-key-not-valid.-please-pass-a-valid-api-key.": ["bad-config", "Sign-in is set up wrong on our side. We are fixing it."],
};

function auth(): Auth {
  return getAuth(getApps()[0] ?? initializeApp(config));
}

function clientError(e: unknown, fallback: string, fallbackReason: string): SignInError {
  const code = String((e as { code?: string }).code ?? "");
  const known = CLIENT_ERRORS[code];
  return new SignInError(known?.[1] ?? fallback, known?.[0] ?? (code.replace("auth/", "") || fallbackReason));
}

/** Swaps a one-time Firebase ID token for our own session cookie, whichever way the person signed in. */
async function finishSignIn(a: Auth, idToken: string): Promise<{ hasProfile: boolean }> {
  let res: Response;
  try {
    res = await fetch("/api/session", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ idToken }) });
  } catch {
    throw new SignInError("Your connection dropped. Check it and try again.", "offline");
  } finally {
    await signOut(a).catch(() => {}); // the server cookie is the session from here on
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new SignInError(data.error || "Something went wrong on our side. Please try again in a minute.", data.reason || `http-${res.status}`);
  return { hasProfile: !!data.hasProfile };
}

export async function signInWithGoogle(onStage?: (stage: "google" | "server") => void): Promise<{ hasProfile: boolean }> {
  onStage?.("google");
  let idToken: string;
  const a = auth();
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    const cred = await signInWithPopup(a, provider);
    idToken = await cred.user.getIdToken();
  } catch (e) {
    throw clientError(e, "Google couldn’t finish signing you in. Please try again.", "google");
  }
  onStage?.("server");
  return finishSignIn(a, idToken);
}

/* ---------- Email link: no password, free on Firebase's Spark plan ---------- */

const EMAIL_KEY = "shm-signin-email";

/** Emails a one-tap sign-in link. The link comes back to /join/email, which finishes the sign-in. */
export async function sendEmailLink(email: string, next: string) {
  const url = `${window.location.origin}/join/email?next=${encodeURIComponent(next)}`;
  try {
    // Our own branded email (through Resend) when it is set up; Firebase's plain email otherwise.
    const r = await fetch("/api/auth/email-link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, next }) })
      .then((x) => x.json()).catch(() => null);
    if (r?.reason === "no-account") throw Object.assign(new Error("no-account"), { code: "no-account" });
    if (r?.reason === "lookup-failed") throw Object.assign(new Error("lookup-failed"), { code: "lookup-failed" });
    if (!r?.sent) await sendSignInLinkToEmail(auth(), email, { url, handleCodeInApp: true });
  } catch (e) {
    if ((e as { code?: string }).code === "no-account") throw clientError(e, "There’s no account with that email. To join, use Continue with Google.", "no-account");
    if ((e as { code?: string }).code === "lookup-failed") throw clientError(e, "We couldn’t check that email just now. Please try again.", "lookup-failed");
    throw clientError(e, "We couldn’t send the email. Please try again.", "email");
  }
  try { window.localStorage.setItem(EMAIL_KEY, email); } catch {}
}

export function isEmailLink(href: string) {
  return isSignInWithEmailLink(auth(), href);
}

/** The address this browser asked a link for, if the link is opened on the same device. */
export function rememberedEmail() {
  try { return window.localStorage.getItem(EMAIL_KEY) || ""; } catch { return ""; }
}

export async function finishEmailLink(email: string, href: string): Promise<{ hasProfile: boolean }> {
  const a = auth();
  let idToken: string;
  try {
    const cred = await signInWithEmailLink(a, email, href);
    idToken = await cred.user.getIdToken();
  } catch (e) {
    throw clientError(e, "We couldn’t sign you in with this link. Ask for a new one.", "email-link");
  }
  try { window.localStorage.removeItem(EMAIL_KEY); } catch {}
  return finishSignIn(a, idToken);
}

/* ---------- Phone code by SMS: needs Firebase's paid Blaze plan, so it is off unless switched on ---------- */

let verifier: RecaptchaVerifier | null = null;

/** Texts a 6-digit code. `phone` is in international form, e.g. +2348031234412. `anchorId` is a button the
 *  invisible "are you a person?" check attaches to. */
export async function sendPhoneCode(phone: string, anchorId: string): Promise<ConfirmationResult> {
  const a = auth();
  try {
    verifier?.clear();
    verifier = new RecaptchaVerifier(a, anchorId, { size: "invisible" });
    return await signInWithPhoneNumber(a, phone, verifier);
  } catch (e) {
    verifier?.clear();
    verifier = null;
    throw clientError(e, "We couldn’t send the code. Please try again.", "phone");
  }
}

export async function confirmPhoneCode(result: ConfirmationResult, code: string): Promise<{ hasProfile: boolean }> {
  const a = auth();
  let idToken: string;
  try {
    const cred = await result.confirm(code);
    idToken = await cred.user.getIdToken();
  } catch (e) {
    throw clientError(e, "That code didn’t work. Please try again.", "code");
  }
  verifier?.clear();
  verifier = null;
  return finishSignIn(a, idToken);
}

export async function signOutEverywhere() {
  await fetch("/api/session", { method: "DELETE" }).catch(() => {});
}
