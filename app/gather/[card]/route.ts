import { GATHER_CARDS, gatherImage, PROMPT_STYLES, type GatherCard, type PromptStyle } from "@/lib/gatherCards";

export const runtime = "nodejs";

export async function GET(req: Request, { params }: { params: Promise<{ card: string }> }) {
  const id = (await params).card.replace(/\.png$/, "") as GatherCard;
  if (!GATHER_CARDS.some((c) => c.id === id)) return new Response("Not found", { status: 404 });
  const v = new URL(req.url).searchParams.get("style");
  const res = await gatherImage(id, v && v in PROMPT_STYLES ? (v as PromptStyle) : undefined);
  res.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400");
  const download = new URL(req.url).searchParams.get("download");
  res.headers.set("Content-Disposition", `${download ? "attachment" : "inline"}; filename="still-he-moves-2026-${id}.png"`);
  return res;
}
