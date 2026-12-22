import Link from "next/link";
import EndCard from "./EndCard";
import FeedPost from "./FeedPost";
import FirstVisit from "./FirstVisit";
import KindMenu from "./KindMenu";
import PrayRail from "./PrayRail";
import SideNav from "./SideNav";
import { categoryCounts, isDemo, listPrayers, listStories, whenOptions, type When } from "@/lib/db";
import { categoryHref, type CategoryPage } from "@/lib/seo";
import { CATEGORIES } from "@/lib/site";

// The testimonies feed: /stories (all, or a search) and each category page (/stories/healing …).
export default async function StoriesFeed({ page, q = "", when, welcome = false }: { page?: CategoryPage; q?: string; when?: When; welcome?: boolean }) {
  const category = page?.category;
  const [stories, counts, prayers] = await Promise.all([listStories({ category, q, when }), categoryCounts(), listPrayers(20)]);
  const demo = isDemo();
  const filtered = !!(q || when);
  // Category filters are real pages. A search or a date keeps when the kind changes, and the other way round.
  const link = (c: string | undefined, w: When | undefined = when) => {
    if (!q && !w) return c ? categoryHref(c) : "/stories";
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (c) p.set("category", c);
    if (w) p.set("when", w);
    return `/stories?${p}`;
  };
  const whenLabel = whenOptions().find((o) => o.value === when)?.label;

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
              {when && <input type="hidden" name="when" value={when} />}
              <label htmlFor="q" className="sr-only">Search testimonies</label>
              <input id="q" name="q" defaultValue={q} placeholder="Search a city, a word, a need" />
              <button className="btn btn-primary btn-sm no-arrow" type="submit">Search</button>
            </form>
            <div className="feed-filters">
              <KindMenu
                options={[
                  { label: "All", href: link(undefined), count: when ? undefined : CATEGORIES.reduce((n, c) => n + (counts[c] ?? 0), 0), current: !category },
                  ...CATEGORIES.map((c) => ({ label: c, href: link(c), count: when ? undefined : counts[c] ?? 0, current: category === c })),
                ]}
              />
              <KindMenu
                name="When"
                label="When it happened"
                options={[
                  { label: "Any time", href: link(category, undefined), current: !when },
                  ...whenOptions().map((o) => ({ label: o.label, href: link(category, o.value), current: when === o.value })),
                ]}
              />
              {filtered && (
                <p className="feed-count" role="status">
                  {stories.length} {stories.length === 1 ? "testimony" : "testimonies"}
                  {whenLabel ? ` · ${whenLabel}` : ""} · <Link href={page ? categoryHref(page.category) : "/stories"}>Clear</Link>
                </p>
              )}
            </div>
          </div>

          {stories.length ? (
            stories.map((s, i) => <FeedPost key={s.id} story={s} demo={demo} i={i} />)
          ) : (
            <EndCard
              title={q ? `No testimonies match “${q}” yet` : when ? `No testimonies from ${whenLabel?.toLowerCase().replace(/^last/, "the last")} yet` : "No testimonies here yet"}
              text="Try another word, kind or time, or be the first to share one."
              primary={{ href: "/share", label: "Share your testimony" }}
              secondary={filtered || category ? { href: "/stories", label: filtered ? "Clear filters" : "All testimonies" } : undefined}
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
