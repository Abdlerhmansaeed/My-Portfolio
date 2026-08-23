"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail, MessageSquare } from "lucide-react";
import { contactInfo } from "@/data/content";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-20 border-t border-white/10 pt-12 pb-16">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        {/* Brand & Bio */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-white tracking-tight">
              Abdelrhman Saeed
            </span>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
              Flutter Specialist
            </span>
          </div>
          <p className="text-xs text-neutral-400 max-w-sm">
            Crafting scalable cross-platform mobile architectures and pixel-perfect digital experiences.
          </p>
        </div>

        {/* Quick Links & Socials */}
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="https://github.com/Abdlerhmansaeed"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-neutral-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
            title="GitHub"
          >
            <Github className="h-4 w-4" />
          </Link>
          <Link
            href="https://www.linkedin.com/in/abdelrhman-saeed-017772288/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-neutral-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
            title="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </Link>
          <Link
            href={contactInfo.whatsappUrl || "https://wa.me/201025433520"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-neutral-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
            title="WhatsApp"
          >
            <MessageSquare className="h-4 w-4" />
          </Link>
          <Link
            href={`mailto:${contactInfo.email}`}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-neutral-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
            title="Email"
          >
            <Mail className="h-4 w-4" />
          </Link>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-neutral-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white active:scale-95"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-white/5 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <div>© {new Date().getFullYear()} Abdelrhman Saeed. All rights reserved.</div>
        <div>Built with Next.js 16, React 19 & Tailwind CSS</div>
      </div>
    </footer>
  );
}
