import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import AmenButton from "@/components/v3/AmenButton";
import { Checked, initials } from "@/components/v3/bits";
import ShareSheet from "@/components/v3/ShareSheet";
import StoriesFeed from "@/components/v3/StoriesFeed";
import { getStory, isDemo, relatedStories } from "@/lib/db";
import { storyPhoto } from "@/lib/photos";
import { breadcrumbLd, categoryDescription, categoryHref, categoryPage, isTestStory, ld, storyDescription } from "@/lib/seo";
import { PARTS, site } from "@/lib/site";

export const revalidate = 600;
export async function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const cat = categoryPage(slug);
  if (cat) {
    const description = categoryDescription(cat);
    return { title: cat.title, description, alternates: { canonical: `/stories/${cat.slug}` }, openGraph: { title: `${cat.title} | ${site.name}`, description } };
  }
  const story = await getStory(slug);
  if (!story) return { title: "Story not found" };
  const description = storyDescription(story);
  return {
    title: story.title,
    description,
    alternates: { canonical: `/stories/${story.slug}` },
    openGraph: { type: "article", title: story.title, description, publishedTime: story.published_at ?? undefined, section: story.category },
    // Test entries and sample stories are never offered to search engines.
    ...(isTestStory(story) || story.sample ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function StoryPage({ params }: Props) {
  const slug = (await params).slug;
  // /stories/healing, /stories/provision … are the category pages.
  const cat = categoryPage(slug);
  if (cat) {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(breadcrumbLd([{ name: "Home", path: "/" }, { name: "Testimonies", path: "/stories" }, { name: cat.title, path: `/stories/${cat.slug}` }])) }} />
        <StoriesFeed page={cat} />
      </>
    );
  }
  const story = await getStory(slug);
  if (!story) notFound();
  const related = await relatedStories(story);
  const demo = isDemo();
  const words = [story.body ?? "", story.struggle, story.prayer, story.turning, story.now].join(" ").split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  const shared = story.published_at ? new Date(story.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
  const happened = story.happened_on ? new Date(story.happened_on + "T12:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }) : "";
  const url = `${site.url}/stories/${story.slug}`;
  const photo = storyPhoto(story);

  const sample = demo || !!story.sample;
  const catPath = categoryHref(story.category);
  const catTitle = categoryPage(story.category)?.title ?? story.category;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: story.title,
      description: storyDescription(story),
      articleSection: story.category,
      inLanguage: story.language === "English" ? "en" : undefined,
      datePublished: story.published_at,
      image: `${url}/opengraph-image`,
      author: { "@type": "Person", name: story.author_name, ...(story.city ? { homeLocation: { "@type": "Place", name: story.city } } : {}) },
      publisher: { "@id": `${site.url}/#organization`, "@type": "Organization", name: site.name, url: site.url },
      mainEntityOfPage: url,
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: catTitle, path: catPath },
      { name: story.title, path: `/stories/${story.slug}` },
    ]),
  ];

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(jsonLd) }} />
      <div className="wrap t-layout">
        <div style={{ display: "grid", gap: 16, alignContent: "start", minWidth: 0 }}>
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/">Home</Link> <span aria-hidden="true">›</span> <Link href={catPath}>{catTitle}</Link>
          </nav>
          <article className="v3-card t-article">
            <div className="t-photo">
              <ViewTransition name={`photo-${story.slug}`} share="morph" default="none">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1100px) 720px, 100vw" style={{ objectPosition: photo.focus }} priority unoptimized />
              </ViewTransition>
              <Link href={catPath} className="post-kind">{story.category}</Link>
              {photo.credit && (
                <p className="photo-credit">Photo by <a href={photo.credit.profile} rel="noopener">{photo.credit.by}</a> on <a href={photo.credit.site} rel="noopener">Unsplash</a></p>
              )}
            </div>
            <div className="t-author">
              <span className="av" aria-hidden="true">{initials(story.author_name)}</span>
              <div className="who">
                <p className="top">{story.author_name} {sample ? <span className="sample-tag">Sample</span> : <Checked />}</p>
                <p className="sub">{[story.city, shared, `${minutes} min read`, story.language !== "English" ? `In ${story.language}` : ""].filter(Boolean).join(" · ")}</p>
              </div>
            </div>
            <ViewTransition name={`title-${story.slug}`} share="morph" default="none">
              <h1 className="t-title">{story.title}</h1>
            </ViewTransition>
            {story.body ? (
              <section className="t-part">
                {happened && <h2>{`It happened in ${happened}`}</h2>}
                {story.body.split(/\n{2,}|\n/).filter((x) => x.trim()).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </section>
            ) : null}
            {PARTS.map((p) =>
              story[p.key] ? (
                <section key={p.key} className="t-part">
                  <h2>{p.title}</h2>
                  {story[p.key].split(/\n{2,}/).map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </section>
              ) : null
            )}
            {story.pull_quote && <blockquote className="t-hand" style={{ margin: 0 }}>“{story.pull_quote}”</blockquote>}
            <p className="t-note">
              {story.category === "Healing"
                ? "This is one person’s testimony, not medical advice. Keep seeing your doctor and taking the treatment you were given."
                : "This is one person’s testimony of what God did. It is not a promise of the same outcome."}
            </p>
            <div id="share" className="t-actions" style={{ scrollMarginTop: 120 }}>
              <AmenButton id={story.id} count={story.amen_count} demo={demo} variant="solid" />
              <ShareSheet slug={story.slug} title={story.title} url={url} />
            </div>
            <p className="t-foot">
              {sample ? "A sample story, shown while Still He Moves is being built." : "Checked with the storyteller."} <Link href="/how-we-check" className="link-plain">How we check</Link>
              <span aria-hidden="true"> · </span>
              <Link href={`/report?story=${story.slug}`} className="link-plain">Report</Link>
            </p>
          </article>
        </div>

        <aside className="t-rail" style={{ display: "grid", gap: 16 }}>
          {related.length > 0 && (
            <section className="v3-card share-card" aria-labelledby="more">
              <h2 id="more">Read next</h2>
              <div className="more-list">
                {related.map((r) => (
                  <Link key={r.id} href={`/stories/${r.slug}`}>
                    <span>{[r.author_name, r.city].filter(Boolean).join(" · ")}</span>
                    <b>{r.title}</b>
                  </Link>
                ))}
              </div>
            </section>
          )}
          <Link href={catPath} className="v3-card rail-card more-cat">More {story.category.toLowerCase()} testimonies →</Link>
        </aside>
      </div>
    </div>
  );
}
