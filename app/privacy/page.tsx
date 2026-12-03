import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy", description: "What we collect, why, and how to have it removed." };

const ITEMS: [string, React.ReactNode][] = [
  ["What we collect", "When you share a testimony we keep your story, the name you choose to show (or “Anonymous”), your city, and a phone number or email. When you post a prayer request we keep the request and, if you give them, a name, city and contact. When you subscribe we keep your email address."],
  ["Accounts", "If you join with Google, we keep your Google account ID and your Google name (only to suggest a display name), plus the name and city you choose. We do not keep your Google email or photo. When you tap “I prayed”, we record that a prayer was prayed for that request and when, but not who prayed."],
  ["Why", "We use your contact details only to check your story with you before it goes live, to follow up on prayer requests, and to send the Sunday email if you asked for it. We never show them on the site, never sell them, and never share them."],
  ["What is public", "Only what you approve: your story, the name you chose, and your city. The number of Amens and prayers is public; who said them is not."],
  ["On your device", "Drafts of your story are saved in your browser so you don’t lose them. We also remember which stories you said Amen to. We don’t use advertising trackers."],
  ["Removing your data", "Ask at any time and we will withdraw your story or prayer request and delete your contact details within two days. Every Sunday email has a one-tap unsubscribe link."],
];

export default function Privacy() {
  return (
    <div className="v3">
      <div className="page-in narrow">
        <header className="page-head rise">
          <h1>Your story, your say</h1>
          <p>What we keep, why we keep it, and how to have it removed.</p>
        </header>
        <div className="v3-card prose-card">
          {ITEMS.map(([h, t]) => (
            <section key={h}>
              <h2>{h}</h2>
              <p>{t}</p>
            </section>
          ))}
          <p>Questions? <Link href="/about#contact" className="post-more">Contact {site.name}</Link></p>
        </div>
      </div>
    </div>
  );
}
