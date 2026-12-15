import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  FileText,
  Gauge,
  Layers,
  MapPin,
  Rocket,
  ScanSearch,
  Smartphone,
  Unplug,
  type LucideIcon,
} from "lucide-react";
import { hero, services, site } from "@/data/content";
import { Reveal } from "./motion-provider";

/** One icon per service, in the same order as `services`. */
const serviceIcons: LucideIcon[] = [
  Smartphone,
  Layers,
  Unplug,
  Gauge,
  Rocket,
  ScanSearch,
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Intro row: statement on the left, quick facts on the right */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-14">
          <Reveal className="lg:col-span-7">
            <p className="meta font-semibold text-accent-text">About</p>
            <h2 className="mt-3 max-w-[18ch] text-balance text-3xl font-extrabold tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
              Engineering mobile products end to end.
            </h2>
            <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.8] text-body sm:text-base">
              {hero.intro}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.06}>
            <div className="relative overflow-hidden rounded-[1.5rem] border border-rule bg-panel p-5 shadow-[0_24px_60px_-45px_rgba(23,27,45,0.35)] sm:p-6">
              <div
                aria-hidden="true"
                className="animate-ambient pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(71,120,245,0.18),transparent_68%)]"
              />
              <div className="relative flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
                  <MapPin aria-hidden="true" className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="meta">Based in</p>
                  <p className="mt-1 text-sm font-bold text-ink">
                    Cairo, Egypt · Remote worldwide
                  </p>
                </div>
              </div>
              <p className="relative mt-4 flex items-center gap-2 border-t border-rule pt-4 text-sm leading-relaxed text-muted">
                <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-50" />
                  <span className="relative h-2 w-2 rounded-full bg-live" />
                </span>
                {site.availability}
              </p>

              <div className="relative mt-5 flex flex-wrap gap-2.5">
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-strong"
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
          </Reveal>
        </div>

        {/* Services grid */}
        <Reveal className="mt-14 sm:mt-16">
          <div className="flex items-end justify-between gap-4 border-b border-rule pb-4">
            <div>
              <p className="meta font-semibold text-accent-text">What I do</p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-[1.75rem]">
                Services &amp; capabilities
              </h3>
            </div>
            <span className="meta hidden sm:inline">
              {String(services.length).padStart(2, "0")} focus areas
            </span>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[index] ?? Layers;
            return (
              <Reveal
                key={service.title}
                delay={Math.min((index % 3) * 0.06, 0.18)}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-rule bg-panel p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_28px_56px_-38px_rgba(23,27,45,0.55)] sm:p-6">
                  {/* Accent bar that grows on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-accent to-[#7fa2ff] transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />

                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent-text transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-2xl font-bold tabular-nums text-rule transition-colors duration-300 group-hover:text-accent-text/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h4 className="mt-5 text-base font-bold tracking-[-0.01em] text-ink sm:text-lg">
                    {service.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">
                    {service.description}
                  </p>

                  <ul className="mt-auto space-y-1.5 pt-4">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] leading-snug text-ink"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-live"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
