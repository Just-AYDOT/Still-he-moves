import type { Story } from "./types";

// Until storytellers send their own photos (with consent), each kind of testimony leads with a scene photo.
// The crop shifts per story so a feed of the same kind doesn't repeat the exact same picture.
// alt describes the scene photo only: it is not a picture of the storyteller.
const SCENES: Record<string, { src: string; focus: string[]; alt: string }> = {
  Healing: { src: "/photos/bedside-prayer.jpg", focus: ["50% 30%", "50% 55%", "40% 40%"], alt: "A family praying at a bedside" },
  Provision: { src: "/photos/envelope.jpg", focus: ["50% 45%", "50% 25%", "50% 65%"], alt: "Hands holding an envelope" },
  Marriage: { src: "/photos/worship.jpg", focus: ["35% 35%", "60% 30%", "50% 50%"], alt: "A congregation worshipping in church" },
  Deliverance: { src: "/photos/testimony.jpg", focus: ["50% 35%", "40% 30%", "60% 40%"], alt: "A man giving thanks at the front of a church" },
  "Answered prayer": { src: "/photos/bedside-prayer.jpg", focus: ["60% 35%", "45% 50%", "55% 25%"], alt: "A family praying together" },
  Salvation: { src: "/photos/worship.jpg", focus: ["50% 25%", "30% 40%", "65% 45%"], alt: "A congregation worshipping in church" },
};

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function storyPhoto(story: Pick<Story, "slug" | "category"> & Partial<Pick<Story, "id" | "has_photo" | "author_name">>) {
  // The storyteller's own photo, when they added one and the team kept it.
  if (story.has_photo && story.id) return { src: `/api/story-photo/${story.id}`, alt: `Photo shared by ${story.author_name || "the storyteller"}`, focus: "50% 40%", own: true };
  const scene = SCENES[story.category] ?? SCENES.Salvation;
  return { src: scene.src, alt: scene.alt, focus: scene.focus[hash(story.slug) % scene.focus.length], own: false };
}
