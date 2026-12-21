import { answeredShareHref, db, isDemo } from "@/lib/db";
import { site } from "@/lib/site";
import { verify } from "@/lib/tokens";

// "Yes, God answered" in the 30-day email: marks the request answered on the wall,
// then opens the write sheet as an Answered prayer testimony.
export async function GET(req: Request) {
  const u = new URL(req.url);
  const id = u.searchParams.get("id") ?? "";
  const next = `${site.url}${id ? answeredShareHref(id) : "/share?category=Answered%20prayer"}`;
  if (!isDemo() && id && verify("answered", id, u.searchParams.get("t"))) {
    const ref = db().collection("prayers").doc(id);
    await db().runTransaction(async (t) => {
      const snap = await t.get(ref);
      if (snap.exists && snap.get("status") === "published") t.update(ref, { status: "answered", answered_at: new Date() });
    }).catch((e) => console.error("answered", e));
  }
  return Response.redirect(next, 303);
}
