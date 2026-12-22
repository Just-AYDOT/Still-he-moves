import { isAdmin } from "@/lib/admin";
import { emailEnabled, isEmail, layout, sendEmail } from "@/lib/email";
import { site } from "@/lib/site";

// Team-only: sends one test email and shows Resend's answer, so the team can see why mail isn't arriving.
// Open /api/admin/test-email?to=you@example.com while signed in to /admin.
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await isAdmin())) return new Response("Sign in to /admin first.", { status: 401 });
  const to = new URL(req.url).searchParams.get("to")?.trim() ?? "";
  if (!isEmail(to)) return Response.json({ ok: false, why: "Add ?to=your@email.com to the address." }, { status: 400 });
  if (!emailEnabled()) return Response.json({ ok: false, why: "RESEND_API_KEY is not set on this deployment. Add it in Vercel and redeploy." });
  const mail = layout({ preheader: "Test email", heading: "Test email", blocks: [{ p: `If you can read this, ${site.name} can send email through Resend.` }], footer: "Sent from /api/admin/test-email." });
  const r = await sendEmail({ to, subject: `Test email from ${site.name}`, ...mail, tag: "test" });
  return Response.json({ ok: r.ok, resendStatus: r.status ?? null, resendSaid: r.detail || null, from: process.env.EMAIL_FROM ?? "(default)" }, { headers: { "cache-control": "no-store" } });
}
