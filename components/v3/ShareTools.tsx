"use client";
import { useState } from "react";

// WhatsApp, save the 9:16 image, copy the link.
function useShare({ slug, title, url }: { slug: string; title: string; url: string }) {
  const [toast, setToast] = useState("");
  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(""), 2600);
  };
  const shareText = `${title}\n\nA testimony on Still He Moves: ${url}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      flash("Link copied");
    } catch {
      flash(url);
    }
  }

  async function saveImage() {
    const imgUrl = `/stories/${slug}/image`;
    try {
      const blob = await fetch(imgUrl).then((r) => r.blob());
      const file = new File([blob], `${slug}.png`, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title, text: url });
        return;
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${slug}.png`;
      a.click();
      flash("Image saved. Post it to your Status.");
    } catch {
      window.open(imgUrl, "_blank");
    }
  }

  return { copy, saveImage, toast, shareText };
}

export function WhatsAppButton({ title, url }: { title: string; url: string }) {
  const text = `${title}\n\nA testimony on Still He Moves: ${url}`;
  return (
    <a className="wa-btn press" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 13V3M6 6.5L10 2.5l4 4M4 11v5.5h12V11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      Share to WhatsApp
    </a>
  );
}

export function ImageCardButtons({ slug, title, url }: { slug: string; title: string; url: string }) {
  const { copy, saveImage, toast } = useShare({ slug, title, url });
  return (
    <>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="ghost-btn press" onClick={saveImage} style={{ flex: 1, justifyContent: "center" }}>Save image</button>
        <button className="ghost-btn press" onClick={copy} style={{ flex: 1, justifyContent: "center" }}>Copy link</button>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
