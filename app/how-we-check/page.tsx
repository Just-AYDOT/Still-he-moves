import type { Metadata } from "next";
import Link from "next/link";
import CheckStage from "@/components/v3/CheckStage";

export const metadata: Metadata = {
  title: { absolute: "How We Check Every Testimony | Still He Moves" },
  description: "See how Still He Moves reads and checks each testimony before it goes up, and how contributors can stay anonymous or withdraw their story.",
  alternates: { canonical: "/how-we-check" },
};

// v3 · How we check (Figma 144:1125): one story followed through four hands.
const NEVER: { label: string; icon: React.ReactNode }[] = [
  { label: "Phone or bank details", icon: <path d="M6 3h8v14H6zM9 14.5h2" /> },
  { label: "Names without consent", icon: <><circle cx="10" cy="7" r="3" /><path d="M4 17c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5" /></> },
  { label: "Paying to read or share", icon: <><rect x="3" y="5.5" width="14" height="9" rx="1.5" /><circle cx="10" cy="10" r="2" /></> },
  { label: "“Stop your treatment”", icon: <><rect x="4" y="7" width="12" height="6" rx="3" /><path d="M10 7v6" /></> },
];
const YOURS: { label: string; icon: React.ReactNode }[] = [
  { label: "You approve it", icon: <path d="M4 10.5l3.5 3.5L16 5.5" /> },
  { label: "You pick your name", icon: <><circle cx="10" cy="7" r="3" /><path d="M4 17c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5" /></> },
  { label: "Take it down anytime", icon: <path d="M5 6h10M8 6V4h4v2M6.5 6l.8 10h5.4l.8-10" /> },
];

export default function HowWeCheck() {
  return (
    <div className="v3">
      <div className="page-in">
        <header className="page-head rise">
          <h1>From your phone to the feed</h1>
          <p>Four steps. About two days. A real person at every one.</p>
        </header>

        <CheckStage />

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
            <ul className="yours-grid">
              {YOURS.map((n) => (
                <li key={n.label}>
                  <span className="yours-ic" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{n.icon}</svg></span>
                  {n.label}
                </li>
              ))}
            </ul>
            <Link href="/share" className="w-btn w-btn-primary press">Share what God did</Link>
          </section>
        </div>
      </div>
    </div>
  );
}
