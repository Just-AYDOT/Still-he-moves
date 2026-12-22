"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdmin, logIn, logOut } from "@/lib/admin";
import { closeReport, loadSamples, removeSamples, setPrayerStatus, setPrayerUpdateStatus, removeStoryPhoto, setStoryStatus, updateStoryText } from "@/lib/db";
import { notifyPrayerOnWall, notifyStoryLive } from "@/lib/notify";
import type { PrayerStatus, StoryStatus } from "@/lib/types";
import { clearOverride, saveOverride } from "@/lib/daily";

async function guard() {
  if (!(await isAdmin())) redirect("/admin");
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
  await guard();
  const status = String(form.get("status")) as StoryStatus;
  if (!STORY.includes(status)) return;
  const id = String(form.get("id"));
  await setStoryStatus(id, status);
  if (status === "published") await notifyStoryLive(id).catch((e) => console.error("notifyStoryLive", e));
  refresh();
}

export async function storyEditAction(form: FormData) {
  await guard();
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const text = form.has("body") ? { body: get("body") } : { struggle: get("struggle"), prayer: get("prayer"), turning: get("turning"), now: get("now") };
  await updateStoryText(get("id"), { title: get("title"), summary: get("summary") || null, ...text, pull_quote: get("pull_quote") || null, admin_note: get("admin_note") || null });
  refresh();
}

export async function storyPhotoRemoveAction(form: FormData) {
  await guard();
  await removeStoryPhoto(String(form.get("id")));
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
  await guard();
  const status = String(form.get("status")) as PrayerStatus;
  if (!PRAYER.includes(status)) return;
  const id = String(form.get("id"));
  await setPrayerStatus(id, status);
  if (status === "published") await notifyPrayerOnWall(id).catch((e) => console.error("notifyPrayerOnWall", e));
  refresh();
}

export async function prayerUpdateAction(form: FormData) {
  await guard();
  const status = String(form.get("status"));
  if (status !== "published" && status !== "hidden") return;
  await setPrayerUpdateStatus(String(form.get("prayer")), String(form.get("update")), status);
  refresh();
}

export async function loadSamplesAction() {
  await guard();
  await loadSamples();
  refresh();
  redirect("/admin?tab=samples&done=loaded");
}

export async function removeSamplesAction() {
  await guard();
  await removeSamples();
  refresh();
  redirect("/admin?tab=samples&done=removed");
}

export async function closeReportAction(form: FormData) {
  await guard();
  await closeReport(String(form.get("id")));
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
