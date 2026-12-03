import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./ui";

// v3 keeps the footer quiet: the feed and its rail do the work.
export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <Logo />
        <nav className="foot-links" aria-label="Footer">
          <Link href="/about">About</Link>
          <Link href="/how-we-check">How we check</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/about#contact">Contact</Link>
        </nav>
        <p className="foot-note">© {new Date().getFullYear()} {site.name}. Free to read, free to share. Made in Lagos.</p>
      </div>
    </footer>
  );
}
