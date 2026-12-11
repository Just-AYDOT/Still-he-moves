import type { Metadata } from "next";
import BrandMark from "@/components/BrandMark";
import { redirect } from "next/navigation";
import JoinCard from "@/components/v3/JoinCard";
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
  const me = await currentMember();
  if (me) redirect(me.hasProfile ? next : `/join/profile?next=${encodeURIComponent(next)}`);
  const { quotes, wall } = await joinQuotes();

  return (
    <JoinShell quotes={quotes} wall={wall}>
      <span className="logo-mark join-mark" aria-hidden="true"><BrandMark /></span>
      <JoinCard next={next} initialMode={sp.mode === "signin" ? "signin" : "join"} enabled={authEnabled()} siteName={site.name} />
    </JoinShell>
  );
}
