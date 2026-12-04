"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { useMember } from "./useMember";

// When accounts are on, writing a testimony needs one. Drafts stay on the phone either way.
import { GoogleG } from "./bits";
export default function ShareGate({ children }: { children: ReactNode }) {
  const me = useMember();
  if (me.loaded && me.enabled && !me.signedIn)
    return (
      <div className="v3">
        <div className="wrap" style={{ maxWidth: 560, paddingBlock: "56px 96px", display: "grid", gap: 16 }}>
          <h1 className="t-title">Join to share your testimony</h1>
          <p className="muted">It takes a minute with Google. A real person behind every testimony is how we keep this place trustworthy. You can still post as Anonymous.</p>
          <div><Link href="/join?next=/share" className="btn btn-primary no-arrow g-btn"><GoogleG /> Join with Google</Link></div>
        </div>
      </div>
    );
  return <>{children}</>;
}
