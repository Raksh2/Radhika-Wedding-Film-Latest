import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SlidePanelProps {
  open: boolean;
  onClose: () => void;
  /** Accessible name of the panel, e.g. "About Us" */
  label: string;
  children: ReactNode;
}

const ease: [number, number, number, number] = [0.76, 0, 0.24, 1];

/**
 * Right-hand slide-in panel (Mystic Studios "Info" style): CLOSE button with a
 * thin X at the top, scrollable content below. The page behind never scrolls.
 * Esc closes it. While closed it is hidden and ignored by keyboard and screen readers.
 */
export default function SlidePanel({ open, onClose, label, children }: SlidePanelProps) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const wasOpen = useRef(false);
  const [visible, setVisible] = useState(open);

  useEffect(() => {
    if (open) setVisible(true);
  }, [open]);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    if (!open) {
      el.setAttribute("inert", "");
      if (wasOpen.current) returnFocus.current?.focus?.();
      wasOpen.current = false;
      return;
    }
    el.removeAttribute("inert");
    if (!wasOpen.current) returnFocus.current = document.activeElement as HTMLElement | null;
    wasOpen.current = true;
    const t = window.setTimeout(() => closeRef.current?.focus(), 450);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <motion.aside
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      initial={false}
      animate={{ x: open ? 0 : "100%" }}
      transition={{ duration: reduce ? 0.01 : 0.7, ease }}
      onAnimationComplete={() => {
        if (!open) setVisible(false);
      }}
      style={{ visibility: open || visible ? "visible" : "hidden" }}
      className="fixed inset-y-0 right-0 z-[60] flex w-full flex-col bg-panel text-[#d5d7d1] shadow-2xl sm:w-[520px]"
    >
      <div className="flex shrink-0 justify-end px-6 pt-5 sm:px-10 sm:pt-7">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={`Close ${label}`}
          className="group flex items-center gap-4 text-white"
        >
          <span className="text-[0.78rem] font-medium uppercase" style={{ letterSpacing: "0.3em" }}>
            Close
          </span>
          <svg viewBox="0 0 50 50" className="h-11 w-11 transition-transform duration-500 group-hover:rotate-90" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
            <path d="M8 8l34 34M42 8L8 42" />
          </svg>
        </button>
      </div>

      <motion.div
        animate={{ opacity: open ? 1 : 0, y: open ? 0 : 18 }}
        transition={{ duration: reduce ? 0.01 : 0.6, delay: open && !reduce ? 0.35 : 0 }}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-12 pt-4 text-center sm:px-12"
      >
        {children}
      </motion.div>
    </motion.aside>
  );
}
