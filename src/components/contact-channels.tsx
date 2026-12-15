"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import { site } from "@/data/content";

export function ContactChannels() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const copy = async (value: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  };

  const copyButtonClass =
    "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-rule bg-surface px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors duration-200 hover:border-accent-text hover:text-accent-text";

  return (
    <div className="space-y-3.5">
      <div className="rounded-2xl border border-rule bg-panel/80 p-5">
        <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
          <div className="min-w-0">
            <p className="meta">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-1.5 block break-all text-sm font-semibold text-ink transition-colors hover:text-accent-text"
            >
              {site.email}
            </a>
          </div>
          <button
            type="button"
            onClick={() => copy(site.email, "email")}
            aria-label={
              copied === "email" ? "Email copied" : "Copy email address"
            }
            className={copyButtonClass}
          >
            {copied === "email" ? (
              <Check aria-hidden="true" className="h-3 w-3 text-live" />
            ) : (
              <Copy aria-hidden="true" className="h-3 w-3" />
            )}
            {copied === "email" ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="flex items-start justify-between gap-4 pt-4">
          <div className="min-w-0">
            <p className="meta">Phone</p>
            <a
              href={`tel:${site.phone}`}
              className="mt-1.5 block text-sm font-semibold text-ink transition-colors hover:text-accent-text"
            >
              {site.phone}
            </a>
          </div>
          <button
            type="button"
            onClick={() => copy(site.phone, "phone")}
            aria-label={
              copied === "phone" ? "Phone number copied" : "Copy phone number"
            }
            className={copyButtonClass}
          >
            {copied === "phone" ? (
              <Check aria-hidden="true" className="h-3 w-3 text-live" />
            ) : (
              <Copy aria-hidden="true" className="h-3 w-3" />
            )}
            {copied === "phone" ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-2 rounded-2xl border border-rule bg-panel/70 px-3.5 py-3 text-xs font-semibold text-ink transition-colors duration-200 hover:border-accent-text/60 hover:text-accent-text sm:text-sm"
        >
          <span className="inline-flex items-center gap-2">
            <MessageCircle
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-live"
            />
            WhatsApp
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="hidden h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block"
          />
        </a>

        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-2 rounded-2xl border border-rule bg-panel/70 px-3.5 py-3 text-xs font-semibold text-ink transition-colors duration-200 hover:border-accent-text/60 hover:text-accent-text sm:text-sm"
        >
          <span className="inline-flex items-center gap-2">
            <Github aria-hidden="true" className="h-4 w-4 shrink-0" />
            GitHub
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="hidden h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block"
          />
        </a>

        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-2 rounded-2xl border border-rule bg-panel/70 px-3.5 py-3 text-xs font-semibold text-ink transition-colors duration-200 hover:border-accent-text/60 hover:text-accent-text sm:text-sm"
        >
          <span className="inline-flex items-center gap-2">
            <Linkedin
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-accent-text"
            />
            LinkedIn
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="hidden h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block"
          />
        </a>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-rule bg-panel/60 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="meta text-[#9db8ff]">Availability &amp; Location</p>
          <p className="mt-1.5 text-sm font-semibold text-ink">
            {site.location} · Remote worldwide
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {site.availability}
          </p>
        </div>
        <a
          href={site.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#151827] transition-colors duration-200 hover:bg-[#e9edff]"
        >
          <FileText aria-hidden="true" className="h-3.5 w-3.5" />
          Résumé (PDF)
        </a>
      </div>
    </div>
  );
}
