"use client";
import { useState } from "react";
import { track } from "@/lib/track";
import type { TodayCardId } from "@/lib/todayPhotos";
import { SHARE_LABEL, useShareCard } from "@/lib/useShareCard";

const CARDS: { id: TodayCardId; name: string }[] = [{ id: "verse", name: "Verse" }, { id: "word", name: "Word" }, { id: "prayer", name: "Prayer" }];

// Pick one of the day's three cards and share it as a picture, or send the day's link in a chat.
export default function TodayShare({ date, text, url }: { date: string; text: string; url: string }) {
  const [card, setCard] = useState<TodayCardId>("verse");
  const [copied, setCopied] = useState(false);
  const base = `/today/${date}/card`;
  const { state, share } = useShareCard(`${base}/${card}-status.jpg`, `still-he-moves-${date}-${card}.jpg`);
  return (
    <div className="ts">
      <fieldset className="ts-pick">
        <legend className="sr-only">Choose a card to share</legend>
        {CARDS.map((c) => (
          <label key={c.id} className="press">
            <input type="radio" name="today-card" value={c.id} checked={card === c.id} onChange={() => setCard(c.id)} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${base}/${c.id}-status.jpg`} alt="" width={1080} height={1920} loading="lazy" decoding="async" />
            <span>{c.name}</span>
          </label>
        ))}
      </fieldset>
      <div className="today-share">
        <button type="button" className="btn btn-primary btn-sm no-arrow press" onClick={share} disabled={state === "busy"} aria-live="polite">{SHARE_LABEL[state]}</button>
        <a className="ghost-btn press" href={`${base}/${card}-post.jpg`} download={`still-he-moves-${date}-${card}-post.jpg`} onClick={() => track("today_image")}>Save for a feed post</a>
        <a className="ghost-btn press" href={`https://wa.me/?text=${encodeURIComponent(`${text}\n\n${url}`)}`} target="_blank" rel="noopener noreferrer" onClick={() => track("today_share")}>Send in a chat</a>
        <button type="button" className="ghost-btn press" onClick={async () => { track("today_share"); try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} }}>{copied ? "Link copied" : "Copy link"}</button>
      </div>
    </div>
  );
}
