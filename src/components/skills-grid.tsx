"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Smartphone,
  Code2,
  Cpu,
  Layers,
  ShieldCheck,
  Workflow,
  Flame,
  Cloud,
  Database,
  GitBranch,
  TestTube,
  PackageCheck,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SkillItem {
  name: string;
  tag: string;
  tagColor: string;
  note: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  bgColor: string;
}

interface SkillCategory {
  title: string;
  categoryBadge: string;
  icon: React.ComponentType<{ className?: string }>;
  items: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages & Mobile Core",
    categoryBadge: "Primary Stack",
    icon: Smartphone,
    items: [
      {
        name: "Flutter",
        tag: "Primary Framework",
        tagColor: "border-blue-500/30 bg-blue-500/10 text-blue-300",
        note: "Cross-platform iOS & Android, high-performance custom renderers & 60 FPS animations.",
        icon: Smartphone,
        iconColor: "text-blue-400",
        bgColor: "bg-blue-500/10",
      },
      {
        name: "Dart",
        tag: "Core Language",
        tagColor: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
        note: "Sound null safety, async streams, isolate concurrency, and OOP design patterns.",
        icon: Code2,
        iconColor: "text-cyan-400",
        bgColor: "bg-cyan-500/10",
      },
      {
        name: "Kotlin & Jetpack Compose",
        tag: "Native Android",
        tagColor: "border-purple-500/30 bg-purple-500/10 text-purple-300",
        note: "Platform channels, background geolocation services, and native SDK integration.",
        icon: Cpu,
        iconColor: "text-purple-400",
        bgColor: "bg-purple-500/10",
      },
    ],
  },
  {
    title: "Architecture & State Management",
    categoryBadge: "Engineering Core",
    icon: Layers,
    items: [
      {
        name: "BLoC & Cubit",
        tag: "Production Standard",
        tagColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
        note: "Predictable event-driven state machine, reactive streams, and clear UI separation.",
        icon: Layers,
        iconColor: "text-emerald-400",
        bgColor: "bg-emerald-500/10",
      },
      {
        name: "Clean Architecture (MVI/DDD)",
        tag: "Scalable Architecture",
        tagColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
        note: "Domain / Data / Presentation layer isolation with GetIt / Injectable DI.",
        icon: ShieldCheck,
        iconColor: "text-emerald-400",
        bgColor: "bg-emerald-500/10",
      },
      {
        name: "Riverpod & Provider",
        tag: "Alternative State",
        tagColor: "border-teal-500/30 bg-teal-500/10 text-teal-300",
        note: "Compile-safe dependency injection and lightweight scoped state management.",
        icon: Workflow,
        iconColor: "text-teal-400",
        bgColor: "bg-teal-500/10",
      },
    ],
  },
  {
    title: "Cloud, APIs & Storage",
    categoryBadge: "Backend & Offline",
    icon: Database,
    items: [
      {
        name: "Firebase Ecosystem",
        tag: "Cloud Suite",
        tagColor: "border-amber-500/30 bg-amber-500/10 text-amber-300",
        note: "Firestore, Realtime DB, Auth, Cloud Functions, and Firebase Cloud Messaging (FCM).",
        icon: Flame,
        iconColor: "text-amber-400",
        bgColor: "bg-amber-500/10",
      },
      {
        name: "RESTful APIs & Retrofit",
        tag: "Networking",
        tagColor: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
        note: "Dio interceptors, automatic token refresh, caching policies, and error handling.",
        icon: Cloud,
        iconColor: "text-indigo-400",
        bgColor: "bg-indigo-500/10",
      },
      {
        name: "Hive, SQLite & Local Caching",
        tag: "Offline-First",
        tagColor: "border-yellow-500/30 bg-yellow-500/10 text-yellow-300",
        note: "Sub-millisecond key-value storage, relational SQLite queries, and data sync.",
        icon: Database,
        iconColor: "text-yellow-400",
        bgColor: "bg-yellow-500/10",
      },
    ],
  },
  {
    title: "DevOps, Testing & Delivery",
    categoryBadge: "Quality Assurance",
    icon: PackageCheck,
    items: [
      {
        name: "Git, Flavors & CI/CD",
        tag: "Automation",
        tagColor: "border-orange-500/30 bg-orange-500/10 text-orange-300",
        note: "Multi-flavor configs (Dev/Staging/Prod), automated GitHub Actions build pipelines.",
        icon: GitBranch,
        iconColor: "text-orange-400",
        bgColor: "bg-orange-500/10",
      },
      {
        name: "Unit & Widget Testing",
        tag: "Quality Control",
        tagColor: "border-rose-500/30 bg-rose-500/10 text-rose-300",
        note: "Test-Driven Development (TDD), mockito, and comprehensive bloc_test suites.",
        icon: TestTube,
        iconColor: "text-rose-400",
        bgColor: "bg-rose-500/10",
      },
      {
        name: "Production App Deployment",
        tag: "Store Releases",
        tagColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
        note: "Google Play Console & App Store deployment, staged rollouts, and crash monitoring.",
        icon: PackageCheck,
        iconColor: "text-emerald-400",
        bgColor: "bg-emerald-500/10",
      },
    ],
  },
];

export function SkillsGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {skillCategories.map((category, catIdx) => {
        const CategoryIcon = category.icon;
        return (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: catIdx * 0.08 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/70 p-5 sm:p-8 shadow-xl backdrop-blur-xl transition duration-500 hover:border-white/25 hover:shadow-2xl"
          >
            {/* Ambient Background Glow on Hover (Disabled on mobile) */}
            <div className="hidden md:block absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/[0.03] blur-2xl transition duration-500 group-hover:bg-white/[0.06]" />

            <div>
              {/* Category Header */}
              <div className="mb-5 sm:mb-6 flex items-center justify-between border-b border-white/10 pb-3.5 sm:pb-4">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white shadow-inner">
                    <CategoryIcon className="h-4 w-4 sm:h-5 sm:w-5 text-neutral-200" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white">{category.title}</h3>
                  </div>
                </div>

                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-medium text-neutral-400">
                  {category.categoryBadge}
                </span>
              </div>

              {/* Skills Item List */}
              <div className="space-y-3 sm:space-y-4">
                {category.items.map((skill) => {
                  const ItemIcon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="group/item rounded-2xl border border-white/5 bg-white/[0.02] p-3 sm:p-4 transition duration-300 hover:border-white/20 hover:bg-white/[0.06]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 sm:gap-2.5">
                          <div
                            className={cn(
                              "flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 shadow-sm",
                              skill.bgColor
                            )}
                          >
                            <ItemIcon className={cn("h-3.5 w-3.5 sm:h-4 sm:w-4", skill.iconColor)} />
                          </div>
                          <span className="text-xs sm:text-sm font-semibold text-white">
                            {skill.name}
                          </span>
                        </div>

                        <span
                          className={cn(
                            "rounded-full border px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-semibold tracking-wide uppercase",
                            skill.tagColor
                          )}
                        >
                          {skill.tag}
                        </span>
                      </div>

                      <p className="mt-2 sm:mt-2.5 text-[11px] sm:text-xs leading-relaxed text-neutral-400 group-hover/item:text-neutral-300 transition-colors">
                        {skill.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
