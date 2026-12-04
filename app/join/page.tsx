import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Fire from "@/components/v3/Fire";
import GoogleButton from "@/components/v3/GoogleButton";
import JoinQuotes, { type JoinQuote } from "@/components/v3/JoinQuotes";
import JoinWall from "@/components/v3/JoinWall";
import { site } from "@/lib/site";
import { authEnabled, currentMember } from "@/lib/auth";
import { isDemo, listStories } from "@/lib/db";
import { demoStories } from "@/lib/demo";
import type { Story } from "@/lib/types";

export const metadata: Metadata = { title: "Join or sign in", robots: { index: false } };
export const dynamic = "force-dynamic";

// A story is worth showing on the join screen when it reads like a real testimony, not a test entry.
const showable = (s: Story) => s.title.trim().length >= 18 && !/\btest\b|reject/i.test(`${s.title} ${s.pull_quote ?? ""}`);
const toQuote = (s: Story, sample: boolean): JoinQuote => ({
  quote: s.pull_quote || s.title,
  name: s.author_name,
  meta: [s.city, s.category].filter(Boolean).join(" · "),
  sample,
});

const safeNext = (n?: string) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/stories");

export default async function JoinPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  const me = await currentMember();
  if (me) redirect(me.hasProfile ? next : `/join/profile?next=${encodeURIComponent(next)}`);
  const demo = isDemo();
  const real = (await listStories({ limit: 30 })).filter(showable).slice(0, 4).map((st) => toQuote(st, demo || !!st.sample));
  // Until there are enough real testimonies, fill the panel with the design's sample stories, labelled Sample.
  const quotes = real.length >= 3 ? real : [...real, ...demoStories.filter((d) => d.status === "published").map((d) => toQuote(d, true))].slice(0, 4);

  // The desktop backdrop wants a few more cards than the carousel.
  const wall = [...quotes, ...demoStories.filter((d) => d.status === "published").map((d) => toQuote(d, true))]
    .filter((q, i, all) => all.findIndex((o) => o.quote === q.quote) === i).slice(0, 8);

  return (
    <div className="join">
      <JoinWall quotes={wall} />
      <Link href="/" className="join-logo join-logo-top" aria-label={`${site.name}, home`}>
        <span className="logo-mark" aria-hidden="true">{site.name[0]}</span>
        <span>{site.name}</span>
      </Link>
      <section className="join-panel" aria-label="A testimony from the community">
        <Link href="/" className="join-logo" aria-label={`${site.name}, home`}>
          <span className="logo-mark" aria-hidden="true">{site.name[0]}</span>
          <span>{site.name}</span>
        </Link>
        <p className="join-kicker">People are telling what God did, today.</p>
        <JoinQuotes quotes={quotes} />
        <div className="flame-field join-flames" aria-hidden="true">
          {Array.from({ length: 36 }, (_, i) => <Fire key={i} seed={i} lit={(i * 7) % 5 !== 0} />)}
        </div>
        <p className="flame-note">Each flame is a prayer someone prayed.</p>
      </section>

      <section className="join-form">
        <span className="logo-mark join-mark" aria-hidden="true">{site.name[0]}</span>
        <h1>Join or sign in</h1>
        <p className="muted">Reading and praying are free. Posting needs an account.</p>
        {authEnabled() ? (
          <GoogleButton next={next} />
        ) : (
          <p className="v3-card" style={{ padding: 18 }}>Sign-in is coming soon. You can still read, pray and share.</p>
        )}
        <ul className="safe-list">
          <li>We never post for you</li>
          <li>No email or photo shown</li>
          <li>Stay anonymous on any post</li>
        </ul>
        <p className="body-s muted">By joining you agree to our <Link href="/privacy" className="link-plain">privacy notice</Link>.</p>
      </section>
    </div>
  );
}
