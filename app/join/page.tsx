import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Fire from "@/components/v3/Fire";
import GoogleButton from "@/components/v3/GoogleButton";
import { authEnabled, currentMember } from "@/lib/auth";
import { isDemo, listStories } from "@/lib/db";

export const metadata: Metadata = { title: "Join or sign in", robots: { index: false } };
export const dynamic = "force-dynamic";

const safeNext = (n?: string) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/stories");

export default async function JoinPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  const me = await currentMember();
  if (me) redirect(me.hasProfile ? next : `/join/profile?next=${encodeURIComponent(next)}`);
  const [story] = await listStories({ limit: 1 });
  const demo = isDemo();

  return (
    <div className="join">
      <section className="join-panel" aria-label="A testimony from the community">
        <p className="join-kicker">People are telling what God did, today.</p>
        {story && (
          <figure className="join-quote">
            <blockquote>“{story.pull_quote || story.title}”</blockquote>
            <figcaption>
              <span className="hand">— {story.author_name}</span>
              <span>{[story.city, story.category].filter(Boolean).join(" · ")}{(demo || story.sample) && " · Sample"}</span>
            </figcaption>
          </figure>
        )}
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
