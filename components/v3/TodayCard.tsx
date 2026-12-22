import Link from "next/link";
import type { Today } from "@/lib/daily";
import { prettyDay } from "@/lib/daily";

// The feed's daily card: today's verse and one line, quiet (white card, never a second wine hero).
export default function TodayCard({ t }: { t: Today }) {
  return (
    <section className="v3-card today rise" aria-labelledby="today-h">
      <p className="today-kick" id="today-h"><span className="today-dot" aria-hidden="true" />Today · {prettyDay(t.date)}</p>
      <blockquote className="today-verse">
        <p>{t.verse}</p>
        <cite>{t.ref} (KJV)</cite>
      </blockquote>
      <p className="today-line">{t.reflection}</p>
      <Link href="/today" className="post-more">Today’s prayer and testimony →</Link>
    </section>
  );
}
