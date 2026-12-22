import Image from "next/image";
import Link from "next/link";
import type { Today } from "@/lib/daily";
import { site } from "@/lib/site";
import TodayShare from "./TodayShare";

// The home feed's Today hero (Figma 407:135): a hard-edged photo with the day tag, then the verse on wine,
// one line of reflection and two actions. Only on the home feed, never a pop-up. The card opens /today.
const PHOTOS = [
  { src: "/photos/worship.jpg", focus: "50% 22%" },
  { src: "/photos/bedside-prayer.jpg", focus: "50% 30%" },
  { src: "/photos/testimony.jpg", focus: "50% 30%" },
  { src: "/photos/envelope.jpg", focus: "50% 45%" },
];

export default function TodayCard({ t }: { t: Today }) {
  const day = Number(t.date.replaceAll("-", "")) || 0;
  const photo = PHOTOS[day % PHOTOS.length];
  const short = new Date(`${t.date}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).replace(",", "");
  const text = `“${t.verse}”\n${t.ref} (KJV)\n\n${t.reflection}`;
  return (
    <section className="feed-today rise" aria-labelledby="today-h">
      <div className="th-photo">
        <Image src={photo.src} alt="" fill sizes="(min-width: 700px) 240px, 100vw" style={{ objectPosition: photo.focus }} priority />
        <p className="th-tag" id="today-h">Today · {short}</p>
      </div>
      <div className="th-body">
        <blockquote className="th-verse">
          <p>
            <Link href="/today" className="stretch">“{t.verse}”</Link>
          </p>
          <cite>{t.ref} · KJV</cite>
        </blockquote>
        <p className="th-line">{t.reflection}</p>
        <div className="th-acts">
          <TodayShare text={text} url={`${site.url}/today`} variant="hero" />
          <Link href="/today#pray" className="th-pray press">Pray today’s prayer</Link>
        </div>
      </div>
    </section>
  );
}
