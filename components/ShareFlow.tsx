"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, site, type Category } from "@/lib/site";
import { Checked, initials } from "./v3/bits";
import { useMember } from "./v3/useMember";
import WallCompose from "./v3/WallCompose";

// v3 write sheet. One simple form, no account needed (tester feedback, Dec 2026):
// the story in one box, when it happened, an optional photo, what kind, a name or Anonymous, optional contact.
type Draft = {
  category: Category | "";
  body: string;
  happened_on: string;
  anonymous: boolean;
  name: string;
  contact: string;
  consent: boolean;
};

const EMPTY: Draft = { category: "", body: "", happened_on: "", anonymous: true, name: "", contact: "", consent: false };
const KEY = "testimony-draft-v2";
const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);
const today = () => new Date().toISOString().slice(0, 10);

// Shrink a phone photo before it is sent: longest side 1280 px, JPEG. Keeps uploads small on mobile data.
async function shrink(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, fail) => {
      const i = new window.Image();
      i.onload = () => ok(i);
      i.onerror = fail;
      i.src = url;
    });
    for (const [max, q] of [[1280, 0.8], [1024, 0.7], [800, 0.6]] as const) {
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * k);
      c.height = Math.round(img.naturalHeight * k);
      c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
      const out = c.toDataURL("image/jpeg", q);
      if (out.length < 900_000) return out;
    }
    throw new Error("too big");
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function ShareFlow({ demo, onClose }: { demo: boolean; onClose?: () => void }) {
  // In the modal, close goes back to the page underneath; on the full /share page it leads home.
  const page = onClose ? "sheet-page in-modal" : "sheet-page";
  const closeBtn = (label: string) => {
    const x = <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>;
    return onClose ? <button type="button" className="icon-btn press" aria-label={label} onClick={onClose}>{x}</button> : <Link href="/" className="icon-btn press" aria-label={label}>{x}</Link>;
  };
  const me = useMember();
  const [d, setD] = useState<Draft>(EMPTY);
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoNote, setPhotoNote] = useState("");
  const [saved, setSaved] = useState(false);
  const [restored, setRestored] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<null | { demo: boolean }>(null);
  const [serverError, setServerError] = useState("");
  const [preview, setPreview] = useState(false);
  // Testimony or prayer request, switched in place so nobody is sent off to another page.
  const [kind, setKind] = useState<"testimony" | "prayer">("testimony");
  // Telling the story of a prayer request from the wall: the testimony is linked back to it once it is live.
  const [fromPrayer, setFromPrayer] = useState<string | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("from")) setFromPrayer(q.get("from"));
    if (q.get("kind") === "prayer") setKind("prayer");
    // From the "Has God answered?" email: start the testimony as Answered prayer.
    const c = CATEGORIES.find((x) => x === q.get("category"));
    if (c) setD((prev) => (prev.category ? prev : { ...prev, category: c }));
  }, []);
  function pickKind(k: "testimony" | "prayer") {
    setKind(k);
    const u = new URL(window.location.href);
    if (k === "prayer") u.searchParams.set("kind", "prayer"); else u.searchParams.delete("kind");
    window.history.replaceState(null, "", u.pathname + u.search);
  }
  const kindTabs = (
    <div className="tabs kind-tabs" role="tablist" aria-label="What are you sharing?" data-kind={kind}>
      <span className="kind-thumb" aria-hidden="true" />
      <button type="button" role="tab" aria-selected={kind === "testimony"} onClick={() => pickKind("testimony")}>Testimony</button>
      <button type="button" role="tab" aria-selected={kind === "prayer"} onClick={() => pickKind("prayer")}>Prayer request</button>
    </div>
  );
  const doneRef = useRef<HTMLHeadingElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setD((prev) => ({ ...EMPTY, ...parsed.d, category: parsed.d?.category || prev.category }));
        setRestored(true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (done) return;
    try {
      if (JSON.stringify(d) !== JSON.stringify(EMPTY)) {
        localStorage.setItem(KEY, JSON.stringify({ d }));
        setSaved(true);
      }
    } catch {}
  }, [d, done]);

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => {
    setD((x) => ({ ...x, [k]: v }));
    setErrors((e) => {
      if (!e[k]) return e;
      const n = { ...e };
      delete n[k];
      return n;
    });
  };

  const autoTitle = useMemo(() => {
    const first = d.body.replace(/\s+/g, " ").trim().split(/(?<=[.!?])\s/)[0] ?? "";
    return first.length > 90 ? first.slice(0, first.lastIndexOf(" ", 90)) : first.replace(/[.!?]$/, "");
  }, [d.body]);

  // Name choices: from the member's own name when signed in, otherwise a free name or Anonymous.
  const full = (me.name || "").trim();
  const short = full.includes(" ") ? `${full.split(/\s+/)[0]} ${full.split(/\s+/).pop()![0]}.` : "";
  const nameChoices = full ? [full, ...(short ? [short] : [])] : [];

  async function pickPhoto(file: File | undefined) {
    if (!file) return;
    setPhotoNote("");
    if (!file.type.startsWith("image/")) return setPhotoNote("That file isn't a photo. Try a JPG or PNG.");
    try {
      setPhoto(await shrink(file));
    } catch {
      setPhotoNote("We couldn't use that photo. Try another one, or send without a photo.");
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  function validate() {
    const e: Record<string, string> = {};
    if (words(d.body) < 10) e.body = "Write a few sentences (10 words or more).";
    if (d.happened_on && d.happened_on > today()) e.happened_on = "That date is in the future.";
    if (!d.category) e.category = "Choose one.";
    if (!d.anonymous && !d.name.trim()) e.name = "Add the name you want shown, or choose Anonymous.";
    if (!d.consent) e.consent = "Please confirm before you send.";
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) requestAnimationFrame(() => document.getElementById(`f-${first}`)?.scrollIntoView({ behavior: "smooth", block: "center" }));
    return !first;
  }

  async function submit() {
    if (!validate()) return;
    setSending(true);
    setServerError("");
    const res = await fetch("/api/stories", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...d, photo, from_prayer: fromPrayer, website: (document.getElementById("hp-website") as HTMLInputElement)?.value }),
    }).catch(() => null);
    setSending(false);
    const data = await res?.json().catch(() => ({}));
    if (res?.ok) {
      try { localStorage.removeItem(KEY); } catch {}
      setDone({ demo: !!data.demo });
    } else {
      setServerError(data?.error || "We couldn't send your testimony. Your words are saved on this phone, so please try again in a moment.");
    }
  }

  function startOver() {
    try { localStorage.removeItem(KEY); } catch {}
    setD(EMPTY);
    setPhoto(null);
    setRestored(false);
    setSaved(false);
  }

  const shownName = d.anonymous ? "Anonymous" : d.name || "Your name";

  if (done)
    return (
      <div className={page}>
        <div className="sheet sheet-done">
          <div className="sheet-body" style={{ gap: 18 }}>
            <span className="done-mark" aria-hidden="true">✓</span>
            <h1 ref={doneRef} tabIndex={-1} className="sheet-h1">Sent. Your testimony is with our team.</h1>
            <p className="muted">{d.contact.trim() ? "Someone on our team will read it and may call or WhatsApp you to check a detail before it goes live." : "Someone on our team will read it before it goes live."}</p>
            <p className="muted" style={{ margin: 0, fontSize: 15 }}>Questions about your testimony? Write to <a href={`mailto:${site.email.stories}`}>{site.email.stories}</a>.</p>
            {done.demo && <p className="sample-tag" style={{ width: "fit-content" }}>Preview mode: this was not saved</p>}
            <ol className="pipeline" aria-label="Where your testimony is">
              <li className="done">Sent in</li>
              <li className="now">Read by a person</li>
              <li>Checked</li>
              <li>On the feed</li>
            </ol>
            <div className="btn-row">
              {onClose ? <button type="button" className="btn btn-primary btn-sm no-arrow" onClick={onClose}>Done</button> : <Link href="/" className="btn btn-primary btn-sm no-arrow">Back to the feed</Link>}
              <Link href="/prayer-wall" className="ghost-btn">Pray for someone</Link>
            </div>
          </div>
        </div>
      </div>
    );

  if (kind === "prayer")
    return (
      <div className={page}>
        <div className="sheet" aria-labelledby="sheet-title">
          <div className="sheet-top">
            <h1 id="sheet-title">Ask for prayer</h1>
            {closeBtn("Close")}
          </div>
          <div className="sheet-body">
            {kindTabs}
            <p className="muted" style={{ margin: 0 }}>Your testimony draft stays saved. Switch back any time.</p>
            <WallCompose demo={demo} next="/share?kind=prayer" onDone={<Link href="/prayer-wall" className="ghost-btn">See the prayer wall</Link>} />
          </div>
        </div>
      </div>
    );

  return (
    <div className={page}>
      <div className="sheet" role="form" aria-labelledby="sheet-title">
        <div className="sheet-top">
          <h1 id="sheet-title">Share what God did</h1>
          {closeBtn("Close and keep the draft")}
        </div>

        <div className="sheet-body">
          {kindTabs}

          {fromPrayer && kind === "testimony" && (
            <p className="from-prayer">Your prayer request will link to this testimony once it is live, so everyone who prayed can read how God answered.</p>
          )}

          {restored && (
            <p className="restored-line" role="status">
              We kept your draft on this phone. <button type="button" onClick={startOver}>Start over</button>
            </p>
          )}

          <div id="f-body" className={`part open story-box ${errors.body ? "has-error" : ""}`}>
            <label htmlFor="ta-body" className="story-label">Your testimony</label>
            <StoryBox value={d.body} onChange={(v) => set("body", v)} error={errors.body} />
          </div>

          <div className="two">
            <div className="field" id="f-happened_on">
              <label htmlFor="happened">When did it happen?</label>
              <input id="happened" type="date" className="soft-input" value={d.happened_on} max={today()} onChange={(e) => set("happened_on", e.target.value)} aria-invalid={!!errors.happened_on} />
              <p className="hint">Roughly is fine.</p>
              {errors.happened_on && <p className="field-error">{errors.happened_on}</p>}
            </div>
            <div className="field" id="f-photo">
              <span className="field-label" id="photo-label">Photo <span className="opt">(optional)</span></span>
              {photo ? (
                <div className="photo-pick">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo} alt="Your photo" />
                  <button type="button" className="tool-chip press" onClick={() => setPhoto(null)}>Remove</button>
                </div>
              ) : (
                <button type="button" className="photo-add press" onClick={() => fileRef.current?.click()} aria-describedby="photo-label">
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.6" /><circle cx="10" cy="10.5" r="3" stroke="currentColor" strokeWidth="1.6" /><path d="M7 4.5l1-2h4l1 2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
                  Add a photo
                </button>
              )}
              <input ref={fileRef} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={(e) => pickPhoto(e.target.files?.[0])} />
              {photoNote && <p className="field-error">{photoNote}</p>}
            </div>
          </div>

          <fieldset id="f-category" className="chip-field">
            <legend>What did God do?</legend>
            <div className="chips">
              {CATEGORIES.map((c) => (
                <label key={c} className="chip-opt">
                  <input type="radio" name="category" checked={d.category === c} onChange={() => set("category", c)} />
                  <span>{c}</span>
                </label>
              ))}
            </div>
            {errors.category && <p className="field-error">{errors.category}</p>}
          </fieldset>

          <fieldset id="f-name" className="chip-field">
            <legend>Show my name as</legend>
            <div className="chips">
              {nameChoices.map((n) => (
                <label key={n} className="chip-opt">
                  <input type="radio" name="showname" checked={!d.anonymous && d.name === n} onChange={() => setD((x) => ({ ...x, anonymous: false, name: n }))} />
                  <span>{n}</span>
                </label>
              ))}
              {!full && (
                <label className="chip-opt">
                  <input type="radio" name="showname" checked={!d.anonymous} onChange={() => set("anonymous", false)} />
                  <span>A name I choose</span>
                </label>
              )}
              <label className="chip-opt">
                <input type="radio" name="showname" checked={d.anonymous} onChange={() => set("anonymous", true)} />
                <span>Anonymous</span>
              </label>
            </div>
            {!full && !d.anonymous && <input aria-label="Name to show" className="soft-input" value={d.name} onChange={(e) => set("name", e.target.value)} placeholder="First name or initials are enough, e.g. Kelechi N." maxLength={40} />}
            {errors.name && <p className="field-error">{errors.name}</p>}
          </fieldset>

          <div className="field" id="f-contact">
            <label htmlFor="contact">Phone or email <span className="opt">(optional)</span></label>
            <input id="contact" className="soft-input" value={d.contact} onChange={(e) => set("contact", e.target.value)} placeholder="Email or WhatsApp number" autoComplete="email" maxLength={80} />
            <p className="hint">Leave an email and we&apos;ll tell you when it&apos;s live. Only our team sees it. Never shown.</p>
          </div>

          <label className="consent" id="f-consent">
            <input type="checkbox" checked={d.consent} onChange={(e) => set("consent", e.target.checked)} />
            <span>This happened to me or my family and it is true to the best of my knowledge. I agree for it to be published after review, and I can take it down at any time.</span>
          </label>
          {errors.consent && <p className="field-error">{errors.consent}</p>}
          <input id="hp-website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {serverError && <p className="field-error" role="alert">{serverError}</p>}
          {Object.keys(errors).length > 0 && <p className="sr-only" role="alert">{Object.values(errors)[0]}</p>}
          {demo && <p className="hint">Preview mode: testimonies sent from here are not saved yet.</p>}
        </div>

        <div className="sheet-foot">
          <p className="saved" aria-live="polite">{saved ? "✓ Draft saved on this phone" : ""}</p>
          <button type="button" className="ghost-btn press" onClick={() => setPreview(true)} aria-haspopup="dialog">Preview</button>
          <button type="button" className="btn btn-primary btn-sm no-arrow" onClick={submit} disabled={sending}>{sending ? "Sending…" : "Send for review"}</button>
        </div>
      </div>
      <p className="sheet-after">
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 2.8l6 2.2v4.6c0 3.8-2.6 6.6-6 7.6-3.4-1-6-3.8-6-7.6V5l6-2.2z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
        No account needed. A person on our team reads every testimony before it goes live.
      </p>

      {preview && (
        <div className="preview-scrim" role="dialog" aria-modal="true" aria-label="Preview of your post" onClick={(e) => e.target === e.currentTarget && setPreview(false)} onKeyDown={(e) => e.key === "Escape" && setPreview(false)}>
          <div className="preview-box">
            <p className="hint" style={{ margin: 0 }}>This is how it will look on the feed after our team checks it.</p>
            <article className="v3-card post">
              <span className="av" aria-hidden="true">{initials(shownName)}</span>
              <div className="post-main">
                <div className="post-line">
                  <span className="name">{shownName}</span>
                  <Checked />
                  <span className="meta">· {["now", d.category].filter(Boolean).join(" · ")}</span>
                </div>
                <p className="post-title">{autoTitle || "Your title"}</p>
                <p className="post-body">{d.body.trim() || "Your words will show here."}</p>
              </div>
            </article>
            <button type="button" className="btn btn-primary btn-sm no-arrow" onClick={() => setPreview(false)} autoFocus>Back to writing</button>
          </div>
        </div>
      )}
    </div>
  );
}

