import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Terms of use | Still He Moves" },
  description: "The terms for using Still He Moves: your testimony stays yours, what you allow us to do with it, accounts, giving, and how to reach us.",
  alternates: { canonical: "/terms" },
};

const UPDATED = "22 December 2026";

export default function Terms() {
  return (
    <div className="v3">
      <div className="page-in narrow legal">
        <header className="page-head rise">
          <h1>Terms of use</h1>
          <p>The plain version of the agreement between you and Still He Moves. Last updated {UPDATED}.</p>
        </header>

        <section aria-labelledby="t-who">
          <h2 id="t-who">Who we are</h2>
          <p>Still He Moves is run by a small team in Lagos, Nigeria, as {site.donate.payee}. “We” and “us” means that team. You can reach us at <a href={`mailto:${site.email.hello}`} className="post-more">{site.email.hello}</a>.</p>
        </section>

        <section aria-labelledby="t-use">
          <h2 id="t-use">Using Still He Moves</h2>
          <ul>
            <li>Reading, sharing and praying are free.</li>
            <li>You need to be 13 or older to share a testimony, post a prayer request or make an account. If you are under 18, ask a parent or guardian first.</li>
            <li>Follow our <Link href="/rules" className="post-more">community rules</Link>. They are part of these terms.</li>
          </ul>
        </section>

        <section aria-labelledby="t-yours">
          <h2 id="t-yours">Your testimony stays yours</h2>
          <p>You own what you write. When you send it to us, you allow us to:</p>
          <ul>
            <li>check it with you, and publish it on Still He Moves under the name you chose or as Anonymous;</li>
            <li>give it a clear title, fix spelling, shorten it slightly, and take out details that could identify or harm someone, without changing what happened;</li>
            <li>show it in share images, link previews, our emails and the daily page;</li>
            <li>post it on our social media accounts, but only if you said yes when we checked it with you.</li>
          </ul>
          <p>You can ask us to take your story or prayer request down at any time, and we will do it within two days. We can’t recall copies that other people already shared or saved.</p>
          <p>By sending a testimony you confirm it is true, it is yours to tell, and anyone named in it has agreed.</p>
        </section>

        <section aria-labelledby="t-account">
          <h2 id="t-account">Accounts</h2>
          <p>Keep your sign-in to yourself. We may pause or close an account that breaks the community rules, and remove what it posted. You can close your account by writing to us.</p>
        </section>

        <section aria-labelledby="t-give">
          <h2 id="t-give">Giving</h2>
          <p>Gifts are voluntary and help keep Still He Moves running. They are processed by Paystack, and we never see your card details. If you gave by mistake, write to us within 14 days and we will look into a refund.</p>
        </section>

        <section aria-labelledby="t-limits">
          <h2 id="t-limits">What we can’t promise</h2>
          <ul>
            <li>Testimonies are personal accounts. We check them with care, but we can’t prove every detail.</li>
            <li>Nothing on Still He Moves is medical, legal or financial advice. Never stop treatment because of something you read here.</li>
            <li>We work to keep the site running and safe, but it may sometimes be unavailable or have mistakes.</li>
            <li>As far as the law allows, we are not responsible for losses that come from using the site or from what other people post.</li>
          </ul>
        </section>

        <section aria-labelledby="t-change">
          <h2 id="t-change">Changes and the law</h2>
          <p>If we change these terms we will update the date at the top, and tell account holders by email about any big change. These terms are governed by the laws of the Federal Republic of Nigeria.</p>
        </section>

        <p className="muted body-s">How we handle your details is in our <Link href="/privacy" className="post-more">privacy notice</Link>.</p>
      </div>
    </div>
  );
}
