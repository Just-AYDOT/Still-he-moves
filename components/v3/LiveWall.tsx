"use client";
import { useEffect, useState } from "react";
import Fire from "./Fire";
import { ago } from "./bits";

type Ev = { prayer_name: string; at: string; you?: boolean };
type Activity = { recent: Ev[]; today: number; week: number };

// The prayer wall's hero, kept live: your own prayer lights a flame and appears at once,
// and the Live card refreshes every 30s while the tab is open.
export default function LiveWall({ initial, demo }: { initial: Activity; demo: boolean }) {
  const [a, setA] = useState<Activity>(initial);
  const [, tick] = useState(0);

  useEffect(() => {
    const onPrayed = (e: Event) => {
      const name = (e as CustomEvent).detail?.name ?? "Someone";
      setA((s) => ({ recent: [{ prayer_name: name, at: new Date().toISOString(), you: true }, ...s.recent].slice(0, 4), today: s.today + 1, week: s.week + 1 }));
    };
    window.addEventListener("prayed", onPrayed);
    let t: ReturnType<typeof setInterval> | undefined;
    if (!demo) {
      t = setInterval(async () => {
        if (document.hidden) return;
        const r = await fetch("/api/pray", { cache: "no-store" }).then((x) => x.json()).catch(() => null);
        if (r && Array.isArray(r.recent)) setA((s) => ({ ...r, recent: mergeYou(r.recent, s.recent) }));
      }, 30000);
    }
    const clock = setInterval(() => tick((n) => n + 1), 30000);
    return () => { window.removeEventListener("prayed", onPrayed); if (t) clearInterval(t); clearInterval(clock); };
  }, [demo]);

  const flames = 48;
  const lit = Math.min(flames, a.week);
  return (
    <>
      <div className="live-card" aria-live="polite">
        <div className="live-head"><span className="live-dot" aria-hidden="true" /><b>Live</b> · prayers on the wall</div>
        {a.recent.length === 0 && <p className="live-item">No prayers yet. Tap “I prayed” on a request below and it shows here.</p>}
        {a.recent.map((e, i) => (
          <p key={`${e.at}-${i}`} className={`live-item${i === 0 && e.you ? " is-new" : ""}`}>
            <Fire seed={i + 1} />
            <span>{e.you ? "You" : "Someone"} prayed for {e.prayer_name === "Someone" ? "a" : `${e.prayer_name}’s`} request</span>
            <span className="t">{ago(e.at)}</span>
          </p>
        ))}
      </div>
      <div className="flame-field" aria-hidden="true">
        {Array.from({ length: flames }, (_, i) => <Fire key={i} seed={i} lit={i < lit} className={i === lit - 1 && a.recent[0]?.you ? "just-lit" : ""} />)}
      </div>
      <p className="flame-note">{a.week === 0 ? "Each flame lights when someone prays." : `${a.week} ${a.week === 1 ? "prayer" : "prayers"} this week${a.today ? `, ${a.today} today` : ""}. Each flame is one of them.`}</p>
    </>
  );
}

function mergeYou(server: Ev[], mine: Ev[]) {
  // keep "You" on events the server now reports, by matching time within a minute
  const yours = mine.filter((m) => m.you);
  return server.map((e) => (yours.some((y) => y.prayer_name === e.prayer_name && Math.abs(Date.parse(y.at) - Date.parse(e.at)) < 60000) ? { ...e, you: true } : e));
}
