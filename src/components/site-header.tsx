"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
      className={`sticky top-0 z-50 -mb-[72px] h-[72px] w-full border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
        overHero
          ? "section-dark border-transparent"
          : "border-rule bg-paper/85 shadow-[0_12px_32px_-26px_rgba(23,27,45,0.55)] backdrop-blur-xl"
      }`}
      style={overHero ? { backgroundColor: "transparent" } : undefined}
    >
      <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          aria-label={`${site.name} — home`}
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-[13px] font-extrabold tracking-[-0.02em] text-white shadow-[0_10px_22px_-10px_rgba(71,120,245,0.9)] transition-transform duration-200 group-hover:scale-105">
            AS
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold tracking-[-0.02em] text-ink">
              {site.shortName}
            </span>
            <span className="hidden text-[11px] font-medium text-muted sm:block">
              Flutter Engineer
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-rule bg-panel/70 p-1.5 lg:flex"
        >
          {nav.map((item) => {
            const hash = item.href.split("#")[1] ?? "";
            const isActive = isHome && activeSection === hash;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "bg-accent-soft text-accent-text"
                    : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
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
