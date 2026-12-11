"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import ShareFlow from "../ShareFlow";
import { useModalState } from "../ModalState";

// "Share what God did" opens over the page you are on (intercepted /share route). A direct visit to /share
// still gets the full page. Native <dialog>: focus stays inside, Escape closes, the page behind can't scroll.
export default function ShareModal({ demo }: { demo: boolean }) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  const { setOpen } = useModalState();
  const close = () => router.back();

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    d?.focus(); // start on the sheet itself, not the close button
    setOpen(true);
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
      setOpen(false);
    };
  }, [setOpen]);

  return (
    <dialog
      ref={ref}
      className="share-modal"
      autoFocus
      tabIndex={-1}
      aria-label="Share what God did"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        const t = e.target as HTMLElement;
        if (t === ref.current || t.classList.contains("in-modal")) close();
      }}
    >
      <ShareFlow demo={demo} onClose={close} />
    </dialog>
  );
}
