"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Smartphone,
} from "lucide-react";
import type { ProjectItem } from "@/data/content";

interface PhoneScreenProps {
  project: ProjectItem;
  screenshots?: ProjectItem["screenshots"];
  screenIndex: number;
  direction: number;
  showCaseLink?: boolean;
  showOverlayNav?: boolean;
  onPrevScreen: () => void;
  onNextScreen: () => void;
}

const slideVariants = {
  enter: (dir: number) => ({
    x: dir >= 0 ? 40 : -40,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir >= 0 ? -40 : 40,
    opacity: 0,
  }),
};

export function isStorePosterProject(project: ProjectItem) {
  return project.slug === "ebn-el-balad" || project.slug === "flash";
}

export function PhoneScreen({
  project,
  screenshots: overrideScreenshots,
  screenIndex,
  direction,
  showCaseLink = true,
  showOverlayNav = true,
  onPrevScreen,
  onNextScreen,
}: PhoneScreenProps) {
  const screenshots = overrideScreenshots ?? project.screenshots ?? [];
  const hasShots = screenshots.length > 0;
  const activeShot = hasShots
    ? screenshots[screenIndex % screenshots.length]
    : undefined;
  const isPortrait = activeShot ? activeShot.height > activeShot.width : true;

  if (hasShots && activeShot && isPortrait) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-surface">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <m.div
            key={`${project.slug}-${activeShot.src}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            drag={screenshots.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -36) onNextScreen();
              if (info.offset.x > 36) onPrevScreen();
            }}
            className="relative h-full w-full cursor-grab active:cursor-grabbing"
          >
            <Image
              src={activeShot.src}
              alt={`${project.title} screen ${screenIndex + 1}`}
              fill
              sizes="(max-width: 640px) 280px, 310px"
              className="object-cover object-top"
            />
          </m.div>
        </AnimatePresence>

        {showOverlayNav && screenshots.length > 1 && (
          <>
            <button
              type="button"
              onClick={onPrevScreen}
              aria-label="Previous screenshot"
              className="absolute left-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNextScreen}
              aria-label="Next screenshot"
              className="absolute right-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    );
  }

  if (hasShots && activeShot && !isPortrait) {
    return (
      <div className="flex h-full flex-col justify-between bg-gradient-to-b from-panel to-surface p-4 text-ink">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-xs font-semibold tracking-tight">
              {project.title}
            </span>
            <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-accent-text">
              {project.platform}
            </span>
          </div>

          <div className="relative mt-3 overflow-hidden rounded-2xl border border-rule bg-panel">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <m.div
                key={`${project.slug}-${activeShot.src}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                drag={screenshots.length > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -36) onNextScreen();
                  if (info.offset.x > 36) onPrevScreen();
                }}
                className="relative aspect-[16/10] w-full cursor-grab active:cursor-grabbing"
              >
                <Image
                  src={activeShot.src}
                  alt={`${project.title} screen ${screenIndex + 1}`}
                  fill
                  sizes="(max-width: 640px) 250px, 270px"
                  className="object-contain p-1"
                />
              </m.div>
            </AnimatePresence>

            {showOverlayNav && screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={onPrevScreen}
                  aria-label="Previous screenshot"
                  className="absolute left-1.5 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onNextScreen}
                  aria-label="Next screenshot"
                  className="absolute right-1.5 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>

          <div className="mt-3 rounded-2xl border border-rule bg-panel p-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-accent-text">
              {project.type} · {project.scope}
            </p>
            <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-muted">
              {project.summary}
            </p>
          </div>
        </div>

        <div className="space-y-2.5 pt-2">
          <div className="flex flex-wrap gap-1">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-rule bg-panel px-2 py-0.5 font-mono text-[9px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          {showCaseLink && (
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-accent px-3 py-2 text-xs font-medium text-accent-ink transition-opacity hover:opacity-90"
            >
              Read case study
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between bg-gradient-to-b from-panel to-surface p-4 text-ink">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-accent-text">
            <span className="h-1.5 w-1.5 rounded-full bg-live" />
            {project.badge}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            {project.platform}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-3">
          {project.image ? (
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-rule bg-white p-1.5 shadow-sm">
              <Image
                src={project.image}
                alt={`${project.title} icon`}
                fill
                sizes="56px"
                className="object-contain"
              />
            </div>
          ) : (
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-text">
              <Smartphone className="h-6 w-6" />
            </div>
          )}
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold tracking-tight text-ink">
              {project.title}
            </h3>
            <p className="mt-0.5 text-[11px] text-muted">{project.type}</p>
            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-accent-text">
              {project.scope}
            </p>
          </div>
        </div>

        <p className="mt-3.5 line-clamp-3 text-xs leading-relaxed text-muted">
          {project.summary}
        </p>

        <div className="mt-4 space-y-2 rounded-2xl border border-rule bg-panel p-3">
          <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            <Layers className="h-3 w-3 text-accent-text" />
            Shipped in production
          </div>
          <ul className="space-y-1.5">
            {project.build.slice(0, 3).map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-[11px] leading-snug text-ink"
              >
                <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-live" />
                <span className="line-clamp-2">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-2.5 pt-3">
        <div className="flex flex-wrap gap-1">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-rule bg-panel px-2 py-0.5 font-mono text-[9px] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {showCaseLink && (
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-accent px-3 py-2 text-xs font-medium text-accent-ink transition-opacity hover:opacity-90"
            >
              Case study
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
          {project.links[0] && (
            <a
              href={project.links[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-1 rounded-xl border border-rule bg-panel px-3 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-accent-text ${
                showCaseLink ? "" : "w-full"
              }`}
            >
              {project.links[0].label}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
