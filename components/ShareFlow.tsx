"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, PARTS, type Category, type PartKey } from "@/lib/site";
import { Checked, initials } from "./v3/bits";
import { useMember } from "./v3/useMember";
import WallCompose from "./v3/WallCompose";

// v3 write sheet (Figma: Write sheet 150:1152). One page: title, four parts as an accordion, kind, name, contact.
type Draft = {
  category: Category | "";
  city: string;
  language: string;
  struggle: string;
  prayer: string;
  turning: string;
  now: string;
  title: string;
  anonymous: boolean;
  name: string;
  contact: string;
  consent: boolean;
};

const EMPTY: Draft = { category: "", city: "", language: "English", struggle: "", prayer: "", turning: "", now: "", title: "", anonymous: true, name: "", contact: "", consent: false };
const KEY = "testimony-draft-v1";
const LANGS = ["English", "Yorùbá", "Igbo", "Hausa", "Pidgin", "Other"];
const ASK: Record<PartKey, string> = {
  struggle: "What were you facing?",
  prayer: "What did you ask God for, and who prayed with you?",
  turning: "What changed, and when?",
  now: "Where are you today?",
};
const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

export default function ShareFlow({ demo }: { demo: boolean }) {
  const me = useMember();
  const [d, setD] = useState<Draft>(EMPTY);
  const [open, setOpen] = useState<PartKey>("struggle");
  const [saved, setSaved] = useState(false);
  const [restored, setRestored] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<null | { demo: boolean }>(null);
  const [serverError, setServerError] = useState("");
  const [preview, setPreview] = useState(false);
  // Testimony or prayer request, switched in place so nobody is sent off to another page.
  const [kind, setKind] = useState<"testimony" | "prayer">("testimony");
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("kind") === "prayer") setKind("prayer");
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

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setD({ ...EMPTY, ...parsed.d });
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
    const src = d.turning || d.struggle;
    const first = src.split(/(?<=[.!?])\s/)[0] ?? "";
    return first.length > 90 ? first.slice(0, first.lastIndexOf(" ", 90)) : first.replace(/[.!?]$/, "");
  }, [d.turning, d.struggle]);

  // Name choices: from the member's own name when signed in, otherwise a free name or Anonymous.
  const full = (me.name || "").trim();
  const short = full.includes(" ") ? `${full.split(/\s+/)[0]} ${full.split(/\s+/).pop()![0]}.` : "";
  const nameChoices = full ? [full, ...(short ? [short] : [])] : [];

  function validate() {
    const e: Record<string, string> = {};
    for (const p of PARTS) if (words(d[p.key]) < 10) e[p.key] = "Write a sentence or two here (10 words or more).";
    if (!d.category) e.category = "Choose what God did.";
    if ((d.title || autoTitle).trim().length < 3) e.title = "Give your testimony a short title.";
    if (!d.anonymous && !d.name.trim()) e.name = "Add the name you want shown, or choose Anonymous.";
    if (!d.contact.trim()) e.contact = "We need a phone number or email to check details with you. It is never shown.";
    if (!d.consent) e.consent = "Please confirm before you send.";
    setErrors(e);
    const firstPart = PARTS.find((p) => e[p.key]);
    if (firstPart) setOpen(firstPart.key);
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
      body: JSON.stringify({ ...d, paper: "Plain", title: d.title.trim() || autoTitle, website: (document.getElementById("hp-website") as HTMLInputElement)?.value }),
    }).catch(() => null);
    setSending(false);
    const data = await res?.json().catch(() => ({}));
    if (res?.ok) {
      try { localStorage.removeItem(KEY); } catch {}
      setDone({ demo: !!data.demo });
    } else {
      setServerError(data?.error || "We couldn't send your testimony. Your draft is saved on this phone, so please try again in a moment.");
    }
  }

  function startOver() {
    try { localStorage.removeItem(KEY); } catch {}
    setD(EMPTY);
    setRestored(false);
    setSaved(false);
    setOpen("struggle");
  }

  const shownName = d.anonymous ? "Anonymous" : d.name || "Your name";

  if (done)
    return (
      <div className="sheet-page">
        <div className="sheet sheet-done">
          <div className="sheet-body" style={{ gap: 18 }}>
            <span className="done-mark" aria-hidden="true">✓</span>
            <h1 ref={doneRef} tabIndex={-1} className="sheet-h1">Sent. Your testimony is with our team.</h1>
            <p className="muted">Someone on our team will read it and may call or WhatsApp you to check a detail. Nothing goes live until you approve the final version.</p>
            {done.demo && <p className="sample-tag" style={{ width: "fit-content" }}>Preview mode: this was not saved</p>}
            <ol className="pipeline" aria-label="Where your testimony is">
              <li className="done">Sent in</li>
              <li className="now">Read by a person</li>
              <li>Checked with you</li>
              <li>On the feed</li>
            </ol>
            <div className="btn-row">
              <Link href="/" className="btn btn-primary btn-sm no-arrow">Back to the feed</Link>
              <Link href="/prayer-wall" className="ghost-btn">Pray for someone</Link>
            </div>
          </div>
        </div>
      </div>
    );

  if (kind === "prayer")
    return (
      <div className="sheet-page">
        <div className="sheet" aria-labelledby="sheet-title">
          <div className="sheet-top">
            <h1 id="sheet-title">Ask for prayer</h1>
            <Link href="/" className="icon-btn press" aria-label="Close">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </Link>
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
    <div className="sheet-page">
      <div className="sheet" role="form" aria-labelledby="sheet-title">
        <div className="sheet-top">
          <h1 id="sheet-title">Share what God did</h1>
          <Link href="/" className="icon-btn press" aria-label="Close and keep the draft">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </Link>
        </div>

        <div className="sheet-body">
          {kindTabs}

          {restored && (
            <p className="restored-line" role="status">
              We kept your draft on this phone. <button type="button" onClick={startOver}>Start over</button>
            </p>
          )}

          <div id="f-title">
            <label htmlFor="title" className="sr-only">Title</label>
            <input id="title" className="title-input" value={d.title} onChange={(e) => set("title", e.target.value)} placeholder={autoTitle || "Give it a title, e.g. It held the exact rent"} maxLength={120} aria-invalid={!!errors.title} />
            {errors.title && <p className="field-error">{errors.title}</p>}
          </div>

          <div className="parts">
            {PARTS.map((p, i) => (
              <Part key={p.key} n={i + 1} k={p.key} title={p.title.replace(/^The /, "The ")} ask={ASK[p.key]} hint={p.prompt} value={d[p.key]} open={open === p.key} onOpen={() => setOpen(p.key)} onChange={(v) => set(p.key, v)} error={errors[p.key]} lang={d.language} />
            ))}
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

          <div className="two">
            <div className="field">
              <label htmlFor="city">Where did it happen?</label>
              <input id="city" className="soft-input" value={d.city} onChange={(e) => set("city", e.target.value)} placeholder="e.g. Ibadan, or Kano → Leeds" maxLength={60} autoComplete="address-level2" />
            </div>
            <div className="field">
              <label htmlFor="lang">Language</label>
              <select id="lang" className="soft-input" value={d.language} onChange={(e) => set("language", e.target.value)}>
                {LANGS.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>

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
            <label htmlFor="contact">Phone (WhatsApp) or email</label>
            <input id="contact" className="soft-input" value={d.contact} onChange={(e) => set("contact", e.target.value)} placeholder="e.g. 0803 000 0000" autoComplete="tel" maxLength={80} aria-invalid={!!errors.contact} />
            <p className="hint">Only our team sees this, to check details with you. It is never shown.</p>
            {errors.contact && <p className="field-error">{errors.contact}</p>}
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
        A person on our team reads it and may call you before it goes live.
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
                  <span className="meta">· {[d.city, "now", d.category].filter(Boolean).join(" · ")}</span>
                </div>
                <p className="post-title">{d.title.trim() || autoTitle || "Your title"}</p>
                <p className="post-body">{(d.turning || d.struggle || "Your words will show here.").trim()}</p>
              </div>
            </article>
            <button type="button" className="btn btn-primary btn-sm no-arrow" onClick={() => setPreview(false)} autoFocus>Back to writing</button>
          </div>
        </div>
      )}
    </div>
  );
}

