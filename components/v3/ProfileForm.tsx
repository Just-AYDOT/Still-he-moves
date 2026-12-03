"use client";
import { useState } from "react";

export default function ProfileForm({ name, city, next }: { name: string; city: string; next: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/profile", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(f) }).catch(() => null);
    const d = await res?.json().catch(() => ({}));
    if (res?.ok) window.location.href = next;
    else {
      setErr(d?.error || "That didn’t save. Please try again.");
      setBusy(false);
    }
  }
  return (
    <form className="v3-card" onSubmit={onSubmit} style={{ padding: 24, display: "grid", gap: 18 }}>
      <div className="field">
        <label htmlFor="pf-name">Name people see</label>
        <input id="pf-name" name="name" className="input" defaultValue={name} maxLength={40} required placeholder="e.g. Tolu A." />
        <p className="hint">First name and an initial works well.</p>
      </div>
      <div className="field">
        <label htmlFor="pf-city">City <span className="muted">(optional)</span></label>
        <input id="pf-city" name="city" className="input" defaultValue={city} maxLength={60} placeholder="e.g. Ibadan" />
      </div>
      {err && <p className="field-error" role="alert">{err}</p>}
      <div><button className="btn btn-primary no-arrow" disabled={busy}>{busy ? "Saving…" : "Save and continue"}</button></div>
    </form>
  );
}
