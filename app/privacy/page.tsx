import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Still He Moves" },
  description: "How Still He Moves handles your personal details, anonymous testimonies, and email address.",
  alternates: { canonical: "/privacy" },
};

// At a glance first: one icon and one line each. The full wording opens underneath.
const ITEMS: { h: string; short: string; icon: React.ReactNode; full: React.ReactNode }[] = [
  { h: "What we keep", short: "Your story, the name you pick, your city, one contact.", icon: <path d="M5 3h7l3 3v11H5zM8 9h4M8 12h4" />,
    full: "When you share a testimony we keep your story, the name you choose to show (or “Anonymous”), your city, and a phone number or email. When you post a prayer request we keep the request and, if you give them, a name, city and contact. When you subscribe we keep your email address." },
  { h: "Your account", short: "A sign-in ID and the name you pick. Nothing posted for you.", icon: <><circle cx="10" cy="7" r="3" /><path d="M4 17c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5" /></>,
    full: "You can join with an email link, with Google, or (where offered) with a code sent to your phone. Our sign-in service, Firebase by Google, keeps the email address or phone number you sign in with so it can recognise you next time; we use it only to sign you in, and never show it. If you join with Google, we also keep your Google name (only to suggest a display name). We keep the name and city you choose, and we never keep your Google photo. When you tap “I prayed”, we record that a prayer was prayed for that request and when, but not who prayed." },
  { h: "Why", short: "Only to check your story with you, and the Sunday email.", icon: <path d="M10 3a7 7 0 100 14 7 7 0 000-14zM10 9v5M10 6.5v.5" />,
    full: "We use your contact details only to check your story with you before it goes live, to email you about your own testimony or prayer request (received, live, on the wall), and to send the Sunday email if you asked for it." },
  { h: "Never sold", short: "Never shown, never sold, never shared.", icon: <><rect x="4" y="9" width="12" height="8" rx="1.5" /><path d="M7 9V6.5a3 3 0 016 0V9" /></>,
    full: "We never show your contact details on Still He Moves, never sell them, and never share them." },
  { h: "What is public", short: "Only what you approve. Counts, never who.", icon: <><path d="M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5z" /><circle cx="10" cy="10" r="2.5" /></>,
    full: "Only what you approve: your story, the name you chose, and your city. The number of Amens and prayers is public; who said them is not." },
  { h: "Delete anytime", short: "Ask, and it’s gone within two days.", icon: <path d="M5 6h10M8 6V4h4v2M6.5 6l.8 10h5.4l.8-10" />,
    full: "Ask at any time and we will withdraw your story or prayer request and delete your contact details within two days. Every Sunday email has a one-tap unsubscribe link. Drafts are saved only in your own browser, and we don’t use advertising trackers." },
  { h: "Visit counts", short: "Totals only, no cookies, nothing that follows you.", icon: <path d="M4 16V10M8 16V6M12 16v-4M16 16V4" />,
    full: "To learn what helps people, we count visits and taps as totals: how many people opened a page, which country they were in, and how often the Share or Donate buttons were used. We use Vercel Web Analytics, which sets no cookies and doesn’t follow you from site to site, plus our own daily tap counts, which store nothing about who tapped." },
];

export default function Privacy() {
  return (
    <div className="v3">
      <div className="page-in">
        <header className="page-head rise">
          <h1>Your story, your say</h1>
          <p>The short version. Tap any card for the full wording.</p>
        </header>
        <ul className="pv-grid">
          {ITEMS.map((it, i) => (
            <li key={it.h} className="rise" style={{ ["--i" as string]: i }}>
              <details className="pv-card">
                <summary>
                  <span className="pv-ic" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{it.icon}</svg></span>
                  <b>{it.h}</b>
                  <span className="pv-short">{it.short}</span>
                  <span className="pv-more" aria-hidden="true">Full wording</span>
                </summary>
                <p>{it.full}</p>
              </details>
            </li>
          ))}
        </ul>
        <p className="muted">Questions, or to withdraw your story and delete your details: <a href={`mailto:${site.email.hello}?subject=Privacy`} className="post-more">{site.email.hello}</a></p>
      </div>
    </div>
  );
}
