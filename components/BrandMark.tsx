import { MARK } from "@/lib/mark";

// Colours come from CSS (--mark-s1..3, --mark-flame, --mark-heart) so the mark follows light and dark themes.
export default function BrandMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg className={`brand-mark ${className}`} width={size} height={Math.round(size * 1.25)} viewBox={MARK.viewBox} aria-hidden="true" focusable="false">
      {MARK.stones.map((d, i) => <path key={i} d={d} className={`bm-s${i + 1}`} />)}
      <g className="bm-fire">
        <path d={MARK.flame} className="bm-flame" />
        <path d={MARK.heart} className="bm-heart" />
      </g>
    </svg>
  );
}
