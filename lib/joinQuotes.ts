import type { JoinQuote } from "@/components/v3/JoinQuotes";
import { isDemo, listStories } from "@/lib/db";
import { demoStories } from "@/lib/demo";
import type { Story } from "@/lib/types";

// A story is worth showing on the join screens when it reads like a real testimony, not a test entry.
const showable = (s: Story) => s.title.trim().length >= 18 && !/\btest\b|reject/i.test(`${s.title} ${s.pull_quote ?? ""}`);
const toQuote = (s: Story, sample: boolean): JoinQuote => ({
  quote: s.pull_quote || s.title,
  name: s.author_name,
  meta: [s.city, s.category].filter(Boolean).join(" · "),
  sample,
});

/** Testimonies for the join screens: real ones first, then the design's samples (labelled Sample) until there are enough. */
export async function joinQuotes() {
  const demo = isDemo();
  const samples = demoStories.filter((d) => d.status === "published").map((d) => toQuote(d, true));
  const real = (await listStories({ limit: 30 })).filter(showable).slice(0, 4).map((st) => toQuote(st, demo || !!st.sample));
  const quotes = real.length >= 3 ? real : [...real, ...samples].slice(0, 4);
  const wall = [...quotes, ...samples].filter((q, i, all) => all.findIndex((o) => o.quote === q.quote) === i).slice(0, 8);
  return { quotes, wall };
}
