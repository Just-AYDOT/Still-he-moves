import type { Metadata } from "next";
import Link from "next/link";
import CardActions from "@/components/v3/CardActions";
import CopyText from "@/components/v3/CopyText";
import { KIT_CAMPAIGN, KIT_HEADLINE } from "@/lib/churchKit";
import { GATHER_CARDS } from "@/lib/gatherCards";
import { site } from "@/lib/site";
import { tagged } from "@/lib/utm";

export const metadata: Metadata = {
  title: { absolute: "Post a 2026 testimony card | Still He Moves" },
  description: "Free cards for your WhatsApp Status, Instagram and Facebook that ask: What did God do for you in 2026? Save one, post it, and send people to share their testimony.",
  alternates: { canonical: "/gather" },
};

export default function Gather() {
  const link = tagged(`${site.url}/share`, "whatsapp", "status", KIT_CAMPAIGN);
  const caption = `${KIT_HEADLINE}\n\nWrite it down before the year ends and share it on Still He Moves. Someone waiting on God needs to hear it. Free, and you can stay anonymous.\n\n${link}`;

  return (
    <div className="v3">
      <div className="page-in">
        <header className="page-head rise">
          <h1>Ask your people what God did this year</h1>
          <p>Post one of these cards between 31 December and 10 January. Each one points to the share page, where anyone can write their testimony in a few minutes.</p>
        </header>

        <section className="gc-grid" aria-label="Cards to post">
          {GATHER_CARDS.map((c) => (
            <figure key={c.id} className={`gc-fig gc-${c.id}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/gather/${c.id}`} alt={c.alt} width={c.w} height={c.h} loading="lazy" />
              <figcaption>
                <b>{c.title}</b>
                <span className="muted body-s">{c.use} · {c.size}</span>
                <CardActions src={`/gather/${c.id}`} name={`still-he-moves-2026-${c.id}.png`} text={caption} />
              </figcaption>
            </figure>
          ))}
        </section>

        <section className="v3-card ck-card" aria-labelledby="gc-cap-h">
          <h2 id="gc-cap-h" className="h-s">Add this caption or send it with the card</h2>
          <p className="muted body-s">The link is tagged, so we can see how many people the cards reached. We never see who you sent it to.</p>
          <CopyText text={caption} label="Copy the caption" />
        </section>

        <p className="muted body-s">Leading a church or fellowship? Get the <Link href="/churches" className="post-more">poster and service slide with a QR code</Link>.</p>
      </div>
    </div>
  );
}
