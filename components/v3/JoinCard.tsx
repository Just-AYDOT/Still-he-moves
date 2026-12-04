"use client";
import Link from "next/link";
import { useState } from "react";
import { GoogleG } from "./bits";

type Mode = "join" | "signin";
type Stage = "idle" | "google" | "server";

const COPY = {
  join: { title: (n: string) => `Join ${n}`, sub: "Free, and about a minute.", cta: "Sign up with Google" },
  signin: { title: () => "Welcome back", sub: "Use the Google account you joined with.", cta: "Sign in with Google" },
};

// The join / sign-in card. Switching tabs is instant (no page load): the thumb glides, the copy cross-fades.
export default function JoinCard({ next, initialMode, enabled, siteName }: { next: string; initialMode: Mode; enabled: boolean; siteName: string }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [stage, setStage] = useState<Stage>("idle");
  const [err, setErr] = useState<{ msg: string; reason: string } | null>(null);
  const c = COPY[mode];
  const busy = stage !== "idle";

  function pick(m: Mode) {
    if (m === mode || busy) return;
    setMode(m);
    setErr(null);
    const u = new URL(window.location.href);
    if (m === "signin") u.searchParams.set("mode", "signin"); else u.searchParams.delete("mode");
    window.history.replaceState(null, "", u.pathname + u.search);
  }

  async function go() {
    setErr(null);
    try {
      // Loaded on tap, so the Firebase browser SDK never slows the first paint.
      const { signInWithGoogle } = await import("@/lib/firebaseClient");
      const { hasProfile } = await signInWithGoogle((s) => setStage(s));
      window.location.href = hasProfile ? next : `/join/profile?next=${encodeURIComponent(next)}`;
    } catch (e) {
      const x = e as Error & { reason?: string };
      setErr({ msg: x.message || "Something went wrong. Please try again.", reason: x.reason || "unknown" });
      setStage("idle");
    }
  }

  const label = stage === "google" ? "Waiting for Google…" : stage === "server" ? "Signing you in…" : err && err.reason !== "closed" ? "Try again" : c.cta;

  return (
    <div className="jc" data-mode={mode}>
      <div className="jc-tabs" role="tablist" aria-label="Join or sign in">
        <span className="jc-thumb" aria-hidden="true" />
        <button role="tab" type="button" aria-selected={mode === "join"} onClick={() => pick("join")}>Join</button>
        <button role="tab" type="button" aria-selected={mode === "signin"} onClick={() => pick("signin")}>Sign in</button>
      </div>

      <div className="jc-copy" key={mode}>
        <h1>{c.title(siteName)}</h1>
        <p className="muted">{c.sub}</p>
        {mode === "join" && (
          <ol className="jc-steps" aria-label="How joining works">
            <li><span className="jc-ic"><GoogleG size={16} /></span>Google</li>
            <li><span className="jc-ic" aria-hidden="true">Aa</span>Your name</li>
            <li><span className="jc-ic jc-ic-flame" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 2c1 4 6 6.5 6 12a6 6 0 0 1-12 0c0-3 1.6-4.8 3-6 .2 2 1 3 2.3 3.5C11 8.5 11 5 12 2Z" fill="currentColor" /></svg>
            </span>Read & pray</li>
          </ol>
        )}
      </div>

      {enabled ? (
        <div className="jc-action">
          <button className="google-btn jc-btn" onClick={go} disabled={busy} aria-busy={busy}>
            {busy ? <span className="jc-spin" aria-hidden="true" /> : <GoogleG size={20} />}
            <span className="jc-label" key={label}>{label}</span>
          </button>
          {err && (
            <div className="jc-alert" role="alert">
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M10 5.5v5.2M10 13.6v.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              <p>{err.msg}{err.reason !== "closed" && <small>Code: {err.reason}</small>}</p>
            </div>
          )}
        </div>
      ) : (
        <p className="v3-card" style={{ padding: 18 }}>Accounts are coming soon. You can still read, pray and share.</p>
      )}

      <ul className="jc-trust" aria-label="Your privacy">
        <li>We never post for you</li>
        <li>Anonymous if you like</li>
      </ul>
      <p className="jc-legal">By continuing you agree to our <Link href="/privacy" className="link-plain">privacy notice</Link>.</p>
    </div>
  );
}
