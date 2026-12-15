"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/data/content";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";

const sectionIds = ["home", "projects", "experience", "about", "contact"];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  const overHero = isHome && !scrolled;

  return (
    <header
      id="top"
      className={`sticky top-0 z-50 -mb-[72px] h-[72px] w-full px-2.5 sm:px-4 ${
        overHero ? "section-dark" : ""
      }`}
      style={overHero ? { backgroundColor: "transparent" } : undefined}
    >
      <div
        className={`relative mx-auto flex items-center justify-between gap-4 transition-[margin,height,max-width,padding,background-color,border-color,box-shadow,border-radius] duration-300 ease-out ${
          overHero
            ? "h-[72px] max-w-[1240px] rounded-none border border-transparent px-2.5 sm:px-4"
            : "mt-2 h-14 max-w-[1180px] rounded-2xl border border-rule bg-paper/[0.93] px-2.5 shadow-[0_18px_40px_-28px_rgba(23,27,45,0.6)] sm:px-3.5"
        }`}
      >
        <span
          aria-hidden="true"
          className={`scroll-progress pointer-events-none absolute inset-x-5 -bottom-px h-[2px] rounded-full bg-gradient-to-r from-[#4778f5] via-[#7fa2ff] to-[#4ade9b] transition-opacity duration-300 ${
            overHero ? "opacity-0" : "opacity-100"
          }`}
        />

        <Link
          href="/"
          aria-label={`${site.name} — home`}
          className="group flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#5b8bff] to-[#2f5bd8] text-[13px] font-extrabold tracking-[-0.02em] text-white shadow-[0_10px_22px_-10px_rgba(71,120,245,0.9)] ring-1 ring-white/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            AS
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-paper"
            >
              <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
            </span>
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[15px] font-extrabold tracking-[-0.02em] text-ink">
              {site.shortName}
            </span>
            <span className="block truncate text-[10.5px] font-semibold uppercase tracking-[0.12em] text-accent-text sm:text-[11px]">
              {site.role}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-rule bg-panel/70 p-1 lg:flex"
        >
          {nav.map((item) => {
            const hash = item.href.split("#")[1] ?? "";
            const isActive = isHome && activeSection === hash;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive ? "text-accent-text" : "text-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-accent-soft"
                  />
                )}
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="group hidden items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(71,120,245,0.95)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-strong sm:inline-flex"
          >
            Let&apos;s Talk
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
