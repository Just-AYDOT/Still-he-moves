"use client";
import { useRef, useState } from "react";
import { track } from "./track";

export type ShareState = "idle" | "busy" | "ready" | "saved" | "failed";
export const SHARE_LABEL: Record<ShareState, string> = {
  idle: "Share to Status",
  busy: "Getting it ready…",
  ready: "Ready. Tap to share",
  saved: "Image saved",
  failed: "Didn’t load. Try again",
};

/**
 * Sends a Today card to the phone's share menu as a picture (WhatsApp Status, Instagram, Facebook), or saves it where
 * there is no such menu. Only the picture is sent: with words beside it, some apps keep the words and drop the picture.
 * A phone only opens the menu soon after a tap, so when a slow connection uses that time up we keep the picture and ask for one more tap.
 */
export function useShareCard(src: string, name: string) {
  const [at, setAt] = useState<{ src: string; state: ShareState }>({ src, state: "idle" });
  const file = useRef<{ src: string; file: File } | null>(null);
  const running = useRef(false);
  const state = at.src === src ? at.state : "idle"; // another card starts fresh
  const set = (s: ShareState) => setAt({ src, state: s });

  async function share() {
    if (running.current) return;
    running.current = true;
    try {
      if (file.current?.src !== src) {
        set("busy");
        const r = await fetch(src);
        if (!r.ok) throw new Error(`card ${r.status}`);
        file.current = { src, file: new File([await r.blob()], name, { type: "image/jpeg" }) };
      }
      const f = file.current!.file;
      if (navigator.canShare?.({ files: [f] })) {
        try {
          await navigator.share({ files: [f] });
          track("today_image");
        } catch (e) {
          if ((e as Error).name === "NotAllowedError") { set("ready"); return; }
          if ((e as Error).name !== "AbortError") throw e; // AbortError: they closed the menu
        }
        set("idle");
        return;
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(f);
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
      track("today_image");
      set("saved");
    } catch {
      set("failed");
    } finally {
      running.current = false;
    }
  }
  return { state, share };
}
