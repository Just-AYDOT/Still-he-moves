import type { ReviewLogRow, ReviewerRow } from "@/lib/admin";

// Team tab (team lead only): who can review, and who decided what this week.
export default function TeamTab({ reviewers, log, done, add, toggle }: { reviewers: ReviewerRow[]; log: ReviewLogRow[]; done?: string; add: (f: FormData) => Promise<void>; toggle: (f: FormData) => Promise<void> }) {
  const byWho = new Map<string, number>();
  for (const r of log) byWho.set(r.who, (byWho.get(r.who) ?? 0) + 1);
  const when = (iso: string) => (iso ? new Date(iso).toLocaleString("en-GB", { timeZone: "Africa/Lagos", weekday: "short", hour: "2-digit", minute: "2-digit" }) : "");

  return (
    <div className="nb">
      <p className="muted nb-note">Each reviewer signs in with their own Still He Moves account, using the email you add here. They can check and publish stories, prayers and updates, handle reports and set Today. Only you can add people, remove them and load sample data. Every decision records who made it.</p>

      <div className="nb-grid">
        <div className="nb-card">
          <p className="h-s">Add a reviewer</p>
          {done === "added" && <p className="ok" role="status">Added. They can sign in at stillhemoves.com/admin now.</p>}
          {done === "bad" && <p className="field-error" role="alert">Add a name and a full email address.</p>}
          <form action={add} className="admin-form">
            <label>Name the team will see<input name="name" className="input" required maxLength={60} placeholder="e.g. Tolu A." /></label>
            <label>Email they sign in with<input name="email" type="email" className="input" required placeholder="name@example.com" /></label>
            <button className="btn btn-primary btn-sm no-arrow">Add to the team</button>
          </form>
        </div>

        <div className="nb-card">
          <p className="h-s">Reviewers · {reviewers.filter((r) => r.active).length}</p>
          {reviewers.length === 0 && <p className="muted body-s">No reviewers yet. Add the first one on the left.</p>}
          <ul className="nb-top">
            {reviewers.map((r) => (
              <li key={r.email}>
                <span>
                  <b>{r.name || r.email}</b>
                  <br />
                  <span className="body-s muted">{r.email}{r.active ? "" : " · removed"}</span>
                </span>
                <form action={toggle}>
                  <input type="hidden" name="email" value={r.email} />
                  <input type="hidden" name="active" value={r.active ? "0" : "1"} />
                  <button className="btn btn-outline btn-sm no-arrow">{r.active ? "Remove" : "Add back"}</button>
                </form>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="nb-grid">
        <div className="nb-card">
          <p className="h-s">Decisions in the last 7 days</p>
          {byWho.size === 0 ? (
            <p className="muted body-s">None yet.</p>
          ) : (
            <ul className="nb-top">
              {[...byWho.entries()].sort((a, b) => b[1] - a[1]).map(([who, n]) => (
                <li key={who}><span>{who}</span><span>{n}</span></li>
              ))}
            </ul>
          )}
        </div>
        <div className="nb-card">
          <p className="h-s">Latest decisions</p>
          {log.length === 0 && <p className="muted body-s">None yet.</p>}
          <ul className="nb-top">
            {log.slice(0, 15).map((r, i) => (
              <li key={i}><span>{r.who} · {r.action}</span><span className="body-s muted">{when(r.at)}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
