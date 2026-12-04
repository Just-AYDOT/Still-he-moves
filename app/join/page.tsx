import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Fire from "@/components/v3/Fire";
import GoogleButton from "@/components/v3/GoogleButton";
import JoinQuotes, { type JoinQuote } from "@/components/v3/JoinQuotes";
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

  return (
    <div className="join">
      <section className="join-panel" aria-label="A testimony from the community">
        <p className="join-kicker">People are telling what God did, today.</p>
        <JoinQuotes quotes={quotes} />
        <div className="flame-field join-flames" aria-hidden="true">
          {Array.from({ length: 36 }, (_, i) => <Fire key={i} seed={i} lit={(i * 7) % 5 !== 0} />)}
        </div>
        <p className="flame-note">Each flame is a prayer someone prayed.</p>
      </section>

      <section className="join-form">
        <h1>Join or sign in</h1>
        <p className="muted">You can read and pray without an account. You need one to post a testimony or a prayer request, so a real person stands behind every post.</p>
        {authEnabled() ? (
          <GoogleButton next={next} />
        ) : (
          <p className="v3-card" style={{ padding: 18 }}>Sign-in is being switched on. Until then you can still read, pray and send your testimony as before.</p>
        )}
        <ul className="safe-list">
          <li>We only use Google to know you are a real person. We never post anything for you.</li>
          <li>We keep your Google name to suggest a display name. No email or photo is shown.</li>
          <li>You choose the name people see, and you can stay anonymous on any post.</li>
        </ul>
        <p className="body-s muted">By joining you agree to our <Link href="/privacy" className="link-plain">privacy notice</Link>.</p>
      </section>
    </div>
  );
}
