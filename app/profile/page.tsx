import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/v3/SignOutButton";
import { initials } from "@/components/v3/bits";
import { currentMember } from "@/lib/auth";
import { answeredShareHref, myPrayers, myStories } from "@/lib/db";
import Journey from "@/components/v3/Journey";
import PrayerOwnerTools from "@/components/v3/PrayerOwnerTools";
import EndCard from "@/components/v3/EndCard";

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
          <EndCard title="No testimonies yet" text="Share one and follow it here from “Sent in” to “On the feed”." primary={{ href: "/share", label: "Share your testimony" }} />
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
          <EndCard art="flames" tone="night" title="No prayer requests yet" text="Post one and people will pray with you. Each prayer shows in your notifications." primary={{ href: "/prayer-wall#post", label: "Post a prayer request" }} />
        ) : prayers.map((p) => (
          <article key={p.id} id={`p-${p.id}`} className={`v3-card req ${p.status === "answered" ? "answered" : ""}`} style={{ scrollMarginTop: 84 }}>
            <p className="body-s muted">{p.status === "pending" ? "Waiting for review" : p.status === "answered" ? "Answered" : p.status === "hidden" ? "Hidden by our team" : "On the wall"}</p>
            <p className="req-body">{p.body}</p>
            <Journey prayer={p} own />
            <p className="pray-count">{p.pray_count} prayed</p>
            <PrayerOwnerTools id={p.id} status={p.status} storySlug={p.story_slug ?? null} shareHref={answeredShareHref(p.id)} />
          </article>
        )))}

        <div style={{ paddingTop: 16 }}><SignOutButton /></div>
      </div>
    </div>
  );
}
