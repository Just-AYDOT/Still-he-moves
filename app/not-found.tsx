import Link from "next/link";
import { StoneStack } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="v3">
      <div className="page-in narrow">
        <div className="v3-card caught-up" style={{ padding: 40 }}>
          <StoneStack size={64} />
          <h1 className="t-title" style={{ fontSize: 36 }}>This page isn’t here</h1>
          <p className="muted">The testimony may have been taken down by its teller, or the link may be wrong.</p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link href="/" className="btn btn-primary btn-sm no-arrow">Go to the feed</Link>
            <Link href="/prayer-wall" className="ghost-btn">Open the prayer wall</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
