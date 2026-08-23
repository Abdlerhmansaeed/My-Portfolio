"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Sparkles,
  ArrowUpRight,
  MessageSquare,
  Github,
  Linkedin,
  Mail,
  Code2,
} from "lucide-react";
import { contactInfo } from "@/data/content";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Timeline" },
  { href: "#contact", label: "Contact" },
];

export function FloatingNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 px-2 sm:px-4">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between rounded-full border border-white/15 bg-neutral-950/80 px-4 py-2.5 shadow-2xl backdrop-blur-xl transition duration-300 hover:border-white/25">
          {/* Brand Logo & Live Status */}
          <Link
            href="#hero"
            className="flex items-center gap-2.5 text-sm font-bold text-white group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-white/20 to-white/5 text-white shadow-inner transition group-hover:scale-105 group-hover:border-white/40">
              <span className="font-mono text-xs font-bold tracking-tight">&lt;A/&gt;</span>
            </div>
            <div className="flex flex-col">
              <span className="leading-tight tracking-tight text-white group-hover:text-neutral-200 transition">
                Abdelrhman
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-normal text-neutral-400">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-emerald-400 font-medium">Available</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-neutral-400 transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Action Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="#contact"
              className="btn-white-solid hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold shadow-lg transition hover:scale-105 sm:inline-flex"
            >
              <span>Let’s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/15 md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="mt-2.5 overflow-hidden rounded-3xl border border-white/15 bg-neutral-950/95 p-5 shadow-2xl backdrop-blur-2xl md:hidden space-y-4"
            >
              <nav className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-neutral-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500" />
                  </Link>
                ))}
              </nav>

              {/* Mobile CTA & Socials */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <Link
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-white-solid flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold shadow-lg"
                >
                  <span>Let’s Talk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <div className="flex items-center gap-2">
                  <Link
                    href="https://github.com/Abdlerhmansaeed"
                    target="_blank"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:bg-white/15"
                  >
                    <Github className="h-4 w-4" />
                  </Link>
                  <Link
                    href={contactInfo.whatsappUrl || "https://wa.me/201025433520"}
                    target="_blank"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-400 transition hover:bg-white/15"
                  >
                    <MessageSquare className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
