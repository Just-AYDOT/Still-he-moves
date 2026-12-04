import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: `Why ${site.name} exists, and who is behind it.` };

const TEAM = [
  { name: "Abu Emmanuel", role: "Co-Founder", initials: "AE" },
  { name: "Ayomide Adebayo", role: "Co-Founder", initials: "AA" },
];
const NOT: { label: string; icon: React.ReactNode }[] = [
  { label: "Followers or influencers", icon: <><circle cx="10" cy="7" r="3" /><path d="M4 17c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5" /></> },
  { label: "Comment wars", icon: <path d="M4 5h12v8H9l-4 3v-3H4z" /> },
  { label: "Adverts", icon: <><rect x="3" y="5" width="14" height="10" rx="1.5" /><path d="M7 12l1.5-4L10 12M7.5 10.7h2M12.5 8v4h1a2 2 0 000-4z" /></> },
  { label: "Asking for money", icon: <><rect x="3" y="5.5" width="14" height="9" rx="1.5" /><circle cx="10" cy="10" r="2" /></> },
];
const STONES = ["Healing", "Provision", "Deliverance"];

export default async function About({ searchParams }: { searchParams: Promise<{ report?: string }> }) {
  const { report } = await searchParams;
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const wa = process.env.NEXT_PUBLIC_CONTACT_WHATSAPP?.replace(/[^0-9]/g, "");
  const subject = report ? `Report: ${report}` : "Hello";

  return (
    <div className="v3">
      <div className="page-in ab-page">
        <header className="ab-hero rise">
          <Image src="/photos/testimony.jpg" alt="A man smiling as he shares his testimony in church" fill priority sizes="(min-width: 1180px) 1120px, 100vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
          <div className="ab-hero-text">
            <h1>So the next home remembers</h1>
            <p>Testimonies, kept and checked, so what God did reaches the next home.</p>
          </div>
        </header>

        <section className="ab-stones rise" aria-labelledby="stones">
          <div className="ab-cairn" aria-hidden="true">
            {STONES.map((s, i) => <span key={s} className={`ab-stone s${i}`}>{s}</span>)}
          </div>
          <div className="ab-stones-text">
            <p className="ab-eyebrow" id="stones">Why we call them stones</p>
            <blockquote>“Thus far the Lord has helped us.”</blockquote>
            <p className="muted">1 Samuel 7:12. Samuel set up a stone so the next generation would ask what it meant. Each testimony here is one.</p>
          </div>
        </section>

        <div className="ab-row">
        <section className="ab-team rise" aria-labelledby="team">
          <h2 id="team">Two people in Lagos read every story</h2>
          <ul>
            {TEAM.map((t) => (
              <li key={t.name} className="v3-card">
                <span className="ab-av" aria-hidden="true">{t.initials}</span>
                <b>{t.name}</b>
                <span className="muted">{t.role}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="v3-card promise-never rise" aria-labelledby="not">
          <h2 id="not">You won’t find here</h2>
          <ul className="never-grid ab-not">
            {NOT.map((n) => (
              <li key={n.label}>
                <span className="never-ic" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{n.icon}<path d="M3 3l14 14" className="slash" /></svg>
                </span>
                {n.label}
              </li>
            ))}
          </ul>
        </section>
        </div>

        <section id="contact" className="ab-contact rise" aria-labelledby="contact-h">
          <h2 id="contact-h">{report ? "Report a story" : "Write to us"}</h2>
          <p>{report ? "Tell us what is wrong and we will look within two days." : "Questions, corrections, a story to withdraw, or a church that wants to partner."}</p>
          <div className="ab-contact-actions">
            {email && <a className="w-btn w-btn-light press" href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}>Email us</a>}
            {wa && <a className="w-btn w-btn-ghost press" href={`https://wa.me/${wa}?text=${encodeURIComponent(subject)}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>}
            {!email && !wa && <Link href="/report" className="w-btn w-btn-light press">Report a post</Link>}
          </div>
          {!email && !wa && <p className="ab-soon">Email and WhatsApp coming soon.</p>}
        </section>
      </div>
    </div>
  );
}
