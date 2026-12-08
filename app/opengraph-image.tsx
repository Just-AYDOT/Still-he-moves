import { siteImage } from "@/lib/shareImage";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Still He Moves: real Christian testimonies from Nigeria";

export default async function OG() {
  return siteImage("Real Christian testimonies from Nigeria", "First-hand stories of healing, provision, deliverance and salvation. Each one read by a person first.");
}
