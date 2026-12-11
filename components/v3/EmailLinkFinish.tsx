"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type State = "checking" | "ask" | "signing" | "bad" | "error";

/** Finishes an email-link sign-in. Same device: automatic. Another device: asks for the email once,
 *  because Firebase needs it to prove the link was meant for this person. */
export default function EmailLinkFinish({ next }: { next: string }) {
  const [state, setState] = useState<State>("checking");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState<{ msg: string; reason: string } | null>(null);
  const started = useRef(false);

  async function finish(addr: string) {
    setState("signing");
    setErr(null);
    try {
      const { finishEmailLink } = await import("@/lib/firebaseClient");
      const { hasProfile } = await finishEmailLink(addr, window.location.href);
      window.location.replace(hasProfile ? next : `/join/profile?next=${encodeURIComponent(next)}`);
    } catch (e) {
      const x = e as Error & { reason?: string };
      setErr({ msg: x.message || "We couldn’t sign you in with this link.", reason: x.reason || "unknown" });
      setState(x.reason === "link-used" || x.reason === "link-expired" ? "bad" : "error");
    }
  }

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (async () => {
      const { isEmailLink, rememberedEmail } = await import("@/lib/firebaseClient");
      if (!isEmailLink(window.location.href)) return setState("bad");
      const saved = rememberedEmail();
      if (saved) finish(saved); else setState("ask");
    })().catch(() => setState("bad"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (state === "checking" || state === "signing") {
    return (
      <div className="jc jc-step" aria-live="polite">
        <span className="jc-spin jc-spin-lg" aria-hidden="true" />
        <div className="jc-copy"><h1>Signing you in…</h1><p className="muted">This only takes a moment.</p></div>
      </div>
    );
  }

  if (state === "ask" || state === "error") {
    return (
      <form className="jc jc-step" onSubmit={(e) => { e.preventDefault(); if (email.trim()) finish(email.trim()); }} noValidate>
        <div className="jc-copy">
          <h1>Confirm your email</h1>
          <p className="muted">You opened the link on a different phone or computer. Type the email you asked it for, and we’ll finish signing you in.</p>
        </div>
        <div className="jc-form">
          <label className="jc-label-sm" htmlFor="jc-email2">Email address</label>
          <input id="jc-email2" className="jc-input" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false}
            value={email} onChange={(e) => setEmail(e.target.value)} autoFocus />
          <button className="jc-primary" type="submit"><span>Finish signing in</span></button>
        </div>
        {err && <div className="jc-alert" role="alert"><p>{err.msg}<small>Code: {err.reason}</small></p></div>}
      </form>
    );
  }

  return (
    <div className="jc jc-step">
      <div className="jc-copy">
        <h1>This link has run out</h1>
        <p className="muted">{err?.msg ?? "Sign-in links work once, on the device that asked for them, for a short time."} Ask for a fresh one and it will arrive in a minute.</p>
      </div>
      <Link href={`/join?mode=signin&next=${encodeURIComponent(next)}`} className="jc-primary">Get a new link</Link>
    </div>
  );
}
