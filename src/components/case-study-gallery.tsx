"use client";

import { useState } from "react";
import Image from "next/image";
import { m } from "motion/react";
import { ArrowUpRight, Smartphone } from "lucide-react";
import type { ProjectItem } from "@/data/content";
import type { AppShot } from "@/data/images";

interface CaseStudyGalleryProps {
  project: ProjectItem;
}

function findGroupLinks(project: ProjectItem, groupName: string) {
  const lower = groupName.toLowerCase();
  if (lower.includes("customer")) {
    return project.links.filter((l) =>
      l.label.toLowerCase().includes("customer"),
    );
  }
  if (lower.includes("partner") || lower.includes("restaurant")) {
    return project.links.filter(
      (l) =>
        l.label.toLowerCase().includes("restaurant") ||
        l.label.toLowerCase().includes("partner"),
    );
  }
  return [];
}

export function CaseStudyGallery({ project }: CaseStudyGalleryProps) {
  const screenshots = project.screenshots ?? [];
  const groups = Array.from(
    new Set(
      screenshots
        .map((shot) => shot.group)
        .filter((group): group is string => Boolean(group)),
    ),
  );
  const hasGroups = groups.length > 1;
  const [selectedGroup, setSelectedGroup] = useState<string>("all");

  if (screenshots.length === 0) return null;

  const groupedSections: { name: string; shots: AppShot[] }[] = hasGroups
    ? groups
        .filter((g) => selectedGroup === "all" || g === selectedGroup)
        .map((g) => ({
          name: g,
          shots: screenshots.filter((s) => s.group === g),
        }))
    : [{ name: "Screens", shots: screenshots }];

  const portraitGrid = screenshots[0].height > screenshots[0].width;

  return (
    <section className="mt-16">
      <div className="flex flex-col gap-4 border-b border-rule pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="meta font-semibold text-accent-text">
            Visual evidence
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-3xl">
            Screen archive
          </h2>
        </div>

        {hasGroups ? (
          <div
            role="tablist"
            aria-label="Filter screenshots by app"
            className="inline-flex w-fit flex-wrap gap-1 rounded-2xl border border-rule bg-panel p-1"
          >
            {["all", ...groups].map((tab) => {
              const active = selectedGroup === tab;
              const tabCount =
                tab === "all"
                  ? screenshots.length
                  : screenshots.filter((s) => s.group === tab).length;
              const label =
                tab === "all"
                  ? `All Apps (${tabCount})`
                  : `${tab} (${tabCount})`;
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(tab)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    active ? "text-accent-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId={`gallery-tab-${project.slug}`}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-accent"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <span className="meta">{screenshots.length} screens</span>
        )}
      </div>

      <div className="mt-8 space-y-12">
        {groupedSections.map((section) => {
          const storeLinks = hasGroups
            ? findGroupLinks(project, section.name)
            : [];
          return (
            <div key={section.name}>
              {hasGroups && (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rule bg-surface px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
                      <Smartphone className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-ink">
                        {section.name}
                      </h3>
                      <p className="meta">{section.shots.length} screens</p>
                    </div>
                  </div>

                  {storeLinks.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {storeLinks.map((storeLink) => (
                        <a
                          key={storeLink.label}
                          href={storeLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-panel px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-accent-text hover:text-accent-text"
                        >
                          {storeLink.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div
                className={
                  portraitGrid
                    ? "grid grid-cols-2 items-start gap-4 sm:grid-cols-3 lg:grid-cols-4"
                    : "grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3"
                }
              >
                {section.shots.map((shot, screenIndex) => (
                  <a
                    key={shot.src}
                    href={shot.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col overflow-hidden rounded-2xl border border-rule bg-panel transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_22px_44px_-32px_rgba(23,27,45,0.45)]"
                  >
                    <Image
                      src={shot.src}
                      alt={
                        shot.label
                          ? `${section.name} — ${shot.label}`
                          : `${project.title} screen ${screenIndex + 1}`
                      }
                      width={shot.width}
                      height={shot.height}
                      sizes="(max-width: 640px) 46vw, 25vw"
                      className="h-auto w-full transition-opacity duration-200 group-hover:opacity-95"
                    />
                    {shot.label && (
                      <div className="flex items-center justify-between gap-2 border-t border-rule px-3.5 py-2.5">
                        <span className="truncate text-xs font-medium text-ink group-hover:text-accent-text">
                          {shot.label}
                        </span>
                        <span className="font-mono text-[10px] text-muted">
                          {String(screenIndex + 1).padStart(2, "0")}
                        </span>
                      </div>
                    )}
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
