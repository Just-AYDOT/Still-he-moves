import Link from "next/link";
import type { Prayer } from "@/lib/types";
import Fire from "./Fire";
import PrayButton from "./PrayButton";
import { initials } from "./bits";

// Right rail on the feed: three open requests to pray for today.
export default function PrayRail({ prayers, demo }: { prayers: Prayer[]; demo: boolean }) {
  const open = prayers.filter((p) => p.status === "published").slice(0, 3);
  return (
    <section className="v3-card rail-card" aria-labelledby="pray-today">
      <h2 id="pray-today"><Fire seed={3} /> Pray for these today</h2>
      {open.length === 0 && <p className="muted body-s">No open requests right now.</p>}
      {open.map((p) => (
        <div key={p.id} className="rail-req">
          <p className="rail-who" style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span className="av sm" aria-hidden="true">{initials(p.name)}</span>
            {p.name}
            {(demo || p.sample) && <span className="sample-tag">Sample</span>}
          </p>
          <p>{p.body}</p>
          <PrayButton name={p.name} id={p.id} count={p.pray_count} demo={demo} />
        </div>
      ))}
      <Link href="/prayer-wall" className="post-more">Open the prayer wall →</Link>
    </section>
  );
}
