import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Community rules | Still He Moves" },
  description: "What belongs on Still He Moves, what doesn’t, and how we look after people who share testimonies and prayer requests.",
  alternates: { canonical: "/rules" },
};

const YES = [
  "What God did in your own life, told in your own words",
  "A prayer request for yourself, or for someone who said you can share it",
  "An update when God answers, even if the answer was “wait”",
  "Real details: the place, the time, who prayed with you",
];

const NO = [
  { h: "Stories that aren’t yours, or aren’t true", d: "Only share what you lived. Don’t add to it, and don’t pass on someone else’s story without their yes." },
  { h: "Naming or shaming people", d: "Leave out the names of people who hurt you, and of anyone who hasn’t agreed to be in your story." },
  { h: "Asking for money", d: "No bank details, appeals, fundraising links or “sow a seed” requests, for you or anyone else." },
  { h: "Promoting yourself or a ministry", d: "God is the hero. No adverts for churches, pastors, programmes, products or pages." },
  { h: "Medical advice", d: "Tell what God did. Never tell anyone to stop treatment or medicine." },
  { h: "Attacks and arguments", d: "No putting down other churches, denominations, faiths or people. No hate, no sexual content." },
  { h: "Contact details", d: "Don’t put phone numbers, emails or social handles in your story. Give them to us privately instead." },
];

const WE = [
  "A person reads every story and prayer request before it goes up.",
  "We may call or write to check a detail with you first.",
  "We may shorten the title, fix spelling, or take out details that could identify or harm someone. We never change what happened.",
  "We may decide not to publish something, and we’ll tell you why if you left a contact.",
  "Anyone can report a post. We read every report.",
  "You can take your story or request down at any time.",
];

export default function Rules() {
  return (
    <div className="v3">
      <div className="page-in narrow legal">
        <header className="page-head rise">
          <h1>Community rules</h1>
          <p>Still He Moves is a place to tell what God is doing and to pray for each other. These rules keep it honest and safe.</p>
        </header>

        <section aria-labelledby="r-yes">
          <h2 id="r-yes">What belongs here</h2>
          <ul className="legal-ticks">{YES.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>

        <section aria-labelledby="r-no">
          <h2 id="r-no">What doesn’t</h2>
          <dl className="legal-list">
            {NO.map((n) => (
              <div key={n.h}><dt>{n.h}</dt><dd>{n.d}</dd></div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="r-we">
          <h2 id="r-we">What we do</h2>
          <ul>{WE.map((t) => <li key={t}>{t}</li>)}</ul>
          <p>See <Link href="/how-we-check" className="post-more">how we check</Link> for the full process.</p>
        </section>

        <section aria-labelledby="r-safe" className="legal-safe">
          <h2 id="r-safe">If you or someone else is not safe</h2>
          <p>If you are in danger right now, or thinking about ending your life, please call your local emergency number or go to the nearest hospital. In Nigeria you can call 112.</p>
          <p>We are not a counselling service, but we will not ignore you. If a story or prayer request tells us someone may be at risk, we won’t publish it. Someone on our team will write to you privately, pray with you, and point you to people who can help near you.</p>
          <p>To tell us about a risk, write to <a href={`mailto:${site.email.hello}?subject=Safety`} className="post-more">{site.email.hello}</a>.</p>
        </section>

        <p className="muted body-s">Breaking these rules can mean a post is taken down or an account is closed. Read our <Link href="/terms" className="post-more">terms of use</Link> and <Link href="/privacy" className="post-more">privacy notice</Link>.</p>
      </div>
    </div>
  );
}
