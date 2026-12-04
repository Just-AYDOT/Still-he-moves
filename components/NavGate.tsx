"use client";
import { usePathname } from "next/navigation";

// Join / sign in is a focused screen with no site nav (as designed in Figma); the logo in the panel leads home.
const BARE = [/^\/join/];
export default function NavGate({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "/";
  return BARE.some((r) => r.test(path)) ? null : <>{children}</>;
}
