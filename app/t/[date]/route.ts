import { tagged } from "@/lib/utm";

// Short link for sharing a day's verse: stillhemoves.com/t/2026-12-23. It reads cleanly in a WhatsApp message,
// is unique per day (so WhatsApp shows that day's preview), and adds the campaign tags on the way in.
export async function GET(req: Request, { params }: { params: Promise<{ date: string }> }) {
  const d = (await params).date;
  const origin = new URL(req.url).origin;
  const to = /^\d{4}-\d{2}-\d{2}$/.test(d) ? `${origin}/today/${d}` : `${origin}/today`;
  return Response.redirect(tagged(to, "share", "link", "today"), 307);
}
