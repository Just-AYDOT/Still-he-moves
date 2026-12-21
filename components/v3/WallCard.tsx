"use client";
import Link from "next/link";
import { useState } from "react";
import type { Prayer } from "@/lib/types";
import FollowButton from "./FollowButton";
import Journey from "./Journey";
import PrayButton from "./PrayButton";
import { ago, initials } from "./bits";

export default function WallCard({ prayer, max, demo, i = 0 }: { prayer: Prayer; max: number; demo: boolean; i?: number }) {
  const [n, setN] = useState(prayer.pray_count);
  const answered = prayer.status === "answered";
  const pct = Math.max(3, Math.min(100, Math.round((n / Math.max(max, 1)) * 100)));
  return (
    <article id={`p-${prayer.id}`} className={`v3-card req rise ${answered ? "answered" : ""}`} style={{ ["--i" as string]: Math.min(i, 6) }}>
      <div className="req-head">
        <span className="av sm" aria-hidden="true">{initials(prayer.name)}</span>
        <div className="who">
          <b>{prayer.name}</b>
          <span>{[prayer.city, ago(prayer.created_at)].filter(Boolean).join(" · ")}</span>
        </div>
        {(demo || prayer.sample) && <span className="sample-tag">Sample</span>}
        {answered ? <span className="req-badge ans">✓ Answered</span> : n < 5 ? <span className="req-badge">Needs prayer</span> : null}
      </div>
      <p className="req-body">{prayer.body}</p>
      <Journey prayer={prayer} />
      <div className="meter" aria-label={`${n} people prayed`}>
        <div className="track"><div className="fill" style={{ width: `${pct}%` }} /></div>
        <span>{n} prayed</span>
      </div>
      <div className="req-actions">
        <PrayButton name={prayer.name} id={prayer.id} count={prayer.pray_count} demo={demo} answered={answered} showCount={false} onPrayed={setN} />
        <FollowButton id={prayer.id} demo={demo} />
        <Link href={`/report?prayer=${prayer.id}`} className="pill-btn req-report">Report</Link>
      </div>
    </article>
  );
}
