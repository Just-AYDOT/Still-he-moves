import type { Metadata } from "next";
import { AltarMark } from "@/components/Mark";
import EmailLinkFinish from "@/components/v3/EmailLinkFinish";
import JoinShell from "@/components/v3/JoinShell";
import { joinQuotes } from "@/lib/joinQuotes";

export const metadata: Metadata = { title: "Signing you in", robots: { index: false } };
export const dynamic = "force-dynamic";

const safeNext = (n?: string) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/stories");

// Where the emailed sign-in link lands. The browser finishes the sign-in, then goes on like Google does.
export default async function EmailLinkPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  const { quotes, wall } = await joinQuotes();
  return (
    <JoinShell quotes={quotes} wall={wall}>
      <span className="join-mark" aria-hidden="true"><AltarMark size={26} /></span>
      <EmailLinkFinish next={next} />
    </JoinShell>
  );
}
