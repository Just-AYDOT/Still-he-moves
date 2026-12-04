import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { storyPhoto } from "@/lib/photos";
import type { Story } from "@/lib/types";
import AmenButton from "./AmenButton";
import WaitStrip from "./WaitStrip";
import { ago, Checked, initials, ShareIcon } from "./bits";

function bodyOf(s: Story) {
  return (s.turning || s.struggle || "").trim();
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
          <Image src={photo.src} alt="" fill sizes="(min-width: 700px) 640px, 100vw" style={{ objectPosition: photo.focus }} priority={i < 2} />
        </ViewTransition>
        <span className="post-kind">{story.category}</span>
      </div>
      <div className="post-main">
        <div className="post-line">
          <span className="av xs" aria-hidden="true">{initials(story.author_name)}</span>
          <span className="name">{story.author_name}</span>
          <Checked />
          {(demo || story.sample) && <span className="sample-tag">Sample</span>}
          <span className="meta">· {meta}</span>
        </div>
        <ViewTransition name={`title-${story.slug}`} share="morph" default="none">
          <Link href={href} className="post-title stretch">{story.title}</Link>
        </ViewTransition>
        <WaitStrip since={story.prayed_since} answered={story.answered_on} />
        <p className="post-body">{bodyOf(story)}</p>
        <div className="post-actions">
          <AmenButton id={story.id} count={story.amen_count} demo={demo} />
          <Link href={`${href}#share`} className="pill-btn press" aria-label={`Share “${story.title}”`}>
            <ShareIcon />
            <span>Share</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
