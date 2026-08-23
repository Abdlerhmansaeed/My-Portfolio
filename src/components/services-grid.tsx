"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Smartphone,
  Layers,
  Zap,
  Gauge,
  Rocket,
  Blocks,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { services, type ServiceItem } from "@/data/content";

const serviceIconsMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Smartphone,
  Layers,
  Zap,
  Gauge,
  Rocket,
  Blocks,
};

export function ServicesGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, idx) => {
        const Icon = serviceIconsMap[service.icon] || Smartphone;

        return (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/70 p-5 sm:p-7 shadow-xl backdrop-blur-xl transition duration-500 hover:border-white/25 hover:shadow-2xl"
          >
            {/* Ambient Background Glow on Hover (Disabled on mobile) */}
            <div className="hidden md:block absolute -right-16 -top-16 h-36 w-36 rounded-full bg-white/[0.03] blur-2xl transition duration-500 group-hover:bg-white/[0.06]" />

            <div className="space-y-4">
              {/* Header: Icon & Badge */}
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-white shadow-inner transition duration-300 group-hover:scale-105 group-hover:bg-white/10">
                  <Icon className="h-6 w-6 text-neutral-200" />
                </div>

                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  {service.badge}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-white group-hover:text-neutral-100 transition">
                  {service.title}
                </h3>
                <p className="text-xs leading-relaxed text-neutral-400">
                  {service.description}
                </p>
              </div>

              {/* Key Deliverables List */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  Key Deliverables
                </div>
                <div className="space-y-1.5">
                  {service.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs text-neutral-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Action CTA */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <Link
                href="#contact"
                className="group/btn inline-flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
              >
                <span>Inquire Service</span>
                <ArrowUpRight className="h-4 w-4 text-neutral-400 transition group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-hover/btn:text-white" />
              </Link>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
