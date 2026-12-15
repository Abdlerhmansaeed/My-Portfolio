import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  ExternalLink,
  Newspaper,
} from "lucide-react";
import { moreProjects, type ProjectBadge } from "@/data/content";
import { AppImages } from "@/data/images";
import { DeviceFrame } from "./device-frame";
import { Reveal } from "./motion-provider";

interface ProjectVisual {
  tint: string;
  screenshot?: string;
  alt?: string;
  rotate?: string;
  logo?: string;
  fallbackIcon?: "booking" | "news";
}

const visuals: Record<string, ProjectVisual> = {
  "bid-go-rides": {
    tint: "bg-tint-blue",
    logo: AppImages.bidgoUserImage,
  },
  "bid-go-driver": {
    tint: "bg-tint-mint",
    logo: AppImages.bidgoDriverImage,
  },
  "flowery-driver": {
    tint: "bg-tint-warm",
    screenshot: "/assets/images/flowery/driver-out-for-delivery.webp",
    alt: "Flowery Driver live order tracking screen",
    rotate: "rotate-[3deg]",
  },
  "flowery-ecom": {
    tint: "bg-tint-lilac",
    screenshot: "/assets/images/flowery/ecom-home.webp",
    alt: "Flowery E-Com shop home screen",
    rotate: "-rotate-[3deg]",
  },
  "elsafwa-booking": {
    tint: "bg-tint-mint",
    fallbackIcon: "booking",
  },
  "online-exam": {
    tint: "bg-tint-blue",
    screenshot: "/assets/images/quiz_app/IMG-20250601-WA0044.jpg",
    alt: "Online Exam App question screen",
    rotate: "rotate-[3deg]",
  },
  "live-news": {
    tint: "bg-tint-warm",
    fallbackIcon: "news",
  },
};

function BadgePill({ badge }: { badge: ProjectBadge }) {
  const isLive = badge !== "Open source";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${
        isLive ? "bg-live-soft text-live" : "bg-surface text-muted"
      }`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current opacity-80"
      />
      {badge}
    </span>
  );
}

export function MoreProjects() {
  return (
    <section
      id="more-projects"
      className="scroll-mt-20 border-y border-rule bg-panel py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="meta font-semibold text-accent-text">More Projects</p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.5rem] lg:leading-[1.1]">
              Every project, accounted for.
            </h2>
            <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-body sm:text-base">
              Open-source apps and production platforms beyond the featured
              three — each with its own case study.
            </p>
          </div>
        </Reveal>

        <p className="mt-6 flex items-center gap-2 text-xs font-semibold text-muted sm:hidden">
          Swipe to browse all {String(moreProjects.length).padStart(2, "0")}{" "}
          projects
          <ArrowRight
            aria-hidden="true"
            className="h-3.5 w-3.5 animate-[nudge-x_1.6s_ease-in-out_infinite] text-accent-text"
          />
        </p>

        {/* Phones: one swipeable row with snap points. Tablet and up: grid. */}
        <div className="-mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {moreProjects.map((project, index) => {
            const visual = visuals[project.slug] ?? { tint: "bg-tint-blue" };
            const firstLink = project.links[0];

            return (
              <Reveal
                key={project.slug}
                delay={Math.min(index * 0.05, 0.25)}
                className="h-auto w-[84%] max-w-[340px] shrink-0 snap-start sm:h-full sm:w-auto sm:max-w-none"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-rule bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:bg-panel hover:shadow-[0_30px_60px_-40px_rgba(23,27,45,0.45)]">
                  <div
                    className={`relative h-[150px] overflow-hidden sm:h-[190px] ${visual.tint}`}
                  >
                    <div
                      aria-hidden="true"
                      className="dot-grid-dark absolute inset-0 opacity-40"
                    />

                    {visual.screenshot ? (
                      <div className="absolute inset-x-0 top-5 flex justify-center">
                        <DeviceFrame
                          src={visual.screenshot}
                          alt={visual.alt ?? `${project.title} app screen`}
                          sizes="(max-width: 640px) 120px, 140px"
                          className={`w-[106px] transition-transform duration-500 group-hover:-translate-y-2 ${visual.rotate ?? ""}`}
                        />
                      </div>
                    ) : (
                      <div className="relative flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
                        <span className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-[1.5rem] bg-white p-1 shadow-[0_20px_38px_-20px_rgba(23,27,45,0.45)] ring-1 ring-black/5 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-[1.04]">
                          {visual.logo ? (
                            <Image
                              src={visual.logo}
                              alt={`${project.title} app icon`}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          ) : visual.fallbackIcon === "booking" ? (
                            <CalendarCheck
                              aria-hidden="true"
                              className="h-9 w-9 text-accent-text"
                            />
                          ) : (
                            <Newspaper
                              aria-hidden="true"
                              className="h-9 w-9 text-accent-text"
                            />
                          )}
                        </span>
                        <span className="meta">{project.type}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                      <BadgePill badge={project.badge} />
                      <span className="meta">
                        {project.type} · {project.platform}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-extrabold tracking-[-0.025em] text-ink sm:text-xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-body sm:line-clamp-none">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-rule bg-panel px-2.5 py-1 text-[11px] font-medium text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="min-h-5 flex-1" />

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-rule pt-4">
                      <Link
                        href={`/work/${project.slug}`}
                        className="group/link inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors duration-200 hover:text-accent-text"
                      >
                        View Case Study
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-ink transition-colors duration-200 group-hover/link:bg-accent group-hover/link:text-white">
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                          />
                        </span>
                      </Link>

                      {firstLink && (
                        <a
                          href={firstLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title}: ${firstLink.label}`}
                          title={firstLink.label}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-rule bg-panel text-muted transition-colors duration-200 hover:border-accent/40 hover:text-accent-text"
                        >
                          <ExternalLink
                            aria-hidden="true"
                            className="h-3.5 w-3.5"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
