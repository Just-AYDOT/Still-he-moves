"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export type JoinQuote = { quote: string; name: string; meta: string; sample: boolean };

// Join screen carousel: testimony cards slide past on their own, the next one peeks in,
// and people can swipe or drag between them. Pauses while touched, hovered or focused.
export default function JoinQuotes({ quotes }: { quotes: JoinQuote[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((n: number) => {
    const el = track.current;
    const card = el?.children[n] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, []);

  // Which card is in front, from the scroll position.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setI(Number((e.target as HTMLElement).dataset.n)); }),
      { root: el, threshold: 0.6 },
    );
    Array.from(el.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [quotes.length]);

  useEffect(() => {
    if (quotes.length < 2 || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go((i + 1) % quotes.length), 4500);
    return () => clearTimeout(t);
  }, [i, paused, quotes.length, go]);

  if (!quotes.length) return null;
  return (
    <div
      className="join-quotes"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setTimeout(() => setPaused(false), 2500)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="join-track" ref={track} role="group" aria-roledescription="carousel" aria-label="Testimonies from the community">
        {quotes.map((q, n) => (
          <figure key={n} data-n={n} className="join-quote" data-on={n === i} aria-roledescription="slide" aria-label={`${n + 1} of ${quotes.length}`}>
            <blockquote>“{q.quote}”</blockquote>
            <figcaption>
              <span className="hand">— {q.name}</span>
              <span>{q.meta}{q.sample && <span className="join-sample">Sample</span>}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {quotes.length > 1 && (
        <div className="join-dots">
          {quotes.map((_, n) => (
            <button key={n} type="button" data-on={n === i} aria-label={`Show testimony ${n + 1}`} aria-current={n === i} onClick={() => go(n)}><span /></button>
          ))}
        </div>
      )}
    </div>
  );
}
