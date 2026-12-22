"use client";
import { useEffect, useState } from "react";
import { track } from "@/lib/track";

// Save a ready-made card, or (on phones that allow it) send it straight to WhatsApp Status or Instagram.
export default function CardActions({ src, name, text }: { src: string; name: string; text: string }) {
  const [canShare, setCanShare] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    try { setCanShare(!!navigator.canShare?.({ files: [new File([""], "x.png", { type: "image/png" })] })); } catch {}
  }, []);

  async function share() {
    setBusy(true);
    try {
      const blob = await (await fetch(src)).blob();
      const file = new File([blob], name, { type: "image/png" });
      track("kit_download");
      await navigator.share({ files: [file], text });
    } catch {} finally { setBusy(false); }
  }

  return (
    <div className="card-acts">
      {canShare && <button type="button" className="btn btn-primary btn-sm no-arrow press" onClick={share} disabled={busy}>{busy ? "Getting it ready…" : "Share to Status"}</button>}
      <a className={`btn ${canShare ? "btn-outline" : "btn-primary"} btn-sm no-arrow press`} href={`${src}?download=1`} download={name} onClick={() => track("kit_download")}>Save image</a>
    </div>
  );
}
