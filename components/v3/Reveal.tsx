"use client";
import { useEffect } from "react";

// Scroll reveal for every `.rise` element (Inspora-style feed): each one rises and settles once, as it comes into view.
// Elements that arrive together overlap with shrinking gaps, so a group reads as one wave, not a queue.
// The <head> script adds `reveal-ready` before first paint; this component then reveals. If it never runs, the head
// script's fallback removes `reveal-ready` so nothing stays hidden.
const GAPS = [0, 70, 125, 165, 190, 205];

export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __reveal?: boolean }).__reveal = true;
    if (!root.classList.contains("reveal-ready")) return;
    let batch = 0;
    let reset: ReturnType<typeof setTimeout> | undefined;
    const settle = (el: Element) => {
      const done = () => el.classList.remove("rise", "in");
      el.addEventListener("transitionend", done, { once: true });
      setTimeout(done, 900);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.style.setProperty("--d", `${GAPS[Math.min(batch, GAPS.length - 1)]}ms`);
          batch++;
          clearTimeout(reset);
          reset = setTimeout(() => (batch = 0), 100);
          requestAnimationFrame(() => {
            el.classList.add("in");
            settle(el);
          });
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    // After the first load, cards already on screen when a page swaps in show at once, so the story-to-feed
    // morph has a visible card to land on. Only cards further down wait for the scroll.
    let firstLoad = true;
    const seen = new WeakSet<Element>();
    const scan = () => document.querySelectorAll(".rise:not(.in)").forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      if (!firstLoad) {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) {
          el.classList.remove("rise");
          return;
        }
      }
      io.observe(el);
    });
    scan();
    const settled = setTimeout(() => (firstLoad = false), 600);
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      clearTimeout(settled);
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
