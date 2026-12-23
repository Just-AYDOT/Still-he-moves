import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { dayKey } from "@/lib/daily";
import { todayMeta, TodayView } from "../view";

export const revalidate = 300;

// A day's verse at its own address (/today/2026-12-23), so a link shared on WhatsApp keeps that day's preview.
// A future day isn't out yet: it sends people to today's.
async function key(params: Promise<{ date: string }>) {
  const d = (await params).date;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || Number.isNaN(Date.parse(d))) notFound();
  if (d > dayKey()) redirect("/today");
  return d;
}

export async function generateMetadata({ params }: { params: Promise<{ date: string }> }): Promise<Metadata> {
  return todayMeta(await key(params));
}

export default async function TodayOn({ params }: { params: Promise<{ date: string }> }) {
  return <TodayView dateKey={await key(params)} />;
}
