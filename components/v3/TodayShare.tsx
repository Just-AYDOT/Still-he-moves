"use client";
import { useState } from "react";
import { track } from "@/lib/track";

// Send today's verse to WhatsApp (chats or Status), or copy the link.
export default function TodayShare({ text, url }: { text: string; url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="today-share">
      <a className="btn btn-primary btn-sm no-arrow" href={`https://wa.me/?text=${encodeURIComponent(`${text}\n\n${url}`)}`} target="_blank" rel="noopener noreferrer" onClick={() => track("today_share")}>Send to WhatsApp</a>
      <button type="button" className="ghost-btn press" onClick={async () => { track("today_share"); try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} }}>{copied ? "Link copied" : "Copy link"}</button>
    </div>
  );
}
