"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Smartphone,
  Layers,
  Sparkles,
  Github,
  Play,
  Eye,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/data/content";

interface ProjectCardProps {
  project: ProjectItem;
  idx: number;
  onSelectProject: (project: ProjectItem) => void;
}

const badgeStyles: Record<string, string> = {
  "Production Release": "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  "Google Play": "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  "Open Source": "border-blue-500/30 bg-blue-500/10 text-blue-300",
};

export function ProjectCard({
  project,
  idx,
  onSelectProject,
}: ProjectCardProps) {
  const hasScreenshots = project.screenshots && project.screenshots.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/70 shadow-xl backdrop-blur-xl transition duration-500 hover:border-white/25 hover:shadow-2xl"
    >
      {/* Top Banner / Mockup Image */}
      <div
        onClick={() => onSelectProject(project)}
        className="relative h-44 sm:h-48 w-full cursor-pointer overflow-hidden border-b border-white/10 bg-neutral-900/90 flex items-center justify-center"
      >
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.06),transparent_50%)] transition duration-500 group-hover:scale-110" />

        {project.image ? (
          <div className="relative h-28 w-28 sm:h-36 sm:w-36 transition duration-500 group-hover:scale-105">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 120px, 150px"
              className="object-contain drop-shadow-xl"
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 text-neutral-400">
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-inner">
              <Smartphone className="h-6 w-6 sm:h-7 sm:w-7 text-neutral-300" />
            </div>
            <span className="text-[11px] sm:text-xs font-mono text-neutral-400">Flutter Mobile Suite</span>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 sm:top-3.5 sm:left-3.5 sm:right-3.5 flex items-center justify-between gap-2 z-10">
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide backdrop-blur-md",
              badgeStyles[project.badge] || "border-white/20 bg-white/10 text-white"
            )}
          >
            {project.badge}
          </span>

          {hasScreenshots && (
            <span className="rounded-full border border-white/20 bg-black/60 px-2.5 py-0.5 text-[10px] font-medium text-neutral-300 backdrop-blur-md flex items-center gap-1">
              <span>🖼️ {project.screenshots?.length} Screens</span>
            </span>
          )}
        </div>

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition duration-300 group-hover:opacity-100 backdrop-blur-xs">
          <span className="flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md transition group-hover:scale-105">
            <Eye className="h-3.5 w-3.5" />
            <span>Details & Gallery</span>
          </span>
        </div>
      </div>

      {/* Middle Content Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-7 space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-neutral-400">
            <span className="uppercase tracking-[0.18em] text-emerald-400">
              {project.domain}
            </span>
            <button
              onClick={() => onSelectProject(project)}
              className="text-neutral-400 hover:text-white transition flex items-center gap-1"
            >
              <span>Explore</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <h3
            onClick={() => onSelectProject(project)}
            className="text-lg sm:text-xl font-bold text-white cursor-pointer hover:text-neutral-200 transition"
          >
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm leading-relaxed text-neutral-400 line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-neutral-300"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-[10px] text-neutral-400">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Bottom Actions Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            {project.links && project.links.length > 0 ? (
              project.links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/15"
                >
                  <span>{l.label}</span>
                  <ArrowUpRight className="h-3 w-3 text-neutral-400" />
                </Link>
              ))
            ) : project.link && project.link !== "#" ? (
              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/15"
              >
                <span>{project.badge === "Open Source" ? "GitHub" : "Visit Project"}</span>
                <ArrowUpRight className="h-3 w-3 text-neutral-400" />
              </Link>
            ) : (
              <span className="text-xs text-neutral-400 font-medium">Enterprise Project</span>
            )}
          </div>

          <button
            onClick={() => onSelectProject(project)}
            className="text-xs font-semibold text-white hover:text-neutral-300 transition underline underline-offset-4"
          >
            Details ↗
          </button>
        </div>
      </div>
    </motion.div>
  );
}
