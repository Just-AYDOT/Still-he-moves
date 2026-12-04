import type { Metadata } from "next";
import Link from "next/link";
import EndCard from "@/components/v3/EndCard";
import FeedPost from "@/components/v3/FeedPost";
import FirstVisit from "@/components/v3/FirstVisit";
import KindMenu from "@/components/v3/KindMenu";
import PrayRail from "@/components/v3/PrayRail";
import SideNav from "@/components/v3/SideNav";
import { categoryCounts, isDemo, listPrayers, listStories } from "@/lib/db";
import { CATEGORIES } from "@/lib/site";

export const metadata: Metadata = { title: "Stories", description: "Read first-hand testimonies of healing, provision, marriage, deliverance and salvation." };
export const revalidate = 120;

export default async function StoriesPage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string; welcome?: string }> }) {
  const sp = await searchParams;
  const category = CATEGORIES.find((c) => c === sp.category);
  const q = (sp.q ?? "").slice(0, 80);
  const [stories, counts, prayers] = await Promise.all([listStories({ category, q }), categoryCounts(), listPrayers(20)]);
  const demo = isDemo();
  const link = (c?: string) => {
    const p = new URLSearchParams();
    if (c) p.set("category", c);
    if (q) p.set("q", q);
    const s = p.toString();
    return s ? `/stories?${s}` : "/stories";
  };

  return (
    <div className="v3">
      {sp.welcome === "1" && <FirstVisit />}
      <div className="shell">
        <SideNav />
        <div className="feed-col">
          <div className="feed-head">
            <h1>Testimonies</h1>
            <form role="search" action="/stories" className="feed-search">
              {category && <input type="hidden" name="category" value={category} />}
              <label htmlFor="q" className="sr-only">Search testimonies</label>
              <input id="q" name="q" defaultValue={q} placeholder="Search a city, a word, a need" />
              <button className="btn btn-primary btn-sm no-arrow" type="submit">Search</button>
            </form>
            <KindMenu
              options={[
                { label: "All", href: link(), count: CATEGORIES.reduce((n, c) => n + (counts[c] ?? 0), 0), current: !category },
                ...CATEGORIES.map((c) => ({ label: c, href: link(c), count: counts[c] ?? 0, current: category === c })),
              ]}
            />
          </div>

          {stories.length ? (
            stories.map((s, i) => <FeedPost key={s.id} story={s} demo={demo} i={i} />)
          ) : (
            <EndCard
              title={q ? `No testimonies match “${q}” yet` : "No testimonies here yet"}
              text="Try another word or kind, or be the first to share one."
              primary={{ href: "/share", label: "Share your testimony" }}
              secondary={q || category ? { href: "/stories", label: "Clear search" } : undefined}
            />
          )}

          {stories.length > 0 && (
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
              {CATEGORIES.map((c) => (
                <Link key={c} href={link(c)} aria-current={category === c ? "page" : undefined}>{c}</Link>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
