import type { Metadata } from "next";
import Link from "next/link";
import FeedPost from "@/components/v3/FeedPost";
import PrayRail from "@/components/v3/PrayRail";
import { ButtonLink, StoneStack } from "@/components/ui";
import { categoryCounts, isDemo, listPrayers, listStories } from "@/lib/db";
import { CATEGORIES } from "@/lib/site";

export const metadata: Metadata = { title: "Stories", description: "Read first-hand testimonies of healing, provision, marriage, deliverance and salvation." };
export const revalidate = 120;

export default async function StoriesPage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string }> }) {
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
      <div className="wrap feed-layout">
        <div className="feed-col">
          <div className="feed-head">
            <h1>Testimonies</h1>
            <form role="search" action="/stories" className="feed-search">
              {category && <input type="hidden" name="category" value={category} />}
              <label htmlFor="q" className="sr-only">Search testimonies</label>
              <input id="q" name="q" defaultValue={q} placeholder="Search a city, a word, a need" />
              <button className="btn btn-primary btn-sm no-arrow" type="submit">Search</button>
            </form>
            <nav className="tabs" aria-label="Kind of testimony">
              <Link href={link()} aria-current={!category ? "page" : undefined}>All</Link>
              {CATEGORIES.map((c) => (
                <Link key={c} href={link(c)} aria-current={category === c ? "page" : undefined}>
                  {c} <span className="muted">{counts[c] ?? 0}</span>
                </Link>
              ))}
            </nav>
          </div>

          {stories.length ? (
            stories.map((s, i) => <FeedPost key={s.id} story={s} demo={demo} i={i} />)
          ) : (
            <div className="v3-card" style={{ textAlign: "center", display: "grid", gap: 14, justifyItems: "center", padding: 40 }}>
              <StoneStack size={56} />
              <p className="h-s">{q ? `No testimonies match “${q}” yet.` : "No testimonies here yet."}</p>
              <p className="muted">Try another word or kind, or be the first to share one.</p>
              <div className="btn-row" style={{ justifyContent: "center" }}>
                {(q || category) && <ButtonLink href="/stories" kind="outline" arrow={false} small>Clear search</ButtonLink>}
                <ButtonLink href="/share" small>Share your testimony</ButtonLink>
              </div>
            </div>
          )}

          {stories.length > 0 && (
            <div className="v3-card" style={{ textAlign: "center", display: "grid", gap: 10, justifyItems: "center", padding: 32 }}>
              <p className="h-s">You are all caught up</p>
              <p className="muted">Spend a minute praying for someone who is still waiting.</p>
              <ButtonLink href="/prayer-wall" kind="secondary" arrow={false} small>Go to the prayer wall</ButtonLink>
            </div>
          )}
        </div>
        <aside className="feed-rail" style={{ display: "grid", gap: 16 }}>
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
