import type { JoinQuote } from "./JoinQuotes";

// Desktop join backdrop: the community's testimonies drift past in three slow columns behind the sign-in card,
// like Inspora's sign-in sitting over its own gallery. Decoration only: hidden from screen readers, still under reduced motion.
export default function JoinWall({ quotes }: { quotes: JoinQuote[] }) {
  if (!quotes.length) return null;
  const cols = [0, 1, 2].map((c) => {
    const list = quotes.map((_, i) => quotes[(i + c * 2) % quotes.length]);
    return [...list, ...list]; // doubled so the loop is seamless
  });
  return (
    <div className="join-wall" aria-hidden="true">
      {cols.map((list, c) => (
        <div key={c} className="join-col" style={{ ["--dur" as string]: `${70 + c * 14}s`, ["--dir" as string]: c === 1 ? "reverse" : "normal" }}>
          {list.map((q, i) => (
            <figure key={i} className="join-tile">
              <blockquote>“{q.quote}”</blockquote>
              <figcaption><span className="hand">{q.name}</span><span>{q.meta}{q.sample && <span className="join-sample">Sample</span>}</span></figcaption>
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}
