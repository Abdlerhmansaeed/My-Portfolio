"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { m } from "motion/react";
import { ArrowDown, ArrowUpRight, FileText, Sparkles } from "lucide-react";
import { hero, projects, site } from "@/data/content";
import { PhoneMockup } from "./phone-mockup";

const heroFeaturedSlugs = [
  "ebn-el-balad",
  "super-fitness",
  "bid-go-rides",
  "flowery-ecom",
  "online-exam",
];

const heroStats = [
  { value: "03", label: "Live Store Releases" },
  { value: "09", label: "Shipped mobile apps" },
  { value: "60 fps", label: "Clean Architecture" },
];

export function Hero() {
  const showcaseProjects = heroFeaturedSlugs
    .map((slug) => projects.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const [selectedSlug, setSelectedSlug] = useState(
    showcaseProjects[0]?.slug ?? projects[0].slug,
  );
  const activeProject =
    showcaseProjects.find((item) => item.slug === selectedSlug) ?? projects[0];
  const isLive = activeProject.badge !== "Open source";

  const tabRailRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Keep the active app tab visible when the rail scrolls horizontally on phones.
  useEffect(() => {
    const rail = tabRailRef.current;
    const tab = tabRefs.current[selectedSlug];
    if (!rail || !tab || rail.scrollWidth <= rail.clientWidth + 1) return;
    const left = tab.offsetLeft - (rail.clientWidth - tab.offsetWidth) / 2;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    rail.scrollTo({
      left: Math.max(0, left),
      behavior: reduced ? "auto" : "smooth",
    });
  }, [selectedSlug]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    const currentIndex = showcaseProjects.findIndex(
      (item) => item.slug === selectedSlug,
    );
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % showcaseProjects.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        (currentIndex - 1 + showcaseProjects.length) % showcaseProjects.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else {
      nextIndex = showcaseProjects.length - 1;
    }

    const nextProject = showcaseProjects[nextIndex];
    if (!nextProject) return;
    setSelectedSlug(nextProject.slug);
    tabRefs.current[nextProject.slug]?.focus();
  };

  return (
    <section className="hero-ambient relative overflow-hidden border-b border-rule pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid items-center gap-12 xl:grid-cols-[minmax(0,1.08fr)_auto] xl:gap-16">
          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-rule bg-panel px-3.5 py-1.5">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-warm" />
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
                {hero.subline}
              </span>
            </div>

            <h1 className="mt-6 max-w-[13ch] text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[4.5rem]">
              Production{" "}
              <span className="font-serif font-normal italic text-accent-text">
                mobile
              </span>{" "}
              software.
            </h1>

            <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-muted sm:text-lg">
              {hero.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-ink transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Start a project
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>

              <Link
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full border border-rule bg-panel px-5 py-3.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent-text hover:text-accent-text"
              >
                View more successful work
                <span
                  aria-hidden="true"
                  className="relative flex h-5 w-5 items-center justify-center overflow-hidden rounded-full bg-surface text-ink transition-colors duration-200 group-hover:bg-accent-soft group-hover:text-accent-text"
                >
                  <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-y-4" />
                  <ArrowDown className="absolute h-3.5 w-3.5 -translate-y-4 transition-transform duration-300 ease-out group-hover:translate-y-0" />
                </span>
              </Link>

              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-muted transition-colors duration-200 hover:text-ink"
              >
                <FileText aria-hidden="true" className="h-4 w-4" />
                Résumé
              </a>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-rule pt-6 sm:gap-6">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-rule bg-panel p-3.5 sm:p-4"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    {stat.label}
                  </dt>
                  <dd className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.52,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex min-w-0 flex-col items-center"
          >
            <div
              ref={tabRailRef}
              role="tablist"
              aria-label="Preview featured mobile apps"
              onKeyDown={handleTabKeyDown}
              className="no-scrollbar mb-4 flex w-full max-w-full snap-x items-center gap-1 overflow-x-auto rounded-2xl border border-rule bg-panel p-1.5 sm:w-auto sm:flex-wrap sm:justify-center sm:overflow-visible"
            >
              {showcaseProjects.map((item) => {
                const active = item.slug === activeProject.slug;
                return (
                  <button
                    key={item.slug}
                    ref={(node) => {
                      tabRefs.current[item.slug] = node;
                    }}
                    id={`hero-app-tab-${item.slug}`}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    aria-controls="hero-app-stage"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setSelectedSlug(item.slug)}
                    className={`relative shrink-0 snap-start whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                      active
                        ? "text-accent-ink"
                        : "text-muted hover:bg-surface hover:text-ink"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="hero-phone-tab"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl bg-accent"
                      />
                    )}
                    <span className="relative z-10">{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div
              id="hero-app-stage"
              role="tabpanel"
              aria-labelledby={`hero-app-tab-${activeProject.slug}`}
              className="flex w-full flex-col items-center"
            >
              <div className="mb-3 flex w-full max-w-[420px] items-center justify-between gap-2 px-0.5">
                <m.div
                  key={activeProject.slug}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.22,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex min-w-0 items-center gap-2"
                >
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] ${
                      isLive
                        ? "bg-live-soft text-live"
                        : "bg-surface text-muted"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        isLive ? "bg-live" : "bg-muted"
                      }`}
                    />
                    {activeProject.badge}
                  </span>
                  <span className="meta hidden truncate sm:inline">
                    {activeProject.type}
                  </span>
                </m.div>

                <Link
                  href={`/work/${activeProject.slug}`}
                  className="group inline-flex shrink-0 items-center gap-1 rounded font-mono text-[11px] uppercase tracking-[0.1em] text-accent-text underline-offset-4 transition-opacity hover:underline hover:opacity-90"
                >
                  Case study
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>

              <PhoneMockup
                project={activeProject}
                showOverlayNav={false}
                showCaseLink={false}
                layoutScope="hero"
                footerMeta
              />

              <p className="meta mt-4 text-center">
                Swipe inside the phone to step through screens
              </p>

              <p role="status" aria-live="polite" className="sr-only">
                Now previewing {activeProject.title}: {activeProject.type},{" "}
                {activeProject.badge}.
              </p>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
