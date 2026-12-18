import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categoryHref, ld, organizationLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { FULL_FLAME } from "@/components/Mark";
import EmailButton from "@/components/v3/EmailButton";

export const metadata: Metadata = {
  title: { absolute: "About Still He Moves | Real Christian Stories from All Over the World" },
  description: "Still He Moves is a community for real Christian testimonies and prayer, started in Lagos. Every story is read by a person. Free to read and share.",
  alternates: { canonical: "/about" },
};

const TEAM = [
  { name: "Abu Emmanuel", role: "Co-Founder", initials: "AE" },
  { name: "Ayomide Adebayo", role: "Co-Founder", initials: "AA" },
];
const NOT: { label: string; icon: React.ReactNode }[] = [
  { label: "Followers or influencers", icon: <><circle cx="10" cy="7" r="3" /><path d="M4 17c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5" /></> },
  { label: "Comment wars", icon: <path d="M4 5h12v8H9l-4 3v-3H4z" /> },
  { label: "Adverts", icon: <><rect x="3" y="5" width="14" height="10" rx="1.5" /><path d="M7 12l1.5-4L10 12M7.5 10.7h2M12.5 8v4h1a2 2 0 000-4z" /></> },
  { label: "Paying to read or share", icon: <><rect x="3" y="5.5" width="14" height="9" rx="1.5" /><circle cx="10" cy="10" r="2" /></> },
];
// Stone paths are the ones in our altar mark (components/Mark.tsx), so the About page cairn matches the logo.
const CAIRN = [
  { label: "Deliverance", cls: "s1", ty: 184, d: "M14 200C4 200 2 189 8 181C20 166 58 158 101 158C143 158 181 166 193 180C199 188 196 200 186 200Z" },
  { label: "Provision", cls: "s2", ty: 142, d: "M36 154C26 154 24 145 30 139C42 127 68 120 98 120C128 120 154 126 166 137C172 143 170 154 160 154Z" },
  { label: "Healing", cls: "s3", ty: 107, d: "M66 116C57 116 55 108 61 102C71 94 85 90 101 90C117 90 130 94 139 102C145 108 143 116 134 116Z" },
];

// Vision, mission and pillars (draft agreed with the founders, Dec 2026).
const PILLARS = [
  { t: "Every testimony is proof", d: "First-hand, told plainly, and read by a person before it goes up." },
  { t: "God is the hero", d: "No followers, no influencers. Each story points to Him, not to the storyteller." },
  { t: "Ordinary lives, everywhere", d: "Small miracles and big ones, from every nation, in any language." },
  { t: "Kept for the next generation", d: "Each story is a stone of remembrance, kept so the next home can find it." },
  { t: "Carried in prayer", d: "We pray with you while you wait, and celebrate with you when He answers." },
];

// Keep every answer true to how the team actually works.
const FAQ: { q: string; a: React.ReactNode; text: string }[] = [
  {
    q: "Are these testimonies real?",
    a: <>Every story is written by the person who lived it, and someone on our team reads it before it appears. <Link href="/how-we-check">See how we check</Link>.</>,
    text: "Every story is written by the person who lived it, and someone on our team reads it before it appears. See how we check.",
  },
  { q: "Can I share mine without my name?", a: "Yes. Share under your name, a short form of it, or as Anonymous.", text: "Yes. Share under your name, a short form of it, or as Anonymous." },
  { q: "Who sees my phone number or email?", a: "Only our team, and only to check your story with you. It is never shown on Still He Moves.", text: "Only our team, and only to check your story with you. It is never shown on Still He Moves." },
  { q: "Can I write in my own language?", a: "Yes. Write in English, Yorùbá, Igbo, Hausa, Pidgin or any other language.", text: "Yes. Write in English, Yorùbá, Igbo, Hausa, Pidgin or any other language." },
  { q: "Who sees my prayer request?", a: "Someone on our team reads it first. Then it goes on the prayer wall so others can pray for you.", text: "Someone on our team reads it first. Then it goes on the prayer wall so others can pray for you." },
  { q: "Does it cost anything?", a: "No. Reading, sharing and praying are free. If you would like to help keep it running, you can give, but you never have to.", text: "No. Reading, sharing and praying are free. If you would like to help keep it running, you can give, but you never have to." },
  { q: "Can I take my story down?", a: <>Yes, any time. <a href="#contact">Write to us</a> and we will remove it.</>, text: "Yes, any time. Write to us and we will remove it." },
];

