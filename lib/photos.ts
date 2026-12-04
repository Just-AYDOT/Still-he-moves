import type { Story } from "./types";

// Until storytellers send their own photos (with consent), each kind of testimony leads with a scene photo.
// The crop shifts per story so a feed of the same kind doesn't repeat the exact same picture.
const SCENES: Record<string, { src: string; focus: string[] }> = {
  Healing: { src: "/photos/bedside-prayer.jpg", focus: ["50% 30%", "50% 55%", "40% 40%"] },
  Provision: { src: "/photos/envelope.jpg", focus: ["50% 45%", "50% 25%", "50% 65%"] },
  Marriage: { src: "/photos/worship.jpg", focus: ["35% 35%", "60% 30%", "50% 50%"] },
  Deliverance: { src: "/photos/testimony.jpg", focus: ["50% 35%", "40% 30%", "60% 40%"] },
  Salvation: { src: "/photos/worship.jpg", focus: ["50% 25%", "30% 40%", "65% 45%"] },
};

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function storyPhoto(story: Pick<Story, "slug" | "category">) {
  const scene = SCENES[story.category] ?? SCENES.Salvation;
  return { src: scene.src, focus: scene.focus[hash(story.slug) % scene.focus.length] };
}
