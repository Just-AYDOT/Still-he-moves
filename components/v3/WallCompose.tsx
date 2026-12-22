"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useMember } from "./useMember";

// Post a request. Every request is read by the team before it appears.
import { GoogleG } from "./bits";
export default function WallCompose({ demo, next = "/prayer-wall#post", onDone }: { demo: boolean; next?: string; onDone?: React.ReactNode }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [live, setLive] = useState(false);
  const [err, setErr] = useState("");
  const me = useMember();
  const doneRef = useRef<HTMLDivElement>(null);

  // Testers had to scroll to find the confirmation: bring it into view and give it focus.
  useEffect(() => {
    if (state !== "done") return;
    const el = doneRef.current;
    el?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    el?.focus({ preventScroll: true });
  }, [state]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    setErr("");
    const res = await fetch("/api/prayers", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(f)) }).catch(() => null);
    const data = await res?.json().catch(() => ({}));
    if (res?.ok) {
      setLive(!!data?.live);
      setState("done");
    }
    else {
      setState("idle");
      setErr(data?.error || "That didn’t go through. Please try again.");
    }
  }

  if (me.loaded && me.enabled && !me.signedIn)
    return (
      <div id="post" className="v3-card compose" style={{ scrollMarginTop: 120 }}>
        <p className="h-s">Ask for prayer</p>
        <p className="muted">Praying is free. Posting needs an account.</p>
        <div><Link href={`/join?next=${encodeURIComponent(next)}`} className="btn btn-primary btn-sm no-arrow g-btn"><GoogleG /> Join with Google</Link></div>
      </div>
    );

  if (state === "done")
    return (
      <div ref={doneRef} tabIndex={-1} className="v3-card compose compose-done" role="status">
        <span className="compose-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9" /></svg></span>
        <p className="h-s">Thank you. We are praying with you.</p>
        <p className="muted">{live ? "It’s on the wall now. People can start praying with you." : "We read it first. It goes up within a day."}{demo && " (Preview mode: nothing was saved.)"}</p>
        {onDone}
      </div>
    );

  return (
    <form id="post" className="v3-card compose" onSubmit={onSubmit} style={{ scrollMarginTop: 120 }}>
      <label htmlFor="pr-body" className="sr-only">What should we pray with you about?</label>
      <textarea id="pr-body" name="body" maxLength={600} required placeholder="What should we pray for?" />
      <div className="row">
        <label htmlFor="pr-name" className="sr-only">Name to show (optional)</label>
        <input id="pr-name" name="name" maxLength={40} placeholder={me.name ? `Show as ${me.name}` : "Your name (optional)"} />
        <label htmlFor="pr-city" className="sr-only">City (optional)</label>
        <input id="pr-city" name="city" maxLength={60} placeholder="City (optional)" />
      </div>
      <label htmlFor="pr-contact" className="sr-only">Phone or email (optional, never shown)</label>
      <input id="pr-contact" name="contact" maxLength={80} placeholder="Phone or email (private)" style={{ borderRadius: 999 }} />
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {err && <p className="field-error" role="alert">{err}</p>}
      <div className="row" style={{ justifyContent: "space-between" }}>
        <p className="body-s muted" style={{ flex: "1 1 220px" }}>No phone numbers or full names, please.</p>
        <button className="btn btn-secondary btn-sm no-arrow" disabled={state === "sending"}>{state === "sending" ? "Posting…" : "Post"}</button>
      </div>
    </form>
  );
}
