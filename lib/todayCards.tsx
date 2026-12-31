import { ImageResponse } from "next/og";
import sharp from "sharp";
import { Lockup } from "./churchKit";
import { prettyDay } from "./daily";
import type { Daily } from "./dailyList";
import { dataUri } from "./photos";
import { fonts } from "./shareImage";
import { TODAY_CARDS, type TodayCardId, todayPhotos } from "./todayPhotos";

// The day's three Today cards as pictures to post: photo on top with a hard edge, words on solid wine below,
// the same as on screen. "status" = 9:16 (WhatsApp Status, Stories), "post" = 4:5 (Instagram and Facebook feeds).
// Status keeps words out of the top 230 px and bottom 210 px, where WhatsApp draws its own bars.
const C = { panel: "#4e1027", ground: "#fff8f6", ember: "#e8552f", blush: "#fbd3c4", white: "#ffffff" };

export const SHAPES = {
  status: { w: 1080, h: 1920, photo: 1010, bottom: 214, scale: 1 },
  post: { w: 1080, h: 1350, photo: 620, bottom: 60, scale: 0.94 },
} as const;
export type Shape = keyof typeof SHAPES;

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, s.lastIndexOf(" ", n)) + "…" : s);
const fit = (n: number) => (n <= 70 ? 80 : n <= 120 ? 66 : n <= 180 ? 56 : n <= 240 ? 48 : 42);

/** A JPEG, about a tenth of the PNG's size, so it sends quickly on phone data. */
export async function todayCardImage(t: Daily & { date: string }, card: TodayCardId, shape: Shape): Promise<Buffer> {
  const s = SHAPES[shape];
  const photo = todayPhotos(t)[TODAY_CARDS.indexOf(card)];
  // A photo that won't load leaves plain wine rather than breaking the card.
  const [img, f] = await Promise.all([dataUri(photo.src).catch(() => null), fonts()]);
  const label = card === "word" ? "A word for today" : card === "prayer" ? "Pray today’s prayer" : null;
  const words = clip(card === "verse" ? t.verse : card === "word" ? t.reflection : t.prayer, 320);
  const text = card === "verse" ? `“${words}”` : words;

  const png = await new ImageResponse(
    (
      <div style={{ width: s.w, height: s.h, display: "flex", flexDirection: "column", background: C.panel }}>
        <div style={{ display: "flex", position: "relative", width: s.w, height: s.photo }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {img && <img src={img} alt="" style={{ width: s.w, height: s.photo, objectFit: "cover", objectPosition: photo.focus }} />}
          <div style={{ position: "absolute", left: 88, bottom: -28, display: "flex", background: C.ember, color: C.white, borderRadius: 999, padding: "13px 28px", fontFamily: "Fira", fontWeight: 600, fontSize: 26, letterSpacing: 3 }}>{prettyDay(t.date).toUpperCase()}</div>
          {img && <div style={{ position: "absolute", right: 24, bottom: 20, display: "flex", background: "rgba(25,18,15,0.6)", color: C.white, borderRadius: 999, padding: "6px 16px", fontFamily: "Fira", fontSize: 20 }}>{`Photo: ${photo.credit.by} / Unsplash`}</div>}
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: `${70 * s.scale}px 88px ${s.bottom}px` }}>
          {label && <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 32, color: C.blush, marginBottom: 20 }}>{label}</div>}
          <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: fit(words.length) * s.scale, lineHeight: 1.24, color: C.white }}>{text}</div>
          {card === "verse" && <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 32, color: C.blush, marginTop: 22 }}>{`${t.ref} · KJV`}</div>}
          <div style={{ display: "flex", flex: 1 }} />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Lockup h={92} color={C.ground} flame={C.ember} />
            <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 28, color: C.ground }}>stillhemoves.com</div>
          </div>
        </div>
      </div>
    ),
    { width: s.w, height: s.h, fonts: f },
  ).arrayBuffer();
  return sharp(Buffer.from(png)).jpeg({ quality: 86, chromaSubsampling: "4:4:4" }).toBuffer();
}
