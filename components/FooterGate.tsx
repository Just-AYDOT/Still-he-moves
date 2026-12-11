"use client";
import { usePathname } from "next/navigation";
import { useModalState } from "./ModalState";

// Focused flows (writing a testimony, signing in) end without the big footer.
const QUIET = [/^\/share/, /^\/join/, /^\/welcome/];
export default function FooterGate({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "/";
  const { open } = useModalState(); // the share modal sits over a normal page, which keeps its footer
  if (open) return <>{children}</>;
  return QUIET.some((r) => r.test(path)) ? null : <>{children}</>;
}
