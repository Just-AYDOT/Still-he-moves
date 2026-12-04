import type { Metadata } from "next";
import Link from "next/link";
import Fire from "@/components/v3/Fire";
import JourneyRail from "@/components/v3/JourneyRail";

export const metadata: Metadata = { title: "How we check stories", description: "Every testimony is read by a person, checked with the storyteller, and only published with their approval." };

// v3 · How we check (Figma 144:1125): one story followed through four hands.
const NEVER: { label: string; icon: React.ReactNode }[] = [
  { label: "Phone or bank details", icon: <path d="M6 3h8v14H6zM9 14.5h2" /> },
  { label: "Names without consent", icon: <><circle cx="10" cy="7" r="3" /><path d="M4 17c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5" /></> },
  { label: "Asking for money", icon: <><rect x="3" y="5.5" width="14" height="9" rx="1.5" /><circle cx="10" cy="10" r="2" /></> },
  { label: "“Stop your treatment”", icon: <><rect x="4" y="7" width="12" height="6" rx="3" /><path d="M10 7v6" /></> },
];
const YOURS = ["You approve the final version", "You choose how your name shows", "You can take it down any time"];
const STEPS = ["Sent in", "Read", "Checked", "Live"];

export default function HowWeCheck() {
  return (
    <div className="v3">
      <div className="page-in">
        <header className="page-head rise">
          <h1>How a testimony gets onto the feed</h1>
          <p>Four steps, about two days. Follow one <span className="sample-tag">Sample</span> story through.</p>
        </header>

        <JourneyRail steps={STEPS}>
          <li className="rise" style={{ ["--i" as string]: 1 }}>
            <span className="j-n">1</span>
            <h2>Sent in</h2>
            <p className="j-when">Tuesday, 9:14pm</p>
            <div className="v3-card j-card">
              <p className="j-kicker">
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 2h5.5L12 4.5V14H4V2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /><path d="M6 8h4M6 10.5h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
                New testimony
              </p>
              <p className="j-title">My son has not had a seizure in 90 days</p>
              <p className="j-text muted">Kayode had his first seizure at four…</p>
            </div>
          </li>
          <li className="rise" style={{ ["--i" as string]: 2 }}>
            <span className="j-n">2</span>
            <h2>Read by a person</h2>
            <p className="j-when">Wednesday, 10:02am</p>
            <div className="v3-card j-card">
              <p className="j-text">…we did EEGs at Sacred Heart and UCH…</p>
              <p className="j-hand">Hospital names: hide or keep? Ask Tunde.</p>
              <p className="j-by"><span className="av xs" aria-hidden="true">AE</span> Read by Abu · 48 min</p>
            </div>
          </li>
          <li className="rise" style={{ ["--i" as string]: 3 }}>
            <span className="j-n">3</span>
            <h2>Checked with you</h2>
            <p className="j-when">Wednesday, 4:40pm</p>
            <div className="v3-card j-card">
              <p className="bubble">Hi Tunde! Can we name the hospitals?</p>
              <p className="bubble me">Hide them please. The rest is exactly how it happened.</p>
              <p className="j-by muted">Over WhatsApp or a phone call</p>
            </div>
          </li>
          <li className="rise" style={{ ["--i" as string]: 4 }}>
            <span className="j-n done">
              <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2l2.2 2.2 4.8-4.9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span className="sr-only">4</span>
            </span>
            <h2>On the feed</h2>
            <p className="j-when">Thursday, 8:00am</p>
            <div className="v3-card j-card">
              <p className="j-who"><span className="av xs" aria-hidden="true">TA</span> <b>Tunde A.</b> <span className="checked">Checked</span></p>
              <p className="j-title">My son has not had a seizure in 90 days</p>
                            <p className="j-by"><Fire seed={2} /> Amens start coming in</p>
            </div>
          </li>
        </JourneyRail>

        <div className="promise">
          <section className="v3-card promise-never" aria-labelledby="never">
            <h2 id="never">We never publish</h2>
            <ul className="never-grid">
              {NEVER.map((n) => (
                <li key={n.label}>
                  <span className="never-ic" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{n.icon}<path d="M3 3l14 14" className="slash" /></svg>
                  </span>
                  {n.label}
                </li>
              ))}
            </ul>
          </section>
          <section className="promise-yours" aria-labelledby="yours">
            <h2 id="yours">Your story stays yours</h2>
            <ul>
              {YOURS.map((n) => (
                <li key={n}><span className="tick" aria-hidden="true">✓</span>{n}</li>
              ))}
            </ul>
            <Link href="/share" className="w-btn w-btn-light press">Share what God did</Link>
          </section>
        </div>
      </div>
    </div>
  );
}
