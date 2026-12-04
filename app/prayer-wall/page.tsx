import type { Metadata } from "next";
import Link from "next/link";
import Fire from "@/components/v3/Fire";
import WallCard from "@/components/v3/WallCard";
import WallCompose from "@/components/v3/WallCompose";
import SideNav from "@/components/v3/SideNav";
import { ago } from "@/components/v3/bits";
import { isDemo, listPrayers, prayActivity } from "@/lib/db";
import EndCard from "@/components/v3/EndCard";

export const metadata: Metadata = { title: "Prayer wall", description: "Post what you are trusting God for, and pray for others. Nobody prays alone here." };
export const revalidate = 60;

const TABS = [
  { key: "newest", label: "Newest" },
  { key: "needs", label: "Needs prayer" },
  { key: "answered", label: "Answered" },
] as const;

export default async function PrayerWallPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const wanted = (await searchParams).tab;
  const tab = TABS.find((t) => t.key === wanted)?.key ?? "newest";
  const [prayers, activity] = await Promise.all([listPrayers(80), prayActivity(3)]);
  const demo = isDemo();
  const max = Math.max(1, ...prayers.map((p) => p.pray_count));
  const shown =
    tab === "answered" ? prayers.filter((p) => p.status === "answered")
    : tab === "needs" ? prayers.filter((p) => p.status === "published").sort((a, b) => a.pray_count - b.pray_count)
    : prayers;
  const flames = 48;
  const lit = Math.min(flames, activity.today);

  return (
    <div className="v3">
      <div className="shell">
        <SideNav />
        <div className="feed-col">
          <section className="wall-hero" aria-labelledby="wall-title">
            <div className="wall-hero-top">
              <div>
                <h1 id="wall-title">Prayer wall</h1>
                <p className="sub">Post what you need. Every time someone prays, your flame grows and you get a note.</p>
              </div>
              <div className="live-card" aria-live="polite">
                <div className="live-head"><span className="live-dot" aria-hidden="true" /><b>Live</b> · prayers on the wall right now</div>
                {activity.recent.length === 0 && <p className="live-item">Nobody has prayed yet today. Be the first.</p>}
                {activity.recent.map((e, i) => (
                  <p key={i} className="live-item">
                    <Fire seed={i + 1} />
                    <span>Someone prayed for {e.prayer_name === "Someone" ? "a" : `${e.prayer_name}’s`} request</span>
                    <span className="t">{ago(e.at)}</span>
                  </p>
                ))}
              </div>
            </div>
            <div className="flame-field" aria-hidden="true">
              {Array.from({ length: flames }, (_, i) => <Fire key={i} seed={i} lit={i < lit} />)}
            </div>
            <p className="flame-note">{activity.today === 0 ? "Each flame lights when someone prays today." : `${activity.today} ${activity.today === 1 ? "prayer" : "prayers"} prayed today. Each flame is one of them.`}</p>
          </section>

          <WallCompose demo={demo} />

          <nav className="tabs" aria-label="Filter requests">
            {TABS.map((t) => (
              <Link key={t.key} href={t.key === "newest" ? "/prayer-wall" : `/prayer-wall?tab=${t.key}`} aria-current={tab === t.key ? "page" : undefined}>{t.label}</Link>
            ))}
          </nav>

          {shown.length === 0 && (tab === "answered"
            ? <EndCard title="No answered prayers yet" text="They show here when someone marks theirs answered." secondary={{ href: "/prayer-wall", label: "See open requests" }} />
            : <EndCard tone="night" title="The wall is quiet" text="Be the first to post a request. Our team reads it before it goes up." primary={{ href: "#post", label: "Post a prayer request" }} />)}
          {shown.map((p, i) => <WallCard key={p.id} prayer={p} max={max} demo={demo} i={i} />)}
        </div>

        <aside className="feed-rail">
          <section className="v3-card rail-card" aria-labelledby="safe">
            <h2 id="safe">How the wall stays safe</h2>
            <ul className="safe-list">
              <li>Every request is read before it appears.</li>
              <li>No phone numbers, addresses or money requests.</li>
              <li>Report anything that feels wrong. We act within a day.</li>
            </ul>
            <Link href="/how-we-check" className="post-more">How we check →</Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
