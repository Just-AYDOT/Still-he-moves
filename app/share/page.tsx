import type { Metadata } from "next";
import ShareFlow from "@/components/ShareFlow";
import ShareGate from "@/components/v3/ShareGate";
import { isDemo } from "@/lib/db";

export const metadata: Metadata = {
  title: { absolute: "Share Your Testimony | Still He Moves" },
  description: "Has God done something for you? Share your testimony in a few minutes, under your name or anonymously, and encourage someone who is praying today.",
  alternates: { canonical: "/share" },
};

export default function SharePage() {
  return (
    <ShareGate>
      <ShareFlow demo={isDemo()} />
    </ShareGate>
  );
}
