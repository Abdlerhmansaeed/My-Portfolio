"use client";

import Link from "next/link";
import { m } from "motion/react";
import {
  ArrowDown,
  FileText,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { hero, site } from "@/data/content";
import { HeroShowcase } from "./hero-showcase";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="home"
      className="section-dark relative scroll-mt-24 overflow-clip"
    >
      {/* Ambient background: faint editorial grid and a calm blue wash. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:68px_68px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
        <div className="animate-ambient absolute -right-32 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(71,120,245,0.3),transparent_66%)]" />
        <div className="animate-ambient absolute -bottom-40 -left-24 h-[420px] w-[420px] rounded-full [animation-delay:-8s] bg-[radial-gradient(circle,rgba(71,120,245,0.12),transparent_66%)]" />

        {/* Curved bottom edge: a soft sweep that rises behind the devices. */}
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[72px] w-full sm:h-[120px] lg:h-[190px]"
        >
          <path
            d="M0 220 V150 C 420 214, 880 150, 1440 22 V220 Z"
            fill="rgba(127,162,255,0.07)"
          />
          <path
            d="M0 150 C 420 214, 880 150, 1440 22"
            fill="none"
            stroke="rgba(160,186,255,0.35)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0 220 V184 C 460 236, 940 176, 1440 70 V220 Z"
            fill="var(--page-paper)"
          />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] gap-12 px-5 pb-24 pt-[104px] sm:px-8 sm:pb-28 sm:pt-[120px] lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:items-center lg:gap-10 lg:pb-32 lg:pt-[128px]">
        {/* Copy */}
        <m.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c7d2fe]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#7fa2ff]"
            />
            {hero.label}
          </span>

          <h1 className="mt-6 max-w-[14ch] text-balance text-[2.7rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.35rem]">
            Building Mobile Experiences{" "}
            <span className="text-[#7fa2ff]">That Matter.</span>
          </h1>

          <p className="mt-6 max-w-[56ch] text-[0.975rem] leading-[1.75] text-[#b6bfd6] sm:text-lg">
            {hero.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_32px_-14px_rgba(71,120,245,0.95)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-strong active:translate-y-0"
            >
              Explore My Projects
              <ArrowDown
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </Link>

            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/30 hover:bg-white/10"
            >
              <FileText aria-hidden="true" className="h-4 w-4" />
              View Resume
            </a>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13px] text-[#aeb7cf]">
              <span className="inline-flex items-center gap-2">
                <MapPin
                  aria-hidden="true"
                  className="h-4 w-4 text-[#7fa2ff]"
                />
                Cairo, Egypt · Remote worldwide
              </span>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-white"
              >
                <Mail aria-hidden="true" className="h-4 w-4 text-[#7fa2ff]" />
                {site.email}
              </a>
              <a
                href={`tel:${site.phone}`}
                className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-white"
              >
                <Phone aria-hidden="true" className="h-4 w-4 text-[#7fa2ff]" />
                {site.phone}
              </a>
            </div>

            <p className="mt-3.5 inline-flex items-center gap-2 text-xs text-[#8f99b5]">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse rounded-full bg-[#4ade9b] opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-[#4ade9b]" />
              </span>
              {site.availability}
            </p>
          </div>
        </m.div>

        <HeroShowcase />
      </div>
    </section>
  );
}
