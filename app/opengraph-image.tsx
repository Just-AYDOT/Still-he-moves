import { siteImage } from "@/lib/shareImage";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Still He Moves: real Christian stories from all over the world";

export default async function OG() {
  return siteImage("Real Christian stories from all over the world", "First-hand stories of healing, provision, deliverance and salvation. Each one read by a person first.");
}
