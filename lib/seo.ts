import type { Category } from "./site";
import { site } from "./site";
import type { Prayer, Story } from "./types";

/* ---------- Test entries ---------- */

// Prompts from the write form, pasted back as a title when someone is trying the form out.
const FORM_PROMPTS = /^(what were you facing|what did you pray|the moment it changed|where you are today)\b/i;

/** Entries the team made while testing the form. They stay out of the feed, search engines and the sitemap. */
export function isTestStory(s: Pick<Story, "title">) {
  const t = (s.title ?? "").trim();
  if (/please (reject|ignore|delete)/i.test(t)) return true;
  if (/^test\b/i.test(t) && t.split(/\s+/).length <= 4) return true;
  return FORM_PROMPTS.test(t);
}

/** Strict on purpose, so a real request such as "test results next week" is never hidden. */
export function isTestPrayer(p: Pick<Prayer, "body">) {
  const b = (p.body ?? "").trim();
  return /^test\W*$/i.test(b) || /please (reject|ignore|delete)/i.test(b);
}

/* ---------- Category pages (/stories/healing etc.) ---------- */

export type CategoryPage = { slug: string; category: Category; title: string; intro: string };

export const CATEGORY_PAGES: CategoryPage[] = [
  { slug: "healing", category: "Healing", title: "Healing Testimonies", intro: "First-hand stories of recovery from sickness, long illness, and situations doctors said were hopeless. Each one is told by the person who lived it." },
  { slug: "provision", category: "Provision", title: "Financial Provision Testimonies", intro: "Stories of God providing jobs, school fees, rent, and open doors, told by the people who prayed and waited." },
  { slug: "marriage", category: "Marriage", title: "Marriage and Family Testimonies", intro: "Restored marriages, answered prayers for children, and families brought back together." },
  { slug: "deliverance", category: "Deliverance", title: "Deliverance Testimonies", intro: "Stories of freedom from fear, addiction, and bondage, in the words of the people who were set free." },
  { slug: "salvation", category: "Salvation", title: "Salvation Testimonies", intro: "People who met Jesus and describe, in their own words, what changed." },
  { slug: "answered-prayer", category: "Answered prayer", title: "Answered Prayer Testimonies", intro: "Prayers God answered, some after years of waiting, told by the people who prayed them. Many started as requests on our prayer wall." },
];

export const categoryPage = (slug: string) => CATEGORY_PAGES.find((c) => c.slug === slug.toLowerCase()) ?? null;
export const categoryHref = (category: string) => `/stories/${category.toLowerCase().replace(/\s+/g, "-")}`;
export const categoryDescription = (c: CategoryPage) =>
  `Read first-hand ${c.category.toLowerCase()} testimonies from all over the world. Each story is read by a person before it is published.`;

/* ---------- Descriptions ---------- */

/** The editor's summary, or the opening sentences of the story, cut to about 155 characters on a word. */
export function storyDescription(s: Story, max = 155) {
  if (s.summary?.trim()) return s.summary.trim();
  const text = [s.body ?? "", s.struggle, s.turning, s.now].join(" ").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [];
  let out = "";
  for (const sentence of sentences) {
    if ((out + sentence).length > max) break;
    out += sentence;
  }
  if (out.trim().length >= 60) return out.trim();
  return text.slice(0, text.lastIndexOf(" ", max - 1)) + "…";
}

/* ---------- Structured data ---------- */

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  description: "A community for real Christian testimonies and prayer, for people everywhere, started in Lagos, Nigeria. First-hand stories of what God has done, read by a person before they are published.",
  foundingLocation: { "@type": "Place", name: "Lagos, Nigeria" },
  founder: [
    { "@type": "Person", name: "Abu Emmanuel", jobTitle: "Co-Founder" },
    { "@type": "Person", name: "Ayomide Adebayo", jobTitle: "Co-Founder" },
  ],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "en",
  publisher: { "@id": `${site.url}/#organization` },
  potentialAction: { "@type": "SearchAction", target: `${site.url}/stories?q={search_term_string}`, "query-input": "required name=search_term_string" },
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}

/** Safe to drop into <script type="application/ld+json">. */
export const ld = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
