import { KIT_CAMPAIGN } from "@/lib/churchKit";
import { tagged } from "@/lib/utm";

// Short links for messages people paste into WhatsApp. They read cleanly (stillhemoves.com/g/church)
// and still carry the campaign tags, which are added here on the way to the share page.
const LINKS: Record<string, [source: string, medium: string]> = {
  church: ["church", "whatsapp"],
  status: ["whatsapp", "status"],
};

export async function GET(req: Request, { params }: { params: Promise<{ code: string }> }) {
  const hit = LINKS[(await params).code];
  const origin = new URL(req.url).origin;
  const to = hit ? tagged(`${origin}/share`, hit[0], hit[1], KIT_CAMPAIGN) : `${origin}/share`;
  return Response.redirect(to, 307);
}
