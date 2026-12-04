// Test entries the team can load from /admin to see the site full. Every one is saved with
// sample: true, shows a "Sample" tag, never counts towards the home page numbers, and is
// deleted in one step with "Remove all samples".
import { demoStories } from "./demo";

export const sampleStories = demoStories.map(({ title, category, city, paper, author_name, language, struggle, prayer, turning, now, pull_quote, amen_count, prayed_since, answered_on }) => ({
  title, category, city, paper, author_name, language, struggle, prayer, turning, now, pull_quote, amen_count, prayed_since: prayed_since ?? null, answered_on: answered_on ?? null,
}));

export const samplePrayers = [
  { body: "My son’s visa interview is on Friday in Abuja. Two refusals already. We are trusting God for the third.", name: "Mama Tobi", city: "Lagos", pray_count: 48, status: "published" },
  { body: "Job interview at 10am tomorrow. It is the third one this month. Please pray I am calm and clear.", name: "Kelechi O.", city: "Port Harcourt", pray_count: 3, status: "published" },
  { body: "For my exams on the 12th. I have studied, I need peace.", name: "Tolu A.", city: "Ibadan", pray_count: 26, status: "published" },
  { body: "For my marriage. That is all I can write for now.", name: "Someone", city: null, pray_count: 92, status: "published" },
  { body: "Please pray for my father’s kidney results on Tuesday. The doctors are talking about dialysis.", name: "Chinedu Eze", city: "Enugu", pray_count: 214, status: "answered" },
  { body: "We have waited five years for a child.", name: "Bisi & Femi", city: "Ibadan", pray_count: 64, status: "answered" },
] as const;
