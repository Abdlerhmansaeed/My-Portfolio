import Link from "next/link";
import {
  ArrowUp,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { nav, site } from "@/data/content";

const connectLinks = [
  { href: site.github, label: "GitHub", icon: Github, external: true },
  { href: site.linkedin, label: "LinkedIn", icon: Linkedin, external: true },
  { href: `mailto:${site.email}`, label: "Email", icon: Mail, external: false },
  {
    href: site.whatsappUrl,
    label: "WhatsApp",
    icon: MessageCircle,
    external: true,
  },
  { href: `tel:${site.phone}`, label: "Phone", icon: Phone, external: false },
  { href: site.resume, label: "Résumé", icon: FileText, external: true },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-paper">
      <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 sm:py-12">
        <div className="flex flex-col gap-9 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-xs font-extrabold text-white">
                AS
              </span>
              <span className="text-base font-extrabold tracking-[-0.02em] text-ink">
                {site.name}
              </span>
            </Link>
            <p className="mt-3 text-sm text-muted">
              {site.role} · {site.location}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {site.availability}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-[auto_auto] sm:gap-16">
            <nav aria-label="Footer" className="flex flex-col gap-2.5">
              <p className="meta mb-1">Navigate</p>
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-sm font-medium text-muted transition-colors duration-200 hover:text-accent-text"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-2.5">
              <p className="meta mb-1">Connect</p>
              {connectLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex w-fit items-center gap-2 text-sm font-medium text-muted transition-colors duration-200 hover:text-accent-text"
                  >
                    <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta">
            © {new Date().getFullYear()} {site.name}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <span className="meta">Built with Next.js &amp; Motion</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-panel px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors duration-200 hover:border-accent/40 hover:text-accent-text"
            >
              Back to top
              <ArrowUp aria-hidden="true" className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
