"use client";
import { getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

// Browser side of sign-in. Only used to get a one-time ID token from Google; the server keeps the session.
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export async function signInWithGoogle(): Promise<{ hasProfile: boolean }> {
  const app = getApps()[0] ?? initializeApp(config);
  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const cred = await signInWithPopup(auth, provider);
  const idToken = await cred.user.getIdToken();
  const res = await fetch("/api/session", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ idToken }) });
  await signOut(auth).catch(() => {}); // the server cookie is the session from here on
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "We couldn’t sign you in. Please try again.");
  return { hasProfile: !!data.hasProfile };
}

export async function signOutEverywhere() {
  await fetch("/api/session", { method: "DELETE" }).catch(() => {});
}
