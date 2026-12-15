// The Still He Moves mark: stacked altar stones with a flame. Each testimony is a stone; gathered, they form an altar.
// Use the full three-stone mark above 48 px. At 48 px and below use the small mark (two stones), whose gaps stay open at 16 px.
export const FULL_STONES =
  "M14 200C4 200 2 189 8 181C20 166 58 158 101 158C143 158 181 166 193 180C199 188 196 200 186 200Z M36 154C26 154 24 145 30 139C42 127 68 120 98 120C128 120 154 126 166 137C172 143 170 154 160 154Z M66 116C57 116 55 108 61 102C71 94 85 90 101 90C117 90 130 94 139 102C145 108 143 116 134 116Z";
export const FULL_FLAME =
  "M100 16C110.4 35.4 125.3 47.3 122.3 66.6C120.1 80 110.4 86 100 86C88.8 86 77.7 78.6 77.7 66.6C77.7 55.5 85.1 48.8 88.8 39.8C92.6 49.5 95.5 53.2 100 54.7C100 43.6 96.3 32.4 100 16Z";
const SMALL_STONES =
  "M14 200C4 200 2 189.5 8 181.9C20 167.6 58 160 101 160C143 160 181 167.6 193 181C199 188.6 196 200 186 200Z M59.2 142C48.4 142 46 131.5 53.2 123.7C65.2 113.2 82 108 101.2 108C120.4 108 136 113.2 146.8 123.7C154 131.5 151.6 142 140.8 142Z";
const SMALL_FLAME =
  "M100 10C111.9 32.1 128.9 45.7 125.5 67.9C123 83.2 111.9 90 100 90C87.2 90 74.5 81.5 74.5 67.9C74.5 55.1 83 47.4 87.2 37.2C91.5 48.3 94.9 52.6 100 54.3C100 41.5 95.7 28.7 100 10Z";

type Props = { size: number; flame?: string; className?: string; title?: string };

/** One colour by default (currentColor). Pass `flame` to light the flame in ember where there is room for it. */
export function AltarMark({ size, flame, className, title }: Props) {
  const small = size <= 48;
  const vb = small ? "0 8 200 192" : "0 14 200 188";
  const w = Math.round((size * 200) / (small ? 192 : 188));
  return (
    <svg viewBox={vb} width={w} height={size} className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d={small ? SMALL_STONES : FULL_STONES} fill="currentColor" />
      <path d={small ? SMALL_FLAME : FULL_FLAME} fill={flame ?? "currentColor"} className="mark-flame" />
    </svg>
  );
}
