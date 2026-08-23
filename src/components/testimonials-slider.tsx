"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote, CheckCircle2, Building2 } from "lucide-react";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { testimonials, type TestimonialItem } from "@/data/content";

export function TestimonialsSlider() {
  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={24}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="!pb-14"
      >
        {testimonials.map((item, idx) => (
          <SwiperSlide key={idx} className="h-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/70 p-7 shadow-xl backdrop-blur-xl transition duration-500 hover:border-white/25 hover:shadow-2xl"
            >
              {/* Ambient Hover Glow */}
              <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-white/[0.02] blur-2xl transition duration-500 group-hover:bg-white/[0.05]" />

              <div className="space-y-4">
                {/* Header: Rating & Verified Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                    <span>{item.badge}</span>
                  </span>
                </div>

                {/* Project Context Badge */}
                <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300">
                  <span>{item.projectEmoji}</span>
                  <span className="truncate max-w-[200px]">{item.project}</span>
                </div>

                {/* Quotation Text */}
                <p className="text-xs sm:text-sm leading-relaxed text-neutral-300 italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-6 flex items-center gap-3.5 border-t border-white/10 pt-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-white/15 to-white/5 text-sm font-bold text-white shadow-inner">
                  {item.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{item.name}</div>
                  <div className="text-xs text-neutral-400">{item.role}</div>
                </div>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
