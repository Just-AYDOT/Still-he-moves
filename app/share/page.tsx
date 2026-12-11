import type { Metadata } from "next";
import ShareFlow from "@/components/ShareFlow";
import { isDemo } from "@/lib/db";

export const metadata: Metadata = {
  title: { absolute: "Share Your Testimony | Still He Moves" },
  description: "Has God done something for you? Share your testimony in a few minutes, no account needed, under your name or anonymously, and encourage someone who is praying today.",
  alternates: { canonical: "/share" },
};

export default function SharePage() {
  return (
    <ShareFlow demo={isDemo()} />
  );
}
