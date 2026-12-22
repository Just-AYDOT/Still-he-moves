import QRCode from "qrcode";
import { ImageResponse } from "next/og";
import { FULL_FLAME, FULL_STONES } from "@/components/Mark";
import { fonts } from "./shareImage";
import { site } from "./site";
import { tagged } from "./utm";

// Church partner kit: a printable poster (A4 at 150 dpi) and a 16:9 slide for crossover and New Year services.
// Both carry a QR code to the share page, tagged so the Numbers tab and Vercel Analytics show which church it came from.
const C = { ground: "#fff8f6", ink: "#19120f", muted: "#625855", wine: "#6e1a37", deep: "#4e1027", ember: "#e8552f", blush: "#fbd3c4", white: "#ffffff" };

export const KIT_CAMPAIGN = "gather-2026";
export const KIT_HEADLINE = "What did God do for you in 2026?";

export function cleanChurch(raw: string | null | undefined) {
  return String(raw ?? "").replace(/[^\p{L}\p{N} .,'&()-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 60);
}

function slug(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
}

/** The address the QR code opens. Always the live domain, even on a preview build. */
export function kitLink(church: string) {
  const base = site.url.startsWith("http://localhost") ? "https://stillhemoves.com" : site.url;
  const u = new URL(tagged(`${base}/share`, "church", "qr", KIT_CAMPAIGN));
  if (church) u.searchParams.set("utm_content", slug(church));
  return u.toString();
}

async function qr(url: string, px: number) {
  return QRCode.toDataURL(url, { margin: 0, width: px, errorCorrectionLevel: "M", color: { dark: C.ink, light: C.white } });
}

function Mark({ h, color, flame }: { h: number; color: string; flame: string }) {
  return (
    <svg width={Math.round((h * 200) / 188)} height={h} viewBox="0 14 200 188">
      <path d={FULL_STONES} fill={color} />
      <path d={FULL_FLAME} fill={flame} />
    </svg>
  );
}

export function Lockup({ h, color, flame }: { h: number; color: string; flame: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: h * 0.22 }}>
      <Mark h={h} color={color} flame={flame} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: h * 0.54, color, letterSpacing: -h * 0.02, lineHeight: 1 }}>StillHeMoves</div>
        <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: h * 0.105, color, letterSpacing: h * 0.04, marginTop: h * 0.08 }}>EVERY TESTIMONY IS PROOF</div>
      </div>
    </div>
  );
}

function Steps({ size, color }: { size: number; color: string }) {
  const steps = ["Scan the code", "Tell what God did, in your own words", "A person reads it before it goes up"];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: size * 0.55 }}>
      {steps.map((t, i) => (
        <div key={t} style={{ display: "flex", alignItems: "center", gap: size * 0.6 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: size * 1.6, height: size * 1.6, borderRadius: size, background: C.blush, color: C.wine, fontFamily: "Fira", fontWeight: 600, fontSize: size }}>{i + 1}</div>
          <div style={{ fontFamily: "Fira", fontWeight: 400, fontSize: size, color }}>{t}</div>
        </div>
      ))}
    </div>
  );
}

export async function posterImage(church: string) {
  const W = 1240, H = 1754;
  const code = await qr(kitLink(church), 520);
  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", flexDirection: "column", background: C.ground }}>
        <div style={{ display: "flex", flexDirection: "column", background: C.wine, padding: "96px 96px 120px", gap: 36 }}>
          <Lockup h={92} color={C.ground} flame={C.ember} />
          <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 112, lineHeight: 1.02, color: C.white, letterSpacing: -2, marginTop: 40 }}>{KIT_HEADLINE}</div>
          <div style={{ fontFamily: "Fira", fontSize: 40, lineHeight: 1.35, color: C.blush }}>Tell it once. Someone waiting on God needs to hear it.</div>
        </div>
        <div style={{ display: "flex", padding: "0 96px", marginTop: -64, gap: 64, alignItems: "flex-start" }}>
          <div style={{ display: "flex", padding: 32, background: C.white, borderRadius: 32, border: `2px solid ${C.blush}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={code} width={460} height={460} alt="" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 40, paddingTop: 120, flex: 1 }}>
            <Steps size={36} color={C.ink} />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 96px 0", gap: 12 }}>
          <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 44, color: C.wine }}>stillhemoves.com/share</div>
          <div style={{ fontFamily: "Fira", fontSize: 30, color: C.muted }}>Free. Share under your name or as Anonymous. No account needed.</div>
        </div>
        <div style={{ display: "flex", flex: 1 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", padding: "0 96px 88px", borderTop: `2px solid ${C.blush}`, paddingTop: 40, margin: "0 0 0 0" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {church ? <div style={{ fontFamily: "Fira", fontSize: 28, color: C.muted }}>Gathering testimonies with</div> : null}
            <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: church ? 44 : 34, color: C.ink }}>{church || "Real stories from all over the world"}</div>
          </div>
          <Mark h={84} color={C.wine} flame={C.ember} />
        </div>
      </div>
    ),
    { width: W, height: H, fonts: await fonts() },
  );
}

export async function slideImage(church: string) {
  const W = 1920, H = 1080;
  const code = await qr(kitLink(church), 560);
  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", background: C.wine }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "96px 0 96px 120px", flex: 1 }}>
          <Lockup h={84} color={C.ground} flame={C.ember} />
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 104, lineHeight: 1.02, color: C.white, letterSpacing: -2, maxWidth: 1000 }}>{KIT_HEADLINE}</div>
            <div style={{ fontFamily: "Fira", fontSize: 40, lineHeight: 1.35, color: C.blush, maxWidth: 940 }}>Scan the code and tell it in your own words. Someone waiting on God needs to hear it.</div>
          </div>
          <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 36, color: C.ground }}>{`${church ? `${church} · ` : ""}stillhemoves.com/share`}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0 120px 0 40px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, padding: 40, background: C.white, borderRadius: 40 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={code} width={520} height={520} alt="" />
            <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 32, color: C.ink }}>Scan to share yours</div>
          </div>
        </div>
      </div>
    ),
    { width: W, height: H, fonts: await fonts() },
  );
}
