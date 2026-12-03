import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/v3/SignOutButton";
import { initials } from "@/components/v3/bits";
import { currentMember } from "@/lib/auth";
import { myPrayers, myStories } from "@/lib/db";

export const metadata: Metadata = { title: "Your profile", robots: { index: false } };
export const dynamic = "force-dynamic";

const STEPS = ["Sent in", "Read by a person", "Checked with you", "On the feed"];
const stepOf = (status: string) => (status === "published" ? 4 : status === "pending" ? 1 : 0);

export default async function Profile({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const me = await currentMember();
  if (!me) redirect("/join?next=/profile");
  if (!me.hasProfile) redirect("/join/profile?next=/profile");
  const tab = (await searchParams).tab === "prayers" ? "prayers" : "testimonies";
  const [stories, prayers] = await Promise.all([myStories(me.uid), myPrayers(me.uid)]);
  const joined = new Date(me.joined).toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  return (
    <div className="v3">
      <div className="wrap" style={{ maxWidth: 720, paddingBlock: "32px 80px", display: "grid", gap: 16 }}>
        <section className="v3-card" style={{ padding: 24, display: "grid", gap: 14 }}>
          <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
            <span className="av" style={{ width: 72, height: 72, fontSize: 26 }} aria-hidden="true">{initials(me.name)}</span>
            <div style={{ flex: 1, minWidth: 180 }}>
              <h1 className="t-title" style={{ fontSize: 34 }}>{me.name}</h1>
              <p className="muted body-s">{[me.city, `Joined ${joined}`].filter(Boolean).join(" · ")}</p>
            </div>
            <Link href="/join/profile?next=/profile" className="ghost-btn press">Edit profile</Link>
          </div>
          <p className="body-s"><b>{stories.length}</b> <span className="muted">{stories.length === 1 ? "testimony" : "testimonies"}</span>   <b>{prayers.length}</b> <span className="muted">prayer {prayers.length === 1 ? "request" : "requests"}</span></p>
        </section>

        <nav className="tabs" aria-label="Your posts">
          <Link href="/profile" aria-current={tab === "testimonies" ? "page" : undefined}>Testimonies</Link>
          <Link href="/profile?tab=prayers" aria-current={tab === "prayers" ? "page" : undefined}>Prayer requests</Link>
        </nav>

        {tab === "testimonies" && (stories.length === 0 ? (
          <div className="v3-card" style={{ padding: 24, display: "grid", gap: 10 }}>
            <p className="h-s">No testimonies yet</p>
            <p className="muted">When you share one, you can follow it here from “Sent in” to “On the feed”.</p>
            <div><Link href="/share" className="btn btn-primary btn-sm no-arrow">Share your testimony</Link></div>
          </div>
        ) : stories.map((s) => (
          <article key={s.id} className="v3-card" style={{ padding: 20, display: "grid", gap: 14 }}>
            <p className="body-s muted">{s.status === "published" ? "Live" : s.status === "pending" ? "In review" : s.status === "withdrawn" ? "Withdrawn" : "Not published"} · {new Date(s.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</p>
            {s.status === "published" ? <Link href={`/stories/${s.slug}`} className="post-title">{s.title}</Link> : <p className="post-title">{s.title}</p>}
            {(s.status === "pending" || s.status === "published") && (
              <ol className="pipeline" aria-label="Where your testimony is">
                {STEPS.map((st, i) => <li key={st} className={i < stepOf(s.status) ? "done" : i === stepOf(s.status) ? "now" : ""}>{st}</li>)}
              </ol>
            )}
            {s.status === "published" && <p className="body-s muted">{s.amen_count} {s.amen_count === 1 ? "Amen" : "Amens"}</p>}
          </article>
        )))}

        {tab === "prayers" && (prayers.length === 0 ? (
          <div className="v3-card" style={{ padding: 24, display: "grid", gap: 10 }}>
            <p className="h-s">No prayer requests yet</p>
            <p className="muted">Post one and people will pray with you. You will see each prayer in your notifications.</p>
            <div><Link href="/prayer-wall#post" className="btn btn-primary btn-sm no-arrow">Post a prayer request</Link></div>
          </div>
        ) : prayers.map((p) => (
          <article key={p.id} className="v3-card req">
            <p className="body-s muted">{p.status === "pending" ? "Waiting for review" : p.status === "answered" ? "Answered" : p.status === "hidden" ? "Hidden by our team" : "On the wall"}</p>
            <p className="req-body">{p.body}</p>
            <p className="pray-count">{p.pray_count} prayed</p>
          </article>
        )))}

        <div style={{ paddingTop: 16 }}><SignOutButton /></div>
      </div>
    </div>
  );
}
