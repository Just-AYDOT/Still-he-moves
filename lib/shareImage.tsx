import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { FULL_FLAME, FULL_STONES } from "@/components/Mark";
import { getStoryPhoto, isDemo } from "./db";
import { dataUri, storyPhoto } from "./photos";
import type { Story } from "./types";

// Share images in the brand (Figma 295:160, "Photo-led", 1080×1350): warm paper ground, the photo, the headline in
// Charis SIL Bold, the storyteller line in Fira Sans, then the altar lock-up and "Read the full story →".
const C = { ground: "#fff8f6", ink: "#19120f", muted: "#625855", line: "#eae3e0", wine: "#6e1a37", onWine: "#fff8f6" };

const fontDir = path.join(process.cwd(), "assets/fonts");
type F = { name: string; data: Buffer; style: "normal"; weight: 400 | 600 | 700 };
let fontsPromise: Promise<F[]> | null = null;
export function fonts() {
  fontsPromise ??= Promise.all([
    readFile(path.join(fontDir, "CharisSIL-Bold.ttf")).then((data): F => ({ name: "Charis", data, style: "normal", weight: 700 })),
    readFile(path.join(fontDir, "FiraSans-Regular.ttf")).then((data): F => ({ name: "Fira", data, style: "normal", weight: 400 })),
    readFile(path.join(fontDir, "FiraSans-SemiBold.ttf")).then((data): F => ({ name: "Fira", data, style: "normal", weight: 600 })),
  ]);
  return fontsPromise;
}

function clip(s: string, n: number) {
  return s.length > n ? s.slice(0, s.lastIndexOf(" ", n)) + "…" : s;
}

/** The storyteller's own photo when there is one (published stories only), otherwise the scene photo for the kind. */
async function photoFor(story: Story): Promise<{ src: string; focus: string }> {
  if (story.has_photo) {
    const p = await getStoryPhoto(story.id).catch(() => null);
    if (p) return { src: `data:${p.type};base64,${p.bytes.toString("base64")}`, focus: "50% 35%" };
  }
  const scene = storyPhoto(story, 1080);
  return { src: await dataUri(scene.src), focus: scene.focus };
}

export function Mark({ h }: { h: number }) {
  return (
    <svg width={Math.round((h * 200) / 188)} height={h} viewBox="0 14 200 188">
      <path d={FULL_STONES} fill={C.wine} />
      <path d={FULL_FLAME} fill={C.wine} />
    </svg>
  );
}

export function LockUp({ h, tagline = true }: { h: number; tagline?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: h * 0.22 }}>
      <Mark h={h} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: h * 0.54, color: C.wine, letterSpacing: -h * 0.02, lineHeight: 1 }}>StillHeMoves</div>
        {tagline && (
          <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: Math.max(12, h * 0.105), color: C.wine, letterSpacing: h * 0.04, marginTop: h * 0.08 }}>EVERY TESTIMONY IS PROOF</div>
        )}
      </div>
    </div>
  );
}

function Chip({ text, size }: { text: string; size: number }) {
  return (
    <div style={{ display: "flex", background: C.wine, color: C.onWine, borderRadius: 999, padding: `${size * 0.5}px ${size * 1.15}px`, fontFamily: "Fira", fontWeight: 600, fontSize: size, letterSpacing: size * 0.12 }}>
      {text.toUpperCase()}
    </div>
  );
}

// Only say "Read by a person" when it is true: never on a sample story.
const metaLine = (s: Story) => [s.author_name, s.city, s.sample || isDemo() ? "Sample story" : "Read by a person"].filter(Boolean).join("  ·  ");

