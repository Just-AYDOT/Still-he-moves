// Animated fire (Figma: Fire component set). Built from layered, masked gradients so it reads as real flame:
// a soft glow, a red-orange body that licks and sways, a yellow heart and a near-white base.
// Each flame gets its own timing so no two move together. "Waiting" flames are a still grey silhouette.
// Reduced motion: still flames.
export default function Fire({ lit = true, seed = 0, className = "", label }: { lit?: boolean; seed?: number; className?: string; label?: string }) {
  const dur = 1.1 + ((seed * 37) % 9) / 14; // ~1.1s to 1.7s, uneven like real flame
  const delay = -(((seed * 53) % 17) / 10);
  return (
    <span
      className={`fire ${lit ? "lit" : "waiting"} ${className}`}
      style={{ ["--fd" as string]: `${dur.toFixed(2)}s`, ["--fdl" as string]: `${delay}s` }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {lit && <span className="fl fl-glow" />}
      <span className="fl fl-body" />
      {lit && <span className="fl fl-heart" />}
      {lit && <span className="fl fl-base" />}
    </span>
  );
}
