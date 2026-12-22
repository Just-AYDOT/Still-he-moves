import { cleanChurch, slideImage } from "@/lib/churchKit";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const church = cleanChurch(sp.get("church"));
  const res = await slideImage(church);
  res.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400");
  const name = `still-he-moves-slide${church ? "-" + church.toLowerCase().replace(/[^a-z0-9]+/g, "-") : ""}.png`;
  res.headers.set("Content-Disposition", `${sp.get("download") ? "attachment" : "inline"}; filename="${name}"`);
  return res;
}
