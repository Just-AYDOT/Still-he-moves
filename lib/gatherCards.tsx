import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { FULL_FLAME } from "@/components/Mark";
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

// Charis italic is only used on these cards, for the "for you" turn in the headline.
let italic: Promise<Buffer> | null = null;
async function cardFonts() {
  italic ??= readFile(path.join(process.cwd(), "assets/fonts", "CharisSIL-Italic.woff"));
  return [...(await fonts()), { name: "CharisItalic", data: await italic, style: "italic" as const, weight: 400 as const }];
}

/** The ember flame from the logo, alone. */
function Flame({ h }: { h: number }) {
  return (
    <svg width={Math.round((h * 48) / 72)} height={h} viewBox="76 14 48 74">
      <path d={FULL_FLAME} fill={C.ember} />
    </svg>
  );
}

/** A church window: the photo in an arch, with a thin ember outline set off behind it and the flame on top. */
function ArchPhoto({ src, w, h, focus, ring }: { src: string; w: number; h: number; focus: string; ring: string }) {
  const r = `${w / 2}px ${w / 2}px 28px 28px`;
  return (
    <div style={{ display: "flex", position: "relative", width: w + 28, height: h + 70, paddingTop: 70 }}>
      <div style={{ position: "absolute", left: 28, top: 98, width: w, height: h, borderRadius: r, border: `4px solid ${ring}` }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" style={{ width: w, height: h, objectFit: "cover", objectPosition: focus, borderRadius: r }} />
      <div style={{ position: "absolute", left: w / 2 - 30, top: 0, display: "flex" }}><Flame h={88} /></div>
    </div>
  );
}

/** The headline with its turn in italic: "What did God do / for you in 2026?" */
function Headline({ size, color, turn }: { size: number; color: string; turn: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.02, letterSpacing: -2 }}>
      <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: size, color }}>What did God do</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: size * 0.22 }}>
        <div style={{ fontFamily: "CharisItalic", fontStyle: "italic", fontSize: size * 1.06, color: turn }}>for you</div>
        <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: size, color }}>in 2026?</div>
      </div>
    </div>
  );
}

async function invite() {
  const W = 1080, H = 1920;
  const img = await photo("worship.jpg");
  return (
    <div style={{ width: W, height: H, display: "flex", flexDirection: "column", background: C.wine, padding: "250px 96px 230px", position: "relative" }}>
      <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 28, letterSpacing: 4, color: C.blush }}>31 DEC – 10 JAN</div>
      <div style={{ display: "flex", marginTop: 28 }}><Headline size={104} color={C.white} turn={C.blush} /></div>
      <div style={{ fontFamily: "Fira", fontSize: 36, lineHeight: 1.4, color: C.blush, marginTop: 28, maxWidth: 820 }}>Write it down before the year ends. Someone waiting on God needs to hear it.</div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 34 }}>
        <ArchPhoto src={img} w={640} h={760} focus="50% 22%" ring={C.ember} />
      </div>
      <div style={{ display: "flex", flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Lockup h={72} color={C.ground} flame={C.ember} />
        <div style={{ display: "flex", background: C.white, borderRadius: 999, padding: "20px 34px", fontFamily: "Fira", fontWeight: 600, fontSize: 30, color: C.wine }}>{URL_TEXT}</div>
      </div>
    </div>
  );
}

const QS = ["What did you pray for?", "When did He answer, and how?", "Who needs to hear it?"];

/** Option 1, "Magazine": the photo fills the top with a hard edge, the words sit on paper below. */
async function promptsSplit() {
  const W = 1080, H = 1350;
  const img = await photo("bedside-prayer.jpg");
  return (
    <div style={{ width: W, height: H, display: "flex", flexDirection: "column", background: C.ground }}>
      <div style={{ display: "flex", position: "relative", width: W, height: 610 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" style={{ width: W, height: 610, objectFit: "cover", objectPosition: "50% 28%" }} />
        <div style={{ position: "absolute", left: 88, bottom: -30, display: "flex", background: C.ember, color: C.white, borderRadius: 999, padding: "14px 28px", fontFamily: "Fira", fontWeight: 600, fontSize: 26, letterSpacing: 4 }}>THIS YEAR, GOD…</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", padding: "70px 88px 64px", flex: 1 }}>
        <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 84, lineHeight: 1, letterSpacing: -2, color: C.ink }}>What did God do</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 20, letterSpacing: -2, lineHeight: 1.08 }}>
          <div style={{ fontFamily: "CharisItalic", fontStyle: "italic", fontSize: 90, color: C.wine }}>for you</div>
          <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 84, color: C.ink }}>in 2026?</div>
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 34 }}>
          {QS.map((q, i) => (
            <div key={q} style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1, borderTop: `3px solid ${C.wine}`, paddingTop: 14 }}>
              <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 22, color: C.ember }}>{`0${i + 1}`}</div>
              <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 30, lineHeight: 1.2, color: C.ink }}>{q}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flex: 1 }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Lockup h={60} color={C.wine} flame={C.ember} />
          <div style={{ display: "flex", background: C.wine, borderRadius: 999, padding: "16px 30px", fontFamily: "Fira", fontWeight: 600, fontSize: 27, color: C.white }}>{URL_TEXT}</div>
        </div>
      </div>
    </div>
  );
}

