"use client";
import { useEffect, useState } from "react";
import { currentTheme, nextSwitch } from "@/lib/daylight";

// Light / dark switch. The site follows the time of day (dark 7pm to 6am, see lib/daylight.ts).
// A tap overrides it until the next switch time.
export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  useEffect(() => {
    const apply = () => {
      const t = currentTheme();
      document.documentElement.dataset.theme = t;
      setDark(t === "dark");
    };
    apply();
    const tick = setInterval(apply, 60_000);
    const back = () => document.visibilityState === "visible" && apply();
    document.addEventListener("visibilitychange", back);
    return () => { clearInterval(tick); document.removeEventListener("visibilitychange", back); };
  }, []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("theme-pick", JSON.stringify({ t: next ? "dark" : "light", until: nextSwitch() })); } catch {}
  }
  return (
    <button className="theme-btn press" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"}>
      {dark ? (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.7" /><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
      ) : (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.5 12.3A7 7 0 017.7 3.5a7 7 0 108.8 8.8z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
      )}
    </button>
  );
}
