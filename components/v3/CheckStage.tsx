"use client";
import { useEffect, useState } from "react";
import Fire from "./Fire";

// How we check: one stage that plays the journey of a (sample) testimony.
// Each step is a small animated scene; the track below fills as the story travels.
// Auto-plays, pauses on hover/touch/focus; every step is a button. Reduced motion: no autoplay.
const STEPS = [
  { key: "sent", label: "Sent in", when: "Day 1", icon: <path d="M3 8l9 6 9-6M4 6h16v12H4z" /> },
  { key: "read", label: "Read", when: "Day 2", icon: <><circle cx="7" cy="14" r="3.2" /><circle cx="17" cy="14" r="3.2" /><path d="M10.2 14h3.6M4 13l1.5-5M20 13l-1.5-5" /></> },
  { key: "checked", label: "Checked", when: "Day 2", icon: <path d="M5 6h14v9H10l-4 3v-3H5z" /> },
  { key: "live", label: "Live", when: "Day 3", icon: <path d="M12 3c1.6 3 5 5 5 9.5A5 5 0 017 12.5c0-2 1-3.3 2-4.2.2 1.6.9 2.6 1.6 2.9C10.4 8.7 11 5.6 12 3z" /> },
];

export default function CheckStage() {
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setAt((n) => (n + 1) % STEPS.length), at === STEPS.length - 1 ? 5200 : 3600);
    return () => clearTimeout(t);
  }, [at, paused]);

  return (
    <section
      className="cs"
      aria-label="How one testimony travels to the feed"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="cs-scene" aria-live="polite">
        <span className="cs-sample">Sample</span>
        <div key={at} className={`cs-act cs-${STEPS[at].key}`}>
          {at === 0 && <Sent />}
          {at === 1 && <Read />}
          {at === 2 && <Checked />}
          {at === 3 && <Live />}
        </div>
      </div>

      <div className="cs-track" role="group" aria-label="Steps">
        <span className="cs-line" aria-hidden="true"><span style={{ transform: `scaleX(${at / (STEPS.length - 1)})` }} /></span>
        {STEPS.map((s, i) => (
          <button key={s.key} type="button" className={i <= at ? "on" : ""} aria-current={i === at ? "step" : undefined} onClick={() => setAt(i)}>
            <span className="cs-node" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{s.icon}</svg>
            </span>
            <b>{s.label}</b>
            <small>{s.when}</small>
          </button>
        ))}
      </div>
    </section>
  );
}

function Paper({ children }: { children?: React.ReactNode }) {
  return (
    <div className="cs-paper">
      <p className="cs-title">My son has not had a seizure in 90 days</p>
      <span className="cs-l" /><span className="cs-l" /><span className="cs-l short" />
      {children}
    </div>
  );
}

function Sent() {
  return (
    <div className="cs-sent">
      <div className="cs-fly"><Paper /></div>
      <div className="cs-tray" aria-hidden="true"><span>Inbox</span></div>
    </div>
  );
}

function Read() {
  return (
    <div className="cs-readwrap">
      <Paper>
        <span className="cs-mark" />
        <p className="cs-note">Hide the hospital names?</p>
      </Paper>
      <span className="cs-reader"><span className="av xs">AE</span> Abu is reading</span>
    </div>
  );
}

function Checked() {
  return (
    <div className="cs-chat">
      <p className="cs-b">Can we name the hospitals?</p>
      <p className="cs-b me">Hide them please. The rest is exactly how it happened.</p>
      <p className="cs-b me ok">👍 Approved</p>
    </div>
  );
}

function Live() {
  return (
    <div className="cs-post">
      <p className="cs-who"><span className="av xs">TA</span> <b>Tunde A.</b> <span className="checked">Checked</span></p>
      <p className="cs-title">My son has not had a seizure in 90 days</p>
      <div className="cs-flames">
        {Array.from({ length: 9 }, (_, i) => <span key={i} style={{ ["--k" as string]: i }}><Fire seed={i + 3} /></span>)}
      </div>
      <p className="cs-amen">People are praying along</p>
    </div>
  );
}
