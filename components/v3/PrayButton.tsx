"use client";
import { useEffect, useState } from "react";
import Fire from "./Fire";

// "I prayed": the flame lifts once, the button fills, the count goes up by one.
export default function PrayButton({ id, count, demo, answered = false, showCount = true, onPrayed, name }: { id: string; count: number; demo: boolean; answered?: boolean; showCount?: boolean; onPrayed?: (n: number) => void; name?: string }) {
  const [n, setN] = useState(count);
  const [done, setDone] = useState(false);
  const [lift, setLift] = useState(false);
  useEffect(() => {
    try { setDone(!!localStorage.getItem(`prayed:${id}`)); } catch {}
  }, [id]);

  async function pray() {
    if (done) return;
    setDone(true);
    setLift(true);
    setN((c) => c + 1);
    onPrayed?.(n + 1);
    try { localStorage.setItem(`prayed:${id}`, "1"); } catch {}
    window.dispatchEvent(new CustomEvent("prayed", { detail: { name: name ?? "Someone" } }));
    if (!demo) await fetch("/api/pray", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id }) }).catch(() => {});
  }

  return (
    <div className="pray-row">
      <button className="pray-btn press" onClick={pray} aria-pressed={done} onAnimationEnd={() => setLift(false)}>
        <Fire seed={n} className={lift ? "lift" : ""} />
        <span>{done ? "You prayed" : answered ? "Praise God" : "I prayed"}</span>
      </button>
      {showCount && <span className="pray-count">{n} {answered ? "prayed" : "praying"}</span>}
    </div>
  );
}
