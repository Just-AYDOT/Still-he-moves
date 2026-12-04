"use client";
import { getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

// Browser side of sign-in. Only used to get a one-time ID token from Google; the server keeps the session.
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
  "auth/operation-not-allowed": ["provider-off", "Google sign-in isn’t switched on yet. We are fixing it."],
  "auth/invalid-api-key": ["bad-config", "Sign-in is set up wrong on our side. We are fixing it."],
  "auth/api-key-not-valid.-please-pass-a-valid-api-key.": ["bad-config", "Sign-in is set up wrong on our side. We are fixing it."],
};

export async function signInWithGoogle(onStage?: (stage: "google" | "server") => void): Promise<{ hasProfile: boolean }> {
  onStage?.("google");
  let idToken: string;
  let auth: ReturnType<typeof getAuth>;
  try {
    auth = getAuth(getApps()[0] ?? initializeApp(config));
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    const cred = await signInWithPopup(auth, provider);
    idToken = await cred.user.getIdToken();
  } catch (e) {
    const code = String((e as { code?: string }).code ?? "");
    const known = CLIENT_ERRORS[code];
    throw new SignInError(known?.[1] ?? "Google couldn’t finish signing you in. Please try again.", known?.[0] ?? (code.replace("auth/", "") || "google"));
  }
  onStage?.("server");
  let res: Response;
  try {
    res = await fetch("/api/session", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ idToken }) });
  } catch {
    throw new SignInError("Your connection dropped. Check it and try again.", "offline");
  } finally {
    await signOut(auth).catch(() => {}); // the server cookie is the session from here on
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new SignInError(data.error || "Something went wrong on our side. Please try again in a minute.", data.reason || `http-${res.status}`);
  return { hasProfile: !!data.hasProfile };
}

export async function signOutEverywhere() {
  await fetch("/api/session", { method: "DELETE" }).catch(() => {});
}
