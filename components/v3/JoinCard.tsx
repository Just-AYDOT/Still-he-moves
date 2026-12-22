"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ConfirmationResult } from "firebase/auth";
import { GoogleG } from "./bits";
import { COUNTRIES, guessCountry } from "@/lib/countries";

type Mode = "join" | "signin";
type Method = "email" | "phone";
type Step = "start" | "sent" | "code";
type Busy = null | "google" | "server" | "email" | "phone" | "verify";
type Err = { msg: string; reason: string } | null;

const COPY = {
  join: { title: (n: string) => `Join ${n}`, sub: "Free, and it takes a minute." },
  signin: { title: () => "Welcome back", sub: "Use the Google account or email you joined with." },
};

// Loaded on tap, so the Firebase browser SDK never slows the first paint.
const fb = () => import("@/lib/firebaseClient");

/** The join / sign-in card (Figma "Join · phone" 142:1125, "Join · code" 142:1205, errors 155:1153).
 *  Join: phone code (when switched on) with Google underneath, or Google alone. No joining by email (person, 2026-12-22).
 *  Sign in: email link for people who joined that way, phone code, and Google. */
export default function JoinCard({ next, initialMode, enabled, siteName, phone }: { next: string; initialMode: Mode; enabled: boolean; siteName: string; phone: boolean }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [method, setMethod] = useState<Method>(phone ? "phone" : "email");
  const [step, setStep] = useState<Step>("start");
  const [busy, setBusy] = useState<Busy>(null);
  const [err, setErr] = useState<Err>(null);
  const [email, setEmail] = useState("");
  const [dial, setDial] = useState("+234");
  const [num, setNum] = useState("");
  const [wait, setWait] = useState(0); // seconds until "send again" is allowed
  const confirmation = useRef<ConfirmationResult | null>(null);
  const c = COPY[mode];
  // On Join, email is never offered. The form shows only when phone codes are on.
  const shown: Method = mode === "join" ? "phone" : method;
  const showForm = mode === "signin" || phone;

  useEffect(() => { setDial(guessCountry()); }, []);
  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const go = (hasProfile: boolean) => { window.location.href = hasProfile ? next : `/join/profile?next=${encodeURIComponent(next)}`; };
  const fail = (e: unknown) => {
    const x = e as Error & { reason?: string };
    setErr({ msg: x.message || "Something went wrong. Please try again.", reason: x.reason || "unknown" });
    setBusy(null);
  };

  function pick(m: Mode) {
    if (m === mode || busy) return;
    setMode(m);
    setErr(null);
    const u = new URL(window.location.href);
    if (m === "signin") u.searchParams.set("mode", "signin"); else u.searchParams.delete("mode");
    window.history.replaceState(null, "", u.pathname + u.search);
  }

  async function google() {
    setErr(null);
    try {
      const { signInWithGoogle } = await fb();
      go((await signInWithGoogle((s) => setBusy(s))).hasProfile);
    } catch (e) { fail(e); }
  }

  async function sendEmail(e?: React.FormEvent) {
    e?.preventDefault();
    setErr(null);
    const v = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return setErr({ msg: "That email address doesn’t look right. Check it and try again.", reason: "bad-email" });
    setBusy("email");
    try {
      await (await fb()).sendEmailLink(v, next);
      setStep("sent");
      setWait(30);
      setBusy(null);
    } catch (x) { fail(x); }
  }

  const fullPhone = () => `${dial}${num.replace(/\D/g, "").replace(/^0+/, "")}`;

  async function sendCode(e?: React.FormEvent) {
    e?.preventDefault();
    setErr(null);
    const digits = num.replace(/\D/g, "");
    if (digits.length < 6) return setErr({ msg: "That phone number looks too short. Check it and try again.", reason: "bad-phone" });
    setBusy("phone");
    try {
      confirmation.current = await (await fb()).sendPhoneCode(fullPhone(), "jc-phone-send");
      setStep("code");
      setWait(30);
      setBusy(null);
    } catch (x) { fail(x); }
  }

  async function verify(code: string) {
    if (!confirmation.current || busy) return;
    setErr(null);
    setBusy("verify");
    try {
      go((await (await fb()).confirmPhoneCode(confirmation.current, code)).hasProfile);
    } catch (x) {
      fail(x);
      return false;
    }
    return true;
  }

  function back() {
    setStep("start");
    setErr(null);
    setWait(0);
  }

  if (!enabled) {
    return (
      <div className="jc">
        <p className="v3-card" style={{ padding: 18 }}>Accounts are coming soon. You can still read, pray and share.</p>
      </div>
    );
  }

  if (step === "sent") {
    const addr = email.trim();
    const host = addr.split("@")[1]?.toLowerCase() ?? "";
    // Jump straight to the inbox where we can tell which one it is; otherwise offer the two big ones.
    const inboxes = [
      { name: "Gmail", href: "https://mail.google.com/mail/u/0/", match: /^(gmail|googlemail)\.com$/ },
      { name: "Outlook", href: "https://outlook.live.com/mail/0/", match: /^(outlook|hotmail|live|msn)\./ },
      { name: "Yahoo Mail", href: "https://mail.yahoo.com/", match: /^(yahoo|ymail)\./ },
    ];
    const mine = inboxes.find((i) => i.match.test(host));
    const show = mine ? [mine] : inboxes.slice(0, 2);
    return (
      <div className="jc jc-step jc-sent" key="sent">
        <div className="jc-copy">
          <h1>Check your email</h1>
          <p className="muted">We sent a sign-in link to</p>
          <p className="jc-addr-row"><strong className="jc-addr">{addr}</strong><button type="button" className="link-btn" onClick={back}>Change</button></p>
        </div>
        <div className={`jc-inbox ${show.length > 1 ? "two" : ""}`}>
          {show.map((i) => (
            <a key={i.name} href={i.href} target="_blank" rel="noopener noreferrer" className={`w-btn ${show.length > 1 ? "w-btn-outline" : "w-btn-primary"} press`}>
              <MailIcon size={18} />Open {i.name}
            </a>
          ))}
        </div>
        <p className="jc-hint">Tap the link in the email on this device. It can take a minute, so check spam or promotions too.</p>
        <p className="jc-resend" aria-live="polite">
          Didn’t get it?{" "}
          {wait > 0 ? <span>Send again in 0:{String(wait).padStart(2, "0")}</span>
            : <button type="button" className="link-btn" onClick={() => sendEmail()} disabled={!!busy}>{busy === "email" ? "Sending…" : "Send it again"}</button>}
        </p>
        <Alert err={err} />
      </div>
    );
  }

  if (step === "code") {
    const shown = `${dial} ${num.replace(/\D/g, "").replace(/^0+/, "").replace(/^(\d{3})\d*(\d{4})$/, "$1 ••• $2")}`;
    return (
      <div className="jc jc-step" key="code">
        <button type="button" className="jc-back" onClick={back}>← Change number</button>
        <div className="jc-copy">
          <h1>Enter your code</h1>
          <p className="muted">We sent it by text message to {shown}.</p>
        </div>
        <CodeBoxes busy={busy === "verify"} error={!!err && err.reason !== "offline"} onDone={verify} />
        <Alert err={err} />
        <p className="jc-resend" aria-live="polite">
          Didn’t get it?{" "}
          {wait > 0 ? <span>Send a new code in 0:{String(wait).padStart(2, "0")}</span>
            : <button type="button" id="jc-phone-send" className="link-btn" onClick={() => sendCode()} disabled={!!busy}>{busy === "phone" ? "Sending…" : "Send a new code"}</button>}
        </p>
      </div>
    );
  }

  const googleLabel = busy === "google" ? "Waiting for Google…" : busy === "server" ? "Signing you in…" : "Continue with Google";

  return (
    <div className="jc" data-mode={mode}>
      <div className="jc-tabs" role="tablist" aria-label="Join or sign in">
        <span className="jc-thumb" aria-hidden="true" />
        <button role="tab" type="button" aria-selected={mode === "join"} onClick={() => pick("join")}>Join</button>
        <button role="tab" type="button" aria-selected={mode === "signin"} onClick={() => pick("signin")}>Sign in</button>
      </div>

      <div className="jc-copy" key={mode}>
        <h1>{c.title(siteName)}</h1>
        <p className="muted">{c.sub}</p>
      </div>

      {showForm && (<>
      <div className="jc-method" key={`${mode}-${shown}`}>
        {shown === "email" ? (
          <form className="jc-form" onSubmit={sendEmail} noValidate>
            <label className="jc-label-sm" htmlFor="jc-email">Email address</label>
            <input id="jc-email" className="jc-input" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false}
              placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={err?.reason === "bad-email"} />
            <button className="jc-primary" type="submit" disabled={!!busy} aria-busy={busy === "email"}>
              {busy === "email" ? <span className="jc-spin jc-spin-light" aria-hidden="true" /> : <MailIcon size={18} />}
              <span>{busy === "email" ? "Sending your link…" : "Email me a sign-in link"}</span>
            </button>
          </form>
        ) : (
          <form className="jc-form" onSubmit={sendCode} noValidate>
            <label className="jc-label-sm" htmlFor="jc-phone">Phone number</label>
            <div className="jc-phone">
              <select aria-label="Country code" value={dial} onChange={(e) => setDial(e.target.value)}>
                {COUNTRIES.map(([iso, code, name]) => <option key={iso} value={code}>{iso} {code} · {name}</option>)}
              </select>
              <span className="jc-dial" aria-hidden="true">{dial === "+" ? "+" : `${COUNTRIES.find((x) => x[1] === dial)?.[0]} ${dial}`}</span>
              <input id="jc-phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="803 123 4412"
                value={num} onChange={(e) => setNum(e.target.value)} aria-invalid={err?.reason === "bad-phone"} />
            </div>
            <button id="jc-phone-send" className="jc-primary" type="submit" disabled={!!busy} aria-busy={busy === "phone"}>
              {busy === "phone" ? <span className="jc-spin jc-spin-light" aria-hidden="true" /> : null}
              <span>{busy === "phone" ? "Sending your code…" : "Text me a code"}</span>
            </button>
          </form>
        )}
        {phone && mode === "signin" && (
          <button type="button" className="link-btn jc-switch" onClick={() => { setMethod(method === "email" ? "phone" : "email"); setErr(null); }} disabled={!!busy}>
            {method === "email" ? "Use my phone number instead" : "Use my email instead"}
          </button>
        )}

      </div>
      </>)}

      <Alert err={err} />

      {showForm && <div className="jc-or" role="separator"><span>or</span></div>}

      <button type="button" className="google-btn jc-btn" onClick={google} disabled={!!busy} aria-busy={busy === "google" || busy === "server"}>
        {busy === "google" || busy === "server" ? <span className="jc-spin" aria-hidden="true" /> : <GoogleG size={20} />}
        <span className="jc-label" key={googleLabel}>{googleLabel}</span>
      </button>

      <p className="jc-why">You can read, pray and share a testimony without an account. You need one to post a prayer request, so a real person stands behind every request.</p>
      <p className="jc-legal">By continuing you agree to our <Link href="/terms" className="link-plain">terms</Link>, <Link href="/rules" className="link-plain">community rules</Link> and <Link href="/privacy" className="link-plain">privacy notice</Link>. We never post for you.</p>
    </div>
  );
}

