"use client";
import { useId, useState } from "react";
import { initials } from "./bits";

// "How should people see you?" (Figma 142:1280): name, town, and how the name shows on posts.
// Only the chosen form is saved, so a full name is never stored if they pick the short one or Anonymous.
const shortOf = (n: string) => {
  const p = n.trim().split(/\s+/).filter(Boolean);
  return p.length > 1 ? `${p[0]} ${p[p.length - 1][0].toUpperCase()}.` : p[0] ?? "";
};

export default function ProfileForm({ full, city, current, next }: { full: string; city: string; current: string; next: string }) {
  const id = useId();
  const [name, setName] = useState(full.trim());
  const [show, setShow] = useState<"full" | "short" | "anon">(current === "Anonymous" ? "anon" : current && current === shortOf(full) && current !== full ? "short" : "full");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const short = shortOf(name);
  const options = [
    { v: "full" as const, label: name.trim() || "Your full name" },
    { v: "short" as const, label: short || "First name and initial" },
    { v: "anon" as const, label: "Anonymous" },
  ].filter((o, i, all) => all.findIndex((x) => x.label === o.label) === i);
  const shown = show === "anon" ? "Anonymous" : show === "short" ? short : name.trim();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (name.trim().length < 2) return setErr("Add your name. You can still show as Anonymous.");
    setBusy(true);
    setErr("");
    const city = String(new FormData(e.currentTarget).get("city") ?? "");
    const res = await fetch("/api/profile", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: shown, city }) }).catch(() => null);
    const d = await res?.json().catch(() => ({}));
    if (res?.ok) window.location.href = next;
    else {
      setErr(d?.error || "That didn’t save. Please try again.");
      setBusy(false);
    }
  }

  return (
    <form className="pf" onSubmit={onSubmit} noValidate>
      <p className="pf-who" aria-live="polite">
        <span className="av pf-av" aria-hidden="true">{show === "anon" ? "?" : initials(name || "?")}</span>
        <span>Posts will show <b>{shown || "your name"}</b></span>
      </p>
      <div className="field">
        <label htmlFor={`${id}-n`}>Your name</label>
        <input id={`${id}-n`} className="input" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="name" placeholder="e.g. Tolu Adeyemi" />
      </div>
      <div className="field">
        <label htmlFor={`${id}-c`}>Town or city <span className="muted">(optional)</span></label>
        <input id={`${id}-c`} name="city" className="input" defaultValue={city} maxLength={60} autoComplete="address-level2" placeholder="e.g. Ibadan" />
      </div>
      <fieldset className="pf-show">
        <legend>Show my name as</legend>
        {options.map((o) => (
          <label key={o.v} className="pf-opt" data-on={show === o.v}>
            <input type="radio" name="show" value={o.v} checked={show === o.v} onChange={() => setShow(o.v)} />
            <span>{o.label}</span>
          </label>
        ))}
      </fieldset>
      {err && <p className="field-error" role="alert">{err}</p>}
      <button className="btn btn-primary no-arrow pf-go press" disabled={busy}>{busy ? "Saving…" : "Finish"}</button>
    </form>
  );
}
