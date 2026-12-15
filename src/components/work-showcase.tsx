"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, Smartphone, X } from "lucide-react";
import { projects, type ProjectItem } from "@/data/content";
import { PhoneMockup } from "./phone-mockup";
import { Reveal } from "./motion-provider";

type FilterKey = "all" | "live" | "open-source";

const filters: { key: FilterKey; label: string; count: number }[] = [
  { key: "all", label: "All", count: projects.length },
  {
    key: "live",
    label: "Live",
    count: projects.filter((p) => p.badge !== "Open source").length,
  },
  {
    key: "open-source",
    label: "Open source",
    count: projects.filter((p) => p.badge === "Open source").length,
  },
];

function matchesFilter(project: ProjectItem, filter: FilterKey) {
  if (filter === "live") return project.badge !== "Open source";
  if (filter === "open-source") return project.badge === "Open source";
  return true;
}

const isPhoneViewport = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 1023px)").matches;

export function WorkShowcase() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeSlug, setActiveSlug] = useState<string>(projects[0].slug);
  const [previewOpen, setPreviewOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const visibleProjects = projects.filter((p) => matchesFilter(p, filter));
  const selectedProject =
    visibleProjects.find((p) => p.slug === activeSlug) ??
    visibleProjects[0] ??
    projects[0];

  const selectProject = (slug: string) => {
    setActiveSlug(slug);
    if (isPhoneViewport()) {
      triggerRef.current = document.activeElement as HTMLElement | null;
      setPreviewOpen(true);
    }
  };

  const changeFilter = (key: FilterKey) => {
    setFilter(key);
    setPreviewOpen(false);
    const next = projects.filter((p) => matchesFilter(p, key));
    if (next.length > 0 && !next.some((p) => p.slug === activeSlug)) {
      setActiveSlug(next[0].slug);
    }
  };

  const closePreview = useCallback(() => {
    setPreviewOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!previewOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePreview();
        return;
      }
      if (event.key !== "Tab") return;

      const root = dialogRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const onViewportChange = () => {
      if (desktopQuery.matches) setPreviewOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", onViewportChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onViewportChange);
    };
  }, [previewOpen, closePreview]);

  return (
    <section id="work" className="scroll-mt-24">
      <Reveal>
        <div className="max-w-xl">
          <p className="meta text-accent-text">Selected Work</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Shipped apps &amp;{" "}
            <span className="font-serif font-normal italic">case studies</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Select any project to preview it inside the interactive phone
            stage, or open the full engineering breakdown.
          </p>
        </div>
      </Reveal>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div
          role="group"
          aria-label="Filter projects"
          className="flex w-full items-center gap-1 rounded-2xl border border-rule bg-panel p-1.5 sm:w-fit"
        >
          {filters.map((item) => {
            const active = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={active}
                onClick={() => changeFilter(item.key)}
                className={`relative flex-1 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-medium transition-colors duration-200 sm:flex-none ${
                  active ? "text-accent-ink" : "text-muted hover:text-ink"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="work-filter-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-xl bg-accent"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                <span
                  className={`relative z-10 ml-1.5 font-mono text-[10px] tabular-nums ${
                    active ? "text-accent-ink/80" : "text-muted"
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {visibleProjects.length} projects shown. Previewing{" "}
        {selectedProject.title}.
      </p>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
        <div className="min-w-0">
          <div className="grid gap-4">
            {visibleProjects.map((project, idx) => {
              const isSelected = project.slug === selectedProject.slug;
              const isLive = project.badge !== "Open source";

              return (
                <m.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.36,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative rounded-2xl border transition-colors duration-200 ${
                    isSelected
                      ? "border-accent bg-accent-soft/40"
                      : "border-rule bg-panel hover:border-accent/40"
                  }`}
                >
                  {/* Whole card selects the project; links sit above this layer. */}
                  <button
                    type="button"
                    onClick={() => selectProject(project.slug)}
                    aria-current={isSelected ? "true" : undefined}
                    aria-label={`Preview ${project.title} in the phone stage`}
                    className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
                  />

                  <div className="relative p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3.5">
                        {project.image ? (
                          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-rule bg-white p-1.5">
                            <Image
                              src={project.image}
                              alt={`${project.title} icon`}
                              fill
                              sizes="48px"
                              className="object-contain"
                            />
                          </div>
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface text-accent-text">
                            <Smartphone className="h-5 w-5" />
                          </div>
                        )}

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                            <h3 className="text-lg font-semibold tracking-tight text-ink">
                              {project.title}
                            </h3>
                            <span
                              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${
                                isLive
                                  ? "bg-live-soft text-live"
                                  : "bg-surface text-muted"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isLive ? "bg-live" : "bg-muted"
                                }`}
                              />
                              {project.badge}
                            </span>
                          </div>

                          <p className="meta mt-1 flex flex-wrap items-center gap-x-1.5">
                            <span>{project.type}</span>
                            <span aria-hidden="true" className="text-muted/50">
                              ·
                            </span>
                            <span className="normal-case">
                              {project.platform}
                            </span>
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center gap-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.1em] transition-colors duration-200 sm:h-auto sm:w-auto sm:px-2.5 sm:py-1 ${
                          isSelected
                            ? "bg-accent text-accent-ink"
                            : "bg-surface text-ink group-hover:bg-accent-soft group-hover:text-accent-text"
                        }`}
                      >
                        <Smartphone className="h-3 w-3" />
                        <span className="hidden sm:inline">
                          {isSelected ? "Previewing" : "Preview"}
                        </span>
                      </span>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-surface px-2.5 py-1 font-mono text-[10px] text-ink"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/work/${project.slug}`}
                        className="relative z-20 -m-1 ml-auto inline-flex items-center gap-1 rounded p-1 font-mono text-[11px] uppercase tracking-[0.1em] text-accent-text underline-offset-4 transition-opacity hover:underline hover:opacity-90"
                      >
                        Case study
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </m.article>
              );
            })}

            {visibleProjects.length === 0 && (
              <div className="rounded-2xl border border-dashed border-rule p-8 text-center">
                <p className="text-sm font-medium text-ink">
                  No projects in this filter yet.
                </p>
                <button
                  type="button"
                  onClick={() => changeFilter("all")}
                  className="mt-2 text-sm text-accent-text underline underline-offset-4"
                >
                  Show all projects
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Desktop sticky preview stage */}
        <aside
          id="work-phone-stage"
          aria-label="Interactive project phone preview"
          className="hidden rounded-3xl border border-rule bg-surface p-5 lg:sticky lg:top-20 lg:block lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto"
        >
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="meta text-accent-text">Live preview</p>
              <p className="mt-0.5 truncate text-sm font-semibold text-ink">
                {selectedProject.title}
              </p>
            </div>
            <Link
              href={`/work/${selectedProject.slug}`}
              className="inline-flex shrink-0 items-center gap-1 rounded font-mono text-[10px] uppercase tracking-[0.1em] text-accent-text underline-offset-4 transition-opacity hover:underline hover:opacity-90"
            >
              Case study
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>

          <PhoneMockup
            project={selectedProject}
            showCaseLink={false}
            showOverlayNav={false}
            layoutScope="rail"
          />
        </aside>
      </div>

      {/* Mobile preview sheet */}
      <AnimatePresence>
        {previewOpen && (
          <m.div
            key="work-preview"
            ref={dialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[60] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} phone preview`}
          >
            <div
              aria-hidden="true"
              onClick={closePreview}
              className="absolute inset-0 bg-black/55"
            />

            <m.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-3 top-3 bottom-3 flex flex-col overflow-hidden rounded-3xl border border-rule bg-paper"
            >
              <div className="flex items-start justify-between gap-3 border-b border-rule px-4 py-3.5">
                <div className="min-w-0">
                  <p className="meta text-accent-text">Live preview</p>
                  <p className="mt-0.5 truncate text-base font-semibold tracking-tight text-ink">
                    {selectedProject.title}
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closePreview}
                  aria-label="Close preview"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-rule bg-panel text-ink transition-colors hover:border-accent hover:text-accent-text"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
                <PhoneMockup
                  project={selectedProject}
                  showCaseLink={false}
                  showOverlayNav={false}
                  layoutScope="sheet"
                />

                <Link
                  href={`/work/${selectedProject.slug}`}
                  className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-accent px-4 py-3 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
                >
                  Read the full case study
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
