import Link from "next/link";
import type { Prayer } from "@/lib/types";

const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

// From asked to answered: the request's own little timeline. Shown only once there is more than the ask.
// `own` adds the owner's updates that are still waiting for the team.
export default function Journey({ prayer, own = false }: { prayer: Prayer; own?: boolean }) {
  const updates = (prayer.updates ?? []).filter((u) => u.status === "published" || (own && u.status === "pending"));
  const answered = prayer.status === "answered";
  if (!updates.length && !answered) return null;
  return (
    <ol className="pj" aria-label="How this request has gone">
      <li><span className="pj-dot" aria-hidden="true" /><span className="pj-when">Asked · {day(prayer.created_at)}</span></li>
      {updates.map((u) => (
        <li key={u.id} className={u.status === "pending" ? "pending" : undefined}>
          <span className="pj-dot" aria-hidden="true" />
          <span className="pj-when">{u.status === "pending" ? "Waiting for our team to read it" : `Update · ${day(u.at)}`}</span>
          <span className="pj-text">{u.text}</span>
        </li>
      ))}
      {answered && (
        <li className="ans">
          <span className="pj-dot" aria-hidden="true" />
          <span className="pj-when">God answered{prayer.answered_at ? ` · ${day(prayer.answered_at)}` : ""}</span>
          {prayer.story_slug && <Link href={`/stories/${prayer.story_slug}`} className="post-more">Read the testimony →</Link>}
        </li>
      )}
    </ol>
  );
}
