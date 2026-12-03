import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ProfileForm from "@/components/v3/ProfileForm";
import { currentMember, suggestName } from "@/lib/auth";

export const metadata: Metadata = { title: "Your name and city", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function JoinProfile({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const n = (await searchParams).next;
  const next = n && n.startsWith("/") && !n.startsWith("//") ? n : "";
  const me = await currentMember();
  if (!me) redirect("/join");
  return (
    <div className="v3">
      <div className="wrap" style={{ maxWidth: 560, paddingBlock: "40px 80px", display: "grid", gap: 20 }}>
        <p className="muted body-s">Step 2 of 2</p>
        <h1 className="t-title">How should people see you?</h1>
        <p className="muted">This is the name on your posts. You can still post any testimony or request as Anonymous.</p>
        <ProfileForm name={me.name || suggestName(me.googleName)} city={me.city} next={next || (me.hasProfile ? "/profile" : "/welcome")} />
      </div>
    </div>
  );
}
