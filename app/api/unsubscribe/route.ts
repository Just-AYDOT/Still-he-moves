import { db, isDemo } from "@/lib/db";
import { site } from "@/lib/site";
import { verify } from "@/lib/tokens";

// Unsubscribe link in the Sunday email. GET from the link, POST from mail apps' one-click button.
async function handle(req: Request) {
  const u = new URL(req.url);
  const email = (u.searchParams.get("e") ?? "").toLowerCase();
  const ok = !isDemo() && !!email && verify("unsub", email, u.searchParams.get("t"));
  if (ok) await db().collection("subscribers").doc(encodeURIComponent(email)).set({ unsubscribed: true, unsubscribed_at: new Date() }, { merge: true });
  return ok;
}

export async function POST(req: Request) {
  await handle(req);
  return new Response(null, { status: 204 });
}

export async function GET(req: Request) {
  const ok = await handle(req);
  const msg = ok ? "You won't get the Sunday email any more." : "That link didn't work. Write to us and we'll take you off the list.";
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Sunday email · ${site.name}</title>
<body style="margin:0;font:17px/1.5 -apple-system,'Segoe UI',Roboto,Arial,sans-serif;background:#fbf5f2;color:#19120f;display:grid;place-items:center;min-height:100vh">
<main style="max-width:420px;padding:32px;text-align:center"><h1 style="font:700 26px Georgia,serif;margin:0 0 12px">${ok ? "Done" : "Sorry"}</h1><p>${msg}</p>
<p><a href="${site.url}" style="color:#6e1a37;font-weight:600">Back to ${site.name}</a> · <a href="mailto:${site.email.hello}" style="color:#6e1a37">${site.email.hello}</a></p></main></body>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
