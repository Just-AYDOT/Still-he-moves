"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { track } from "@/lib/track";

// "Add Still He Moves to your home screen". Shown once someone has come back (second visit), never to first-timers,
// never inside the app itself, and never on sign-in, writing or team pages. "Not now" hides it for 30 days.
type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

const KEY = "install-prompt";
const QUIET = ["/join", "/admin", "/share", "/welcome", "/report"];
const DAY = 864e5;

type Saved = { visits: number; last: number; snooze: number; done?: boolean };
function read(): Saved {
  try { return { visits: 0, last: 0, snooze: 0, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return { visits: 0, last: 0, snooze: 0 }; }
}
function write(s: Saved) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }

function standalone() {
  return window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}
function iosSafari() {
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (ua.includes("Mac") && navigator.maxTouchPoints > 1);
  return ios && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram|WhatsApp/.test(ua);
}

export default function InstallPrompt() {
  const path = usePathname() ?? "/";
  const [evt, setEvt] = useState<BIP | null>(null);
  const [mode, setMode] = useState<"" | "android" | "ios">("");
  const [eligible, setEligible] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("/sw.js").catch(() => {});
    if (standalone()) return;
    // Count visits: a new visit is more than 30 minutes after the last page view.
    const s = read();
    const now = Date.now();
    if (now - s.last > 30 * 60 * 1000) s.visits += 1;
    s.last = now;
    write(s);
    const force = new URLSearchParams(location.search).has("install");
    setEligible(force || (!s.done && s.visits >= 2 && now > s.snooze));
    if (iosSafari()) setMode("ios");
    const onBip = (e: Event) => { e.preventDefault(); setEvt(e as BIP); setMode("android"); };
    const onInstalled = () => { write({ ...read(), done: true }); setEvt(null); setMode(""); track("install_go"); };
    window.addEventListener("beforeinstallprompt", onBip);
    window.addEventListener("appinstalled", onInstalled);
    return () => { window.removeEventListener("beforeinstallprompt", onBip); window.removeEventListener("appinstalled", onInstalled); };
  }, []);

  const show = eligible && !!mode && !QUIET.some((p) => path.startsWith(p));
  useEffect(() => { if (show) track("install_open"); }, [show]);
  if (!show) return null;

  function later() {
    write({ ...read(), snooze: Date.now() + 30 * DAY });
    setEligible(false);
  }
  async function add() {
    if (!evt) return;
    await evt.prompt();
    const { outcome } = await evt.userChoice.catch(() => ({ outcome: "dismissed" as const }));
    if (outcome === "accepted") write({ ...read(), done: true });
    else later();
    setEvt(null);
    setEligible(false);
  }

  return (
    <aside className="install" role="region" aria-labelledby="install-h">
      <img src="/apple-icon" alt="" width={48} height={48} className="install-icon" />
      <div className="install-text">
        <p id="install-h" className="install-h">Keep Still He Moves on your phone</p>
        {mode === "ios" ? (
          <p className="install-sub">
            Tap <ShareGlyph /> <b>Share</b> below, then <b>Add to Home Screen</b>. Today’s verse is one tap away.
          </p>
        ) : (
          <p className="install-sub">Open it like an app, straight to today’s verse and the prayer wall. It takes no space.</p>
        )}
      </div>
      <div className="install-acts">
        {mode === "android" && <button type="button" className="btn btn-primary btn-sm no-arrow press" onClick={add}>Add</button>}
        <button type="button" className="install-later press" onClick={later}>{mode === "ios" ? "Got it" : "Not now"}</button>
      </div>
    </aside>
  );
}

function ShareGlyph() {
  return (
    <svg className="install-glyph" viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
      <path d="M10 2.5v10M6.5 6 10 2.5 13.5 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 9H5a1.5 1.5 0 0 0-1.5 1.5v6A1.5 1.5 0 0 0 5 18h10a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 15 9h-1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
