import Link from "next/link";
import SubscribeForm from "./SubscribeForm";
import { site } from "@/lib/site";
import { Logo } from "./ui";
import DonateButton from "./v3/DonateButton";

// The footer is the altar: the mark set large on a horizon line. Each stone is a testimony;
// the flame is prayer. One closing invitation, then the map, the Sunday email and the legal row.
const COLS = [
  { h: "Read", links: [["Feed", "/"], ["All testimonies", "/stories"], ["Prayer wall", "/prayer-wall"]] },
  { h: "Take part", links: [["Share a testimony", "/share"], ["Post a prayer request", "/prayer-wall#post"], ["For churches", "/churches"], ["Sign in", "/join"]] },
  { h: "Trust", links: [["How we check", "/how-we-check"], ["About us", "/about"], ["Community rules", "/rules"], ["Privacy", "/privacy"], ["Terms", "/terms"], ["Contact", "/about#contact"]] },
];

function Altar() {
  return (
    <svg viewBox="0 14 200 188" aria-hidden="true">
      <path className="st s1" d="M14 200C4 200 2 189 8 181C20 166 58 158 101 158C143 158 181 166 193 180C199 188 196 200 186 200Z" />
      <path className="st s2" d="M36 154C26 154 24 145 30 139C42 127 68 120 98 120C128 120 154 126 166 137C172 143 170 154 160 154Z" />
      <path className="st s3" d="M66 116C57 116 55 108 61 102C71 94 85 90 101 90C117 90 130 94 139 102C145 108 143 116 134 116Z" />
      <g className="fl-wrap">
        <path className="fl" d="M100 16C110.4 35.4 125.3 47.3 122.3 66.6C120.1 80 110.4 86 100 86C88.8 86 77.7 78.6 77.7 66.6C77.7 55.5 85.1 48.8 88.8 39.8C92.6 49.5 95.5 53.2 100 54.7C100 43.6 96.3 32.4 100 16Z" />
        <g transform="translate(100 86) scale(0.5) translate(-100 -86)">
          <path className="fl-in" d="M100 16C110.4 35.4 125.3 47.3 122.3 66.6C120.1 80 110.4 86 100 86C88.8 86 77.7 78.6 77.7 66.6C77.7 55.5 85.1 48.8 88.8 39.8C92.6 49.5 95.5 53.2 100 54.7C100 43.6 96.3 32.4 100 16Z" />
        </g>
      </g>
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg width="12" height="17" viewBox="68 16 64 98" aria-hidden="true">
      <path fill="currentColor" d="M100 18C114 44 134 60 130 86C127 104 114 112 100 112C85 112 70 102 70 86C70 71 80 62 85 50C90 63 94 68 100 70C100 55 95 40 100 18Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <div className="foot-hero">
          <div className="foot-call">
            <p className="foot-line">Has God done something for you?</p>
            <p className="foot-subline">Tell it plainly. It becomes a stone on the altar.</p>
            <div className="foot-actions">
              <Link href="/share" className="foot-btn press">Share your testimony</Link>
              <Link href="/prayer-wall" className="foot-pray"><FlameIcon />Ask for prayer</Link>
            </div>
          </div>
          <div className="foot-altar">
            <span className="foot-glow wide" aria-hidden="true" />
            <span className="foot-glow" aria-hidden="true" />
            <Altar />
            <p className="foot-caption">Each stone is a testimony someone gave.</p>
          </div>
        </div>
      </div>
      <div className="foot-rule" />

      <div className="foot-in foot-lower">
        <div className="foot-map">
          <div className="foot-brand">
            <Logo />
            <p>We gather, check and keep testimonies of what God is doing today, so anyone who needs hope can find it.</p>
            <a className="foot-mail" href={`mailto:${site.email.hello}`}>{site.email.hello}</a>
          </div>
          {COLS.map((c) => (
            <nav key={c.h} className="foot-col" aria-label={c.h}>
              <p className="foot-h">{c.h}</p>
              <ul>{c.links.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul>
            </nav>
          ))}
          <div className="foot-sub">
            <p className="foot-h">One testimony every Sunday</p>
            <SubscribeForm />
          </div>
        </div>

        <div className="foot-give">
          <p>Help keep {site.name} running.</p>
          <DonateButton />
        </div>

        <div className="foot-legal">
          <span>© {new Date().getFullYear()} {site.name}. Free to read, free to share.</span>
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
