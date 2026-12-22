import Link from "next/link";
import SubscribeForm from "@/components/SubscribeForm";
import EndCard from "@/components/v3/EndCard";
import FeedPost from "@/components/v3/FeedPost";
import Glide from "@/components/v3/Glide";
import PrayRail from "@/components/v3/PrayRail";
import SideNav from "@/components/v3/SideNav";
import WallCard from "@/components/v3/WallCard";
import WelcomeCard from "@/components/v3/WelcomeCard";
import TodayCard from "@/components/v3/TodayCard";
import { getToday } from "@/lib/daily";
import { isDemo, listPrayers, listStories, prayActivity } from "@/lib/db";
import type { Metadata } from "next";
import { categoryHref, ld, organizationLd, websiteLd } from "@/lib/seo";
import { CATEGORIES } from "@/lib/site";

// Title and description come from the root layout's defaults.
export const metadata: Metadata = { alternates: { canonical: "/" } };

// v3 home: the feed itself, with a welcome card for visitors (Figma: Home signed out 149:1292).
export const revalidate = 120;

export default async function Home({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const tab = (await searchParams).tab === "answered" ? "answered" : "for-you";
  const [stories, prayers, activity, today] = await Promise.all([listStories({ limit: 20 }), listPrayers(40), prayActivity(3), getToday()]);
  const demo = isDemo();
  const answered = prayers.filter((p) => p.status === "answered");
  const weekAgo = Date.now() - 7 * 864e5;
  const names = [...new Set(stories.filter((s) => new Date(s.published_at ?? s.created_at).getTime() > weekAgo && s.author_name !== "Anonymous").map((s) => s.author_name.split(" ")[0]))];

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld([organizationLd, websiteLd]) }} />
      <div className="shell">
        <SideNav />
        <div className="feed-col">
          <TodayCard t={today} />
          <WelcomeCard today={activity.today} names={names} />
          <Glide className="tabs" label="Feed" watch={tab}>
            <Link href="/" scroll={false} aria-current={tab === "for-you" ? "page" : undefined}>For you</Link>
            <Link href="/?tab=answered" scroll={false} aria-current={tab === "answered" ? "page" : undefined}>Answered prayers</Link>
          </Glide>

          {tab === "for-you" &&
            (stories.length ? (
              stories.map((s, i) => <FeedPost key={s.id} story={s} demo={demo} i={i} />)
            ) : (
              <Empty text="No testimonies on the feed yet." />
            ))}
          {tab === "answered" &&
            (answered.length ? (
              answered.map((p, i) => <WallCard key={p.id} prayer={p} demo={demo} i={i} max={Math.max(1, ...answered.map((a) => a.pray_count))} />)
            ) : (
              <Empty text="No answered prayers yet. They show here when someone marks theirs answered." />
            ))}

          {(tab === "for-you" ? stories.length : answered.length) > 0 && (
            <EndCard
              tone="night"
              title="You’re all caught up"
              waiting={prayers.filter((p) => p.status === "published").map((p) => p.name)}
              primary={{ href: "/prayer-wall", label: "Pray for them" }}
              secondary={{ href: "/share", label: "Share what God did" }}
            />
          )}
        </div>
        <aside className="feed-rail">
          <PrayRail prayers={prayers} demo={demo} />
          <section className="v3-card rail-card" aria-labelledby="browse">
            <h2 id="browse">Browse by what God did</h2>
            <div className="cat-chips">
              {CATEGORIES.map((c) => <Link key={c} href={categoryHref(c)}>{c}</Link>)}
            </div>
            <Link href="/stories" className="post-more">Search all testimonies →</Link>
          </section>
          <section className="v3-card rail-card" aria-labelledby="sunday">
            <h2 id="sunday">One testimony every Sunday</h2>
            <SubscribeForm />
          </section>
        </aside>
      </div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <EndCard title="Nothing here yet" text={text} primary={{ href: "/share", label: "Share what God did" }} />
  );
}
