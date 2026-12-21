"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

// On your own request (profile → Prayer requests): tell the people praying how it is going,
// mark it answered, then turn it into a testimony. Written updates are read by the team first.
export default function PrayerOwnerTools({ id, status, storySlug, shareHref }: { id: string; status: string; storySlug: string | null; shareHref: string }) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState<"" | "update" | "answered">("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const live = status === "published" || status === "answered";
  if (!live) return null;

  async function send(kind: "update" | "answered") {
    setBusy(kind);
    setErr("");
    setMsg("");
    const r = await fetch(`/api/prayers/${id}/update`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(kind === "update" ? { text } : { answered: true }) }).then((x) => x.json().then((d) => ({ ok: x.ok, d }))).catch(() => null);
    setBusy("");
    if (!r?.ok) { setErr(r?.d?.error ?? "That didn't go through. Please try again."); return; }
    if (kind === "update") { setText(""); setMsg("Thank you. Your update shows on the wall once our team has read it."); }
    router.refresh();
  }

  return (
    <div className="owner-tools">
      {status === "answered" ? (
        storySlug ? (
          <Link href={`/stories/${storySlug}`} className="btn btn-outline btn-sm no-arrow">Read your testimony</Link>
        ) : (
          <div className="owner-answered">
            <p><b>Praise God.</b> Would you tell the story? It helps someone still waiting, and everyone who prayed will see it.</p>
            <Link href={shareHref} className="btn btn-primary btn-sm no-arrow">Tell the story</Link>
          </div>
        )
      ) : null}
      <form className="owner-update" onSubmit={(e) => { e.preventDefault(); if (text.trim()) send("update"); }}>
        <label htmlFor={`up-${id}`}>{status === "answered" ? "Add an update" : "Tell the people praying how it’s going"}</label>
        <textarea id={`up-${id}`} className="soft-input" rows={2} maxLength={400} value={text} onChange={(e) => setText(e.target.value)} placeholder="Still waiting, but at peace. The interview moved to Monday." />
        <div className="owner-row">
          <button className="btn btn-outline btn-sm no-arrow" disabled={!text.trim() || !!busy}>{busy === "update" ? "Posting…" : "Post update"}</button>
          {status === "published" && <button type="button" className="btn btn-primary btn-sm no-arrow" onClick={() => send("answered")} disabled={!!busy}>{busy === "answered" ? "Marking…" : "God answered this"}</button>}
        </div>
        {msg && <p className="owner-msg" role="status">{msg}</p>}
        {err && <p className="field-error" role="alert">{err}</p>}
      </form>
    </div>
  );
}
