import Link from "next/link";
import { ArrowUp, FileText, Github, Linkedin, Mail } from "lucide-react";
import { nav, site } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-rule bg-surface sm:mt-32">
      <div className="mx-auto max-w-[1220px] px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent font-mono text-xs font-semibold text-accent-ink">
                AS
              </span>
              <p className="text-base font-semibold tracking-tight text-ink">
                {site.name}
              </p>
            </div>
            <p className="mt-2 text-sm text-muted">
              {site.role} · {site.location}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {site.availability}
            </p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            <nav aria-label="Footer" className="flex flex-col gap-2.5">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-muted transition-colors duration-200 hover:text-accent-text"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-2.5">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-accent-text"
              >
                <Github aria-hidden="true" className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-accent-text"
              >
                <Linkedin aria-hidden="true" className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-accent-text"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                Email
              </a>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-accent-text"
              >
                <FileText aria-hidden="true" className="h-4 w-4" />
                Résumé
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta">
            © {new Date().getFullYear()} {site.name}
          </p>
          <div className="flex items-center gap-6">
            <span className="meta">Built with Next.js &amp; Motion</span>
            <a
              href="#top"
              className="meta inline-flex items-center gap-1.5 rounded-full border border-rule bg-panel px-3 py-1.5 text-ink transition-colors hover:border-accent-text hover:text-accent-text"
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
