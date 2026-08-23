"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Smartphone,
  MapPin,
  Clock,
  ArrowUpRight,
  Code2,
  CheckCircle2,
  Rocket,
  Layers,
} from "lucide-react";
import { contactInfo, stats } from "@/data/content";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Clean Architecture & SOLID",
    description: "Strict layer separation (Domain, Data, Presentation) with zero coupling.",
  },
  {
    icon: Zap,
    title: "60 FPS Fluid Motion",
    description: "Zero-jank UI, custom painters, and memory-optimized rendering pipelines.",
  },
  {
    icon: Layers,
    title: "Production State & Sync",
    description: "Cubit/BLoC patterns with offline-first Hive storage and Firebase live streams.",
  },
];

export function AboutBento() {
  const [cairoTime, setCairoTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const timeStr = new Intl.DateTimeFormat("en-US", {
        timeZone: "Africa/Cairo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      setCairoTime(timeStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-12">
      {/* Bento 1: Core Story & Craft (Span 7) */}
      <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/60 p-5 sm:p-8 shadow-xl backdrop-blur-xl transition duration-500 hover:border-white/20 md:col-span-3 lg:col-span-7">
        <div className="hidden md:block absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/[0.03] blur-3xl" />
        
        <div className="space-y-4 sm:space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-neutral-300">
            <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
            <span>The Flutter Craft</span>
          </div>

          <h3 className="text-xl font-semibold leading-snug text-white sm:text-3xl">
            Engineering scalable mobile apps with precision and clean architecture.
          </h3>

          <p className="text-xs leading-relaxed text-neutral-300 sm:text-base">
            I specialize in building cross-platform iOS & Android products using <span className="font-semibold text-white">Flutter, Dart, and Clean Architecture</span>. With 2.5+ years of production experience, I turn complex business requirements into high-performance, maintainable mobile applications.
          </p>

          <p className="text-xs leading-relaxed text-neutral-400 sm:text-sm">
            My philosophy centers on robust state management (Cubit / BLoC), strict repository patterns, automated unit testing, and CI/CD pipelines to ensure predictable, bug-free releases.
          </p>
        </div>

        {/* Feature Badges */}
        <div className="mt-5 flex flex-wrap gap-1.5 sm:gap-2 border-t border-white/10 pt-4 sm:pt-5 text-xs text-neutral-300">
          {["Clean Arch", "BLoC/Cubit", "Firebase", "Offline Hive", "CI/CD Staged Releases"].map((pill) => (
            <span
              key={pill}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] sm:text-xs font-medium text-neutral-300"
            >
              <CheckCircle2 className="h-3 w-3 text-emerald-400" />
              <span>{pill}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Bento 2: Cairo Realtime Status & Availability (Span 5) */}
      <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/60 p-5 sm:p-8 shadow-xl backdrop-blur-xl transition duration-500 hover:border-white/20 md:col-span-3 lg:col-span-5">
        <div className="space-y-4 sm:space-y-6">
          {/* Status Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                Current Status
              </span>
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] sm:text-xs font-mono text-neutral-300">
              <Clock className="h-3.5 w-3.5 text-neutral-400" />
              <span>{cairoTime || "Cairo, GMT+2"}</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg sm:text-xl font-semibold text-white">
              Open to Flutter Roles & Freelance Projects
            </h4>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-400">
              Based in Cairo, Egypt. Available for global remote contracts, architectural audits, and full MVP builds.
            </p>
          </div>

          {/* Location Badge */}
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-3.5 text-xs text-neutral-300">
            <MapPin className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Cairo, Egypt • Remote Worldwide</span>
          </div>
        </div>

        {/* CTA link */}
        <div className="mt-5 pt-4 sm:pt-5 border-t border-white/10">
          <Link
            href="#contact"
            className="btn-white-solid inline-flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-xs font-semibold shadow-lg transition hover:scale-[1.02]"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Bento 3: Glowing Stats Row (Span 12) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:col-span-3 lg:col-span-12 sm:grid-cols-4">
        {stats.map((item, idx) => (
          <div
            key={item.label}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/60 p-4 sm:p-6 shadow-xl backdrop-blur-xl transition duration-300 hover:border-white/30 hover:scale-[1.02]"
          >
            <div className="text-2xl sm:text-4xl font-bold tracking-tight text-white group-hover:text-emerald-300 transition duration-300">
              {item.value}
            </div>
            <div className="mt-1.5 text-[10px] sm:text-xs font-medium uppercase tracking-[0.18em] text-neutral-400">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      {/* Bento 4: Engineering Pillars (Span 12) */}
      <div className="grid gap-3 sm:gap-4 md:col-span-3 lg:col-span-12 sm:grid-cols-3">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="rounded-3xl border border-white/10 bg-neutral-950/60 p-4 sm:p-6 shadow-xl backdrop-blur-xl transition duration-300 hover:border-white/20"
            >
              <div className="mb-3 sm:mb-4 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-white shadow-inner">
                <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-neutral-200" />
              </div>
              <h4 className="text-sm sm:text-base font-semibold text-white">{pillar.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                {pillar.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