// "card" = 1080×1350 image to post (WhatsApp Status, Instagram, Facebook); "og" = 1200×630 link preview.
export async function storyImage(story: Story, format: "card" | "og") {
  const [photo, f] = await Promise.all([photoFor(story), fonts()]);
  const title = clip(story.title, 90);

  if (format === "card") {
    const fs = title.length > 60 ? 70 : 84;
    return new ImageResponse(
      (
        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: C.ground, padding: 48 }}>
          <div style={{ display: "flex", position: "relative", width: 984, height: 720, borderRadius: 36, overflow: "hidden" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src} width={984} height={720} style={{ objectFit: "cover", objectPosition: photo.focus }} alt="" />
            <div style={{ display: "flex", position: "absolute", left: 36, bottom: 28 }}><Chip text={story.category} size={24} /></div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", padding: "40px 16px 0", flex: 1 }}>
            <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: fs, lineHeight: 1.04, color: C.ink }}>{title}</div>
            <div style={{ fontFamily: "Fira", fontWeight: 400, fontSize: 28, color: C.muted, marginTop: 28 }}>{metaLine(story)}</div>
            <div style={{ flex: 1 }} />
            <div style={{ height: 2, background: C.line, marginBottom: 18 }} />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px" }}>
              <LockUp h={112} />
              <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 28, color: C.wine }}>Read the full story  →</div>
            </div>
          </div>
        </div>
      ),
      { width: 1080, height: 1350, fonts: f }
    );
  }

  const fs = title.length > 60 ? 46 : 54;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: C.ground, padding: 36, gap: 44 }}>
        <div style={{ display: "flex", position: "relative", width: 500, height: 558, borderRadius: 28, overflow: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} width={500} height={558} style={{ objectFit: "cover", objectPosition: photo.focus }} alt="" />
          <div style={{ display: "flex", position: "absolute", left: 24, bottom: 22 }}><Chip text={story.category} size={18} /></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "20px 12px 8px 0" }}>
          <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: fs, lineHeight: 1.06, color: C.ink }}>{title}</div>
          <div style={{ fontFamily: "Fira", fontWeight: 400, fontSize: 22, color: C.muted, marginTop: 22 }}>{metaLine(story)}</div>
          <div style={{ flex: 1 }} />
          <div style={{ height: 2, background: C.line, marginBottom: 20 }} />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <LockUp h={64} tagline={false} />
            <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 22, color: C.wine }}>Read the story  →</div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: f }
  );
}

/** 1200×630 link preview for the site and its category pages: the lock-up, one headline, one plain line. */
export async function siteImage(title: string, line: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: C.ground, padding: "72px 80px", gap: 56, alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 28 }}>
          <LockUp h={72} />
          <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: title.length > 34 ? 60 : 72, lineHeight: 1.04, color: C.ink, marginTop: 12 }}>{title}</div>
          <div style={{ fontFamily: "Fira", fontWeight: 400, fontSize: 26, lineHeight: 1.4, color: C.muted }}>{clip(line, 120)}</div>
        </div>
        <Mark h={300} />
      </div>
    ),
    { width: 1200, height: 630, fonts: await fonts() }
  );
}

/** 1200×630 link preview for a day's verse: the verse's own photo, the verse, its reference and the date. */
export async function todayImage(t: { date: string; ref: string; verse: string }) {
  const { photoFor, sized } = await import("./versePhotos");
  const { dataUri, sizedSrc, STORY_PHOTOS } = await import("./photos");
  const v = photoFor(t.ref);
  const src = v ? sized(v, 800) : sizedSrc(STORY_PHOTOS["Answered prayer"][0], 800);
  const focus = v ? `${Math.round(v.fx * 100)}% ${Math.round(v.fy * 100)}%` : "50% 50%";
  const [img, f] = await Promise.all([dataUri(src).catch(() => null), fonts()]);
  const verse = clip(t.verse, 190);
  const fs = verse.length > 140 ? 34 : verse.length > 90 ? 40 : 46;
  const day = new Date(`${t.date}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: C.ground, padding: 36, gap: 44 }}>
        <div style={{ display: "flex", position: "relative", width: 440, height: 558, borderRadius: 28, overflow: "hidden", background: C.wine }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {img && <img src={img} width={440} height={558} style={{ objectFit: "cover", objectPosition: focus }} alt="" />}
          <div style={{ display: "flex", position: "absolute", left: 24, bottom: 22 }}><Chip text="Today" size={18} /></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "16px 12px 8px 0" }}>
          <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 20, letterSpacing: 2.4, color: C.wine }}>{day.toUpperCase()}</div>
          <div style={{ fontFamily: "Charis", fontWeight: 700, fontSize: fs, lineHeight: 1.18, color: C.ink, marginTop: 18 }}>{`“${verse}”`}</div>
          <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 24, color: C.muted, marginTop: 18 }}>{`${t.ref} (KJV)`}</div>
          <div style={{ flex: 1 }} />
          <div style={{ height: 2, background: C.line, marginBottom: 20 }} />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <LockUp h={64} tagline={false} />
            <div style={{ fontFamily: "Fira", fontWeight: 600, fontSize: 22, color: C.wine }}>A word and a prayer  →</div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: f }
  );
}