const LANG_CODES: Record<string, string> = { English: "en-NG", "Yorùbá": "yo-NG", Igbo: "ig-NG", Hausa: "ha-NG", Pidgin: "en-NG", Other: "en-NG" };

function Part({ n, k, title, ask, hint, value, open, onOpen, onChange, error, lang }: { n: number; k: PartKey; title: string; ask: string; hint: string; value: string; open: boolean; onOpen: () => void; onChange: (v: string) => void; error?: string; lang: string }) {
  const [listening, setListening] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const recRef = useRef<{ stop: () => void } | null>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => setCanSpeak("webkitSpeechRecognition" in window || "SpeechRecognition" in window), []);
  useEffect(() => () => recRef.current?.stop(), []);
  useEffect(() => {
    if (open && value === "") taRef.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function toggleSpeech() {
    if (listening) return recRef.current?.stop();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const W = window as any;
    const SR = W.SpeechRecognition || W.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = LANG_CODES[lang] ?? "en-NG";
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

  const w = words(value);
  const ok = w >= 10;
  if (!open)
    return (
      <button type="button" id={`f-${k}`} className={`part closed ${error ? "has-error" : ""}`} onClick={onOpen} aria-expanded={false}>
        <span className={`part-n ${ok ? "ok" : ""}`} aria-hidden="true">{ok ? "✓" : n}</span>
        <span className="part-text">
          <b>{title}</b>
          <span>{value.trim() ? value.trim().slice(0, 80) + (value.trim().length > 80 ? "…" : "") : ask}</span>
          {error && <span className="field-error">{error}</span>}
        </span>
        <svg className="chev" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    );
  return (
    <div id={`f-${k}`} className={`part open ${error ? "has-error" : ""}`}>
      <div className="part-head">
        <span className="part-n on" aria-hidden="true">{n}</span>
        <span className="part-text">
          <b>{title}</b>
          <span>{ask}</span>
        </span>
      </div>
      <label htmlFor={`ta-${k}`} className="sr-only">{title}: {ask}</label>
      <textarea id={`ta-${k}`} ref={taRef} value={value} onChange={(e) => onChange(e.target.value)} rows={5} maxLength={4000} placeholder={hint} aria-invalid={!!error} aria-describedby={`count-${k}`} />
      <div className="part-tools">
        {canSpeak && (
          <button type="button" className="tool-chip press" onClick={toggleSpeech} aria-pressed={listening}>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="7.5" y="2.5" width="5" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.6" /><path d="M5 9.5a5 5 0 0010 0M10 14.5v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            {listening ? "Stop recording" : "Record instead"}
          </button>
        )}
        <span id={`count-${k}`} className="count">{w} words</span>
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
