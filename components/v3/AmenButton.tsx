"use client";
import { useEffect, useState } from "react";

// Amen: one per person per testimony (remembered on this device). The count is public.
export default function AmenButton({ id, count, demo, variant = "pill" }: { id: string; count: number; demo: boolean; variant?: "pill" | "solid" }) {
  const [n, setN] = useState(count);
  const [said, setSaid] = useState(false);
  useEffect(() => {
    try { setSaid(!!localStorage.getItem(`amen:${id}`)); } catch {}
  }, [id]);

  async function amen() {
    if (said) return;
    setSaid(true);
    setN((c) => c + 1);
    try { localStorage.setItem(`amen:${id}`, "1"); } catch {}
    if (!demo) await fetch("/api/amen", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id }) }).catch(() => {});
  }

  const label = said ? `You said Amen. ${n} Amens` : `Say Amen. ${n} Amens`;
  return variant === "solid" ? (
    <button className="amen-btn press" onClick={amen} aria-pressed={said} aria-label={label}>
      <span>{said ? "Amen ✓" : "Amen"}</span>
      <span className="n">{n}</span>
    </button>
  ) : (
    <button className="pill-btn press" onClick={amen} aria-pressed={said} aria-label={label}>
      <span>{said ? "Amen ✓" : "Amen"}</span>
      <span className="n">{n}</span>
    </button>
  );
}
