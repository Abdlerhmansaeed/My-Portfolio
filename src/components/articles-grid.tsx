"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { blogPosts, type BlogPostItem } from "@/data/content";

export function ArticlesGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {blogPosts.map((post, idx) => (
        <motion.article
          key={post.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.06 }}
          className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/70 p-6 sm:p-7 shadow-xl backdrop-blur-xl transition duration-500 hover:border-white/25 hover:shadow-2xl cursor-pointer"
        >
          {/* Ambient Background Glow on Hover */}
          <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-white/[0.02] blur-2xl transition duration-500 group-hover:bg-white/[0.05]" />

          <div className="space-y-4">
            {/* Top Row: Category Badge & Read Time */}
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md",
                  post.categoryColor
                )}
              >
                {post.category}
              </span>

              <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-400">
                <Clock className="h-3 w-3 text-neutral-500" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Title & Excerpt */}
            <div className="space-y-2">
              <h3 className="text-lg font-bold leading-snug text-white group-hover:text-neutral-200 transition">
                {post.title}
              </h3>
              <p className="text-xs leading-relaxed text-neutral-400">
                {post.excerpt}
              </p>
            </div>
          </div>

          {/* Footer: Date & Read CTA */}
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
            <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-mono">
              <Calendar className="h-3.5 w-3.5 text-neutral-500" />
              <span>{post.date}</span>
            </div>

            <span className="flex items-center gap-1.5 text-xs font-semibold text-white transition group-hover:text-emerald-300">
              <span>Read Article</span>
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </span>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
