"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addReviewer, logIn, logOut, logReview, setReviewerActive, whoReviews, type Reviewer } from "@/lib/admin";
import { closeReport, loadSamples, removeSamples, setPrayerStatus, setPrayerUpdateStatus, removeStoryPhoto, setStoryStatus, updateStoryText } from "@/lib/db";
import { notifyPrayerOnWall, notifyStoryLive } from "@/lib/notify";
import type { PrayerStatus, StoryStatus } from "@/lib/types";
import { clearOverride, saveOverride } from "@/lib/daily";
import { photoById } from "@/lib/photos";

async function guard(): Promise<Reviewer> {
  const who = await whoReviews().catch(() => null);
  if (!who) redirect("/admin");
  return who;
}

/** Managing the team and sample data is for the team lead (the team password) only. */
async function ownerGuard(): Promise<Reviewer> {
  const who = await guard();
  if (who.kind !== "owner") redirect("/admin");
  return who;
}

function refresh() {
  revalidatePath("/", "layout");
}

export async function loginAction(_: unknown, form: FormData) {
  await new Promise((r) => setTimeout(r, 400)); // slow down guessing
  if (await logIn(String(form.get("password") ?? ""))) redirect("/admin");
  return { error: "That password is not right." };
}

export async function logoutAction() {
  await logOut();
  redirect("/admin");
}

const STORY: StoryStatus[] = ["pending", "published", "rejected", "withdrawn"];
const PRAYER: PrayerStatus[] = ["pending", "published", "answered", "hidden"];

export async function storyStatusAction(form: FormData) {
  const who = await guard();
  const status = String(form.get("status")) as StoryStatus;
  if (!STORY.includes(status)) return;
  const id = String(form.get("id"));
  await setStoryStatus(id, status, who.name);
  await logReview(who, `story ${status}`, `story:${id}`);
  if (status === "published") await notifyStoryLive(id).catch((e) => console.error("notifyStoryLive", e));
  refresh();
}

export async function storyEditAction(form: FormData) {
  const who = await guard();
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const text = form.has("body") ? { body: get("body") } : { struggle: get("struggle"), prayer: get("prayer"), turning: get("turning"), now: get("now") };
  await updateStoryText(get("id"), { title: get("title"), summary: get("summary") || null, ...text, pull_quote: get("pull_quote") || null, admin_note: get("admin_note") || null });
  await logReview(who, "story edited", `story:${get("id")}`);
  refresh();
}

export async function storyPhotoRemoveAction(form: FormData) {
  await guard();
  await removeStoryPhoto(String(form.get("id")));
  refresh();
}

/** Pick the stock photo for a story ("" = match it to the story's words again). */
export async function storyPhotoPickAction(form: FormData) {
  const who = await guard();
  const id = String(form.get("id"));
  const pick = String(form.get("photo_id") ?? "");
  await updateStoryText(id, { photo_id: photoById(pick) ? pick : null });
  await logReview(who, "story photo picked", `story:${id}`);
  refresh();
}

/** Live stories: fix the headline and the search-result summary without touching the story itself. */
export async function storyHeadlineAction(form: FormData) {
  await guard();
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const title = get("title");
  if (!title) return;
  await updateStoryText(get("id"), { title, summary: get("summary").slice(0, 200) || null });
  refresh();
}

export async function prayerStatusAction(form: FormData) {
  const who = await guard();
  const status = String(form.get("status")) as PrayerStatus;
  if (!PRAYER.includes(status)) return;
  const id = String(form.get("id"));
  await setPrayerStatus(id, status, who.name);
  await logReview(who, `prayer ${status}`, `prayer:${id}`);
  if (status === "published") await notifyPrayerOnWall(id).catch((e) => console.error("notifyPrayerOnWall", e));
  refresh();
}

export async function prayerUpdateAction(form: FormData) {
  const who = await guard();
  const status = String(form.get("status"));
  if (status !== "published" && status !== "hidden") return;
  await setPrayerUpdateStatus(String(form.get("prayer")), String(form.get("update")), status);
  await logReview(who, `update ${status}`, `prayer:${String(form.get("prayer"))}`);
  refresh();
}

export async function loadSamplesAction() {
  await ownerGuard();
  await loadSamples();
  refresh();
  redirect("/admin?tab=samples&done=loaded");
}

export async function removeSamplesAction() {
  await ownerGuard();
  await removeSamples();
  refresh();
  redirect("/admin?tab=samples&done=removed");
}

export async function closeReportAction(form: FormData) {
  const who = await guard();
  await closeReport(String(form.get("id")));
  await logReview(who, "report handled", `report:${String(form.get("id"))}`);
  refresh();
}

export async function dailySaveAction(form: FormData) {
  await guard();
  const key = String(form.get("date") ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return;
  const get = (k: string) => String(form.get(k) ?? "").trim().slice(0, 1200);
  await saveOverride(key, { ref: get("ref"), verse: get("verse"), reflection: get("reflection"), prayer: get("prayer"), story_slug: get("story_slug") || null });
  refresh();
}

export async function dailyClearAction(form: FormData) {
  await guard();
  const key = String(form.get("date") ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return;
  await clearOverride(key);
  refresh();
}

export async function reviewerAddAction(form: FormData) {
  await ownerGuard();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const name = String(form.get("name") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !name) redirect("/admin?tab=team&done=bad");
  await addReviewer(email, name);
  redirect("/admin?tab=team&done=added");
}

export async function reviewerActiveAction(form: FormData) {
  await ownerGuard();
  await setReviewerActive(String(form.get("email") ?? ""), form.get("active") === "1");
  redirect("/admin?tab=team");
}
