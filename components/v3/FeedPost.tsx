import Link from "next/link";
import type { Story } from "@/lib/types";
import AmenButton from "./AmenButton";
import { ago, Checked, initials, ShareIcon } from "./bits";

function bodyOf(s: Story) {
  return (s.turning || s.struggle || "").trim();
}

export default function FeedPost({ story, demo, i = 0 }: { story: Story; demo: boolean; i?: number }) {
  const href = `/stories/${story.slug}`;
  const meta = [story.city, ago(story.published_at ?? story.created_at), story.category].filter(Boolean).join(" · ");
  return (
    <article className="v3-card post rise" style={{ ["--i" as string]: Math.min(i, 6) }}>
      <span className="av" aria-hidden="true">{initials(story.author_name)}</span>
      <div className="post-main">
        <div className="post-line">
          <span className="name">{story.author_name}</span>
          <Checked />
          {(demo || story.sample) && <span className="sample-tag">Sample</span>}
          <span className="meta">· {meta}</span>
        </div>
        <Link href={href} className="post-title">{story.title}</Link>
        <p className="post-body">{bodyOf(story)}</p>
        <Link href={href} className="post-more">Read the full testimony</Link>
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
