"use client";
import { useState } from "react";

/** A block of ready-made words with one Copy button (church announcement, WhatsApp message). */
export default function CopyText({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="ck-copy">
      <p className="ck-copy-text">{text}</p>
      <button type="button" className="ghost-btn press" aria-live="polite" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} }}>{copied ? "Copied" : label}</button>
    </div>
  );
}
