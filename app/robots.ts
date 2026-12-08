import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Stories and category pages are open. Sign-in, reports, the team area, the API and search results are not.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/join", "/report", "/profile", "/notifications", "/welcome", "/stories?q=", "/stories?*q="] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
