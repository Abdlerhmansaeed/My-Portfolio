"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { getProject } from "@/data/content";
import { AppImages } from "@/data/images";
import { DeviceFrame } from "./device-frame";

const ease = [0.22, 1, 0.36, 1] as const;

/** How long each screen stays on the front phone before advancing (ms). */
const SCREEN_MS = 2600;

interface Screen {
  src: string;
  label: string;
}

interface Slide {
  slug: string;
  short: string;
  logo: string;
  logoClass: string;
  screens: Screen[];
  /**
   * Screens cropped from store posters are shorter than the device screen.
   * They sit at the top and a branded store panel fills the rest.
   */
  brandPanel?: { from: string; to: string; stores: string };
  /** Designed store posters: shown as a 9:16 card, not inside a phone. */
  poster?: boolean;
}

function PosterFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative aspect-[9/16] ${className} overflow-hidden rounded-[1.6rem] bg-[#0d1b4d] shadow-[0_30px_60px_-25px_rgba(9,12,26,0.75)] ring-1 ring-white/15`}>
      {children}
    </div>
  );
}

const slides: Slide[] = [
  {
    slug: "flash",
    short: "Flash",
    logo: AppImages.flashLogo,
    logoClass: "object-cover",
    poster: true,
    screens: AppImages.flashScreenshots.map((shot) => ({
      src: shot.src,
      label: shot.label ?? "",
    })),
  },
  {
    slug: "ebn-el-balad",
    short: "Ebn El Balad",
    logo: AppImages.ebnElbaladLogo,
    logoClass: "bg-white object-contain p-0.5",
    screens: [
      { src: "/assets/images/showcase/ebn-el-balad-screen-home.webp", label: "Home & categories" },
      { src: "/assets/images/showcase/ebn-el-balad-screen-stores.webp", label: "Nearby stores" },
      { src: "/assets/images/showcase/ebn-el-balad-screen-orders.webp", label: "My orders" },
    ],
    brandPanel: {
      from: "#ff7a1a",
      to: "#e85d04",
      stores: "Google Play · App Store",
    },
  },
  {
    slug: "super-fitness",
    short: "Super Fitness",
    logo: AppImages.superFitnessLogo,
    logoClass: "bg-white object-contain p-0.5",
    screens: [
      { src: "/assets/images/fitness/app-tour-home.webp", label: "Home dashboard" },
      { src: "/assets/images/fitness/app-tour-gym.webp", label: "Gym categories" },
      { src: "/assets/images/fitness/app-tour-ai-coach.webp", label: "AI coach" },
    ],
  },
  {
    slug: "flowery-ecom",
    short: "Flowery",
    logo: AppImages.floweryLogo,
    logoClass: "bg-white object-contain p-0.5",
    screens: [
      { src: "/assets/images/flowery/ecom-home.webp", label: "Home" },
      { src: "/assets/images/flowery/ecom-product-details.webp", label: "Product details" },
      { src: "/assets/images/flowery/ecom-track-order.webp", label: "Track order" },
    ],
  },
];

type Slot = "center" | "left" | "right" | "back";

const slotStyle: Record<
  Slot,
  { x: string; scale: number; rotate: number; opacity: number; zIndex: number }
> = {
  center: { x: "0%", scale: 1, rotate: 0, opacity: 1, zIndex: 30 },
  left: { x: "-66%", scale: 0.78, rotate: -7, opacity: 1, zIndex: 20 },
  right: { x: "66%", scale: 0.78, rotate: 7, opacity: 1, zIndex: 20 },
  back: { x: "0%", scale: 0.62, rotate: 0, opacity: 0, zIndex: 10 },
};

function slotFor(index: number, active: number, total: number): Slot {
  const offset = (index - active + total) % total;
  if (offset === 0) return "center";
  if (offset === 1) return "right";
  if (offset === total - 1) return "left";
  return "back";
}

