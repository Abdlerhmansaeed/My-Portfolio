"use client";

import { ArrowUp } from "lucide-react";

/** Scrolls to the very top. A "#top" link can't: the header it pointed at is sticky. */
export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className="group inline-flex items-center gap-1.5 rounded-full border border-rule bg-panel px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors duration-200 hover:border-accent/40 hover:text-accent-text"
    >
      Back to top
      <ArrowUp
        aria-hidden="true"
        className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5"
      />
    </button>
  );
}
