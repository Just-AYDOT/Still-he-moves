import type { Category, Paper } from "./site";

export type StoryStatus = "pending" | "published" | "rejected" | "withdrawn";

export type Story = {
  id: string;
  slug: string;
  title: string;
  category: Category;
  city: string;
  paper: Paper;
  author_name: string; // what is shown publicly, e.g. "Anonymous" or "Kelechi N."
  language: string;
  struggle: string;
  prayer: string;
  turning: string;
  now: string;
  body?: string; // the simple one-box testimony (new form); older stories use the four parts above
  happened_on?: string | null; // when it happened, as the storyteller gave it (YYYY-MM-DD)
  has_photo?: boolean; // the storyteller added a photo (served from /api/story-photo/[id])
  photo_id?: string | null; // the stock photo the team picked in /admin (lib/photos.ts); unset = matched to the words
  pull_quote: string | null;
  summary?: string | null; // short editor-written line for search results and link previews
  amen_count: number;
  status: StoryStatus;
  created_at: string;
  published_at: string | null;
  sample?: boolean; // test entry loaded from /admin; shown with a "Sample" tag
};

// Private fields only the admin sees
export type StoryPrivate = Story & {
  contact: string | null;
  consent: boolean;
  admin_note: string | null;
  reviewed_by: string | null;
};

export type PrayerStatus = "pending" | "published" | "answered" | "hidden";

export type Prayer = {
  id: string;
  body: string;
  name: string; // shown publicly; may be "Someone"
  city: string | null;
  pray_count: number;
  status: PrayerStatus;
  created_at: string;
  sample?: boolean;
  updates?: PrayerUpdate[]; // what the requester has told the wall since (only team-approved ones are public)
  answered_at?: string | null;
  story_slug?: string | null; // the testimony this request became, once it is live
};

// A short note from the person who asked: "Still waiting", "The results came back clear".
export type PrayerUpdate = { id: string; text: string; at: string; status: "pending" | "published" | "hidden" };

export type Stats = { stories: number; prayers: number; answered: number; cities: number };

export type PrayEvent = { prayer_name: string; at: string };
