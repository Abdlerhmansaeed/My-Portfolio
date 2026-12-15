"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, site } from "@/data/content";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-rule bg-panel text-ink transition-colors duration-200 hover:border-accent-text hover:text-accent-text"
      >
        {open ? (
          <X aria-hidden="true" className="h-4 w-4" />
        ) : (
          <Menu aria-hidden="true" className="h-4 w-4" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-paper px-5 pb-10 pt-6"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {nav.map((item, idx) => (
                <m.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.22 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-rule py-4 text-2xl font-extrabold tracking-[-0.025em] text-ink"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="meta font-semibold text-accent-text">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-5 w-5 text-muted"
                    />
                  </Link>
                </m.div>
              ))}
            </nav>

            <div className="mt-6 rounded-2xl border border-rule bg-panel p-4">
              <p className="meta font-semibold text-accent-text">
                Available for work
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-2 block break-all text-sm font-semibold text-ink"
              >
                {site.email}
              </a>
              <p className="mt-1 text-xs text-muted">
                {site.location} · Remote worldwide
              </p>
            </div>

            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
            >
              Let&apos;s Talk
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
