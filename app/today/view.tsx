import type { Metadata } from "next";
import Link from "next/link";
import FeedPost from "@/components/v3/FeedPost";
import TodayShare from "@/components/v3/TodayShare";
import { dayKey, getToday, prettyDay } from "@/lib/daily";
import { isDemo, listPrayers } from "@/lib/db";
import { site } from "@/lib/site";

export async function todayMeta(key?: string): Promise<Metadata> {
  const t = await getToday(key);
  const path = key ? `/today/${key}` : "/today";
  const title = `Today: ${t.ref} | ${site.name}`;
  const description = `${t.verse} ${t.reflection}`.slice(0, 160);
  // Each day has its own preview (the verse and its photo), so a shared link shows that day's verse.
  const images = [{ url: `/today/${t.date}/opengraph-image`, width: 1200, height: 630, alt: `${t.ref}: ${t.verse}`.slice(0, 120) }];
  return { title: { absolute: title }, description, alternates: { canonical: path }, openGraph: { title, description, url: path, images }, twitter: { card: "summary_large_image", images } };
}

// Today: one verse, a short word, a prayer to pray, one testimony, and one person to pray for.
export async function TodayView({ dateKey }: { dateKey?: string }) {
  const [t, prayers] = await Promise.all([getToday(dateKey), listPrayers(40)]);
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
        </section>

        <section className="v3-card today-send rise" aria-labelledby="send">
          <h2 id="send">Share today’s card</h2>
          <TodayShare date={t.date} text={`“${t.verse}” ${t.ref}\n\n${t.reflection}\n\nToday on ${site.name}`} url={`${site.url}/t/${t.date}`} />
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

        {dateKey && dateKey !== dayKey() ? (
          <p className="muted body-s today-back">This was the word for {prettyDay(t.date)}. <Link href="/today">See today’s</Link></p>
        ) : (
          <p className="muted body-s today-back">A new verse, word and testimony every day. Come back tomorrow.</p>
        )}
      </div>
    </div>
  );
}
