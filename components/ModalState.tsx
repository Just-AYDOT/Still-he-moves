"use client";
import { createContext, useContext, useState } from "react";

// Lets the page underneath a modal (e.g. the share modal at /share) keep its footer while the URL says /share.
const Ctx = createContext<{ open: boolean; setOpen: (v: boolean) => void }>({ open: false, setOpen: () => {} });
export function ModalStateProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return <Ctx.Provider value={{ open, setOpen }}>{children}</Ctx.Provider>;
}
export const useModalState = () => useContext(Ctx);
