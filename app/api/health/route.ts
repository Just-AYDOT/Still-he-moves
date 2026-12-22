import { authEnabled, lastSignInFailure } from "@/lib/auth";
import { checkDatabase } from "@/lib/db";
import { emailHealth } from "@/lib/email";

export const dynamic = "force-dynamic";

const clean = (n: string) => (process.env[n] ?? "").trim().replace(/^["']|["'],?$/g, "").trim();

// Tells the team whether the site can reach the database and sign people in, and if not, why. Never returns secret values.
export async function GET() {
  const r = await checkDatabase();
  const clientProject = clean("NEXT_PUBLIC_FIREBASE_PROJECT_ID");
  const serverProject = clean("FIREBASE_PROJECT_ID");
  const domain = clean("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN");
  const signIn = {
    switchedOn: authEnabled(),
    webConfigSameProjectAsServer: !!clientProject && clientProject === serverProject,
    authDomainMatchesProject: domain === `${serverProject}.firebaseapp.com` || domain === `${serverProject}.web.app`,
    hasApiKey: !!clean("NEXT_PUBLIC_FIREBASE_API_KEY"),
    hasAppId: !!clean("NEXT_PUBLIC_FIREBASE_APP_ID"),
    lastFailure: r.ok ? await lastSignInFailure() : null,
  };
  const email = await emailHealth();
  return Response.json({ ...r, signIn, email }, { status: r.ok ? 200 : 503, headers: { "cache-control": "no-store" } });
}
