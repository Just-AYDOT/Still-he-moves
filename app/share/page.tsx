import type { Metadata } from "next";
import ShareFlow from "@/components/ShareFlow";
import ShareGate from "@/components/v3/ShareGate";
import { isDemo } from "@/lib/db";

export const metadata: Metadata = { title: "Share your testimony", description: "Tell what God did in four short parts. You can stay anonymous, and a person reads every testimony first." };

export default function SharePage() {
  return (
    <ShareGate>
      <ShareFlow demo={isDemo()} />
    </ShareGate>
  );
}
