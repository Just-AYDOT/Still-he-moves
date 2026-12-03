import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Fire from "@/components/v3/Fire";
import { ago } from "@/components/v3/bits";
import { currentMember } from "@/lib/auth";
import { notesFor } from "@/lib/db";

export const metadata: Metadata = { title: "Notifications", robots: { index: false } };
export const dynamic = "force-dynamic";

const ICON = { prayed: "🔥", live: "✓", answered: "✓", review: "•" } as const;

export default async function Notifications() {
  const me = await currentMember();
  if (!me) redirect("/join?next=/notifications");
  const notes = await notesFor(me.uid);
  return (
    <div className="v3">
      <div className="wrap" style={{ maxWidth: 640, paddingBlock: "32px 80px", display: "grid", gap: 12 }}>
        <h1 className="t-title" style={{ fontSize: 38 }}>Notifications</h1>
        {notes.length === 0 && (
          <div className="v3-card" style={{ padding: 24, display: "grid", gap: 8 }}>
            <p className="h-s">Nothing yet</p>
            <p className="muted">When someone prays for your request, or your testimony goes live, you will see it here.</p>
          </div>
        )}
        {notes.map((n, i) => (
          <Link key={i} href={n.href} className={`v3-card note rise note-${n.kind}`} style={{ ["--i" as string]: Math.min(i, 6) }}>
            <span className="note-badge" aria-hidden="true">{n.kind === "prayed" ? <Fire seed={i} /> : ICON[n.kind]}</span>
            <span style={{ display: "grid", gap: 4, flex: 1 }}>
              <b>{n.text}</b>
              {n.sub && <span className="muted body-s">{n.sub}</span>}
            </span>
            <span className="muted body-s" style={{ whiteSpace: "nowrap" }}>{ago(n.at)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
