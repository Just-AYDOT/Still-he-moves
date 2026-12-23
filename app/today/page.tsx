import type { Metadata } from "next";
import { todayMeta, TodayView } from "./view";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return todayMeta();
}

// Today: one verse, a short word, a prayer to pray, one testimony, and one person to pray for.
export default function TodayPage() {
  return <TodayView />;
}
