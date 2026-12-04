import Link from "next/link";
import SubscribeForm from "./SubscribeForm";
import Fire from "./v3/Fire";
import { site } from "@/lib/site";
import { Logo } from "./ui";

// A real closing section: one last invitation, the site map in columns, the Sunday email,
// a horizon of flames (one for each prayer, like the wall), and the name set large.
const COLS = [
  { h: "Read", links: [["Feed", "/"], ["All testimonies", "/stories"], ["Prayer wall", "/prayer-wall"]] },
  { h: "Take part", links: [["Share a testimony", "/share"], ["Post a prayer request", "/prayer-wall#post"], ["Sign in", "/join"]] },
  { h: "Trust", links: [["How we check", "/how-we-check"], ["About us", "/about"], ["Privacy", "/privacy"], ["Contact", "/about#contact"]] },
];
const FLAMES = 36;

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <div className="foot-top">
          <div className="foot-call">
            <p className="foot-line">Has God done something for you?</p>
            <div className="foot-actions">
              <Link href="/share" className="foot-btn press">Share your testimony</Link>
              <Link href="/prayer-wall" className="foot-link">or ask for prayer</Link>
            </div>
          </div>
          <div className="foot-sub">
            <p className="foot-h">One testimony every Sunday</p>
            <SubscribeForm />
          </div>
        </div>

        <div className="foot-map">
          <div className="foot-brand">
            <Logo />
            <p>Real people telling what God did. Checked by a person before it goes up.</p>
          </div>
          {COLS.map((c) => (
            <nav key={c.h} className="foot-col" aria-label={c.h}>
              <p className="foot-h">{c.h}</p>
              <ul>{c.links.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul>
            </nav>
          ))}
        </div>

        <div className="foot-legal">
          <span>© {new Date().getFullYear()} {site.name}. Free to read, free to share.</span>
          <span>Made in Lagos</span>
        </div>
      </div>

      <div className="foot-horizon" aria-hidden="true">
        <div className="foot-flames">
          {Array.from({ length: FLAMES }, (_, i) => (
            <span key={i} style={{ ["--h" as string]: `${0.55 + (((i * 47) % 11) / 10) * 0.6}` }}><Fire seed={i + 21} /></span>
          ))}
        </div>
        <p className="foot-word">{site.name}</p>
      </div>
    </footer>
  );
}
