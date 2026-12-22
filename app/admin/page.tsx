import type { Metadata } from "next";
import Link from "next/link";
import { isAdmin } from "@/lib/admin";
import { adminPrayers, adminStories, isDemo, openReports, pendingPrayerUpdates, sampleCount, subscriberCount } from "@/lib/db";
import { getNumbers } from "@/lib/numbers";
import { PARTS } from "@/lib/site";
import Numbers from "./Numbers";
import TodayAdmin from "./TodayAdmin";
import { closeReportAction, loadSamplesAction, logoutAction, prayerStatusAction, prayerUpdateAction, removeSamplesAction, storyEditAction, storyHeadlineAction, storyPhotoRemoveAction, storyStatusAction } from "./actions";
import LoginForm from "./LoginForm";
import "./admin.css";

export const metadata: Metadata = { title: "Team", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ tab?: string; done?: string }> }) {
  const sp = await searchParams;
  const tab = sp.tab ?? "stories";

  if (!process.env.ADMIN_PASSWORD) {
    return <Shell><p className="card">Set <code>ADMIN_PASSWORD</code> in the hosting settings to turn on the team page.</p></Shell>;
  }
  if (!(await isAdmin())) {
    return <Shell><LoginForm /></Shell>;
  }
  if (isDemo()) {
    return <Shell><p className="card">Connect Firebase (see the README) to start reviewing real stories. In preview mode nothing is saved.</p></Shell>;
  }

  const [pending, published, prayers, livePrayers, subs, samples, reports, updates, numbers] = await Promise.all([adminStories("pending"), adminStories("published"), adminPrayers("pending"), adminPrayers("published"), subscriberCount(), sampleCount(), openReports(), pendingPrayerUpdates(), tab === "numbers" ? getNumbers() : null]);

  return (
    <Shell>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
        <nav style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link className={`chip ${tab === "stories" ? "chip-soft" : "chip-line"}`} href="/admin?tab=stories">Stories to review · {pending.length}</Link>
          <Link className={`chip ${tab === "prayers" ? "chip-soft" : "chip-line"}`} href="/admin?tab=prayers">Prayers to review · {prayers.length + updates.length}</Link>
          <Link className={`chip ${tab === "live" ? "chip-soft" : "chip-line"}`} href="/admin?tab=live">Live · {published.length + livePrayers.length}</Link>
          <Link className={`chip ${tab === "reports" ? "chip-soft" : "chip-line"}`} href="/admin?tab=reports">Reports · {reports.length}</Link>
          <Link className={`chip ${tab === "samples" ? "chip-soft" : "chip-line"}`} href="/admin?tab=samples">Sample entries · {samples}</Link>
          <Link className={`chip ${tab === "today" ? "chip-soft" : "chip-line"}`} href="/admin?tab=today">Today</Link>
          <Link className={`chip ${tab === "numbers" ? "chip-soft" : "chip-line"}`} href="/admin?tab=numbers">Numbers</Link>
          <span className="chip chip-line">Sunday email subscribers · {subs}</span>
        </nav>
        <form action={logoutAction}><button className="btn btn-outline btn-sm no-arrow">Sign out</button></form>
      </div>

      {tab === "stories" && (
        <div className="admin-list">
          {pending.length === 0 && <p className="card muted">Nothing waiting. 🙏</p>}
          {pending.map((s) => (
            <details key={s.id} className="admin-item" open={pending.length <= 3}>
              <summary>
                <b>{s.title}</b>
                <span className="muted body-s">{s.category} · {s.city || "no city"} · {s.author_name} · {s.language} · {new Date(s.created_at).toLocaleString("en-GB", { timeZone: "Africa/Lagos" })}</span>
              </summary>
              <p className="body-s"><b>Contact (private):</b> {s.contact || "none given (can't check by phone)"} {s.consent ? "· consent given" : "· NO consent"}{s.happened_on ? ` · happened ${s.happened_on}` : ""}</p>
              {s.has_photo && (
                <div className="admin-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/api/story-photo/${s.id}`} alt={`Photo sent with “${s.title}”`} />
                  <form action={storyPhotoRemoveAction}><input type="hidden" name="id" value={s.id} /><button className="btn btn-outline btn-sm no-arrow">Remove photo</button></form>
                </div>
              )}
              <form action={storyEditAction} className="admin-form">
                <input type="hidden" name="id" value={s.id} />
                <label>Title (a clear headline: what God did, e.g. “Healed of seizures after three years”)<input name="title" className="input" defaultValue={s.title} /></label>
                <label>Summary for Google and link previews (optional, one or two sentences, about 150 characters)<textarea name="summary" className="textarea" defaultValue={s.summary ?? ""} rows={2} maxLength={200} /></label>
                {s.body ? (
                  <label>Testimony<textarea name="body" className="textarea" defaultValue={s.body} rows={10} /></label>
                ) : (
                  PARTS.map((p) => (
                    <label key={p.key}>{p.title}<textarea name={p.key} className="textarea" defaultValue={s[p.key]} rows={5} /></label>
                  ))
                )}
                <label>Pull quote (optional, shown large and on share images)<input name="pull_quote" className="input" defaultValue={s.pull_quote ?? ""} /></label>
                <label>Team note (private: who called, what was checked)<textarea name="admin_note" className="textarea" defaultValue={s.admin_note ?? ""} rows={2} /></label>
                <button className="btn btn-outline btn-sm no-arrow">Save edits</button>
              </form>
              <div className="btn-row">
                <form action={storyStatusAction}><input type="hidden" name="id" value={s.id} /><input type="hidden" name="status" value="published" /><button className="btn btn-primary btn-sm no-arrow">Publish (storyteller approved)</button></form>
                <form action={storyStatusAction}><input type="hidden" name="id" value={s.id} /><input type="hidden" name="status" value="rejected" /><button className="btn btn-outline btn-sm no-arrow">Don’t publish</button></form>
              </div>
            </details>
          ))}
        </div>
      )}

      {tab === "numbers" && numbers && <Numbers n={numbers} />}
      {tab === "today" && <TodayAdmin stories={published} />}

      {tab === "reports" && (
        <div className="admin-list">
          {reports.length === 0 && <p className="card muted">No open reports.</p>}
          {reports.map((r) => {
            const [kind, ref] = r.target.split(":");
            return (
              <div key={r.id} className="admin-item">
                <p><b>{r.reason}</b></p>
                {r.note && <p className="body-s">{r.note}</p>}
                <p className="body-s muted">{kind === "story" ? <Link href={`/stories/${ref}`} className="link-plain">Story: {ref}</Link> : `Prayer request ${ref} (see the Live tab)`} · {r.created_at && new Date(r.created_at).toLocaleString("en-GB", { timeZone: "Africa/Lagos" })}</p>
                <form action={closeReportAction}><input type="hidden" name="id" value={r.id} /><button className="btn btn-outline btn-sm no-arrow">Mark as handled</button></form>
              </div>
            );
          })}
        </div>
      )}

      {tab === "samples" && (
        <div className="card" style={{ display: "grid", gap: 14, maxWidth: 680 }}>
          <p className="h-s">Sample entries for testing</p>
          <p className="muted">Loads 6 testimonies and 6 prayer requests so you can see the feed and prayer wall full. Each one shows a “Sample” tag on the site and never counts towards the numbers on the home page. Remove them all before you tell people about the site.</p>
          {sp.done === "loaded" && <p className="ok" role="status">Sample entries loaded. They are live on the site now.</p>}
          {sp.done === "removed" && <p className="ok" role="status">All sample entries were removed.</p>}
          <p className="body-s">On the site now: <b>{samples}</b> sample {samples === 1 ? "entry" : "entries"}.</p>
          <div className="btn-row">
            <form action={loadSamplesAction}><button className="btn btn-primary btn-sm no-arrow">Load sample entries</button></form>
            <form action={removeSamplesAction}><button className="btn btn-outline btn-sm no-arrow" disabled={samples === 0}>Remove all samples</button></form>
          </div>
        </div>
      )}

      {tab === "prayers" && (
        <div className="admin-list">
          {prayers.length === 0 && updates.length === 0 && <p className="card muted">Nothing waiting. 🙏</p>}
          {updates.map(({ prayer, update }) => (
            <div key={update.id} className="admin-item">
              <p className="body-s muted">Update from {prayer.name} on their request: “{prayer.body.slice(0, 120)}{prayer.body.length > 120 ? "…" : ""}”</p>
              <p className="pw-text">{update.text}</p>
              <div className="btn-row">
                <form action={prayerUpdateAction}><input type="hidden" name="prayer" value={prayer.id} /><input type="hidden" name="update" value={update.id} /><input type="hidden" name="status" value="published" /><button className="btn btn-primary btn-sm no-arrow">Show on the wall</button></form>
                <form action={prayerUpdateAction}><input type="hidden" name="prayer" value={prayer.id} /><input type="hidden" name="update" value={update.id} /><input type="hidden" name="status" value="hidden" /><button className="btn btn-outline btn-sm no-arrow">Hide</button></form>
              </div>
            </div>
          ))}
          {prayers.map((p) => (
            <div key={p.id} className="admin-item">
              <p className="pw-text">{p.body}</p>
              <p className="body-s muted">{p.name}{p.city ? ` · ${p.city}` : ""}{p.contact ? ` · contact: ${p.contact}` : ""}</p>
              <div className="btn-row">
                <PrayerBtn id={p.id} status="published" label="Show on the wall" primary />
                <PrayerBtn id={p.id} status="hidden" label="Hide" />
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "live" && (
        <div className="admin-list">
          <h2 className="h-s">Live stories</h2>
          {published.map((s) => (
            <div key={s.id} className="admin-item row">
              <Link href={`/stories/${s.slug}`} className="link-plain">{s.title}</Link>
              <span className="muted body-s">{s.amen_count} Amen{s.contact ? ` · ${s.contact}` : ""}</span>
              <form action={storyStatusAction}><input type="hidden" name="id" value={s.id} /><input type="hidden" name="status" value="withdrawn" /><button className="btn btn-outline btn-sm no-arrow">Withdraw</button></form>
              <details style={{ flexBasis: "100%" }}>
                <summary className="body-s">Edit headline and summary</summary>
                <form action={storyHeadlineAction} className="admin-form">
                  <input type="hidden" name="id" value={s.id} />
                  <label>Headline<input name="title" className="input" defaultValue={s.title} required /></label>
                  <label>Summary for Google and link previews (about 150 characters)<textarea name="summary" className="textarea" defaultValue={s.summary ?? ""} rows={2} maxLength={200} /></label>
                  <button className="btn btn-outline btn-sm no-arrow">Save</button>
                </form>
              </details>
            </div>
          ))}
          <h2 className="h-s" style={{ marginTop: 24 }}>Prayers on the wall</h2>
          {livePrayers.map((p) => (
            <div key={p.id} className="admin-item row">
              <span>{p.body}</span>
              <span className="muted body-s">{p.pray_count} praying{p.contact ? ` · ${p.contact}` : ""}</span>
              <div className="btn-row">
                <PrayerBtn id={p.id} status="answered" label="Mark answered" />
                <PrayerBtn id={p.id} status="hidden" label="Hide" />
              </div>
            </div>
          ))}
        </div>
      )}
    </Shell>
  );
}

function PrayerBtn({ id, status, label, primary = false }: { id: string; status: string; label: string; primary?: boolean }) {
  return (
    <form action={prayerStatusAction}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status} />
      <button className={`btn btn-sm no-arrow ${primary ? "btn-primary" : "btn-outline"}`}>{label}</button>
    </form>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <section className="section bg-paper">
      <div className="wrap" style={{ display: "grid", gap: 24 }}>
        <h1 className="h-section">Team <em>review.</em></h1>
        {children}
      </div>
    </section>
  );
}
