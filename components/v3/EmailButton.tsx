"use client";

import { useEffect, useRef, useState } from "react";

// A plain mailto: link does nothing on computers with no mail app set up (common on Windows),
// so the button opens a small menu: Gmail, Outlook, the default mail app, or copy the address.
export default function EmailButton({ email, subject }: { email: string; subject: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const to = encodeURIComponent(email);
  const su = encodeURIComponent(subject);
  const links = [
    { label: "Gmail", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}`, ext: true },
    { label: "Outlook", href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${su}`, ext: true },
    { label: "Your mail app", href: `mailto:${email}?subject=${su}`, ext: false },
  ];

  async function copy() {
    try { await navigator.clipboard.writeText(email); } catch { /* the address is also shown on the page */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="em-wrap" ref={ref}>
      <button type="button" className="w-btn w-btn-primary press" aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen((o) => !o)}>
        Email us
      </button>
      {open && (
        <div className="em-menu" role="menu">
          {links.map((l) => (
            <a key={l.label} role="menuitem" href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <button type="button" role="menuitem" onClick={copy}>{copied ? "Copied" : "Copy address"}</button>
        </div>
      )}
    </div>
  );
}
