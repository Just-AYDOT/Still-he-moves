import Link from "next/link";
import SubscribeForm from "./SubscribeForm";
import { site } from "@/lib/site";
import { Logo } from "./ui";

// A real closing section: one last invitation, the site map in columns, the Sunday email,
// and the legal row.
const COLS = [
  { h: "Read", links: [["Feed", "/"], ["All testimonies", "/stories"], ["Prayer wall", "/prayer-wall"]] },
  { h: "Take part", links: [["Share a testimony", "/share"], ["Post a prayer request", "/prayer-wall#post"], ["Sign in", "/join"]] },
  { h: "Trust", links: [["How we check", "/how-we-check"], ["About us", "/about"], ["Privacy", "/privacy"], ["Contact", "/about#contact"]] },
];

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

    </footer>
  );
}
