import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import GoogleButton from "@/components/v3/GoogleButton";
import JoinShell from "@/components/v3/JoinShell";
import { authEnabled, currentMember } from "@/lib/auth";
import { joinQuotes } from "@/lib/joinQuotes";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Join or sign in", robots: { index: false } };
export const dynamic = "force-dynamic";

const safeNext = (n?: string) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/stories");

export default async function JoinPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  const me = await currentMember();
  if (me) redirect(me.hasProfile ? next : `/join/profile?next=${encodeURIComponent(next)}`);
  const { quotes, wall } = await joinQuotes();

  return (
    <JoinShell quotes={quotes} wall={wall}>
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
    </JoinShell>
  );
}
