"use client";
import { usePathname } from "next/navigation";

// Focused flows (writing a testimony, signing in) end without the big footer.
const QUIET = [/^\/share/, /^\/join/, /^\/welcome/];
export default function FooterGate({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "/";
  return QUIET.some((r) => r.test(path)) ? null : <>{children}</>;
}
