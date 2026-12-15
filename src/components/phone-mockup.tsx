"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowUpRight,
  Battery,
  ChevronLeft,
  ChevronRight,
  Signal,
  Wifi,
} from "lucide-react";
import type { ProjectItem } from "@/data/content";
import { isStorePosterProject, PhoneScreen } from "./phone-screen";

interface PhoneMockupProps {
  project: ProjectItem;
  showCaseLink?: boolean;
  showOverlayNav?: boolean;
  layoutScope?: string;
  /** Keep the footer control bar visible even when there are no screens to page through. */
  footerMeta?: boolean;
  className?: string;
}

export function PhoneMockup({
  project,
  showCaseLink = true,
  showOverlayNav = true,
  layoutScope = "",
  footerMeta = false,
  className = "",
}: PhoneMockupProps) {
  const allShots = project.screenshots ?? [];
  const groups = Array.from(
    new Set(
      allShots
        .map((shot) => shot.group)
        .filter((group): group is string => Boolean(group)),
    ),
  );
  const hasGroups = groups.length > 1;

  const [viewState, setViewState] = useState({
    slug: project.slug,
    group: groups[0] ?? "",
    index: 0,
    direction: 1,
  });

  const activeGroup =
    viewState.slug === project.slug && groups.includes(viewState.group)
      ? viewState.group
      : (groups[0] ?? "");

  const visibleShots = hasGroups
    ? allShots.filter((shot) => shot.group === activeGroup)
    : allShots;

  const activeIndex = viewState.slug === project.slug ? viewState.index : 0;
  const activeDirection =
    viewState.slug === project.slug ? viewState.direction : 1;
  const count = visibleShots.length;
  const posterMode = isStorePosterProject(project);
  const currentShotLabel =
    count > 0 ? visibleShots[activeIndex % count]?.label : undefined;

  const switchGroup = (nextGroup: string) => {
    setViewState({
      slug: project.slug,
      group: nextGroup,
      index: 0,
      direction: 1,
    });
  };

  const stepScreen = (delta: number) => {
    if (count <= 1) return;
    setViewState({
      slug: project.slug,
      group: activeGroup,
      index: (activeIndex + delta + count) % count,
      direction: delta,
    });
  };

  const selectScreen = (nextIndex: number) => {
    setViewState({
      slug: project.slug,
      group: activeGroup,
      index: nextIndex,
      direction: nextIndex >= activeIndex ? 1 : -1,
    });
  };

  return (
    <div className={`mx-auto w-[272px] sm:w-[296px] ${className}`}>
      {hasGroups && (
        <div
          role="tablist"
          aria-label="Select app screens"
          className="mb-3.5 flex items-center gap-1 rounded-2xl border border-rule bg-panel p-1"
        >
          {groups.map((group) => {
            const active = group === activeGroup;
            const groupCount = allShots.filter((s) => s.group === group).length;
            return (
              <button
                key={group}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => switchGroup(group)}
                className={`relative flex-1 rounded-xl px-1.5 py-1.5 text-[11px] font-medium transition-colors duration-200 ${
                  active ? "text-accent-ink" : "text-muted hover:text-ink"
                }`}
              >
                {active && (
                  <m.span
                    layoutId={`phone-group-${project.slug}-${layoutScope}`}
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-xl bg-accent"
                  />
                )}
                <span className="relative z-10 inline-flex items-baseline justify-center gap-1 whitespace-nowrap">
                  <span>{group}</span>
                  <span className="font-mono text-[9px] tabular-nums opacity-70">
                    {groupCount}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {posterMode ? (
        <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[28px] border border-rule bg-surface shadow-[0_24px_60px_-22px_rgba(15,23,42,0.28)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={`${project.slug}-${activeGroup}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              <PhoneScreen
                project={project}
                screenshots={visibleShots}
                screenIndex={activeIndex}
                direction={activeDirection}
                showCaseLink={showCaseLink}
                showOverlayNav={showOverlayNav}
                onPrevScreen={() => stepScreen(-1)}
                onNextScreen={() => stepScreen(1)}
              />
            </m.div>
          </AnimatePresence>
        </div>
      ) : (
        <div className="relative rounded-[44px] border-[6px] border-[#1f2026] bg-[#141418] p-2 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.32)] dark:border-[#2e2e38] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]">
          <span
            aria-hidden="true"
            className="absolute -left-[9px] top-24 h-8 w-[3px] rounded-l bg-[#2d2e36]"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[9px] top-36 h-12 w-[3px] rounded-l bg-[#2d2e36]"
          />
          <span
            aria-hidden="true"
            className="absolute -right-[9px] top-28 h-14 w-[3px] rounded-r bg-[#2d2e36]"
          />

          <div className="relative flex h-[500px] flex-col overflow-hidden rounded-[36px] border border-white/10 bg-panel sm:h-[536px]">
            <div className="relative z-20 flex h-8 shrink-0 items-center justify-between bg-[#101116] px-5 text-white">
              <span className="font-mono text-[10px] font-medium tabular-nums">
                9:41
              </span>
              <span
                aria-hidden="true"
                className="flex h-3.5 w-16 items-center justify-end rounded-full bg-black px-1.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#1a2744] ring-1 ring-white/15" />
              </span>
              <span className="flex items-center gap-1 text-white/85">
                <Signal className="h-2.5 w-2.5" />
                <Wifi className="h-2.5 w-2.5" />
                <Battery className="h-3 w-3" />
              </span>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={`${project.slug}-${activeGroup}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full"
                >
                  <PhoneScreen
                    project={project}
                    screenshots={visibleShots}
                    screenIndex={activeIndex}
                    direction={activeDirection}
                    showCaseLink={showCaseLink}
                    showOverlayNav={showOverlayNav}
                    onPrevScreen={() => stepScreen(-1)}
                    onNextScreen={() => stepScreen(1)}
                  />
                </m.div>
              </AnimatePresence>
            </div>

            <div className="flex h-4 shrink-0 items-center justify-center bg-[#101116]">
              <span className="h-1 w-20 rounded-full bg-white/30" />
            </div>
          </div>
        </div>
      )}

      {(count > 1 || showCaseLink || footerMeta) && (
        <div className="mt-3.5 flex items-center justify-between gap-2 rounded-2xl border border-rule bg-panel px-3 py-2">
          {count > 1 ? (
            <>
              <button
                type="button"
                onClick={() => stepScreen(-1)}
                aria-label="Previous screen"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-colors hover:bg-accent hover:text-accent-ink"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>

              <div className="flex min-w-0 flex-1 flex-col items-center gap-1">
                {currentShotLabel && (
                  <span className="max-w-full truncate font-mono text-[9px] uppercase tracking-[0.08em] text-accent-text">
                    {currentShotLabel}
                  </span>
                )}
                <div className="flex items-center gap-1.5">
                  {count <= 5 ? (
                    visibleShots.map((shot, idx) => {
                      const active = idx === activeIndex % count;
                      return (
                        <button
                          key={shot.src}
                          type="button"
                          aria-label={`View screen ${idx + 1} of ${count}`}
                          aria-current={active ? "true" : undefined}
                          onClick={() => selectScreen(idx)}
                          className="group/dot flex h-6 w-6 items-center justify-center"
                        >
                          <span
                            className={`block h-1.5 rounded-full transition-all duration-200 ${
                              active
                                ? "w-4 bg-accent"
                                : "w-1.5 bg-rule group-hover/dot:bg-muted"
                            }`}
                          />
                        </button>
                      );
                    })
                  ) : (
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-rule">
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-200"
                        style={{
                          width: `${(((activeIndex % count) + 1) / count) * 100}%`,
                        }}
                      />
                    </div>
                  )}
                  <span className="ml-1 font-mono text-[10px] tabular-nums text-muted">
                    {(activeIndex % count) + 1}/{count}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => stepScreen(1)}
                aria-label="Next screen"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-colors hover:bg-accent hover:text-accent-ink"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <>
              <span className="meta pl-1">{project.type}</span>
              {footerMeta && (
                <span className="meta pr-1">{project.platform}</span>
              )}
            </>
          )}

          {showCaseLink && count > 1 && (
            <Link
              href={`/work/${project.slug}`}
              aria-label={`Open ${project.title} case study`}
              className="ml-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-rule text-ink transition-colors hover:border-accent hover:text-accent-text"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
