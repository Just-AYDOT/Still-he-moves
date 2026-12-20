import Link from "next/link";
import type { Numbers as N } from "@/lib/numbers";

const fmt = (n: number) => n.toLocaleString("en-GB");

// The team's numbers: what is coming in, what people respond to, and what they pass on.
// Visitors, pages and referrers live in Vercel Analytics; this page covers what only our own data can say.
export default function Numbers({ n }: { n: N }) {
  const t = n.totals;
  const cols: { key: keyof N["weeks"][number]; label: string }[] = [
    { key: "stories", label: "Testimonies sent" },
    { key: "published", label: "Went live" },
    { key: "prayers", label: "Prayer requests" },
    { key: "prayed", label: "Times prayed" },
    { key: "shares", label: "Shares" },
    { key: "members", label: "New members" },
    { key: "subscribers", label: "Joined Sunday email" },
    { key: "gives", label: "Went to give" },
  ];
  const weeks = [...n.weeks].reverse(); // newest first
  return (
    <div className="nb">
      <p className="muted body-s nb-note">Totals only. Sample entries and test posts are left out. Weeks start on Monday, Lagos time. For visitors, pages and where people come from, open your project in Vercel and choose Analytics.</p>

      <div className="nb-tiles">
        <Tile label="Testimonies live" value={t.published} sub={`${fmt(t.stories)} sent · ${fmt(t.pending)} waiting`} />
        <Tile label="Prayer requests" value={t.prayers} sub={`${fmt(t.answered)} marked answered`} />
        <Tile label="Times prayed" value={t.prayed} sub="Prayer button taps" />
        <Tile label="Amens" value={t.amens} sub="On live testimonies" />
        <Tile label="Members" value={t.members} sub="Signed up" />
        <Tile label="Sunday email" value={t.subscribers} sub={`${fmt(t.unsubscribed)} unsubscribed`} />
      </div>

      <section className="nb-card">
        <h2 className="h-s">Week by week</h2>
        <div className="nb-scroll">
          <table className="nb-table">
            <thead><tr><th scope="col">Week of</th>{cols.map((c) => <th key={c.key} scope="col">{c.label}</th>)}</tr></thead>
            <tbody>
              {weeks.map((w, i) => (
                <tr key={w.label} className={i === 0 ? "nb-now" : undefined}>
                  <th scope="row">{w.label}{i === 0 && <span className="nb-tag">This week</span>}</th>
                  {cols.map((c) => <td key={c.key} className={w[c.key] ? undefined : "nb-zero"}>{fmt(Number(w[c.key]))}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="nb-grid">
        <section className="nb-card">
          <h2 className="h-s">Kinds people respond to</h2>
          {n.kinds.length === 0 ? <p className="muted body-s">No live testimonies yet.</p> : (
            <table className="nb-table nb-list">
              <thead><tr><th scope="col">Kind</th><th scope="col">Live</th><th scope="col">Amens</th></tr></thead>
              <tbody>{n.kinds.map((k) => <tr key={k.kind}><th scope="row">{k.kind}</th><td>{fmt(k.stories)}</td><td>{fmt(k.amens)}</td></tr>)}</tbody>
            </table>
          )}
        </section>
        <section className="nb-card">
          <h2 className="h-s">Most Amens</h2>
          {n.topStories.length === 0 ? <p className="muted body-s">No live testimonies yet.</p> : (
            <ol className="nb-top">{n.topStories.map((s) => <li key={s.slug}><Link className="link-plain" href={`/stories/${s.slug}`}>{s.title}</Link><span>{fmt(s.amens)}</span></li>)}</ol>
          )}
        </section>
        <section className="nb-card">
          <h2 className="h-s">Where stories come from</h2>
          {n.places.length === 0 ? <p className="muted body-s">No places yet.</p> : (
            <ol className="nb-top">{n.places.map((p) => <li key={p.place}><span>{p.place}</span><span>{fmt(p.stories)}</span></li>)}</ol>
          )}
        </section>
        <section className="nb-card">
          <h2 className="h-s">Button taps</h2>
          <table className="nb-table nb-list">
            <thead><tr><th scope="col">What</th><th scope="col">Last 7 days</th><th scope="col">All time</th></tr></thead>
            <tbody>{n.taps.map((x) => <tr key={x.key}><th scope="row">{x.label}</th><td>{fmt(x.week)}</td><td>{fmt(x.total)}</td></tr>)}</tbody>
          </table>
          <p className="muted body-s">{n.since ? `Counting since ${new Date(`${n.since}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.` : "Counting starts once this is live."}</p>
        </section>
      </div>
    </div>
  );
}

function Tile({ label, value, sub }: { label: string; value: number; sub: string }) {
  return (
    <div className="nb-tile">
      <span className="nb-label">{label}</span>
      <span className="nb-value">{fmt(value)}</span>
      <span className="nb-sub">{sub}</span>
    </div>
  );
}
