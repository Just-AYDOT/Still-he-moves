"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";
import { SHARE_LABEL, useShareCard } from "@/lib/useShareCard";
import { ShareIcon } from "./bits";
import JoinWall from "./JoinWall";
import type { JoinQuote } from "./JoinQuotes";

type Photo = { src: string; thumb: string; focus: string; credit?: { by: string; profile: string; site: string } };
type Props = { date: string; short: string; verse: string; vref: string; reflection: string; prayer: string; photos: Photo[]; shareText: string; url: string; wall: JoinQuote[] };

const SEEN = "today-seen";
const CARDS = ["verse", "word", "prayer"];
const SHORT = { idle: "Share", busy: "Loading…", ready: "Tap to share", saved: "Saved", failed: "Try again" };

// A ringed Today bubble above the feed. Tap opens three full-screen cards, like a Status:
// the verse, the word for today, then the prayer with Share.
export default function TodayBubble(p: Props) {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const startPt = useRef<{ x: number; y: number } | null>(null);
  const [paused, setPaused] = useState(false);
  const [auto, setAuto] = useState(true);
  const holdTimer = useRef<number | null>(null);
  const held = useRef(false);

  // Like a Status: each card plays for a time that fits its words, then moves on. The last card waits.
  const texts = [p.verse, p.reflection, p.prayer];
  const dur = (k: number) => Math.min(10, Math.max(5, 3 + texts[k].length * 0.04));

  useEffect(() => { try { setSeen(localStorage.getItem(SEEN) === p.date); } catch {} }, [p.date]);

  const close = useCallback(() => { setOpen(false); opener.current?.focus(); }, []);
  const go = useCallback((d: number) => setI((n) => { const m = n + d; if (m > 2) { close(); return n; } return Math.max(0, m); }), [close]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closer.current?.focus();
    setAuto(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const vis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", vis);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", key); document.removeEventListener("visibilitychange", vis); };
  }, [open, close, go]);

  const start = () => {
    p.photos.forEach((ph) => { const im = new window.Image(); im.src = ph.src; }); // warm the next cards
    setI(0); setPaused(false); setOpen(true); setSeen(true);
    try { localStorage.setItem(SEEN, p.date); } catch {}
    track("today_open");
  };

  const down = (e: React.PointerEvent) => {
    startPt.current = { x: e.clientX, y: e.clientY };
    held.current = false;
    holdTimer.current = window.setTimeout(() => { held.current = true; setPaused(true); }, 220);
  };
  const up = (e: React.PointerEvent) => {
    if (holdTimer.current) window.clearTimeout(holdTimer.current);
    setPaused(false);
    const s0 = startPt.current; startPt.current = null;
    if (!s0) return;
    const dx = e.clientX - s0.x, dy = e.clientY - s0.y;
    if (dy > 90 && Math.abs(dy) > Math.abs(dx)) { held.current = true; close(); return; }
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { held.current = true; go(dx < 0 ? 1 : -1); }
  };
  const tap = (d: number) => { if (held.current) { held.current = false; return; } go(d); };

  const wa = `https://wa.me/?text=${encodeURIComponent(`${p.shareText}\n\n${p.url}`)}`;
  const photo = p.photos[i] || p.photos[0];
  // Share sends the card on screen as a picture. The cards wait while it is being fetched or is ready to send.
  const { state: sharing, share } = useShareCard(`/today/${p.date}/card/${CARDS[i]}-status.jpg`, `still-he-moves-${p.date}-${CARDS[i]}.jpg`);
  const wait = paused || sharing !== "idle";

  return (
    <>
      <section className="tb-sec rise" aria-labelledby="tb-h">
      <header className="tb-head">
        <h2 id="tb-h">Today’s word</h2>
        <span>{p.short}</span>
      </header>
      <button ref={opener} type="button" className={`tb-row${seen ? " seen" : ""}`} onClick={start} aria-haspopup="dialog" aria-label={`Open today’s verse, ${p.vref}`}>
        <span className="tb-ring">
          <span><img src={p.photos[0].thumb} alt="" width={66} height={66} decoding="async" style={{ objectPosition: p.photos[0].focus }} /></span>
          <b>Today</b>
        </span>
        <span className="tb-prev">
          <span className="ref">{p.vref}</span>
          <span className="q">“{p.verse}”</span>
          <span className="hint">{seen ? "Seen today · tap to read again" : "Verse, a word and a prayer · tap to open"}</span>
        </span>
      </button>
      </section>

      {open && (
        <div className="tb-view" role="dialog" aria-modal="true" aria-label={`Today · ${p.short}`}
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          onPointerDown={down} onPointerUp={up} onPointerCancel={() => { if (holdTimer.current) window.clearTimeout(holdTimer.current); setPaused(false); startPt.current = null; }}>
          <JoinWall quotes={p.wall} />
          <div className={`tb-stage${i === 2 ? " last" : ""}${paused ? " paused" : ""}`}>
            <div className="tb-photo">
              <img key={photo.src} src={photo.src} alt="" style={{ objectPosition: photo.focus }} />
              {photo.credit && (
                <p className="tb-credit">Photo by <a href={photo.credit.profile} target="_blank" rel="noopener noreferrer">{photo.credit.by}</a> on <a href={photo.credit.site} target="_blank" rel="noopener noreferrer">Unsplash</a></p>
              )}
            </div>
            <div className="tb-bars" aria-hidden="true">
              {[0, 1, 2].map((k) => (
                <i key={k}>
                  {k < i && <b className="full" />}
                  {k === i && (auto
                    ? <b key={`run-${i}`} className="run" style={{ animationDuration: `${dur(k)}s`, animationPlayState: wait ? "paused" : "running" }} onAnimationEnd={() => { if (i < 2) go(1); }} />
                    : <b className="full" />)}
                </i>
              ))}
            </div>
            <div className="tb-top">
              <span className="tb-tag">Today · {p.short}</span>
              <button type="button" className="tb-share press" onClick={share} disabled={sharing === "busy"} aria-live="polite" aria-label={sharing === "idle" ? "Share this card as a picture" : undefined}><ShareIcon />{SHORT[sharing]}</button>
              <button ref={closer} type="button" className="tb-x" onClick={close} aria-label="Close">×</button>
            </div>
            <button type="button" className="tb-tap prev" onClick={() => tap(-1)} aria-label="Previous card" disabled={i === 0} />
            <button type="button" className="tb-tap nxt" onClick={() => tap(1)} aria-label={i === 2 ? "Close" : "Next card"} />
            <div className="tb-panel" aria-live="polite">
              {i === 0 && (<>
                <p className="big">“{p.verse}”</p>
                <cite>{p.vref} · KJV</cite>
              </>)}
              {i === 1 && (<>
                <span className="lab">A word for today</span>
                <p className="big">{p.reflection}</p>
              </>)}
              {i === 2 && (<>
                <span className="lab">Pray today’s prayer</span>
                <p className="pr">{p.prayer}</p>
                <div className="tb-acts">
                  <button type="button" className="solid press" onClick={share} disabled={sharing === "busy"}>{SHARE_LABEL[sharing]}</button>
                  <a className="line press" href={wa} target="_blank" rel="noopener noreferrer" onClick={() => track("today_share")}>Send in a chat</a>
                  <a className="line press" href="/today">Today’s page</a>
                </div>
              </>)}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
