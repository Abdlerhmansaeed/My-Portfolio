import Link from "next/link";
import { ArrowUpRight, Check, FileText } from "lucide-react";
import { hero, services, site } from "@/data/content";
import { Reveal } from "./motion-provider";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="meta font-semibold text-accent-text">About</p>
            <h2 className="mt-3 max-w-[16ch] text-balance text-3xl font-extrabold tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
              Engineering mobile products end to end.
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.8] text-body sm:text-base">
              {hero.intro}
            </p>

            <div className="mt-7 rounded-[1.5rem] border border-rule bg-panel p-5 shadow-[0_24px_60px_-45px_rgba(23,27,45,0.35)] sm:p-6">
              <p className="meta">Based in</p>
              <p className="mt-1.5 text-sm font-bold text-ink">
                Cairo, Egypt · Remote worldwide
              </p>
              <p className="mt-4 border-t border-rule pt-4 text-sm leading-relaxed text-muted">
                {site.availability}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-accent-strong"
                >
                  <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                  View Résumé
                </a>
                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-rule bg-paper px-4 py-2.5 text-xs font-semibold text-ink transition-colors duration-200 hover:border-accent/40 hover:text-accent-text"
                >
                  Start a conversation
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="meta font-semibold text-accent-text">
                  What I do
                </p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-[1.75rem]">
                  Services &amp; capabilities
                </h3>
              </div>
              <span className="meta hidden sm:inline">
                {String(services.length).padStart(2, "0")} focus areas
              </span>
            </div>
          </Reveal>

          <div className="mt-6 space-y-3">
            {services.map((service, index) => (
              <Reveal
                key={service.title}
                delay={Math.min(index * 0.04, 0.2)}
              >
                <article className="group rounded-[1.35rem] border border-rule bg-panel p-5 transition-colors duration-300 hover:border-accent/30 sm:p-6">
                  <div className="flex gap-4">
                    <span className="meta pt-1 font-semibold text-accent-text">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-base font-bold tracking-[-0.01em] text-ink sm:text-lg">
                        {service.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-body">
                        {service.description}
                      </p>
                      <ul className="mt-3.5 flex flex-wrap gap-1.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-ink"
                          >
                            <Check
                              aria-hidden="true"
                              className="h-3 w-3 shrink-0 text-live"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
