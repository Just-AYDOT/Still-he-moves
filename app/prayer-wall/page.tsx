import type { Metadata } from "next";
import Link from "next/link";
import Fire from "@/components/v3/Fire";
import LiveWall from "@/components/v3/LiveWall";
import WallCard from "@/components/v3/WallCard";
import WallCompose from "@/components/v3/WallCompose";
import SideNav from "@/components/v3/SideNav";
import { ago } from "@/components/v3/bits";
import { isDemo, listPrayers, prayActivity } from "@/lib/db";
import EndCard from "@/components/v3/EndCard";

export const metadata: Metadata = {
  title: { absolute: "Prayer Wall: Ask for Prayer, Pray for Others | Still He Moves" },
  description: "Post a prayer request or pray for someone else today. Come back to tell us when God answers.",
  alternates: { canonical: "/prayer-wall" },
};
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

  return (
    <div className="v3">
      <div className="shell">
        <SideNav />
        <div className="feed-col">
          <section className="wall-hero" aria-labelledby="wall-title">
            <div className="wall-hero-top">
              <div>
                <h1 id="wall-title">Prayer wall</h1>
                <p className="sub">Every prayer lights a flame.</p>
              </div>
            </div>
            <LiveWall initial={activity} demo={demo} />
          </section>

          <WallCompose demo={demo} />

          <nav id="requests" className="tabs" aria-label="Filter requests" style={{ scrollMarginTop: 84 }}>
            {TABS.map((t) => (
              <Link key={t.key} href={t.key === "newest" ? "/prayer-wall#requests" : `/prayer-wall?tab=${t.key}#requests`} aria-current={tab === t.key ? "page" : undefined}>{t.label}</Link>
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