export function HeroShowcase() {
  const reduceMotion = useReducedMotion();
  const [state, setState] = useState({ active: 0, screen: 0 });
  const [paused, setPaused] = useState(false);

  const total = slides.length;
  const slide = slides[state.active];
  const project = getProject(slide.slug);
  const segments = Math.max(slide.screens.length, 1);
  const autoplay = !reduceMotion;

  const goTo = (index: number) =>
    setState({ active: (index + total) % total, screen: 0 });

  const advance = () =>
    setState((prev) => {
      const len = Math.max(slides[prev.active].screens.length, 1);
      if (prev.screen + 1 < len) return { ...prev, screen: prev.screen + 1 };
      return { active: (prev.active + 1) % total, screen: 0 };
    });

  const currentLabel =
    slide.screens[state.screen]?.label ?? "";

  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.12, ease }}
      className="relative mx-auto w-full max-w-[560px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Calm halo behind the front device */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[2%] h-[64%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(71,120,245,0.36),rgba(71,120,245,0)_68%)]"
      />

      {/* Device stage */}
      <div
        className="relative h-[330px] sm:h-[460px] lg:h-[468px]"
        role="group"
        aria-roledescription="carousel"
        aria-label="Featured apps"
      >
        {slides.map((item, index) => {
          const slot = slotFor(index, state.active, total);
          const isCenter = slot === "center";
          const itemProject = getProject(item.slug);
          const shot = isCenter
            ? item.screens[state.screen]
            : item.screens[0];
          const Frame = item.poster ? PosterFrame : DeviceFrame;

          return (
            <div
              key={item.slug}
              className="pointer-events-none absolute inset-x-0 top-0 flex justify-center"
            >
              <m.div
                initial={false}
                animate={slotStyle[slot]}
                transition={{ type: "spring", stiffness: 220, damping: 30 }}
                style={{ transformOrigin: "50% 60%" }}
                className={`${
                  item.poster ? "w-[52%] max-w-[250px]" : "w-[44%] max-w-[208px]"
                } ${
                  slot === "back" ? "" : "pointer-events-auto"
                }`}
                aria-hidden={slot === "back" ? true : undefined}
              >
                <button
                  type="button"
                  tabIndex={isCenter || slot === "back" ? -1 : 0}
                  onClick={() => !isCenter && goTo(index)}
                  aria-label={
                    isCenter ? undefined : `Show ${itemProject?.title ?? item.short}`
                  }
                  className={`group block w-full text-left ${
                    isCenter ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  <Frame className="w-full">
                    {/*
                      The front device keeps all of its screens mounted and
                      cross-fades between them, so each image downloads once
                      and is ready before it is shown (no blank frames on slow
                      mobile networks). Side devices load only their first screen.
                    */}
                    {(isCenter ? item.screens : item.screens.slice(0, 1)).map(
                      (screen, i) => {
                        const visible = screen.src === shot?.src;
                        return (
                          <div
                            key={screen.src}
                            aria-hidden={visible ? undefined : true}
                            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                              visible ? "opacity-100" : "opacity-0"
                            } ${item.brandPanel ? "bg-[#fdf3ea]" : ""}`}
                          >
                            <div
                              className={`relative w-full ${
                                item.brandPanel ? "" : "h-full"
                              }`}
                              style={
                                item.brandPanel
                                  ? { aspectRatio: "558 / 954" }
                                  : undefined
                              }
                            >
                              <Image
                                src={screen.src}
                                alt={
                                  isCenter && visible
                                    ? `${itemProject?.title}: ${screen.label}`
                                    : ""
                                }
                                fill
                                priority={index === 0 && i === 0}
                                sizes={
                                  item.poster
                                    ? "(max-width: 640px) 52vw, 250px"
                                    : "(max-width: 640px) 44vw, 208px"
                                }
                                className="object-cover object-top"
                              />
                            </div>
                          </div>
                        );
                      },
                    )}

                    {item.brandPanel && (
                      <div
                        className="absolute inset-x-0 bottom-0 z-[5] flex h-[25%] flex-col items-center justify-end pb-[9%] text-center"
                        style={{
                          background: `linear-gradient(to bottom, rgba(253,243,234,0) 0%, ${item.brandPanel.from} 30%, ${item.brandPanel.to} 100%)`,
                        }}
                      >
                        <span className="relative mb-[6%] h-[26%] max-h-8 min-h-5 aspect-square overflow-hidden rounded-[28%] bg-white shadow-[0_6px_14px_-6px_rgba(0,0,0,0.45)]">
                          <Image
                            src={item.logo}
                            alt=""
                            fill
                            sizes="32px"
                            className="object-contain p-[12%]"
                          />
                        </span>
                        <span className="text-[9px] font-bold tracking-tight text-white sm:text-[11px]">
                          {itemProject?.title}
                        </span>
                        <span className="mt-0.5 text-[6.5px] font-medium uppercase tracking-[0.16em] text-white/80 sm:text-[8px]">
                          {item.brandPanel.stores}
                        </span>
                      </div>
                    )}

                    {/* Dim the side devices so the front one reads first. */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 z-10 bg-[#0b0e1a] transition-opacity duration-300 ${
                        isCenter
                          ? "opacity-0"
                          : "opacity-45 group-hover:opacity-15"
                      }`}
                    />
                  </Frame>
                </button>
              </m.div>
            </div>
          );
        })}
      </div>

      {/* Active project card */}
      <div className="relative z-40 -mt-2 rounded-2xl border border-white/10 bg-[#1a1f36]/95 p-4 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.9)] sm:p-5">
        <div className="flex items-center gap-3.5">
          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10">
            <Image
              src={slide.logo}
              alt=""
              fill
              sizes="44px"
              className={slide.logoClass}
            />
          </span>

          <div className="min-w-0 flex-1" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={slide.slug}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease }}
              >
                <p className="truncate text-[15px] font-semibold tracking-tight text-white">
                  {project?.title}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#9aa5c4]">
                  {project?.type}
                  <span className="mx-1.5 text-white/25">·</span>
                  <span className="text-[#7fa2ff]">{project?.badge}</span>
                </p>
              </m.div>
            </AnimatePresence>
          </div>

          <Link
            href={`/work/${slide.slug}`}
            className="group/cta inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:border-[#7fa2ff] hover:bg-[#4778f5]/15"
          >
            Case study
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Story-style progress for the screens of the active app */}
        <div className="mt-4 flex items-center gap-3">
          <div className="flex flex-1 gap-1.5" aria-hidden="true">
            {Array.from({ length: segments }).map((_, i) => (
              <span
                key={`${slide.slug}-${i}`}
                className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/10"
              >
                {i < state.screen && (
                  <span className="absolute inset-0 rounded-full bg-[#7fa2ff]" />
                )}
                {i === state.screen && (
                  <span
                    key={`${slide.slug}-${i}-${state.screen}`}
                    onAnimationEnd={advance}
                    className={`absolute inset-0 origin-left rounded-full bg-[#7fa2ff] ${
                      autoplay ? "animate-[hero-progress_linear_forwards]" : ""
                    }`}
                    style={{
                      animationDuration: `${slide.screens.length ? SCREEN_MS : SCREEN_MS * 1.6}ms`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                )}
              </span>
            ))}
          </div>
          <span className="w-[17ch] truncate text-right font-mono text-[10px] uppercase tracking-[0.08em] text-[#8f99b5]">
            {currentLabel}
          </span>
        </div>

        {/* Project switcher */}
        <div
          role="tablist"
          aria-label="Choose an app"
          className="mt-4 grid grid-cols-4 gap-1.5"
        >
          {slides.map((item, index) => {
            const selected = index === state.active;
            return (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => goTo(index)}
                className={`flex min-w-0 items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[11px] font-medium transition-colors duration-200 ${
                  selected
                    ? "border-[#4778f5]/60 bg-[#4778f5]/15 text-white"
                    : "border-white/[0.06] bg-white/[0.03] text-[#9aa5c4] hover:border-white/15 hover:text-white"
                }`}
              >
                <span className="relative h-4 w-4 shrink-0 overflow-hidden rounded-[5px]">
                  <Image
                    src={item.logo}
                    alt=""
                    fill
                    sizes="16px"
                    className={item.logoClass.replace("p-0.5", "")}
                  />
                </span>
                <span className="hidden truncate sm:inline">{item.short}</span>
                <span className="sr-only sm:hidden">{item.short}</span>
              </button>
            );
          })}
        </div>
      </div>
    </m.div>
  );
}
