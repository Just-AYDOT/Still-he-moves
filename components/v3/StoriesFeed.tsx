import Link from "next/link";
import EndCard from "./EndCard";
import FeedPost from "./FeedPost";
import FirstVisit from "./FirstVisit";
import KindMenu from "./KindMenu";
import PrayRail from "./PrayRail";
import SideNav from "./SideNav";
import { categoryCounts, isDemo, listPrayers, listStories } from "@/lib/db";
import { categoryHref, type CategoryPage } from "@/lib/seo";
import { CATEGORIES } from "@/lib/site";

// The testimonies feed: /stories (all, or a search) and each category page (/stories/healing …).
export default async function StoriesFeed({ page, q = "", welcome = false }: { page?: CategoryPage; q?: string; welcome?: boolean }) {
  const category = page?.category;
  const [stories, counts, prayers] = await Promise.all([listStories({ category, q }), categoryCounts(), listPrayers(20)]);
  const demo = isDemo();
  // Category filters are real pages. A search keeps its words when the kind changes.
  const link = (c?: string) => {
    if (!q) return c ? categoryHref(c) : "/stories";
    const p = new URLSearchParams({ q });
    if (c) p.set("category", c);
    return `/stories?${p}`;
  };

  return (
    <div className="v3">
      {welcome && <FirstVisit />}
      <div className="shell">
        <SideNav />
        <div className="feed-col">
          <div className="feed-head">
            {page && (
              <nav aria-label="Breadcrumb" className="crumbs">
                <Link href="/">Home</Link> <span aria-hidden="true">›</span> <Link href="/stories">Testimonies</Link>
              </nav>
            )}
            <h1>{page ? page.title : "Testimonies"}</h1>
            {page && <p className="feed-intro">{page.intro}</p>}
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
              secondary={q || category ? { href: "/stories", label: q ? "Clear search" : "All testimonies" } : undefined}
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