export default async function About({ searchParams }: { searchParams: Promise<{ report?: string }> }) {
  const { report } = await searchParams;
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || site.email.hello;
  const wa = process.env.NEXT_PUBLIC_CONTACT_WHATSAPP?.replace(/[^0-9]/g, "");
  const subject = report ? `Report: ${report}` : "Hello";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: `About ${site.name}`,
      url: `${site.url}/about`,
      inLanguage: "en",
      about: { ...organizationLd, "@context": undefined },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.text } })),
    },
  ];

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(jsonLd) }} />
      <div className="page-in ab-page">
        <header className="ab-hero rise">
          <Image src="/photos/testimony.jpg" alt="A man smiling as he shares his testimony in church" fill priority sizes="(min-width: 1180px) 1120px, 100vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
          <div className="ab-hero-text">
            <h1>So the next home remembers</h1>
            <p>Testimonies, kept and checked, so what God did reaches the next home.</p>
          </div>
        </header>

        <p className="ab-intro rise">
          {site.name} is a community where Christians share real testimonies and pray for one another. It started in Lagos. We collect first-hand stories of healing, provision, deliverance and salvation from all over the world, and every one is read by a person before it goes up.
        </p>

        <section className="ab-believe rise" aria-labelledby="believe">
          <p className="ab-eyebrow" id="believe">What we believe</p>
          <blockquote>He moved then, and He still moves now.</blockquote>
          <p className="ab-believe-sub">The God of the Bible is still at work today, in ordinary lives, and every testimony is proof.</p>
          <dl className="ab-vm">
            <div><dt>Our vision</dt><dd>A world where no one has to wonder whether God still moves.</dd></div>
            <div><dt>Our mission</dt><dd>We gather, check and keep testimonies of what God is doing today, so anyone who needs hope can find it.</dd></div>
          </dl>
        </section>

        <section className="ab-pillars rise" aria-labelledby="pillars">
          <h2 id="pillars">What we stand on</h2>
          <ol>
            {PILLARS.map((p, i) => (
              <li key={p.t}>
                <span className="ab-pn" aria-hidden="true">
                  <svg viewBox="54 88 92 30"><path d="M66 116C57 116 55 108 61 102C71 94 85 90 101 90C117 90 130 94 139 102C145 108 143 116 134 116Z" /></svg>
                  <span>{i + 1}</span>
                </span>
                <b>{p.t}</b>
                <span>{p.d}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="ab-stones rise" aria-labelledby="stones">
          <nav className="ab-cairn" aria-label="Testimonies by kind">
            {/* The altar from our mark: three stones, flat bottoms, stacked, with the flame on top. */}
            <svg viewBox="0 10 200 192" role="presentation">
              <g className="ab-fl"><path d={FULL_FLAME} /></g>
              {CAIRN.map((c) => (
                <Link key={c.label} href={categoryHref(c.label)} className={`ab-st ${c.cls}`} aria-label={`${c.label} testimonies`}>
                  <path d={c.d} />
                  <text x="100" y={c.ty} textAnchor="middle">{c.label}</text>
                </Link>
              ))}
            </svg>
          </nav>
          <div className="ab-stones-text">
            <p className="ab-eyebrow" id="stones">Why we call them stones</p>
            <blockquote>“Thus far the Lord has helped us.”</blockquote>
            <p className="muted">1 Samuel 7:12. Samuel set up a stone so the next generation would ask what it meant. Each testimony here is one.</p>
          </div>
        </section>

        <div className="ab-row ab-why">
          <section className="v3-card rise" aria-labelledby="why">
            <h2 id="why">Why testimony matters</h2>
            <p>
              Revelation 12:11 says believers overcame “by the word of their testimony.” We built this place because many people have seen God move and never had anywhere to say so.
              A story that stays in one house helps one house. A story kept here can reach someone who is praying tonight and needs to know God still answers.
            </p>
          </section>
          <section className="v3-card rise" aria-labelledby="read">
            <h2 id="read">What you can read here</h2>
            <p>
              Testimonies of <Link href={categoryHref("Healing")}>healing</Link>, <Link href={categoryHref("Provision")}>provision</Link>, <Link href={categoryHref("Marriage")}>marriage</Link>, <Link href={categoryHref("Deliverance")}>deliverance</Link> and <Link href={categoryHref("Salvation")}>salvation</Link>, plus a <Link href="/prayer-wall">prayer wall</Link> where you can ask for prayer and tell us when it is answered.
            </p>
            <p className="ab-links">
              <Link href="/stories" className="btn btn-primary btn-sm no-arrow">Browse all testimonies</Link>
              <Link href="/how-we-check" className="link-plain">Read how we check</Link>
            </p>
          </section>
        </div>

        <div className="ab-row">
        <section className="ab-team rise" aria-labelledby="team">
          <h2 id="team">Two people read every story</h2>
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

        <section className="ab-faq rise" aria-labelledby="faq">
          <div className="ab-faq-head">
            <h2 id="faq">Questions people ask</h2>
            <p>Can’t find yours? <a href="#contact">Write to us</a>.</p>
          </div>
          <div className="ab-faq-list">
            {FAQ.map((f, i) => (
              /* name="faq" makes it an exclusive accordion: opening one closes the last. */
              <details key={f.q} name="faq" className="faq-item" open={i === 0}>
                <summary>
                  <span className="faq-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="faq-q">{f.q}</span>
                  <span className="faq-ic" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M8 3v10M3 8h10" /></svg></span>
                </summary>
                <div className="faq-a"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="ab-contact rise" aria-labelledby="contact-h">
          <h2 id="contact-h">{report ? "Report a story" : "Write to us"}</h2>
          <p>{report ? "Tell us what is wrong and we will look within two days." : "Questions, corrections, a story to withdraw, or a church that wants to partner."}</p>
          <div className="ab-contact-actions">
            {email && <EmailButton email={email} subject={subject} />}
            {wa && <a className="w-btn w-btn-outline press" href={`https://wa.me/${wa}?text=${encodeURIComponent(subject)}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>}
            {!email && !wa && <Link href="/report" className="w-btn w-btn-primary press">Report a post</Link>}
          </div>
          <p className="ab-soon">{email}{" · "}Questions about a testimony you sent: <a href={`mailto:${site.email.stories}`}>{site.email.stories}</a></p>
        </section>
      </div>
    </div>
  );
}
