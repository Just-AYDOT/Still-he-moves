"use client";
import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// One highlight that glides between links (Inspora's menu pattern).
// mode "current": a pill sits under the current link and glides when it changes (feed tabs).
// mode "hover": a soft highlight follows the pointer or keyboard focus, and fades when you leave (desktop top links).
export default function Glide({ className, label, mode = "current", watch, children }: { className: string; label: string; mode?: "current" | "hover"; watch?: string; children: React.ReactNode }) {
  const nav = useRef<HTMLElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const path = usePathname();

  function place(el: Element | null, instant = false) {
    const m = mark.current;
    if (!m || !el || !(el instanceof HTMLElement)) {
      if (m) m.style.opacity = "0";
      return;
    }
    if (instant) m.style.transition = "none";
    m.style.width = `${el.offsetWidth}px`;
    m.style.height = `${el.offsetHeight}px`;
    m.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`;
    m.style.opacity = "1";
    if (instant) requestAnimationFrame(() => m && (m.style.transition = ""));
  }

  useLayoutEffect(() => {
    if (mode !== "current") return;
    const n = nav.current;
    const cur = n?.querySelector('[aria-current="page"]') ?? null;
    const first = mark.current?.style.opacity !== "1";
    place(cur, first);
    if (cur instanceof HTMLElement && n && n.scrollWidth > n.clientWidth) {
      n.scrollTo({ left: cur.offsetLeft - 24, behavior: first ? "auto" : "smooth" });
    }
    const ro = new ResizeObserver(() => place(nav.current?.querySelector('[aria-current="page"]') ?? null, true));
    if (n) ro.observe(n);
    return () => ro.disconnect();
  }, [path, watch, mode]);

  const hover =
    mode === "hover"
      ? {
          onPointerOver: (e: React.PointerEvent) => place((e.target as Element).closest("a"), mark.current?.style.opacity !== "1"),
          onFocus: (e: React.FocusEvent) => place((e.target as Element).closest("a")),
          onPointerLeave: () => place(null),
          onBlur: () => place(null),
        }
      : {};

  return (
    <nav ref={nav} className={`${className} glide glide-${mode}`} aria-label={label} {...hover}>
      <span ref={mark} className="glide-mark" aria-hidden="true" />
      {children}
    </nav>
  );
}
