"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Option = { label: string; href: string; count?: number; current: boolean };

// "Kind of testimony" filter (Inspora's filter dropdown): drops 4px into place, and one highlight glides between rows.
export default function KindMenu({ options, name = "Kind", label = "Kind of testimony" }: { options: Option[]; name?: string; label?: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const current = options.find((o) => o.current) ?? options[0];

  function place(el: Element | null, instant = false) {
    const m = mark.current;
    if (!m) return;
    if (!(el instanceof HTMLElement)) { m.style.opacity = "0"; return; }
    if (instant) m.style.transition = "none";
    m.style.transform = `translateY(${el.offsetTop}px)`;
    m.style.height = `${el.offsetHeight}px`;
    m.style.opacity = "1";
    if (instant) requestAnimationFrame(() => m && (m.style.transition = ""));
  }
  const items = () => Array.from(list.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);

  useEffect(() => {
    if (!open) return;
    // Keep the menu on screen on narrow phones (it opens from the button's left edge).
    const pop = list.current;
    if (pop) {
      pop.style.left = "0px";
      const over = pop.getBoundingClientRect().right - (window.innerWidth - 8);
      if (over > 0) pop.style.left = `${-over}px`;
    }
    const cur = items().find((a) => a.getAttribute("aria-checked") === "true") ?? items()[0];
    place(cur, true);
    cur?.focus({ preventScroll: true });
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  function keys(e: React.KeyboardEvent) {
    if (e.key === "Escape") { setOpen(false); btn.current?.focus(); return; }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const all = items();
    const i = all.indexOf(document.activeElement as HTMLAnchorElement);
    const next = e.key === "Home" ? 0 : e.key === "End" ? all.length - 1 : (i + (e.key === "ArrowDown" ? 1 : -1) + all.length) % all.length;
    all[next]?.focus();
  }

  return (
    <div className={`kind-menu${open ? " open" : ""}`} ref={box} onKeyDown={keys}>
      <button ref={btn} type="button" className="kind-btn press" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="muted">{name}:</span> {current.label}
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5.5 8l4.5 4.5L14.5 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <div className="kind-pop" role="menu" aria-label={label} ref={list} onPointerOver={(e) => place((e.target as Element).closest("a"))} onFocus={(e) => place((e.target as Element).closest("a"))}>
        <span ref={mark} className="kind-mark" aria-hidden="true" />
        {options.map((o) => (
          <Link key={o.label} href={o.href} role="menuitemradio" aria-checked={o.current} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            <span>{o.label}</span>
            {o.count !== undefined && <span className="n">{o.count}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}
