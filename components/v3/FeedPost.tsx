import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { storyPhoto } from "@/lib/photos";
import type { Story } from "@/lib/types";
import AmenButton from "./AmenButton";
import ShareSheet from "./ShareSheet";
import { site } from "@/lib/site";
import { ago, Checked, initials } from "./bits";

function bodyOf(s: Story) {
  return (s.body || s.struggle || s.turning || "").trim().replace(/\s+/g, " ");
}

// A short opening line, cut on a word, so the card reads like a post with more behind it.
function teaser(s: Story, max = 110) {
  const b = bodyOf(s);
  if (b.length <= max) return b;
  return b.slice(0, b.lastIndexOf(" ", max)).replace(/[,;:.!?-]+$/, "") + "…";
}

// Photo-led testimony card. The whole card opens the story, and the photo and title travel with you into it.
export default function FeedPost({ story, demo, i = 0 }: { story: Story; demo: boolean; i?: number }) {
  const href = `/stories/${story.slug}`;
  const meta = [story.city, ago(story.published_at ?? story.created_at)].filter(Boolean).join(" · ");
  const photo = storyPhoto(story);
  return (
    <article className="v3-card post rise">
      <div className="post-photo">
        <ViewTransition name={`photo-${story.slug}`} share="morph" default="none">
          <Image src={photo.src} alt="" fill sizes="(min-width: 700px) 640px, 100vw" style={{ objectPosition: photo.focus }} priority={i < 2} unoptimized={photo.own} />
        </ViewTransition>
        <span className="post-kind">{story.category}</span>
      </div>
      <div className="post-main">
        <div className="post-line">
          <span className="av xs" aria-hidden="true">{initials(story.author_name)}</span>
          <span className="name">{story.author_name}</span>
          {/* "Checked" is only ever shown on a story a person on the team actually read. */}
          {demo || story.sample ? <span className="sample-tag">Sample</span> : <Checked />}
          <span className="meta">· {meta}</span>
        </div>
        <ViewTransition name={`title-${story.slug}`} share="morph" default="none">
          <Link href={href} className="post-title stretch">{story.title}</Link>
        </ViewTransition>
        <p className="post-teaser">
          {teaser(story)} <span className="post-readmore" aria-hidden="true">Read more</span>
        </p>
        <div className="post-actions">
          <AmenButton id={story.id} count={story.amen_count} demo={demo} />
          {/* Share opens the share sheet right here; it never takes you into the story. */}
          <ShareSheet slug={story.slug} title={story.title} url={`${site.url}${href}`} />
        </div>
      </div>
    </article>
  );
}
