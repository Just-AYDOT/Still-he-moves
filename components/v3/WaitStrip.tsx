import { formatPrayerDate, waitedLabel } from "@/lib/waited";
import Fire from "./Fire";

// Started praying ── Waited 3 years, 8 months ── Answered (Figma: Feed v3, first post)
export default function WaitStrip({ since, answered, big = false }: { since?: string | null; answered?: string | null; big?: boolean }) {
  const label = waitedLabel(since, answered);
  if (!label || !since || !answered) return null;
  return (
    <div className={`wait-strip ${big ? "big" : ""}`}>
      <span className="ws-end">
        <span className="ws-k">Started praying</span>
        <b>{formatPrayerDate(since)}</b>
      </span>
      <span className="ws-mid">
        <span className="ws-line" aria-hidden="true" />
        <span className="ws-pill"><Fire seed={4} /> {label}</span>
        <span className="ws-line" aria-hidden="true" />
      </span>
      <span className="ws-end right">
        <span className="ws-k">Answered</span>
        <b>{formatPrayerDate(answered)}</b>
      </span>
    </div>
  );
}
