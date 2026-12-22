"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";
import { tagged } from "@/lib/utm";
import JoinWall from "./JoinWall";
import type { JoinQuote } from "./JoinQuotes";

type Photo = { src: string; thumb: string; focus: string; credit?: { by: string; profile: string; site: string } };
type Props = { date: string; short: string; verse: string; vref: string; reflection: string; prayer: string; photos: Photo[]; shareText: string; url: string; wall: JoinQuote[] };

const SEEN = "today-seen";

// A ringed Today bubble above the feed. Tap opens three full-screen cards, like a Status:
// the verse, the word for today, then the prayer with Share.
export default function TodayBubble(p: Props) {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const startY = useRef<number | null>(null);

  useEffect(() => { try { setSeen(localStorage.getItem(SEEN) === p.date); } catch {} }, [p.date]);

  const close = useCallback(() => { setOpen(false); opener.current?.focus(); }, []);
  const go = useCallback((d: number) => setI((n) => { const m = n + d; if (m > 2) { close(); return n; } return Math.max(0, m); }), [close]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closer.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", key); };
  }, [open, close, go]);

  const start = () => {
    p.photos.forEach((ph) => { const im = new window.Image(); im.src = ph.src; }); // warm the next cards
    setI(0); setOpen(true); setSeen(true);
    try { localStorage.setItem(SEEN, p.date); } catch {}
    track("today_open");
  };

  const wa = `https://wa.me/?text=${encodeURIComponent(`${p.shareText}\n\n${tagged(p.url, "whatsapp", "share", "today")}`)}`;
  const photo = p.photos[i] || p.photos[0];

  return (
    <>
      <button ref={opener} type="button" className={`tb-row rise${seen ? " seen" : ""}`} onClick={start} aria-haspopup="dialog" aria-label={`Open today’s verse, ${p.vref}`}>
        <span className="tb-ring">
          <span><img src={p.photos[0].thumb} alt="" width={66} height={66} decoding="async" style={{ objectPosition: p.photos[0].focus }} /></span>
          <b>Today</b>
        </span>
        <span className="tb-prev">
          <span className="ref">{p.vref}</span>
          <span className="q">“{p.verse}”</span>
          <span className="hint">{seen ? "Seen today · tap to read again" : "Tap to read · 3 cards"}</span>
        </span>
      </button>

      {open && (
        <div className="tb-view" role="dialog" aria-modal="true" aria-label={`Today · ${p.short}`}
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          onTouchStart={(e) => { startY.current = e.touches[0].clientY; }}
          onTouchEnd={(e) => { if (startY.current !== null && e.changedTouches[0].clientY - startY.current > 90) close(); startY.current = null; }}>
          <JoinWall quotes={p.wall} />
          <div className={`tb-stage${i === 2 ? " last" : ""}`}>
            <div className="tb-photo">
              <img key={photo.src} src={photo.src} alt="" style={{ objectPosition: photo.focus }} />
              {photo.credit && (
                <p className="tb-credit">Photo by <a href={photo.credit.profile} target="_blank" rel="noopener noreferrer">{photo.credit.by}</a> on <a href={photo.credit.site} target="_blank" rel="noopener noreferrer">Unsplash</a></p>
              )}
            </div>
            <div className="tb-bars" aria-hidden="true">{[0, 1, 2].map((k) => <i key={k} className={k <= i ? "on" : ""} />)}</div>
            <div className="tb-top">
              <span className="tb-tag">Today · {p.short}</span>
              <button ref={closer} type="button" className="tb-x" onClick={close} aria-label="Close">×</button>
            </div>
            <button type="button" className="tb-tap prev" onClick={() => go(-1)} aria-label="Previous card" disabled={i === 0} />
            <button type="button" className="tb-tap nxt" onClick={() => go(1)} aria-label={i === 2 ? "Close" : "Next card"} />
            <div className="tb-panel" aria-live="polite">
              {i === 0 && (<>
                <p className="big">“{p.verse}”</p>
                <cite>{p.vref} · KJV</cite>
                <span className="next" aria-hidden="true">Tap for more →</span>
              </>)}
              {i === 1 && (<>
                <span className="lab">A word for today</span>
                <p className="big">{p.reflection}</p>
                <span className="next" aria-hidden="true">Tap for more →</span>
              </>)}
              {i === 2 && (<>
                <span className="lab">Pray today’s prayer</span>
                <p className="pr">{p.prayer}</p>
                <div className="tb-acts">
                  <a className="solid press" href={wa} target="_blank" rel="noopener noreferrer" onClick={() => track("today_share")}>Share on WhatsApp</a>
                  <a className="line press" href="/today">Open today’s page</a>
                </div>
              </>)}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
