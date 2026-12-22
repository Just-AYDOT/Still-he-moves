"use client";
import { useState } from "react";
import type { Prefs } from "@/lib/prefs";

type Row = { key: keyof Prefs; label: string; hint: string };
const GROUPS: { h: string; rows: Row[] }[] = [
  {
    h: "On Still He Moves",
    rows: [
      { key: "app_prayed", label: "When people pray for my request", hint: "“5 people prayed for your request”, grouped by day." },
      { key: "app_followed", label: "News on requests I follow", hint: "Updates and answers on requests where you tapped “Keep me posted”." },
    ],
  },
  {
    h: "By email",
    rows: [
      { key: "email_mine", label: "My testimonies and requests", hint: "When we receive your testimony, when it goes live, and when your request is on the wall." },
      { key: "email_checkin", label: "“Has God answered?”", hint: "One email, a month after you post a prayer request." },
      { key: "sunday", label: "One testimony every Sunday", hint: "A checked story to start your week. Unsubscribe any time." },
    ],
  },
];

/** Switches save as soon as they change. */
export default function PrefsForm({ initial, email }: { initial: Prefs; email: boolean }) {
  const [prefs, setPrefs] = useState(initial);
  const [status, setStatus] = useState<"" | "saving" | "saved" | "error">("");

  async function flip(key: keyof Prefs) {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    setStatus("saving");
    const res = await fetch("/api/prefs", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ [key]: next[key] }) }).catch(() => null);
    const data = await res?.json().catch(() => null);
    if (res?.ok && data?.prefs) {
      setPrefs(data.prefs);
      setStatus("saved");
    } else {
      setPrefs(prefs);
      setStatus("error");
    }
  }

  return (
    <div className="prefs">
      {GROUPS.map((g) => (
        <section key={g.h} className="v3-card prefs-card" aria-labelledby={`pg-${g.h}`}>
          <h2 id={`pg-${g.h}`} className="h-s">{g.h}</h2>
          {g.h === "By email" && !email && <p className="muted body-s">Your account has no email address, so these only apply if you add one when you share.</p>}
          <ul>
            {g.rows.map((r) => (
              <li key={r.key}>
                <span className="prefs-text">
                  <span id={`pl-${r.key}`} className="prefs-label">{r.label}</span>
                  <span id={`ph-${r.key}`} className="muted body-s">{r.hint}</span>
                </span>
                <button type="button" role="switch" aria-checked={prefs[r.key]} aria-labelledby={`pl-${r.key}`} aria-describedby={`ph-${r.key}`} className="switch press" onClick={() => flip(r.key)}>
                  <span className="switch-knob" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="prefs-status body-s" role="status" aria-live="polite">
        {status === "saving" ? "Saving…" : status === "saved" ? "Saved" : status === "error" ? "That didn’t save. Please try again." : ""}
      </p>
      <p className="muted body-s">Safety messages from our team, and replies about a story you shared, always reach you.</p>
    </div>
  );
}
