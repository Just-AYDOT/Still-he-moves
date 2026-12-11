import { isAdmin } from "@/lib/admin";
import { getStoryPhoto } from "@/lib/db";

// Serves a storyteller's own photo. Public only once the story is published; the team can see it during review.
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[A-Za-z0-9]{10,40}$/.test(id)) return new Response("Not found", { status: 404 });
  const admin = await isAdmin().catch(() => false);
  const p = await getStoryPhoto(id, admin).catch(() => null);
  if (!p) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(p.bytes), {
    headers: {
      "content-type": p.type,
      "cache-control": admin ? "private, no-store" : "public, max-age=3600, s-maxage=86400",
      "x-content-type-options": "nosniff",
    },
  });
}
