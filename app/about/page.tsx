import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: `Why ${site.name} exists, and who is behind it.` };

const TEAM = [
  { name: "Abu Emmanuel", role: "Co-Founder", initials: "AE" },
  { name: "Ayomide Adebayo", role: "Co-Founder", initials: "AA" },
];

export default async function About({ searchParams }: { searchParams: Promise<{ report?: string }> }) {
  const { report } = await searchParams;
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const wa = process.env.NEXT_PUBLIC_CONTACT_WHATSAPP?.replace(/[^0-9]/g, "");
  const subject = report ? `Report: ${report}` : "Hello";

  return (
    <div className="v3">
      <div className="page-in narrow">
        <header className="page-head rise">
          <h1>So the next home remembers</h1>
          <p>Every church has a testimony time, and every family has a story they still tell. Most of them are never written down. {site.name} is a place to keep them, first-hand and checked with care, so that what God did in one home can reach the next one.</p>
        </header>

        <section className="v3-card about-stone rise" style={{ ["--i" as string]: 1 }} aria-labelledby="stones">
          <div className="about-photo">
            <Image src="/photos/testimony.jpg" alt="A man smiling as he shares his testimony in church" fill sizes="(min-width: 900px) 420px, 100vw" style={{ objectFit: "cover" }} />
          </div>
          <div className="about-text">
            <h2 id="stones">Why we call them stones</h2>
            <p className="about-verse">“Thus far the Lord has helped us.” <span>1 Samuel 7:12</span></p>
            <p>After a victory, Samuel set up a stone and named it Ebenezer, the stone of help. It was there so the next generation would ask what it meant. Each testimony here is a stone like that: a marker that says God moved here, for these people, at this time.</p>
          </div>
        </section>

        <section className="about-grid" aria-labelledby="team">
          <div className="v3-card about-card">
            <h2 id="team">A small team in Lagos</h2>
            <ul className="team">
              {TEAM.map((t) => (
                <li key={t.name}>
                  <span className="av" aria-hidden="true">{t.initials}</span>
                  <span><b>{t.name}</b><span className="muted">{t.role}</span></span>
                </li>
              ))}
            </ul>
            <p className="muted">We read every testimony ourselves before it goes on the feed.</p>
          </div>
          <div className="v3-card about-card">
            <h2>What we will not do</h2>
            <ul className="about-list">
              <li>No followers, no comments, no influencers. The story is the point, not the teller.</li>
              <li>No adverts and no selling your details.</li>
              <li>No requests for money, ever.</li>
            </ul>
          </div>
        </section>

        <section id="contact" className="v3-card about-card contact" aria-labelledby="contact-h">
          <h2 id="contact-h">{report ? "Report a story" : "Write to us"}</h2>
          <p className="muted">{report ? "Tell us what is wrong with this story and we will look at it within two days." : "Questions, corrections, a story to withdraw, or a church that wants to partner with us."}</p>
          {email || wa ? (
            <div className="btn-row">
              {email && <a className="btn btn-primary btn-sm no-arrow" href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}>Email {email}</a>}
              {wa && <a className="wa-btn" href={`https://wa.me/${wa}?text=${encodeURIComponent(subject)}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>}
            </div>
          ) : (
            <p>Our email and WhatsApp details are coming soon. Until then, you can <Link href="/report" className="post-more">report a post here</Link>.</p>
          )}
        </section>
      </div>
    </div>
  );
}
