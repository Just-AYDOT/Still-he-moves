// "Started praying" (YYYY-MM) and "Answered" (YYYY-MM or YYYY-MM-DD) on a testimony (Figma: Feed v3 wait strip).
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
const DAY = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

/** Cleans a date the storyteller typed. Returns null for anything malformed or in the future. */
export function cleanDate(v: unknown, kind: "month" | "day"): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim();
  if (!(kind === "month" ? MONTH.test(s) : DAY.test(s) || MONTH.test(s))) return null;
  const t = Date.parse(s.length === 7 ? `${s}-01` : s);
  if (Number.isNaN(t) || t > Date.now() + 864e5 || t < Date.UTC(1940, 0, 1)) return null;
  return s;
}

function parts(s: string) {
  const [y, m, d] = s.split("-").map(Number);
  return { y, m, d: d ?? null };
}

/** "March 2022" or "14 Nov 2026" */
export function formatPrayerDate(s: string) {
  const { y, m, d } = parts(s);
  const date = new Date(Date.UTC(y, m - 1, d ?? 1));
  return d
    ? date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    : date.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}

/** "Waited 3 years, 8 months". Null when the dates are missing or out of order. */
export function waitedLabel(since?: string | null, answered?: string | null) {
  if (!since || !answered) return null;
  const a = parts(since);
  const b = parts(answered);
  let months = (b.y - a.y) * 12 + (b.m - a.m);
  if (months < 0) return null;
  const years = Math.floor(months / 12);
  months %= 12;
  const bits = [years && `${years} ${years === 1 ? "year" : "years"}`, months && `${months} ${months === 1 ? "month" : "months"}`].filter(Boolean);
  return bits.length ? `Waited ${bits.join(", ")}` : "Answered within the month";
}
