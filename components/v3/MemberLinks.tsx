"use client";
import Link from "next/link";
import { initials } from "./bits";
import { useMember } from "./useMember";

export default function MemberLinks({ drawer = false }: { drawer?: boolean }) {
  const me = useMember();
  if (!me.loaded || !me.enabled) return null;
  if (drawer)
    return me.signedIn ? (
      <>
        <Link href="/notifications">Notifications</Link>
        <Link href="/profile">Your profile</Link>
      </>
    ) : (
      <Link href="/join">Join or sign in</Link>
    );
  return me.signedIn ? (
    <>
      <Link href="/notifications" className="theme-btn press" aria-label="Notifications">
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 8a5 5 0 0110 0v3.5l1.5 2.5h-13L5 11.5V8zM8 16.5a2 2 0 004 0" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
      </Link>
      <Link href="/profile" className="av sm press" aria-label="Your profile" style={{ textDecoration: "none" }}>{initials(me.name || "?")}</Link>
    </>
  ) : (
    <Link href="/join" className="ghost-btn press">Join</Link>
  );
}
