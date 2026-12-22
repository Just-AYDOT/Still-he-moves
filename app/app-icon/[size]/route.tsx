import { ImageResponse } from "next/og";

// Home-screen icons for Android and desktop installs (the manifest points here). The mark sits inside the
// middle 60% so it survives the round or squircle masks phones cut out of it.
const SIZES = new Set([192, 512]);

export async function GET(_req: Request, { params }: { params: Promise<{ size: string }> }) {
  const n = Number((await params).size);
  if (!SIZES.has(n)) return new Response("Not found", { status: 404 });
  const w = Math.round(n * 0.52);
  return new ImageResponse(
    (
      <div style={{ width: n, height: n, background: "#6e1a37", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={w} height={Math.round(w * 0.96)} viewBox="0 8 200 192">
          <path fill="#fff8f6" d="M14 200C4 200 2 189.5 8 181.9C20 167.6 58 160 101 160C143 160 181 167.6 193 181C199 188.6 196 200 186 200Z M59.2 142C48.4 142 46 131.5 53.2 123.7C65.2 113.2 82 108 101.2 108C120.4 108 136 113.2 146.8 123.7C154 131.5 151.6 142 140.8 142Z" />
          <path fill="#fc7755" d="M100 10C111.9 32.1 128.9 45.7 125.5 67.9C123 83.2 111.9 90 100 90C87.2 90 74.5 81.5 74.5 67.9C74.5 55.1 83 47.4 87.2 37.2C91.5 48.3 94.9 52.6 100 54.3C100 41.5 95.7 28.7 100 10Z" />
        </svg>
      </div>
    ),
    { width: n, height: n, headers: { "Cache-Control": "public, max-age=604800, immutable" } },
  );
}
