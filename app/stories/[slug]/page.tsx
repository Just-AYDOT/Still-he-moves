import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { excerptOf } from "@/components/PaperCard";
import AmenButton from "@/components/v3/AmenButton";
import { Checked, initials } from "@/components/v3/bits";
import { ImageCardButtons, WhatsAppButton } from "@/components/v3/ShareTools";
import { getStory, isDemo, relatedStories } from "@/lib/db";
import { storyPhoto } from "@/lib/photos";
import { PARTS, site } from "@/lib/site";

export const revalidate = 600;
export async function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = await getStory((await params).slug);
  if (!story) return { title: "Story not found" };
  const description = excerptOf(story, 180);
  return {
    title: story.title,
    description,
    alternates: { canonical: `/stories/${story.slug}` },
    openGraph: { type: "article", title: story.title, description, publishedTime: story.published_at ?? undefined },
  };
}

export default async function StoryPage({ params }: Props) {
  const story = await getStory((await params).slug);
  if (!story) notFound();
  const related = await relatedStories(story);
  const demo = isDemo();
  const words = [story.struggle, story.prayer, story.turning, story.now].join(" ").split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  const shared = story.published_at ? new Date(story.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
  const url = `${site.url}/stories/${story.slug}`;
  const photo = storyPhoto(story);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    datePublished: story.published_at,
    author: { "@type": "Person", name: story.author_name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: url,
  };

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap t-layout">
        <div style={{ display: "grid", gap: 16, alignContent: "start", minWidth: 0 }}>
          <Link href="/stories" className="t-back">← Back to the feed</Link>
          <article className="v3-card t-article">
            <div className="t-photo">
              <ViewTransition name={`photo-${story.slug}`} share="morph" default="none">
                <Image src={photo.src} alt="" fill sizes="(min-width: 1100px) 720px, 100vw" style={{ objectPosition: photo.focus }} priority />
              </ViewTransition>
              <span className="post-kind">{story.category}</span>
            </div>
            <div className="t-author">
              <span className="av" aria-hidden="true">{initials(story.author_name)}</span>
              <div className="who">
                <p className="top">{story.author_name} <Checked />{(demo || story.sample) && <span className="sample-tag">Sample</span>}</p>
                <p className="sub">{[story.city, shared, story.category, `${minutes} min read`, story.language !== "English" ? `In ${story.language}` : ""].filter(Boolean).join(" · ")}</p>
              </div>
            </div>
            <ViewTransition name={`title-${story.slug}`} share="morph" default="none">
              <h1 className="t-title">{story.title}</h1>
            </ViewTransition>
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
            <div id="share" className="t-actions" style={{ scrollMarginTop: 120 }}>
              <AmenButton id={story.id} count={story.amen_count} demo={demo} variant="solid" />
              <WhatsAppButton title={story.title} url={url} />
            </div>
          </article>
          <div className="join-nudge">
            <p>Still waiting for your own answer?<span>Post a prayer request. Others will pray with you.</span></p>
            <Link href="/prayer-wall#post" className="btn btn-light btn-sm no-arrow">Post a prayer request</Link>
          </div>
        </div>

        <aside className="t-rail" style={{ display: "grid", gap: 16 }}>
          <section className="v3-card share-card" aria-labelledby="share-img">
            <h2 id="share-img">Share as an image</h2>
            <p className="body-s muted">Sized for WhatsApp Status. Names that were hidden stay hidden.</p>
            <div className="share-preview">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/stories/${story.slug}/image`} alt={`Share image for “${story.title}”`} loading="lazy" width={220} height={391} />
            </div>
            <ImageCardButtons slug={story.slug} title={story.title} url={url} />
          </section>
          {related.length > 0 && (
            <section className="v3-card share-card" aria-labelledby="more">
              <h2 id="more">More {story.category.toLowerCase()} testimonies</h2>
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
          <section className="v3-card share-card">
            <h2>How we checked this story</h2>
            <p className="body-s muted">A member of our team spoke with the storyteller and confirmed the details before publishing. Names are hidden on request.</p>
            <Link href="/how-we-check" className="post-more">Read how we check →</Link>
            <p className="body-s muted">Something wrong with this story? <Link href={`/report?story=${story.slug}`} className="link-plain">Report it</Link></p>
          </section>
        </aside>
      </div>
    </div>
  );
}
