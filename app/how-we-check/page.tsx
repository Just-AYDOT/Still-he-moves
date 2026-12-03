import type { Metadata } from "next";
import Link from "next/link";
import Fire from "@/components/v3/Fire";

export const metadata: Metadata = { title: "How we check stories", description: "Every testimony is read by a person, checked with the storyteller, and only published with their approval." };

// v3 · How we check (Figma 144:1125): one story followed through four hands.
const NEVER = [
  "Phone numbers, addresses or bank details",
  "Names of people who have not agreed to be named",
  "Requests for money or donations",
  "Medical claims that tell others to stop treatment",
];
const YOURS = [
  "You approve the final version before it goes live.",
  "You choose how your name shows: full, first name, or Anonymous.",
  "You can take it down at any time from your profile, or by writing to us.",
];

export default function HowWeCheck() {
  return (
    <div className="v3">
      <div className="page-in">
        <header className="page-head rise">
          <h1>How a testimony gets onto the feed</h1>
          <p>Every story passes through four hands before anyone reads it. Here is one example, all the way through.</p>
        </header>

        <ol className="journey">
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
              <p className="j-text muted">Kayode had his first seizure at four. We did EEGs at Sacred Heart and UCH…</p>
            </div>
          </li>
          <li className="rise" style={{ ["--i" as string]: 2 }}>
            <span className="j-n">2</span>
            <h2>Read by a person</h2>
            <p className="j-when">Wednesday, 10:02am</p>
            <div className="v3-card j-card">
              <p className="j-text">Kayode had his first seizure at four. We did EEGs at Sacred Heart and UCH and changed his drugs three times.</p>
              <p className="j-hand">Hospital names: hide or keep? Ask Tunde.</p>
              <p className="j-by"><span className="av xs" aria-hidden="true">AE</span> Read by Abu · 48 min</p>
            </div>
          </li>
          <li className="rise" style={{ ["--i" as string]: 3 }}>
            <span className="j-n">3</span>
            <h2>Checked with you</h2>
            <p className="j-when">Wednesday, 4:40pm</p>
            <div className="v3-card j-card">
              <p className="bubble">Hi Tunde, we would love to share this. Can we name the hospitals, or keep them hidden?</p>
              <p className="bubble me">Hide them please. Everything else is exactly how it happened.</p>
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
              <p className="j-text muted">We did EEGs at two hospitals and changed his drugs three times…</p>
              <p className="j-by"><Fire seed={2} /> Amens start coming in</p>
            </div>
          </li>
        </ol>
        <p className="j-foot muted">This example shows how it works. Tunde’s story is a sample, not a real post.</p>

        <div className="promise">
          <section className="v3-card promise-never" aria-labelledby="never">
            <h2 id="never">We never publish</h2>
            <ul>
              {NEVER.map((n) => (
                <li key={n}><span className="x" aria-hidden="true">×</span>{n}</li>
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
