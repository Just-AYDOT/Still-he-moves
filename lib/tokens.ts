import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

// Signed links in emails (unsubscribe, "God answered"), so nobody can act on someone else's entry by guessing an id.
const secret = () => process.env.CRON_SECRET || process.env.ADMIN_PASSWORD || "";

export function sign(purpose: string, value: string) {
  return createHmac("sha256", secret()).update(`${purpose}:${value}`).digest("base64url").slice(0, 32);
}

export function verify(purpose: string, value: string, token: string | null) {
  if (!secret() || !token) return false;
  const a = Buffer.from(sign(purpose, value));
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}