// The one story box, with an optional "Record instead" that types what you say.
function StoryBox({ value, onChange, error }: { value: string; onChange: (v: string) => void; error?: string }) {
  const [listening, setListening] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const recRef = useRef<{ stop: () => void } | null>(null);
  useEffect(() => setCanSpeak("webkitSpeechRecognition" in window || "SpeechRecognition" in window), []);
  useEffect(() => () => recRef.current?.stop(), []);

  function toggleSpeech() {
    if (listening) return recRef.current?.stop();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const W = window as any;
    const SR = W.SpeechRecognition || W.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = navigator.language || "en";
    rec.continuous = true;
    rec.interimResults = false;
    let base = value;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (e: any) => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) {
          base = (base ? base.trimEnd() + " " : "") + e.results[i][0].transcript.trim();
          onChange(base);
        }
      }
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.start();
    recRef.current = rec;
    setListening(true);
  }

  return (
    <>
      <textarea id="ta-body" value={value} onChange={(e) => onChange(e.target.value)} rows={7} maxLength={8000} placeholder="What were you facing, and what did God do? Write it the way you would tell a friend." aria-invalid={!!error} aria-describedby="count-body" />
      <div className="part-tools">
        {canSpeak && (
          <button type="button" className="tool-chip press" onClick={toggleSpeech} aria-pressed={listening}>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="7.5" y="2.5" width="5" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.6" /><path d="M5 9.5a5 5 0 0010 0M10 14.5v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            {listening ? "Stop recording" : "Record instead"}
          </button>
        )}
        <span id="count-body" className="count">{words(value)} words</span>
      </div>
      {error && <p className="field-error">{error}</p>}
    </>
  );
}
