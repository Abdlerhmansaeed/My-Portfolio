"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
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

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-rule bg-panel p-5">
        <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
          <div className="min-w-0">
            <p className="meta">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-1.5 block break-all text-sm font-medium text-ink hover:text-accent-text"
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
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-rule bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-accent-text hover:text-accent-text"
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
          <div>
            <p className="meta">Phone</p>
            <a
              href={`tel:${site.phone}`}
              className="mt-1.5 block text-sm font-medium text-ink hover:text-accent-text"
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
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-rule bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-accent-text hover:text-accent-text"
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

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-2xl border border-rule bg-panel px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent-text hover:text-accent-text"
        >
          <span className="flex items-center gap-2">
            <MessageCircle aria-hidden="true" className="h-4 w-4 text-live" />
            WhatsApp
          </span>
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-muted" />
        </a>

        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-2xl border border-rule bg-panel px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent-text hover:text-accent-text"
        >
          <span className="flex items-center gap-2">
            <Github aria-hidden="true" className="h-4 w-4" />
            GitHub
          </span>
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-muted" />
        </a>

        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-2xl border border-rule bg-panel px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent-text hover:text-accent-text"
        >
          <span className="flex items-center gap-2">
            <Linkedin aria-hidden="true" className="h-4 w-4 text-accent-text" />
            LinkedIn
          </span>
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-muted" />
        </a>
      </div>

      <div className="rounded-2xl border border-rule bg-surface p-5">
        <p className="meta text-accent-text">Availability &amp; Location</p>
        <p className="mt-2 text-sm font-medium text-ink">
          {site.location} · Remote worldwide
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {site.availability}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-rule pt-4">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-panel px-3 py-1.5 text-xs font-medium text-ink border border-rule hover:border-accent"
          >
            <Mail aria-hidden="true" className="h-3.5 w-3.5" />
            Email
          </a>
          <a
            href={`tel:${site.phone}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-panel px-3 py-1.5 text-xs font-medium text-ink border border-rule hover:border-accent"
          >
            <Phone aria-hidden="true" className="h-3.5 w-3.5" />
            Call
          </a>
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-accent-ink hover:opacity-90"
          >
            <FileText aria-hidden="true" className="h-3.5 w-3.5" />
            Résumé (PDF)
          </a>
        </div>
      </div>
    </div>
  );
}
