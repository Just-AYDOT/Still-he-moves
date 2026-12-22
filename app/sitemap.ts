import type { MetadataRoute } from "next";
import { listStories } from "@/lib/db";
import { CATEGORY_PAGES, isTestStory } from "@/lib/seo";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Sample and test entries never go in the sitemap.
  const stories = (await listStories({ limit: 1000 })).filter((s) => !s.sample && !isTestStory(s));
  const pages = ["", "/today", "/stories", "/prayer-wall", "/share", "/how-we-check", "/about", "/churches", "/gather", "/rules", "/terms", "/privacy"].map((p) => ({ url: `${site.url}${p}`, changeFrequency: "daily" as const }));
  const kinds = CATEGORY_PAGES.map((c) => ({ url: `${site.url}/stories/${c.slug}`, changeFrequency: "daily" as const }));
  return [...pages, ...kinds, ...stories.map((s) => ({ url: `${site.url}/stories/${s.slug}`, lastModified: s.published_at ?? s.created_at }))];
}
