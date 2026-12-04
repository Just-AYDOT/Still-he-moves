"use client";
import { useState } from "react";
import { GoogleG } from "./bits";

export default function GoogleButton({ next, label = "Continue with Google" }: { next: string; label?: string }) {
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
        <GoogleG size={20} />
        <span>{busy ? "One moment…" : label}</span>
      </button>
      {err && <p className="field-error" role="alert">{err}</p>}
    </div>
  );
}
