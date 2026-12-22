"use client";
import { useId, useRef, useState } from "react";
import { ShareIcon } from "./bits";
import { track } from "@/lib/track";
import { tagged } from "@/lib/utm";

// One "Share" button instead of four. It opens a sheet (bottom sheet on phones, small dialog on desktop) with
// WhatsApp, the 4:5 share image, copy link, and the phone's own share menu where it has one.
// Motion (Emil): sheet rises with the drawer curve, 300ms in / 200ms out; desktop dialog scales from 0.97, centred.
export default function ShareSheet({ slug, title, url }: { slug: string; title: string; url: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [toast, setToast] = useState("");
  const [opened, setOpened] = useState(false); // the share image only loads once the sheet is first opened (the feed has many)
  const titleId = useId();
  const text = `${title}\n\nA testimony on Still He Moves: ${tagged(url, "whatsapp", "share", "story")}`;
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2400); };

  function open() { setOpened(true); dlg.current?.showModal(); track("share_open"); }
  function close() {
    const d = dlg.current;
    if (!d) return;
    d.setAttribute("data-closing", "");
    const done = () => { d.removeAttribute("data-closing"); d.close(); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) done(); else setTimeout(done, 190);
  }
  async function copy() {
    track("share_copy");
    try { await navigator.clipboard.writeText(tagged(url, "link", "share", "story")); flash("Link copied"); } catch { flash(url); }
  }
  async function saveImage() {
    track("share_image");
    const imgUrl = `/stories/${slug}/image`;
    try {
      const blob = await fetch(imgUrl).then((r) => r.blob());
      const file = new File([blob], `${slug}.png`, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title, text: tagged(url, "status", "share-image", "story") }); return; }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${slug}.png`;
      a.click();
      flash("Image saved. Post it to your Status.");
    } catch { window.open(imgUrl, "_blank"); }
  }
  async function native() {
    track("share_more");
    try { await navigator.share({ title, text: `${title}\n\nA testimony on Still He Moves`, url: tagged(url, "phone-share", "share", "story") }); } catch {}
  }

  return (
    <>
      <button type="button" className="pill-btn share-open press" onClick={open} aria-haspopup="dialog" aria-label={`Share “${title}”`}>
        <ShareIcon /><span>Share</span>
      </button>
      <dialog ref={dlg} className="ss" aria-labelledby={titleId} onClick={(e) => e.target === dlg.current && close()} onCancel={(e) => { e.preventDefault(); close(); }}>
        <div className="ss-in">
          <span className="ss-grab" aria-hidden="true" />
          <h2 id={titleId}>Share this testimony</h2>
          <div className="ss-grid">
            <a className="ss-opt press" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" onClick={() => { track("share_whatsapp"); close(); }}>
              <span className="ss-ic ss-wa" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.2.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.3-.5Z"/></svg>
              </span>
              <span>WhatsApp</span>
            </a>
            <button type="button" className="ss-opt press" onClick={saveImage}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {opened ? <img className="ss-thumb" src={`/stories/${slug}/image`} alt="" width={40} height={50} /> : <span className="ss-thumb" aria-hidden="true" />}
              <span>Share image</span>
            </button>
            <button type="button" className="ss-opt press" onClick={copy}>
              <span className="ss-ic" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none"><path d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2.5-2.5a3.5 3.5 0 0 0-5-5l-1 1M11.5 8.5a3.5 3.5 0 0 0-5 0L4 11a3.5 3.5 0 0 0 5 5l1-1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg></span>
              <span>Copy link</span>
            </button>
            <button type="button" className="ss-opt press ss-more" onClick={native}>
              <span className="ss-ic" aria-hidden="true"><svg viewBox="0 0 20 20" fill="currentColor"><circle cx="4.5" cy="10" r="1.6" /><circle cx="10" cy="10" r="1.6" /><circle cx="15.5" cy="10" r="1.6" /></svg></span>
              <span>More</span>
            </button>
          </div>
          <button type="button" className="ss-close" onClick={close}>Done</button>
          {toast && <p className="ss-toast" role="status">{toast}</p>}
        </div>
      </dialog>
    </>
  );
}
