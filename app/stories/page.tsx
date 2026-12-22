import type { Metadata } from "next";
import { redirect } from "next/navigation";
import StoriesFeed from "@/components/v3/StoriesFeed";
import { parseWhen } from "@/lib/db";
import { categoryHref, categoryPage } from "@/lib/seo";
import { CATEGORIES } from "@/lib/site";

type SP = { searchParams: Promise<{ category?: string; q?: string; when?: string; welcome?: string }> };

export const revalidate = 120;

export async function generateMetadata({ searchParams }: SP): Promise<Metadata> {
  const { q, when } = await searchParams;
  return {
    title: { absolute: "Christian Testimonies and Miracle Stories | Still He Moves" },
    description: "Browse real testimonies of what God has done: healing, provision, marriage, deliverance and salvation. Each story is read by a person before it is published.",
    alternates: { canonical: "/stories" },
    // Search results are thin copies of the feed: keep them out of search engines.
    ...(q || when ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function StoriesPage({ searchParams }: SP) {
  const sp = await searchParams;
  const q = (sp.q ?? "").slice(0, 80);
  const category = CATEGORIES.find((c) => c === sp.category);
  const when = parseWhen(sp.when);
  // Old filter links (/stories?category=Healing) now live at /stories/healing.
  if (category && !q && !when) redirect(categoryHref(category));
  const page = category ? categoryPage(category) ?? undefined : undefined;
  return <StoriesFeed page={page} q={q} when={when} welcome={sp.welcome === "1"} />;
}
