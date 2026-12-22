import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { KIT_HEADLINE, Lockup } from "./churchKit";
import { fonts } from "./shareImage";

// Gather campaign cards (Figma 400:135) as ready-to-post images, for 31 Dec – 10 Jan.
// A = WhatsApp Status invite (9:16), B = feed post (4:5), C = "In 2026, God ___" (9:16).
// Status cards keep text out of the top 230 px and bottom 210 px, where WhatsApp draws its own bars.
const C = { ground: "#fff8f6", ink: "#19120f", muted: "#625855", wine: "#6e1a37", deep: "#4e1027", ember: "#e8552f", blush: "#fbd3c4", night: "#1d1210", white: "#ffffff" };

export type GatherCard = "invite" | "prompts" | "sentence";
export const GATHER_CARDS: { id: GatherCard; title: string; size: string; w: number; h: number; use: string; alt: string }[] = [
  { id: "invite", title: "Status invite", size: "1080 × 1920", w: 1080, h: 1920, use: "WhatsApp Status, Instagram and Facebook Stories", alt: "Wine card with a woman in worship: What did God do for you in 2026? Share yours at stillhemoves.com/share." },
  { id: "prompts", title: "Feed post", size: "1080 × 1350", w: 1080, h: 1350, use: "Instagram, Facebook and church WhatsApp groups", alt: "Light card: What did God do for you in 2026? Three prompts, a photo of two women praying, and stillhemoves.com/share." },
  { id: "sentence", title: "Finish the sentence", size: "1080 × 1920", w: 1080, h: 1920, use: "WhatsApp Status: people reply with one line", alt: "Dark card with hands holding an envelope: In 2026, God, then a line to finish. Reply, then tell the whole story at stillhemoves.com/share." },
];

async function photo(name: string) {
  const data = await readFile(path.join(process.cwd(), "public", "photos", name));
  return `data:image/jpeg;base64,${data.toString("base64")}`;
}

const URL_TEXT = "stillhemoves.com/share";

function Foot({ color, flame }: { color: string; flame: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: 888 }}>
      <Lockup h={72} color={color} flame={flame} />
      <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 28, color }}>{URL_TEXT}</div>
    </div>
  );
}

async function invite() {
  const W = 1080, H = 1920;
  const img = await photo("worship.jpg");
  // No fades: a solid wine card with the photo set in as its own framed picture, like a print on a page.
  return (
    <div style={{ width: W, height: H, display: "flex", flexDirection: "column", background: C.wine, padding: "250px 96px 230px" }}>
      <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 28, letterSpacing: 4, color: C.blush }}>31 DEC – 10 JAN</div>
      <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 108, lineHeight: 1.02, letterSpacing: -2, color: C.white, marginTop: 30 }}>{KIT_HEADLINE}</div>
      <div style={{ fontFamily: "Fira", fontSize: 38, lineHeight: 1.38, color: C.blush, marginTop: 28 }}>Write it down before the year ends. Someone waiting on God needs to hear it.</div>
      <div style={{ display: "flex", marginTop: 56, padding: 14, background: C.ground, borderRadius: 36, transform: "rotate(-1.5deg)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" style={{ width: W - 192 - 28, height: 780, objectFit: "cover", objectPosition: "50% 25%", borderRadius: 24 }} />
      </div>
      <div style={{ display: "flex", flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Lockup h={72} color={C.ground} flame={C.ember} />
        <div style={{ display: "flex", background: C.white, borderRadius: 999, padding: "20px 34px", fontFamily: "Fira", fontWeight: 600, fontSize: 30, color: C.wine }}>{URL_TEXT}</div>
      </div>
    </div>
  );
}

async function prompts() {
  const W = 1080, H = 1350;
  const img = await photo("bedside-prayer.jpg");
  const qs = ["What did you pray for this year?", "When did He answer, and how?", "Who needs to hear it?"];
  return (
    <div style={{ width: W, height: H, display: "flex", flexDirection: "column", background: C.ground, padding: "96px 96px 80px" }}>
      <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 26, letterSpacing: 4, color: C.wine }}>THIS YEAR, GOD…</div>
      <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 96, lineHeight: 1.02, letterSpacing: -2, color: C.ink, marginTop: 24 }}>{KIT_HEADLINE}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 44 }}>
        {qs.map((q, i) => (
          <div key={q} style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 56, height: 56, borderRadius: 28, background: C.blush, color: C.wine, fontFamily: "Fira", fontWeight: 600, fontSize: 26 }}>{String(i + 1)}</div>
            <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 40, color: C.ink }}>{q}</div>
          </div>
        ))}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt="" style={{ width: W - 192, height: 300, objectFit: "cover", objectPosition: "50% 40%", borderRadius: 28, marginTop: 48 }} />
      <div style={{ display: "flex", alignSelf: "flex-start", background: C.wine, borderRadius: 999, padding: "22px 40px", fontFamily: "Fira", fontWeight: 600, fontSize: 34, color: C.white, marginTop: 44 }}>{`Share yours at ${URL_TEXT}`}</div>
      <div style={{ display: "flex", flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Lockup h={72} color={C.wine} flame={C.ember} />
        <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 26, color: C.wine }}>Free · anonymous if you like</div>
      </div>
    </div>
  );
}

async function sentence() {
  const W = 1080, H = 1920;
  const img = await photo("envelope.jpg");
  return (
    <div style={{ width: W, height: H, display: "flex", flexDirection: "column", background: C.night, position: "relative" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt="" style={{ position: "absolute", left: 0, top: 0, width: W, height: 1300, objectFit: "cover", objectPosition: "50% 40%" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: 1300, display: "flex", backgroundImage: `linear-gradient(180deg, rgba(29,18,16,0.85) 0%, rgba(29,18,16,0.2) 32%, rgba(29,18,16,0.55) 70%, ${C.night} 100%)` }} />
      <div style={{ display: "flex", padding: "250px 96px 0" }}>
        <div style={{ display: "flex", background: C.night, borderRadius: 999, padding: "12px 24px", fontFamily: "Fira", fontWeight: 600, fontSize: 28, letterSpacing: 4, color: "#fc7755" }}>FINISH THE SENTENCE</div>
      </div>
      <div style={{ display: "flex", flex: 1 }} />
      <div style={{ display: "flex", flexDirection: "column", padding: "0 96px 250px" }}>
        <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 132, lineHeight: 1, letterSpacing: -2, color: C.white }}>In 2026, God</div>
        <div style={{ display: "flex", height: 5, background: C.ember, marginTop: 40, width: "100%" }} />
        <div style={{ fontFamily: "Fira", fontSize: 38, lineHeight: 1.4, color: C.blush, marginTop: 44, maxWidth: 860 }}>{`Reply with one line, then tell the whole story at ${URL_TEXT}`}</div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 80 }}>
          <Foot color={C.ground} flame={C.ember} />
        </div>
      </div>
    </div>
  );
}

export async function gatherImage(card: GatherCard) {
  const spec = GATHER_CARDS.find((c) => c.id === card)!;
  const node = card === "invite" ? await invite() : card === "prompts" ? await prompts() : await sentence();
  return new ImageResponse(node, { width: spec.w, height: spec.h, fonts: await fonts() });
}
