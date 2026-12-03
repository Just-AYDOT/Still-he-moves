"use client";
import Image from "next/image";
import Link from "next/link";
import Fire from "./Fire";
import { useMember } from "./useMember";

// Visitor welcome (Figma: Home signed out 149:1292). Hidden once someone is signed in.
const FACES = ["portrait-chiamaka", "portrait-okonkwo", "portrait-tolu-ade"];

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
      <p className="welcome-sub">Read testimonies from Nigeria and beyond. Pray for someone. When your answer comes, tell it here.</p>
      <div className="welcome-actions">
        {me.loaded && me.enabled ? (
          <Link href="/join" className="w-btn w-btn-light press">Join with Google</Link>
        ) : (
          <Link href="/share" className="w-btn w-btn-light press">Share what God did</Link>
        )}
        <Link href="/how-we-check" className="w-btn w-btn-ghost press">How we check stories</Link>
      </div>
      <div className="welcome-flames" aria-hidden="true">
        {Array.from({ length: flames }, (_, i) => <Fire key={i} seed={i + 5} lit={i < lit} />)}
      </div>
      <p className="welcome-note">
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2l2.2 2.2 4.8-4.9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        {today > 0 ? `${today} ${today === 1 ? "prayer" : "prayers"} prayed today. Every story is read by a person first.` : "Each flame is a prayer prayed today. Every story is read by a person first."}
      </p>
    </section>
  );
}
