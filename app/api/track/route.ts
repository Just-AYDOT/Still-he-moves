import { FieldValue } from "firebase-admin/firestore";
import { db, isDemo } from "@/lib/db";
import { tooMany } from "@/lib/guard";
import { TAPS, type Tap } from "@/lib/track";

// Adds one to today's total for a button tap (counters/{YYYY-MM-DD}). Totals only: nothing about the visitor is stored.
export async function POST(req: Request) {
  const { tap } = (await req.json().catch(() => ({}))) as { tap?: string };
  if (!tap || !(tap in TAPS)) return new Response(null, { status: 400 });
  if (tooMany(req, "track", 60, 60_000) || isDemo()) return new Response(null, { status: 204 });
  const day = new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
  await db().collection("counters").doc(day).set({ [tap as Tap]: FieldValue.increment(1), day }, { merge: true }).catch(() => {});
  return new Response(null, { status: 204 });
}
