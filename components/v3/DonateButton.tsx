"use client";
import { useRef, useState } from "react";
import { AltarMark } from "../Mark";
import { site } from "@/lib/site";
import { track } from "@/lib/track";

// A quiet ask in the footer. The button opens a small sheet (bottom sheet on phones, dialog on desktop),
// same motion as Share. Giving happens on Paystack's own page, so no card details ever touch this site.
export default function DonateButton({ className = "foot-give-btn press" }: { className?: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const { once, monthly, payee } = site.donate;
  const [mode, setMode] = useState<"once" | "monthly">("once");
  const url = mode === "monthly" ? monthly : once;

  function close() {
    const d = dlg.current;
    if (!d) return;
    d.setAttribute("data-closing", "");
    const done = () => { d.removeAttribute("data-closing"); d.close(); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) done(); else setTimeout(done, 190);
  }

  return (
    <>
      <button type="button" className={className} onClick={() => { dlg.current?.showModal(); dlg.current?.focus(); track("give_open"); }} aria-haspopup="dialog">Donate</button>
      <dialog ref={dlg} tabIndex={-1} className="ss don" aria-labelledby="don-title" onClick={(e) => e.target === dlg.current && close()} onCancel={(e) => { e.preventDefault(); close(); }}>
        <div className="ss-in">
          <span className="ss-grab" aria-hidden="true" />
          <span className="don-mark" aria-hidden="true"><AltarMark size={40} /></span>
          <h2 id="don-title">Help keep {site.name} running</h2>
          <p className="don-why">Your gift pays for hosting and for the people who read and check every testimony before it goes live.</p>
          {monthly && once && (
            <div className="jc-tabs don-tabs" role="tablist" aria-label="How often" data-mode={mode}>
              <span className="jc-thumb" aria-hidden="true" />
              <button type="button" role="tab" aria-selected={mode === "once"} onClick={() => setMode("once")}>One time</button>
              <button type="button" role="tab" aria-selected={mode === "monthly"} onClick={() => setMode("monthly")}>Monthly</button>
            </div>
          )}
          {url ? (
            <a className="btn btn-primary no-arrow don-go" href={url} target="_blank" rel="noopener noreferrer" onClick={() => { track("give_go"); close(); }}>
              {mode === "monthly" ? "Give monthly with Paystack" : "Give with Paystack"} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <p className="don-soon" role="status">Giving opens soon. Thank you for wanting to help.</p>
          )}
          <p className="don-note">Paid securely through Paystack to {payee}. Cards, bank transfer and USSD. You never need to give to read, share or pray.</p>
          <button type="button" className="ss-close" onClick={close}>Not now</button>
        </div>
      </dialog>
    </>
  );
}
