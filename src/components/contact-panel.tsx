"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  MessageSquare,
  Send,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { contactInfo } from "@/data/content";

export function ContactInfoCard() {
  const [copiedType, setCopiedType] = useState<"email" | "phone" | null>(null);

  const handleCopy = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  return (
    <div className="flex flex-col justify-between space-y-6 rounded-3xl border border-white/10 bg-neutral-950/70 p-5 sm:p-8 shadow-xl backdrop-blur-xl">
      <div className="space-y-5 sm:space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-neutral-300">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            <span>Direct Inquiries</span>
          </div>
          <h3 className="mt-3 text-xl sm:text-2xl font-bold text-white">Let’s connect</h3>
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-neutral-400">
            {contactInfo.availability}. Let's tailor the collaboration to your roadmap.
          </p>
        </div>

        {/* Interactive Copyable Contact Rows */}
        <div className="space-y-2.5 sm:space-y-3">
          {/* Email Row */}
          <div className="flex items-center justify-between gap-2.5 sm:gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4 transition hover:border-white/20 hover:bg-white/[0.07]">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white">
                <Mail className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="overflow-hidden">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">Email</div>
                <div className="text-xs sm:text-sm font-medium text-white truncate max-w-[190px] sm:max-w-[240px]">
                  {contactInfo.email}
                </div>
              </div>
            </div>

            <button
              onClick={() => handleCopy(contactInfo.email, "email")}
              title="Copy Email"
              className="flex h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-semibold text-white shadow-sm transition hover:bg-white/20 active:scale-95 shrink-0"
            >
              {copiedType === "email" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-neutral-300" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Phone Row */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/[0.07]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white">
                <Phone className="h-4 w-4 text-blue-400" />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">Phone</div>
                <div className="text-xs sm:text-sm font-medium text-white">
                  {contactInfo.phone}
                </div>
              </div>
            </div>

            <button
              onClick={() => handleCopy(contactInfo.phone, "phone")}
              title="Copy Phone"
              className="flex h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-semibold text-white shadow-sm transition hover:bg-white/20 active:scale-95 shrink-0"
            >
              {copiedType === "phone" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-neutral-300" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Location Row */}
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white">
              <MapPin className="h-4 w-4 text-purple-400" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">Location</div>
              <div className="text-xs sm:text-sm font-medium text-white">{contactInfo.location} • Worldwide Remote</div>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Action Button */}
      <div className="pt-2 border-t border-white/10">
        <Link
          href={contactInfo.whatsappUrl || "https://wa.me/201025433520"}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 px-5 py-3.5 text-xs sm:text-sm font-bold text-white shadow-xl transition hover:scale-[1.02]"
        >
          <MessageSquare className="h-4 w-4" />
          <span>Chat on WhatsApp</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
