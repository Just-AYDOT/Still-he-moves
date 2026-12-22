import type { Metadata } from "next";
import Link from "next/link";
import FeedPost from "@/components/v3/FeedPost";
import TodayShare from "@/components/v3/TodayShare";
import { getToday, prettyDay } from "@/lib/daily";
import { isDemo, listPrayers } from "@/lib/db";
import { site } from "@/lib/site";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getToday();
  return {
    title: { absolute: `Today: ${t.ref} | ${site.name}` },
    description: `${t.verse} ${t.reflection}`.slice(0, 160),
    alternates: { canonical: "/today" },
  };
}

// Today: one verse, a short word, a prayer to pray, one testimony, and one person to pray for.
export default async function TodayPage() {
  const [t, prayers] = await Promise.all([getToday(), listPrayers(40)]);
  const demo = isDemo();
  // The request with the fewest prayers, so someone overlooked gets prayed for today.
  const waiting = prayers.filter((p) => p.status === "published").sort((a, b) => a.pray_count - b.pray_count)[0];
  return (
    <div className="v3">
      <div className="page-in narrow today-page">
        <section className="today-hero rise" aria-labelledby="today-title">
          <p className="today-date">{prettyDay(t.date)}</p>
          <h1 id="today-title" className="sr-only">Today’s encouragement</h1>
          <blockquote>
            <p>{t.verse}</p>
            <cite>{t.ref} · King James Version</cite>
          </blockquote>
        </section>

        <section className="today-word rise" aria-labelledby="word">
          <h2 id="word">A word for today</h2>
          <p>{t.reflection}</p>
        </section>

        <section className="v3-card today-pray rise" aria-labelledby="pray">
          <h2 id="pray">Pray this</h2>
          <p>{t.prayer}</p>
          <TodayShare text={`“${t.verse}” ${t.ref}\n\n${t.reflection}\n\nToday on ${site.name}`} url={`${site.url}/today`} />
        </section>

        {t.story && (
          <section className="today-story rise" aria-labelledby="story">
            <h2 id="story">Today’s testimony</h2>
            <FeedPost story={t.story} demo={demo} i={0} />
          </section>
        )}

        {waiting && (
          <section className="v3-card today-wait rise" aria-labelledby="wait">
            <h2 id="wait">Pray for one person</h2>
            <p className="req-body">“{waiting.body}”</p>
            <p className="muted body-s">{waiting.name}{waiting.city ? `, ${waiting.city}` : ""} · {waiting.pray_count} prayed so far</p>
            <Link href={`/prayer-wall#p-${waiting.id}`} className="post-more">Pray on the wall →</Link>
          </section>
        )}

        <p className="muted body-s today-back">A new verse, word and testimony every day. Come back tomorrow.</p>
      </div>
    </div>
  );
}
