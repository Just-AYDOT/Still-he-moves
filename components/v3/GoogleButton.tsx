"use client";
import { useState } from "react";

export default function GoogleButton({ next }: { next: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function go() {
    setBusy(true);
    setErr("");
    try {
      // Loaded on tap, so the Firebase browser SDK never runs during server rendering or slows the first paint.
      const { signInWithGoogle } = await import("@/lib/firebaseClient");
      const { hasProfile } = await signInWithGoogle();
      window.location.href = hasProfile ? next : `/join/profile?next=${encodeURIComponent(next)}`;
    } catch (e) {
      const msg = (e as Error).message || "";
      setErr(/popup-closed|cancelled/i.test(msg) ? "Sign-in was closed before it finished. Tap the button to try again." : /popup-blocked/i.test(msg) ? "Your browser blocked the Google window. Allow pop-ups for this site and try again." : msg || "We couldn’t sign you in. Please try again.");
      setBusy(false);
    }
  }
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <button className="google-btn press" onClick={go} disabled={busy}>
        <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
        <span>{busy ? "Signing you in…" : "Continue with Google"}</span>
      </button>
      {err && <p className="field-error" role="alert">{err}</p>}
    </div>
  );
}
