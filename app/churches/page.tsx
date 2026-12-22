import type { Metadata } from "next";
import Link from "next/link";
import CopyText from "@/components/v3/CopyText";
import { cleanChurch, KIT_CAMPAIGN, KIT_HEADLINE } from "@/lib/churchKit";
import { site } from "@/lib/site";
import { tagged } from "@/lib/utm";

export const metadata: Metadata = {
  title: { absolute: "For churches | Still He Moves" },
  description: "Gather your members' testimonies at your crossover or New Year service. A free poster and slide with a QR code, words to read out, and how we look after every story.",
  alternates: { canonical: "/churches" },
};

const PROMISES = [
  { h: "A person reads every story", d: "Nothing goes up until someone on our team has read it, and usually called the storyteller." },
  { h: "God is the hero", d: "Stories point to Him. We don’t promote churches, pastors or ministries, and there are no followers." },
  { h: "Members stay safe", d: "Phone numbers and emails are never shown. Anyone can share as Anonymous and take their story down at any time." },
  { h: "No cost to anyone", d: "Sharing, reading and praying are free. We never ask your members for money." },
];

export default async function Churches({ searchParams }: { searchParams: Promise<{ church?: string }> }) {
  const church = cleanChurch((await searchParams).church);
  const q = church ? `?church=${encodeURIComponent(church)}` : "";
  const dl = church ? `${q}&download=1` : "?download=1";
  const share = tagged(`${site.url}/share`, "church", "whatsapp", KIT_CAMPAIGN);
  const announce = `${KIT_HEADLINE} This year, write it down. Still He Moves gathers real testimonies from all over the world, so people who are waiting on God can read what He is doing today. Scan the code on the screen, or go to stillhemoves.com/share, and tell what God did in your own words. It takes a few minutes. Someone from their team reads every story and checks it with you before it goes up, and you can share under your name or as Anonymous.`;
  const whatsapp = `${KIT_HEADLINE}\n\nBefore the year ends, write down what God did for you and share it on Still He Moves. Your testimony could be the one someone else needs.\n\nIt’s free, you can stay anonymous, and a person reads every story before it goes up.\n\n${share}`;

  return (
    <div className="v3">
      <div className="page-in">
        <header className="page-head rise">
          <h1>Gather your church’s testimonies</h1>
          <p>Crossover and New Year services are full of stories of what God did this year. Here is a free kit to help your members write them down before they’re forgotten.</p>
        </header>

        <section className="ck-make v3-card" aria-labelledby="ck-make-h">
          <div className="ck-make-form">
            <h2 id="ck-make-h" className="h-s">1. Make your poster and slide</h2>
            <p className="muted">Add your church’s name and it prints on both. The QR code opens the share page.</p>
            <form method="get" className="ck-form">
              <label htmlFor="church" className="sr-only">Church or fellowship name</label>
              <input id="church" name="church" className="input" defaultValue={church} maxLength={60} placeholder="Church or fellowship name (optional)" />
              <button className="btn btn-primary btn-sm no-arrow">Update</button>
            </form>
          </div>
          <div className="ck-previews">
            <figure className="ck-fig ck-fig-poster">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/churches/poster${q}`} alt={`Poster: ${KIT_HEADLINE} With a QR code to stillhemoves.com/share${church ? ` and ${church}` : ""}.`} width={1240} height={1754} loading="lazy" />
              <figcaption><b>Poster</b><span className="muted">A4, for the notice board or the door</span><a className="btn btn-outline btn-sm no-arrow" href={`/churches/poster${dl}`}>Download poster</a></figcaption>
            </figure>
            <figure className="ck-fig ck-fig-slide">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/churches/slide${q}`} alt={`Slide: ${KIT_HEADLINE} With a QR code to share a testimony.`} width={1920} height={1080} loading="lazy" />
              <figcaption><b>Slide</b><span className="muted">16:9, for the screen during the service</span><a className="btn btn-outline btn-sm no-arrow" href={`/churches/slide${dl}`}>Download slide</a></figcaption>
            </figure>
          </div>
        </section>

        <section className="ck-two" aria-label="Words you can use">
          <div className="v3-card ck-card">
            <h2 className="h-s">2. Read this out during the service</h2>
            <p className="muted body-s">About 40 seconds. Show the slide while you read.</p>
            <CopyText text={announce} label="Copy the words" />
          </div>
          <div className="v3-card ck-card">
            <h2 className="h-s">3. Send this to your church WhatsApp group</h2>
            <p className="muted body-s">The link is tagged, so we can tell you how many people it reached.</p>
            <CopyText text={whatsapp} label="Copy the message" />
            <a className="btn btn-primary btn-sm no-arrow" href={`https://wa.me/?text=${encodeURIComponent(whatsapp)}`} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
          </div>
        </section>

        <section className="v3-card ck-card" aria-labelledby="ck-cards-h">
          <h2 id="ck-cards-h" className="h-s">4. Cards for WhatsApp Status and Instagram</h2>
          <p className="muted body-s">Three ready-made cards your members can post this week, with a caption to copy.</p>
          <div><Link className="btn btn-outline btn-sm no-arrow" href="/gather">Get the cards</Link></div>
        </section>

        <section aria-labelledby="ck-promise-h" className="ck-promises">
          <h2 id="ck-promise-h" className="h-s">What we promise your members</h2>
          <ul>
            {PROMISES.map((p) => (
              <li key={p.h}><b>{p.h}</b><span>{p.d}</span></li>
            ))}
          </ul>
          <p className="muted body-s">Read more about <Link href="/how-we-check" className="post-more">how we check</Link> and our <Link href="/rules" className="post-more">community rules</Link>.</p>
        </section>

        <section className="v3-card ck-card ck-partner" aria-labelledby="ck-partner-h">
          <h2 id="ck-partner-h" className="h-s">Taking part? Tell us</h2>
          <p>Let us know your church is gathering testimonies, so we can pray with you and look out for your members’ stories. Write from any email, and tell us the church’s name and city.</p>
          <div><a className="btn btn-primary btn-sm no-arrow" href={`mailto:${site.email.hello}?subject=${encodeURIComponent(`Partner church: ${church || "our church"}`)}`}>Email {site.email.hello}</a></div>
        </section>
      </div>
    </div>
  );
}
