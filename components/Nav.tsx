"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./ui";
import Glide from "./v3/Glide";
import PhoneMenu from "./v3/PhoneMenu";
import { initials } from "./v3/bits";
import ThemeToggle from "./v3/ThemeToggle";
import { useMember } from "./v3/useMember";

// v3 header (Figma: Feed v3 top bar) and the phone tab bar (Figma: iPhone · Feed v3).
const LINKS = [
  { href: "/", label: "Testimonies" },
  { href: "/prayer-wall", label: "Prayer wall" },
  { href: "/how-we-check", label: "How we check" },
  { href: "/about", label: "About" },
];

export function isCurrent(path: string, href: string) {
  if (href === "/") return path === "/" || path.startsWith("/stories");
  return path === href || path.startsWith(href + "/");
}

export default function Nav() {
  const path = usePathname();
  const me = useMember();
  const accounts = me.loaded && me.enabled;

  return (
    <>
      <header className="topbar">
        <div className="topbar-in">
          <Logo />
          <Glide className="top-links" label="Main" mode="hover">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isCurrent(path, l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </Glide>
          <div className="top-right">
            <Link href="/stories" className="icon-btn press only-phone" aria-label="Search testimonies">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.8" /><path d="M13.2 13.2L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </Link>
            <ThemeToggle />
            {accounts && me.signedIn ? (
              <>
                <Link href="/notifications" className="icon-btn press hide-phone" aria-label="Notifications">
                  <BellIcon />
                </Link>
                <Link href="/profile" className="av sm press hide-phone" aria-label="Your profile" style={{ textDecoration: "none" }}>{initials(me.name || "?")}</Link>
              </>
            ) : accounts ? (
              <>
                <Link href="/join?mode=signin" className="top-signin hide-phone">Sign in</Link>
                <Link href="/join" className="top-signin top-joinlink hide-phone">Join</Link>
              </>
            ) : null}
            <Link href="/share" className="top-share press hide-phone">Share what God did</Link>
            <PhoneMenu
              groups={[
                { name: "Read", links: [{ href: "/", label: "Testimonies" }, { href: "/prayer-wall", label: "Prayer wall" }] },
                { name: "Share", links: [{ href: "/share", label: "Share what God did" }] },
                { name: "About", links: [{ href: "/how-we-check", label: "How we check" }, { href: "/about", label: "About us" }, { href: "/privacy", label: "Privacy" }] },
                ...(accounts ? [{ name: "Account", links: me.signedIn ? [{ href: "/profile", label: "Your profile" }, { href: "/notifications", label: "Notifications" }] : [{ href: "/join", label: "Join (sign up)" }, { href: "/join?mode=signin", label: "Sign in" }] }] : []),
              ]}
            />
          </div>
        </div>
      </header>

      <nav className="tabbar" aria-label="Main">
        <TabLink href="/" label="Stories" path={path}><HomeIcon /></TabLink>
        <TabLink href="/prayer-wall" label="Prayer wall" path={path}><FlameIcon /></TabLink>
        <Link href="/share" className="tab-plus press" aria-label="Share what God did">
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </Link>
        {accounts ? (
          <>
            <TabLink href={me.signedIn ? "/notifications" : "/join"} match="/notifications" label="Notifications" path={path}><BellIcon /></TabLink>
            <TabLink href={me.signedIn ? "/profile" : "/join"} match="/profile" label={me.signedIn ? "Profile" : "Join"} path={path}><PersonIcon /></TabLink>
          </>
        ) : (
          <>
            <TabLink href="/how-we-check" label="How we check" path={path}><ShieldIcon /></TabLink>
            <TabLink href="/about" label="About" path={path}><PersonIcon /></TabLink>
          </>
        )}
      </nav>
    </>
  );
}

function TabLink({ href, match, label, path, children }: { href: string; match?: string; label: string; path: string; children: React.ReactNode }) {
  const on = isCurrent(path, match ?? href);
  return (
    <Link href={href} className="tab" aria-current={on ? "page" : undefined}>
      {children}
      <span>{label}</span>
    </Link>
  );
}

export function HomeIcon() {
  return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 9L10 3.5 16.5 9v7.5h-4.5v-4.5h-4v4.5H3.5V9z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>;
}
export function FlameIcon() {
  return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 17.5c3 0 5-2 5-4.8 0-3-2.2-4.6-3.2-7.7-.9 1.6-1.6 2.4-2.8 2.9C9 5.6 8.6 4 7.6 2.5 6.5 6 5 8.4 5 12.7c0 2.8 2 4.8 5 4.8z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>;
}
export function BellIcon() {
  return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 8a5 5 0 0110 0v3.5l1.5 2.5h-13L5 11.5V8zM8 16.5a2 2 0 004 0" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>;
}
export function PersonIcon() {
  return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="7" r="3.2" stroke="currentColor" strokeWidth="1.7" /><path d="M3.8 17c.8-3 3.2-4.6 6.2-4.6s5.4 1.6 6.2 4.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>;
}
export function ShieldIcon() {
  return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 2.8l6 2.2v4.6c0 3.8-2.6 6.6-6 7.6-3.4-1-6-3.8-6-7.6V5l6-2.2z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M7.3 10l1.9 1.9 3.6-3.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
