import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "./site";
import type { Story } from "./types";

const fontDir = path.join(process.cwd(), "assets/fonts");
let fontsPromise: Promise<{ name: string; data: Buffer; style: "normal" | "italic"; weight: 400 | 500 }[]> | null = null;
function fonts() {
  fontsPromise ??= Promise.all([
    readFile(path.join(fontDir, "CormorantGaramond-SemiBold.ttf")).then((data) => ({ name: "Serif", data, style: "normal" as const, weight: 400 as const })),
    readFile(path.join(fontDir, "CormorantGaramond-SemiBoldItalic.ttf")).then((data) => ({ name: "Serif", data, style: "italic" as const, weight: 400 as const })),
    readFile(path.join(fontDir, "Mulish-Medium.ttf")).then((data) => ({ name: "Sans", data, style: "normal" as const, weight: 500 as const })),
    readFile(path.join(fontDir, "EBGaramond-Regular.ttf")).then((data) => ({ name: "Body", data, style: "normal" as const, weight: 400 as const })),
    readFile(path.join(fontDir, "Kalam-Regular.ttf")).then((data) => ({ name: "Hand", data, style: "normal" as const, weight: 400 as const })),
  ]);
  return fontsPromise;
}

function clip(s: string, n: number) {
  return s.length > n ? s.slice(0, s.lastIndexOf(" ", n)) + "…" : s;
}

const FLAME = { outer: "M8 0.5C9.6 3.4 13.8 6.4 13.8 11.6 13.8 15.8 11.2 19.5 8 19.5S2.2 15.8 2.2 11.6C2.2 8.9 3.6 7 4.8 5.8 4.9 7.9 5.7 9.1 6.7 9.5 6.3 6.2 6.9 3.1 8 0.5Z", inner: "M8 7.4C9.2 9.4 11.3 11.2 11.3 14 11.3 16.5 9.8 18.4 8 18.4S4.7 16.5 4.7 14C4.7 12.4 5.4 11.3 6.2 10.6 6.4 11.9 6.9 12.6 7.4 12.8 7.2 10.9 7.4 9 8 7.4Z", core: "M8 12.2C8.8 13.4 9.7 14.3 9.7 15.8 9.7 17 8.9 17.9 8 17.9S6.3 17 6.3 15.8C6.3 14.4 7.3 13.4 8 12.2Z" };

function Flame({ size, dim = false }: { size: number; dim?: boolean }) {
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 16 20">
      <path d={FLAME.outer} fill={dim ? "#3a4a6e" : "#ff7a1a"} />
      {!dim && <path d={FLAME.inner} fill="#ffb02e" />}
      {!dim && <path d={FLAME.core} fill="#fff2b0" />}
    </svg>
  );
}

// v3 share image: navy card, a field of fire (the picture, until storytellers can add their own photo),
// then the quote, the storyteller and the name of the site.
// "og" = 1200×630 link preview (WhatsApp, Facebook, X); "status" = 1080×1920 for WhatsApp Status.
export async function storyImage(story: Story, format: "og" | "status") {
  const tall = format === "status";
  const size = tall ? { width: 1080, height: 1920 } : { width: 1200, height: 630 };
  const quote = story.pull_quote || story.title;
  const cols = tall ? 9 : 7;
  const rows = tall ? 6 : 5;
  const fs = tall ? 64 : 38;
  const field = (
    <div style={{ display: "flex", flexDirection: "column", gap: tall ? 30 : 16 }}>
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} style={{ display: "flex", gap: tall ? 44 : 26 }}>
          {Array.from({ length: cols }, (_, c) => <Flame key={c} size={fs} dim={(r * 7 + c * 3) % 5 === 0} />)}
        </div>
      ))}
    </div>
  );
  const words = (
    <div style={{ display: "flex", flexDirection: "column", gap: tall ? 36 : 18, flex: 1 }}>
      <div style={{ display: "flex", alignSelf: "flex-start", background: "rgba(255,255,255,0.1)", color: "#fce4e9", borderRadius: 999, padding: tall ? "14px 28px" : "8px 18px", fontSize: tall ? 34 : 20 }}>
        {`${story.category}${story.city ? ` · ${story.city}` : ""}`}
      </div>
      <div style={{ fontFamily: "Serif", color: "#ffffff", fontSize: tall ? (quote.length > 70 ? 92 : 112) : quote.length > 70 ? 48 : 58, lineHeight: 1.06, letterSpacing: -1 }}>
        {`“${clip(quote, tall ? 140 : 100)}”`}
      </div>
      <div style={{ color: "#e8aab8", fontSize: tall ? 36 : 22 }}>{`${story.author_name}${story.city ? ` · ${story.city}` : ""}`}</div>
    </div>
  );
  const brand = (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", color: "#f4cbd3", fontSize: tall ? 30 : 20 }}>
      <div style={{ display: "flex", fontFamily: "Serif", fontSize: tall ? 48 : 30, color: "#ffffff" }}>
        {site.logo.before}
        <span style={{ fontStyle: "italic", color: "#e8aab8", margin: "0 8px" }}>{site.logo.em}</span>
        {site.logo.after.trim()}
      </div>
      <div style={{ fontFamily: "Hand" }}>{site.url.replace(/^https?:\/\//, "")}</div>
    </div>
  );

  return new ImageResponse(
    tall ? (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#19120f", fontFamily: "Sans" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: 820, background: "#19120f" }}>{field}</div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "72px 80px 80px", gap: 40 }}>
          {words}
          {brand}
        </div>
      </div>
    ) : (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#19120f", fontFamily: "Sans" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "52px 56px", gap: 24 }}>
          {words}
          {brand}
        </div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: 420, background: "#19120f" }}>{field}</div>
      </div>
    ),
    { ...size, fonts: await fonts() }
  );
}

/** 1200×630 link preview for the site and its category pages: navy, the name, one plain line, a field of fire. */
export async function siteImage(title: string, line: string) {
  const field = (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {Array.from({ length: 6 }, (_, r) => (
        <div key={r} style={{ display: "flex", gap: 24 }}>
          {Array.from({ length: 5 }, (_, c) => <Flame key={c} size={34} dim={(r * 7 + c * 3) % 4 === 0} />)}
        </div>
      ))}
    </div>
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#19120f", padding: 72, gap: 56, alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 24 }}>
          <div style={{ fontFamily: "Sans", fontSize: 24, color: "#f4cbd3", letterSpacing: 0.5 }}>{site.name}</div>
          <div style={{ fontFamily: "Serif", fontSize: title.length > 34 ? 64 : 76, lineHeight: 1.02, color: "#ffffff", letterSpacing: -1 }}>{title}</div>
          <div style={{ fontFamily: "Sans", fontSize: 26, lineHeight: 1.4, color: "#fce4e9" }}>{clip(line, 120)}</div>
        </div>
        {field}
      </div>
    ),
    { width: 1200, height: 630, fonts: await fonts() }
  );
}
