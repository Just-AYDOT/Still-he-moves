"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useMember } from "./useMember";

// "Keep me posted" follows the request, never the person: its updates and answer arrive in your notifications.
// The person who asked sees a link to update their own request instead.
export default function FollowButton({ id, demo }: { id: string; demo: boolean }) {
  const me = useMember();
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { setOn(me.follows.includes(id)); }, [me.follows, id]);
  if (!me.loaded || (!me.enabled && !demo)) return null;
  if (me.mine.includes(id)) return <Link href={`/profile?tab=prayers#p-${id}`} className="follow-btn press">Update your request</Link>;
  if (!me.signedIn && !demo) {
    return <Link href={`/join?next=${encodeURIComponent(`/prayer-wall#p-${id}`)}`} className="follow-btn press"><Bell />Keep me posted</Link>;
  }
  async function toggle() {
    const next = !on;
    setOn(next);
    setBusy(true);
    const r = await fetch(`/api/prayers/${id}/follow`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ on: next }) }).then((x) => x.json()).catch(() => null);
    setBusy(false);
    if (r && typeof r.following === "boolean") setOn(r.following); else setOn(!next);
    me.follows.splice(0, me.follows.length, ...(r?.following ? [...me.follows, id] : me.follows.filter((f) => f !== id)));
  }
  return (
    <button type="button" className="follow-btn press" aria-pressed={on} onClick={toggle} disabled={busy}>
      <Bell on={on} />{on ? "Keeping you posted" : "Keep me posted"}
    </button>
  );
}

function Bell({ on = false }: { on?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M5 13.5V9a5 5 0 0110 0v4.5l1.5 1.5h-13zM8.5 17a1.6 1.6 0 003 0" />
    </svg>
  );
}
