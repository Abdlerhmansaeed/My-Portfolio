"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { experiences, type ExperienceItem } from "@/data/content";

export function ExperienceTimeline() {
  return (
    <div className="relative space-y-6 sm:space-y-8 pl-2 sm:pl-8">
      {/* Vertical Glowing Timeline Line */}
      <div className="absolute left-2 sm:left-8 top-3 bottom-3 w-px bg-gradient-to-b from-emerald-400 via-neutral-600 to-transparent" />

      {experiences.map((item, idx) => {
        const isCurrent = item.badge === "Current Role";
        const isEducation = item.type === "education";

        return (
          <motion.div
            key={`${item.company}-${item.role}`}
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="group relative pl-5 sm:pl-10"
          >
            {/* Timeline Node Icon Indicator */}
            <div className="absolute -left-[12px] sm:-left-[14px] top-6 z-10 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full border border-white/20 bg-neutral-950 shadow-xl transition group-hover:scale-110">
              {isCurrent ? (
                <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-500" />
                </span>
              ) : isEducation ? (
                <GraduationCap className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-purple-400" />
              ) : (
                <Briefcase className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-blue-400" />
              )}
            </div>

            {/* Experience Card */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/70 p-5 sm:p-8 shadow-xl backdrop-blur-xl transition duration-500 hover:border-white/25 hover:shadow-2xl">
              {/* Ambient Hover Glow (Disabled on mobile) */}
              <div className="hidden md:block absolute -right-16 -top-16 h-36 w-36 rounded-full bg-white/[0.02] blur-2xl transition duration-500 group-hover:bg-white/[0.05]" />

              {/* Card Header: Role & Period */}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-3 sm:pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white">{item.role}</h3>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md",
                        item.badgeColor
                      )}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-neutral-300 mt-1">
                    {item.company}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-mono text-neutral-400 self-start sm:self-auto">
                  <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-neutral-400" />
                  <span>{item.period}</span>
                </div>
              </div>

              {/* Summary */}
              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-neutral-300">
                {item.summary}
              </p>

              {/* Impact Highlights */}
              <div className="mt-4 space-y-2 pt-3 border-t border-white/10">
                {item.highlights.map((highlight, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-xs text-neutral-400">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Chips */}
              <div className="mt-5 flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-neutral-300 transition hover:border-white/20 hover:bg-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
