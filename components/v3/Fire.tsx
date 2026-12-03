// Animated fire (Figma: Fire component set). Lit flames flicker on a loop; "waiting" flames are grey and still.
// Each flame gets its own duration and delay so no two move together. Reduced motion: still flames.
export default function Fire({ lit = true, seed = 0, className = "", label }: { lit?: boolean; seed?: number; className?: string; label?: string }) {
  const dur = 1.6 + ((seed * 37) % 9) / 10; // 1.6s to 2.4s
  const delay = -(((seed * 53) % 17) / 10);
  return (
    <span
      className={`fire ${lit ? "lit" : "waiting"} ${className}`}
      style={{ ["--fd" as string]: `${dur}s`, ["--fdl" as string]: `${delay}s` }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <svg viewBox="0 0 16 20">
        <g className="g-outer"><path className="f-outer" d="M8 0.5C9.6 3.4 13.8 6.4 13.8 11.6 13.8 15.8 11.2 19.5 8 19.5S2.2 15.8 2.2 11.6C2.2 8.9 3.6 7 4.8 5.8 4.9 7.9 5.7 9.1 6.7 9.5 6.3 6.2 6.9 3.1 8 0.5Z" /></g>
        <g className="g-inner"><path className="f-inner" d="M8 7.4C9.2 9.4 11.3 11.2 11.3 14 11.3 16.5 9.8 18.4 8 18.4S4.7 16.5 4.7 14C4.7 12.4 5.4 11.3 6.2 10.6 6.4 11.9 6.9 12.6 7.4 12.8 7.2 10.9 7.4 9 8 7.4Z" /></g>
        <g className="g-core"><path className="f-core" d="M8 12.2C8.8 13.4 9.7 14.3 9.7 15.8 9.7 17 8.9 17.9 8 17.9S6.3 17 6.3 15.8C6.3 14.4 7.3 13.4 8 12.2Z" /></g>
      </svg>
    </span>
  );
}