function Alert({ err }: { err: Err }) {
  if (!err) return null;
  return (
    <div className="jc-alert" role="alert">
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M10 5.5v5.2M10 13.6v.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
      <p>{err.msg}{!["closed", "bad-email", "bad-phone", "wrong-code", "no-account", "lookup-failed"].includes(err.reason) && <small>Code: {err.reason}</small>}</p>
    </div>
  );
}

/** Six boxes over one real input, so paste, autofill from the SMS ("one-time-code") and screen readers all just work.
 *  A wrong code shakes the boxes once and clears them (reduced motion: colour only). */
function CodeBoxes({ busy, error, onDone }: { busy: boolean; error: boolean; onDone: (code: string) => Promise<boolean | undefined> }) {
  const [v, setV] = useState("");
  const [focus, setFocus] = useState(true);
  const [shake, setShake] = useState(0);
  const ref = useRef<HTMLInputElement>(null);

  async function change(raw: string) {
    const d = raw.replace(/\D/g, "").slice(0, 6);
    setV(d);
    if (d.length === 6) {
      const ok = await onDone(d);
      if (ok === false) { setShake((s) => s + 1); setV(""); ref.current?.focus(); }
    }
  }

  return (
    <div className="jc-code-wrap">
      <div className={`jc-code${error ? " is-error" : ""}`} key={shake} data-shake={shake > 0 || undefined}>
        <input ref={ref} className="jc-code-input" value={v} onChange={(e) => change(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*" maxLength={6} autoFocus aria-label="6-digit code" disabled={busy} aria-invalid={error} />
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className="jc-box" data-on={focus && !busy && (i === v.length || (i === 5 && v.length === 6)) || undefined} aria-hidden="true">{v[i] ?? ""}</span>
        ))}
      </div>
      <button type="button" className="jc-primary" disabled={busy || v.length < 6} onClick={() => change(v)} aria-busy={busy}>
        {busy ? <span className="jc-spin jc-spin-light" aria-hidden="true" /> : null}
        <span>{busy ? "Checking…" : "Verify"}</span>
      </button>
    </div>
  );
}

export function MailIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" />
    </svg>
  );
}
