"use client";

import Image from "next/image";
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
import { AppImages } from "@/data/images";
import { DeviceFrame } from "./device-frame";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="home"
      className="section-dark relative scroll-mt-24 overflow-hidden"
    >
      {/* Ambient background: faint editorial grid and a calm blue wash. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:68px_68px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
        <div className="absolute -right-32 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(71,120,245,0.3),transparent_66%)]" />
        <div className="absolute -bottom-40 -left-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(71,120,245,0.12),transparent_66%)]" />
      </div>

      <div className="relative mx-auto grid max-w-[1240px] gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:items-center lg:gap-10 lg:pb-24 lg:pt-20">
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

        {/* Three-device composition */}
        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease }}
          className="relative mx-auto h-[425px] w-full max-w-[560px] sm:h-[530px] lg:h-[590px]"
          role="img"
          aria-label="Delivery Ebn El Balad, Bid Go Rides and Super Fitness apps shown on three smartphone mockups"
        >
          {/* Calm halo behind the centre device */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[8%] h-[76%] w-[68%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(71,120,245,0.34),rgba(71,120,245,0)_68%)]"
          />

          {/* Bid Go Rides — logo-only app, shown as an honest branded splash */}
          <m.div
            initial={{ opacity: 0, x: -18, rotate: -10 }}
            animate={{ opacity: 1, x: 0, rotate: -8 }}
            transition={{ duration: 0.6, delay: 0.28, ease }}
            className="absolute left-[1%] top-[16%] z-10 w-[37%] max-w-[196px] sm:left-[4%]"
          >
            <DeviceFrame className="w-full">
              <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_18%,#3155c9_0%,#151827_68%)] px-3 text-center">
                <div className="relative h-[22%] w-[34%] overflow-hidden rounded-[26%] shadow-[0_10px_24px_-6px_rgba(0,0,0,0.7)] ring-1 ring-white/20">
                  <Image
                    src={AppImages.bidgoUserImage}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-[0.68rem] font-bold tracking-tight text-white sm:text-sm">
                  Bid Go Rides
                </p>
                <p className="mt-1 text-[0.5rem] uppercase tracking-[0.18em] text-white/55 sm:text-[0.58rem]">
                  Ride-hailing
                </p>
              </div>
            </DeviceFrame>
            <div className="absolute -bottom-4 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-[#1b2138]/95 px-2.5 py-1.5 text-[10px] font-medium text-white shadow-[0_14px_28px_-12px_rgba(0,0,0,0.8)] sm:inline-flex">
              <span className="relative h-4 w-4 overflow-hidden rounded-[5px]">
                <Image
                  src={AppImages.bidgoUserImage}
                  alt=""
                  fill
                  sizes="16px"
                  className="object-cover"
                />
              </span>
              Bid Go Rides
            </div>
          </m.div>

          {/* Delivery Ebn El Balad — front and centre */}
          <div className="absolute left-1/2 top-[4%] z-20 w-[45%] max-w-[242px] -translate-x-1/2">
            <DeviceFrame
              src="/assets/images/showcase/ebn-el-balad-home.webp"
              alt=""
              priority
              sizes="(max-width: 640px) 180px, 242px"
            />
            <div className="absolute -bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[#1b2138]/95 px-3 py-2 text-[11px] font-medium text-white shadow-[0_16px_32px_-12px_rgba(0,0,0,0.85)] sm:text-xs">
              <span className="relative h-5 w-5 overflow-hidden rounded-md bg-white">
                <Image
                  src={AppImages.ebnElbaladLogo}
                  alt=""
                  fill
                  sizes="20px"
                  className="object-contain"
                />
              </span>
              Delivery Ebn El Balad
            </div>
          </div>

          {/* Super Fitness — right */}
          <m.div
            initial={{ opacity: 0, x: 18, rotate: 10 }}
            animate={{ opacity: 1, x: 0, rotate: 8 }}
            transition={{ duration: 0.6, delay: 0.28, ease }}
            className="absolute right-[1%] top-[16%] z-10 w-[37%] max-w-[196px] sm:right-[4%]"
          >
            <DeviceFrame
              src="/assets/images/fitness/app-tour-gym.webp"
              alt=""
              sizes="(max-width: 640px) 140px, 196px"
            />
            <div className="absolute -bottom-4 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-[#1b2138]/95 px-2.5 py-1.5 text-[10px] font-medium text-white shadow-[0_14px_28px_-12px_rgba(0,0,0,0.8)] sm:inline-flex">
              <span className="relative h-4 w-4 overflow-hidden rounded-[5px] bg-white">
                <Image
                  src={AppImages.superFitnessLogo}
                  alt=""
                  fill
                  sizes="16px"
                  className="object-contain"
                />
              </span>
              Super Fitness
            </div>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
