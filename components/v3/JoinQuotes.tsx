"use client";
import { useEffect, useState } from "react";

export type JoinQuote = { quote: string; name: string; meta: string; sample: boolean };

// Join screen: one testimony at a time, changing every few seconds (Figma: Join, left panel).
// Crossfades in place; holds still for anyone who prefers reduced motion, and pauses while hovered or focused.
export default function JoinQuotes({ quotes }: { quotes: JoinQuote[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (quotes.length < 2 || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % quotes.length), 6500);
    return () => clearInterval(t);
  }, [quotes.length, paused]);
  if (!quotes.length) return null;
  return (
    <div className="join-quotes" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {quotes.map((q, n) => (
        <figure key={n} className="join-quote" data-on={n === i} aria-hidden={n !== i}>
          <blockquote>“{q.quote}”</blockquote>
          <figcaption>
            <span className="hand">— {q.name}</span>
            <span>{q.meta}{q.sample && <span className="join-sample">Sample</span>}</span>
          </figcaption>
        </figure>
      ))}
      {quotes.length > 1 && (
        <div className="join-dots" aria-hidden="true">
          {quotes.map((_, n) => <span key={n} data-on={n === i} />)}
        </div>
      )}
    </div>
  );
}
