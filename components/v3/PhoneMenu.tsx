"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Phone menu (Inspora's quiet directory): a calm full page of large links under small group names.
// Fades in fast and leaves faster. No slide, no stagger.
type Group = { name: string; links: { href: string; label: string }[] };

export default function PhoneMenu({ groups }: { groups: Group[] }) {
  const [state, setState] = useState<"closed" | "open" | "closing">("closed");
  const path = usePathname();
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);

  function close() {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setState("closed"); opener.current?.focus(); return; }
    setState("closing");
    setTimeout(() => { setState("closed"); opener.current?.focus(); }, 140);
  }
  useEffect(() => { setState("closed"); }, [path]);
  useEffect(() => {
    if (state !== "open") return;
    closer.current?.focus();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [state]);

  return (
    <>
      <button ref={opener} type="button" className="icon-btn press only-phone" aria-label="Open menu" aria-expanded={state === "open"} onClick={() => setState("open")}>
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 6h13M3.5 10h13M3.5 14h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
      </button>
      {state !== "closed" && createPortal(
        <div className="phone-menu" data-state={state} role="dialog" aria-modal="true" aria-label="Menu" onKeyDown={(e) => e.key === "Escape" && close()}>
          <div className="phone-menu-top">
            <button ref={closer} type="button" className="icon-btn press" aria-label="Close menu" onClick={close}>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>
          {groups.map((g) => (
            <div key={g.name} className="phone-menu-group">
              <p>{g.name}</p>
              {g.links.map((l) => (
                <Link key={l.href + l.label} href={l.href} aria-current={path === l.href ? "page" : undefined} onClick={close}>{l.label}</Link>
              ))}
            </div>
          ))}
        </div>,
        document.body
      )}
    </>
  );
}
