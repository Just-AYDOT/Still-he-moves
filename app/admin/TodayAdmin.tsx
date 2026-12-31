import { dayKey, getToday, prettyDay } from "@/lib/daily";
import CopyText from "@/components/v3/CopyText";
import { site } from "@/lib/site";
import { TODAY_CARDS } from "@/lib/todayPhotos";
import type { StoryPrivate } from "@/lib/types";
import { dailyClearAction, dailySaveAction } from "./actions";

// The next 7 days of "Today". Each day uses the next entry in lib/dailyList.ts unless the team writes its own here.
export default async function TodayAdmin({ stories }: { stories: StoryPrivate[] }) {
  const keys = Array.from({ length: 7 }, (_, i) => dayKey(new Date(Date.now() + i * 864e5)));
  const days = await Promise.all(keys.map((k) => getToday(k)));
  const live = stories.filter((s) => !s.sample);
  return (
    <div className="admin-list">
      <p className="muted body-s" style={{ maxWidth: "70ch" }}>Each day shows a verse (King James Version), a short word, a prayer and one testimony on the feed and at /today. Change any day below. Leave the testimony on “Pick for me” to rotate through live stories.</p>
      {days.map((t, i) => (
        <details key={t.date} className="admin-item" open={i === 0}>
          <summary>
            <b>{i === 0 ? "Today" : prettyDay(t.date)} · {t.ref}</b>
            <span className="muted body-s">{t.custom ? "Written by the team" : "From the list"}{t.story ? ` · Testimony: ${t.story.title}` : ""}</span>
          </summary>
          <form action={dailySaveAction} className="admin-form">
            <input type="hidden" name="date" value={t.date} />
            <label>Verse reference<input name="ref" className="input" defaultValue={t.ref} required /></label>
            <label>Verse text (check it word for word)<textarea name="verse" className="textarea" defaultValue={t.verse} rows={3} required /></label>
            <label>A word for today (one or two sentences)<textarea name="reflection" className="textarea" defaultValue={t.reflection} rows={2} required /></label>
            <label>Prayer (one line)<input name="prayer" className="input" defaultValue={t.prayer} required /></label>
            <label>Testimony
              <select name="story_slug" className="input" defaultValue={t.pinned ?? ""}>
                <option value="">Pick for me</option>
                {live.map((s) => <option key={s.id} value={s.slug}>{s.title}</option>)}
              </select>
            </label>
            <div className="btn-row">
              <button className="btn btn-primary btn-sm no-arrow">Save this day</button>
            </div>
          </form>
          <div className="ta-post">
            <b>Pictures to post</b>
            <p className="muted body-s">Status is tall, for WhatsApp Status and Stories. Post is for the Instagram and Facebook feeds. Save any changes above first.</p>
            {TODAY_CARDS.map((c) => (
              <div key={c} className="btn-row">
                <span className="ta-name">{c === "verse" ? "Verse" : c === "word" ? "Word" : "Prayer"}</span>
                {(["status", "post"] as const).map((s) => (
                  <a key={s} className="ghost-btn press" href={`/today/${t.date}/card/${c}-${s}.jpg`} download={`still-he-moves-${t.date}-${c}-${s}.jpg`}>{s === "status" ? "Status" : "Post"}</a>
                ))}
              </div>
            ))}
            <CopyText text={`“${t.verse}”\n${t.ref} (KJV)\n\n${t.reflection}\n\n${site.url}/t/${t.date}`} label="Copy the caption" />
          </div>
          {t.custom && <form action={dailyClearAction}><input type="hidden" name="date" value={t.date} /><button className="btn btn-outline btn-sm no-arrow">Go back to the list</button></form>}
        </details>
      ))}
    </div>
  );
}
