"use client";
import { useState } from "react";

const REASONS = ["It isn’t true or looks made up", "It shares someone’s private details", "It asks for money", "It is unkind or harmful", "Something else"];

export default function ReportForm({ target }: { target: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [err, setErr] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/report", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...f, target }) }).catch(() => null);
    if (res?.ok) setState("done");
    else {
      setErr("That didn’t send. Please try again.");
      setState("idle");
    }
  }
  if (state === "done") return <p className="v3-card" role="status" style={{ padding: 24 }}>Thank you. Our team will look at it today.</p>;
  return (
    <form className="v3-card" onSubmit={onSubmit} style={{ padding: 24, display: "grid", gap: 12 }}>
      <fieldset style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: 10 }}>
        <legend className="h-s" style={{ marginBottom: 8 }}>What is wrong?</legend>
        {REASONS.map((r, i) => (
          <label key={r} className="choice"><input type="radio" name="reason" value={r} required defaultChecked={i === 0} /> {r}</label>
        ))}
      </fieldset>
      <div className="field">
        <label htmlFor="rp-note">Anything else we should know? <span className="muted">(optional)</span></label>
        <textarea id="rp-note" name="note" className="input" maxLength={500} rows={3} />
      </div>
      {err && <p className="field-error" role="alert">{err}</p>}
      <div><button className="btn btn-primary btn-sm no-arrow" disabled={state === "sending" || !target}>{state === "sending" ? "Sending…" : "Send report"}</button></div>
    </form>
  );
}
