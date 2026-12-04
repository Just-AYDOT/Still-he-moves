import type { Metadata } from "next";
import { redirect } from "next/navigation";
import JoinShell from "@/components/v3/JoinShell";
import ProfileForm from "@/components/v3/ProfileForm";
import { currentMember } from "@/lib/auth";
import { joinQuotes } from "@/lib/joinQuotes";

export const metadata: Metadata = { title: "How should people see you?", robots: { index: false } };
export const dynamic = "force-dynamic";

// Step 2 of joining (Figma "Join · profile" 142:1280). First-timers then land on the feed with the welcome card.
export default async function JoinProfile({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const n = (await searchParams).next;
  const next = n && n.startsWith("/") && !n.startsWith("//") && n !== "/stories" ? n : "";
  const me = await currentMember();
  if (!me) redirect("/join");
  const { quotes, wall } = await joinQuotes();
  // Prefill from what they saved before, else from their Google name.
  const full = me.name && me.name !== "Anonymous" ? me.name : me.googleName;
  return (
    <JoinShell quotes={quotes} wall={wall}>
      <h1>How should people see you?</h1>
      <p className="muted">You can change this on any post.</p>
      <ProfileForm full={full} city={me.city} current={me.name} next={next || (me.hasProfile ? "/profile" : "/stories?welcome=1")} />
    </JoinShell>
  );
}
