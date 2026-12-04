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

export default async function JoinPage({ searchParams }: { searchParams: Promise<{ next?: string; mode?: string }> }) {
  const sp = await searchParams;
  const next = safeNext(sp.next);
  const signin = sp.mode === "signin";
  const q = (mode?: string) => { const p = new URLSearchParams(); if (mode) p.set("mode", mode); if (sp.next) p.set("next", next); const s = p.toString(); return s ? `/join?${s}` : "/join"; };
  const me = await currentMember();
  if (me) redirect(me.hasProfile ? next : `/join/profile?next=${encodeURIComponent(next)}`);
  const { quotes, wall } = await joinQuotes();

  return (
    <JoinShell quotes={quotes} wall={wall}>
      <span className="logo-mark join-mark" aria-hidden="true">{site.name[0]}</span>
      <nav className="join-tabs" aria-label="Join or sign in">
        <Link href={q()} aria-current={!signin ? "page" : undefined} replace scroll={false}>Join</Link>
        <Link href={q("signin")} aria-current={signin ? "page" : undefined} replace scroll={false}>Sign in</Link>
      </nav>
      {signin ? (
        <>
          <h1>Welcome back</h1>
          <p className="muted">Sign in with the Google account you joined with.</p>
        </>
      ) : (
        <>
          <h1>Join {site.name}</h1>
          <p className="muted">Free. Takes about a minute. You need an account to share a testimony or ask for prayer.</p>
          <ol className="join-steps" aria-label="How joining works">
            <li><span>1</span>Choose your Google account</li>
            <li><span>2</span>Pick how your name shows</li>
            <li><span>3</span>Start reading and praying</li>
          </ol>
        </>
      )}
      {authEnabled() ? (
        <GoogleButton next={next} label={signin ? "Sign in with Google" : "Sign up with Google"} />
      ) : (
        <p className="v3-card" style={{ padding: 18 }}>Accounts are coming soon. You can still read, pray and share.</p>
      )}
      <p className="body-s muted join-switch">
        {signin ? <>New here? <Link href={q()} replace scroll={false} className="link-plain">Join for free</Link></> : <>Already a member? <Link href={q("signin")} replace scroll={false} className="link-plain">Sign in</Link></>}
      </p>
      <ul className="safe-list">
        <li>We never post for you</li>
        <li>No email or photo shown</li>
        <li>Stay anonymous on any post</li>
      </ul>
      <p className="body-s muted">By joining you agree to our <Link href="/privacy" className="link-plain">privacy notice</Link>.</p>
    </JoinShell>
  );
}
