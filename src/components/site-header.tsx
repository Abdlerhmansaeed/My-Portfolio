import Link from "next/link";
import { nav, site } from "@/data/content";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header
      id="top"
      className="sticky top-0 z-50 border-b border-rule bg-paper"
    >
      <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-mono text-xs font-semibold tracking-tight text-accent-ink transition-transform duration-200 group-hover:scale-105">
            AS
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-ink">
              {site.shortName}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.1em] text-muted sm:block">
              Flutter Engineer
            </span>
          </div>
        </Link>

        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-muted transition-colors duration-200 hover:bg-surface hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/#contact"
            className="hidden items-center gap-2 rounded-full border border-rule bg-panel px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink transition-colors duration-200 hover:border-accent lg:inline-flex"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
            </span>
            Open to work
          </Link>
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
