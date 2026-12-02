import { checkDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

// Tells the team whether the site can reach the database, and if not, why. Never returns secret values.
export async function GET() {
  const r = await checkDatabase();
  return Response.json(r, { status: r.ok ? 200 : 503, headers: { "cache-control": "no-store" } });
}