/** Option 2, "Big year": the year is the picture. Bold wine type poster, the photo a small round inset. */
async function promptsYear() {
  const W = 1080, H = 1350;
  const img = await photo("bedside-prayer.jpg");
  return (
    <div style={{ width: W, height: H, display: "flex", flexDirection: "column", background: C.blush, padding: "80px 80px 64px", position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 26, letterSpacing: 4, color: C.wine }}>WHAT DID GOD DO FOR YOU IN</div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" style={{ width: 150, height: 150, borderRadius: 75, objectFit: "cover", objectPosition: "50% 25%", border: `6px solid ${C.ground}` }} />
      </div>
      <div style={{ display: "flex", fontFamily: "Charis", fontWeight: 700, fontSize: 400, lineHeight: 0.9, letterSpacing: -22, color: C.wine, marginTop: 10, marginLeft: -14 }}>2026</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 6 }}>
        <div style={{ fontFamily: "CharisItalic", fontStyle: "italic", fontSize: 64, color: C.ember }}>Tell it.</div>
        <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 56, color: C.deep }}>Someone needs it.</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: 44, background: C.ground, borderRadius: 28, padding: "10px 36px" }}>
        {QS.map((q, i) => (
          <div key={q} style={{ display: "flex", alignItems: "center", gap: 24, padding: "22px 0", borderTop: i ? `2px solid ${C.blush}` : "none" }}>
            <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 40, color: C.ember, width: 34 }}>{String(i + 1)}</div>
            <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 36, color: C.ink }}>{q}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Lockup h={60} color={C.wine} flame={C.ember} />
        <div style={{ display: "flex", background: C.wine, borderRadius: 999, padding: "16px 30px", fontFamily: "Fira", fontWeight: 600, fontSize: 27, color: C.white }}>{URL_TEXT}</div>
      </div>
    </div>
  );
}

/** Option 3, "Keepsake": a printed photo and a written note laid on a wine table, held with tape. */
async function promptsKeepsake() {
  const W = 1080, H = 1350;
  const img = await photo("bedside-prayer.jpg");
  const tape = { position: "absolute" as const, width: 150, height: 44, background: "rgba(251,211,196,0.85)", display: "flex" };
  return (
    <div style={{ width: W, height: H, display: "flex", flexDirection: "column", background: C.wine, padding: "70px 80px 60px", position: "relative" }}>
      <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 76, lineHeight: 1, letterSpacing: -2, color: C.white }}>What did God do</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, letterSpacing: -2, lineHeight: 1.1 }}>
        <div style={{ fontFamily: "CharisItalic", fontStyle: "italic", fontSize: 82, color: C.blush }}>for you</div>
        <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 76, color: C.white }}>in 2026?</div>
      </div>
      {/* the photo print */}
      <div style={{ position: "absolute", left: 90, top: 300, display: "flex", flexDirection: "column", background: C.white, padding: "18px 18px 22px", transform: "rotate(-4deg)", boxShadow: "0 18px 40px rgba(0,0,0,0.35)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt="" style={{ width: 470, height: 520, objectFit: "cover", objectPosition: "50% 25%" }} />
        <div style={{ fontFamily: "CharisItalic", fontStyle: "italic", fontSize: 28, color: C.muted, marginTop: 14 }}>He heard us.</div>
        <div style={{ ...tape, left: 170, top: -20, transform: "rotate(3deg)" }} />
      </div>
      {/* the note */}
      <div style={{ position: "absolute", right: 80, top: 520, width: 450, display: "flex", flexDirection: "column", background: C.ground, padding: "40px 36px 36px", transform: "rotate(3deg)", boxShadow: "0 18px 40px rgba(0,0,0,0.35)" }}>
        <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 22, letterSpacing: 4, color: C.ember }}>WRITE IT DOWN</div>
        {QS.map((q, i) => (
          <div key={q} style={{ display: "flex", gap: 14, marginTop: 18, paddingBottom: 14, borderBottom: `2px solid ${C.blush}` }}>
            <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 30, color: C.wine }}>{`${i + 1}.`}</div>
            <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: 30, lineHeight: 1.2, color: C.ink }}>{q}</div>
          </div>
        ))}
        <div style={{ ...tape, left: 150, top: -20, transform: "rotate(-4deg)" }} />
      </div>
      <div style={{ display: "flex", flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Lockup h={60} color={C.ground} flame={C.ember} />
        <div style={{ display: "flex", background: C.white, borderRadius: 999, padding: "16px 30px", fontFamily: "Fira", fontWeight: 600, fontSize: 27, color: C.wine }}>{URL_TEXT}</div>
      </div>
    </div>
  );
}

export const PROMPT_STYLES = { split: promptsSplit, year: promptsYear, keepsake: promptsKeepsake };
export type PromptStyle = keyof typeof PROMPT_STYLES;
const prompts = (style: PromptStyle = "keepsake") => PROMPT_STYLES[style]();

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
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: 888 }}>
            <Lockup h={72} color={C.ground} flame={C.ember} />
            <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 28, color: C.ground }}>{URL_TEXT}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function gatherImage(card: GatherCard, style?: PromptStyle) {
  const spec = GATHER_CARDS.find((c) => c.id === card)!;
  const node = card === "invite" ? await invite() : card === "prompts" ? await prompts(style) : await sentence();
  return new ImageResponse(node, { width: spec.w, height: spec.h, fonts: await cardFonts() });
}
