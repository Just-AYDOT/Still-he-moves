import type { Metadata } from "next";
import ReportForm from "@/components/v3/ReportForm";

export const metadata: Metadata = { title: "Report a post", robots: { index: false } };

export default async function Report({ searchParams }: { searchParams: Promise<{ story?: string; prayer?: string }> }) {
  const sp = await searchParams;
  const target = sp.story ? `story:${sp.story.slice(0, 120)}` : sp.prayer ? `prayer:${sp.prayer.slice(0, 60)}` : "";
  return (
    <div className="v3">
      <div className="wrap" style={{ maxWidth: 560, paddingBlock: "40px 80px", display: "grid", gap: 16 }}>
        <h1 className="t-title">Report this post</h1>
        <p className="muted">A person on our team reads every report, usually within a day. The person who posted is not told who reported it.</p>
        <ReportForm target={target} />
      </div>
    </div>
  );
}
