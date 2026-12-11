"use client";
import Image from "next/image";
import Link from "next/link";
import Fire from "./Fire";
import { useMember } from "./useMember";
import { site } from "@/lib/site";

// Visitor welcome (Figma: Home signed out 149:1292). Hidden once someone is signed in.
const FACES = ["portrait-chiamaka", "portrait-okonkwo", "portrait-tolu-ade"];

import { GoogleG } from "./bits";
export default function WelcomeCard({ today, names }: { today: number; names: string[] }) {
  const me = useMember();
  if (me.loaded && me.signedIn) return null;
  const flames = 22;
  const lit = Math.min(flames, today);
  const who = names.length ? `${names.slice(0, 2).join(", ")}${names.length > 2 ? " and others" : ""} shared what God did this week` : "Real people share what God did";
  return (
    <section className="welcome rise" aria-labelledby="welcome-h">
      <p className="welcome-who">
        <span className="faces" aria-hidden="true">
          {FACES.map((f) => <Image key={f} src={`/photos/${f}.jpg`} alt="" width={32} height={32} />)}
        </span>
        {who}
      </p>
      <h1 id="welcome-h">Real people telling what God did.</h1>
      {/* The one-line definition search engines and AI answers quote. Keep it plain and factual. */}
      <p className="welcome-sub">
        {site.name} is a community where Christians share what God has done and pray for one another. We share first-hand stories of healing, provision, deliverance and salvation from all over the world, and every one is read by a person before it goes up.
      </p>
      <div className="welcome-actions">
        {me.loaded && me.enabled ? (
          <Link href="/join" className="w-btn w-btn-light press g-btn"><GoogleG /> Join with Google</Link>
        ) : (
          <Link href="/share" className="w-btn w-btn-light press">Share what God did</Link>
        )}
        <Link href="/how-we-check" className="w-link">How we check</Link>
      </div>
      <div className="welcome-flames" aria-hidden="true">
        {Array.from({ length: flames }, (_, i) => <Fire key={i} seed={i + 5} lit={i < lit} />)}
      </div>
      <p className="welcome-note">{today > 0 ? `${today} ${today === 1 ? "prayer" : "prayers"} prayed today` : "Each flame is a prayer prayed today"}</p>
    </section>
  );
}
