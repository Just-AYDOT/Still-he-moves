"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FlameIcon, HomeIcon, isCurrent, ShieldIcon } from "../Nav";

// Left column on wide screens (Figma: Home signed out, left nav).
export default function SideNav() {
  const path = usePathname();
  return (
    <aside className="side-nav" aria-label="Sections">
      <nav>
        <Link href="/" aria-current={isCurrent(path, "/") ? "page" : undefined}><HomeIcon /> Testimonies</Link>
        <Link href="/prayer-wall" aria-current={isCurrent(path, "/prayer-wall") ? "page" : undefined}><FlameIcon /> Prayer wall</Link>
      </nav>
      <div className="side-trust">
        <p className="side-trust-h"><ShieldIcon /> Read by a person</p>
        <p>Every testimony is read by our team before it appears in the feed.</p>
        <Link href="/how-we-check">How we check →</Link>
      </div>
    </aside>
  );
}
