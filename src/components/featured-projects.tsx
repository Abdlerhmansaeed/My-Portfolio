import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github } from "lucide-react";
import { getProject, projects, type ProjectBadge } from "@/data/content";
import { AppImages } from "@/data/images";
import { DeviceFrame } from "./device-frame";
import { Reveal } from "./motion-provider";

const arrowEase =
  "transition-transform duration-200 group-hover/arrow:-translate-y-0.5 group-hover/arrow:translate-x-0.5";

function StatusPill({
  badge,
  tone = "light",
}: {
  badge: ProjectBadge;
  tone?: "light" | "dark";
}) {
  const isLive = badge !== "Open source";
  const classes =
    tone === "dark"
      ? isLive
        ? "bg-[#4ade9b]/15 text-[#7fe8b8]"
        : "bg-white/10 text-white/70"
      : isLive
        ? "bg-live-soft text-live"
        : "bg-surface text-muted";

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${classes}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          isLive ? "bg-current" : "bg-current opacity-60"
        }`}
      />
      {badge}
    </span>
  );
}

function CardLinks({
  slug,
  links,
  tone = "light",
}: {
  slug: string;
  links: { label: string; href: string }[];
  tone?: "light" | "dark";
}) {
  return (
    <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
      <Link
        href={`/work/${slug}`}
        className="group/arrow inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_28px_-14px_rgba(71,120,245,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-strong"
      >
        View Case Study
        <ArrowUpRight aria-hidden="true" className={`h-4 w-4 ${arrowEase}`} />
      </Link>

      {links.map((link) => {
        const isGithub = /github/i.test(link.href);
        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
              tone === "dark"
                ? "border-white/12 bg-white/[0.05] text-[#e7ebf5] hover:border-white/30 hover:text-white"
                : "border-rule bg-paper text-ink hover:border-accent/50 hover:text-accent-text"
            }`}
          >
            {isGithub && <Github aria-hidden="true" className="h-3.5 w-3.5" />}
            {link.label}
            <ArrowUpRight
              aria-hidden="true"
              className="h-3 w-3 opacity-60"
            />
          </a>
        );
      })}
    </div>
  );
}

export function FeaturedProjects() {
  const ebn = getProject("ebn-el-balad");
  const bidGo = getProject("bid-go-rides");
  const fitness = getProject("super-fitness");

  if (!ebn || !bidGo || !fitness) return null;

  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="meta font-semibold text-accent-text">
                Featured Projects
              </p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                Products built end to end.
              </h2>
              <p className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-body sm:text-base">
                From a three-app delivery ecosystem to an AI-assisted fitness
                app and a ride-hailing product — every case study covers the
                context, the build and the result.
              </p>
            </div>

            <Link
              href="#more-projects"
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-rule bg-panel px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-accent/40 hover:text-accent-text"
            >
              See all {String(projects.length).padStart(2, "0")} projects
              <ArrowDown
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* 01 — Delivery Ebn El Balad: large feature card */}
          <Reveal className="lg:col-span-7">
            <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-rule bg-panel p-5 shadow-[0_24px_60px_-42px_rgba(23,27,45,0.4)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_36px_80px_-46px_rgba(23,27,45,0.5)] sm:rounded-[2rem] sm:p-7 lg:p-8">
              <div className="relative h-[260px] overflow-hidden rounded-[1.25rem] bg-tint-warm sm:h-[340px] lg:h-[360px]">
                <div
                  aria-hidden="true"
                  className="dot-grid-dark absolute inset-0 opacity-50"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(71,120,245,0.16),transparent_65%)]"
                />
                <div className="absolute inset-x-0 top-5 flex items-start justify-center gap-4 px-4 sm:gap-6">
                  <DeviceFrame
                    src="/assets/images/showcase/ebn-el-balad-stores.webp"
                    alt={`${ebn.title} nearby stores screen`}
                    sizes="(max-width: 640px) 120px, 150px"
                    className="mt-6 w-[34%] max-w-[150px] -rotate-[6deg] transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-[4deg]"
                  />
                  <DeviceFrame
                    src="/assets/images/showcase/ebn-el-balad-home.webp"
                    alt={`${ebn.title} home and categories screen`}
                    sizes="(max-width: 640px) 140px, 172px"
                    className="z-10 w-[40%] max-w-[172px] transition-transform duration-500 group-hover:-translate-y-2"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col pt-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <StatusPill badge={ebn.badge} />
                  <span className="meta">
                    {ebn.type} · {ebn.platform}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-3.5">
                  <span className="relative mt-0.5 h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-rule bg-white p-1.5">
                    <Image
                      src={AppImages.ebnElbaladLogo}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-contain p-1"
                    />
                  </span>
                  <div>
                    <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-[1.75rem]">
                      {ebn.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-accent-text">
                      {ebn.scope}
                    </p>
                  </div>
                </div>

                <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-body">
                  {ebn.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {ebn.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-rule bg-paper px-2.5 py-1 text-[11px] font-medium text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <CardLinks slug={ebn.slug} links={ebn.links} />
              </div>
            </article>
          </Reveal>

          {/* 02 — Super Fitness: dark companion card */}
          <Reveal className="lg:col-span-5" delay={0.06}>
            <article className="section-dark group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-rule p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_36px_80px_-40px_rgba(9,12,26,0.8)] sm:rounded-[2rem] sm:p-7 lg:p-8">
              <div className="relative h-[260px] overflow-hidden rounded-[1.25rem] bg-[#1b2138] sm:h-[340px] lg:h-[360px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(71,120,245,0.32),transparent_62%)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
                />
                <div className="absolute inset-x-0 top-5 flex items-start justify-center gap-4 px-4 sm:gap-6">
                  <DeviceFrame
                    src="/assets/images/fitness/app-tour-food.webp"
                    alt={`${fitness.title} food recommendations screen`}
                    sizes="(max-width: 640px) 120px, 150px"
                    className="mt-6 w-[34%] max-w-[150px] rotate-[6deg] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[4deg]"
                  />
                  <DeviceFrame
                    src="/assets/images/fitness/app-tour-gym.webp"
                    alt={`${fitness.title} gym categories screen`}
                    sizes="(max-width: 640px) 140px, 172px"
                    className="z-10 w-[40%] max-w-[172px] transition-transform duration-500 group-hover:-translate-y-2"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col pt-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <StatusPill badge={fitness.badge} tone="dark" />
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9aa6c4]">
                    {fitness.type} · {fitness.platform}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-3.5">
                  <span className="relative mt-0.5 h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white p-1">
                    <Image
                      src={AppImages.superFitnessLogo}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-contain p-1"
                    />
                  </span>
                  <div>
                    <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-[1.75rem]">
                      {fitness.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#9db8ff]">
                      {fitness.scope} · Clean Architecture
                    </p>
                  </div>
                </div>

                <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-[#c3cade]">
                  {fitness.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {fitness.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#c3cade]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <CardLinks slug={fitness.slug} links={fitness.links} tone="dark" />
              </div>
            </article>
          </Reveal>

          {/* 03 — Bid Go Rides: wide horizontal strip */}
          <Reveal className="lg:col-span-12" delay={0.08}>
            <article className="group grid overflow-hidden rounded-[1.75rem] border border-rule bg-panel transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_36px_80px_-48px_rgba(23,27,45,0.5)] sm:rounded-[2rem] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <div className="order-2 flex flex-col p-6 sm:p-8 lg:order-1 lg:p-10">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <StatusPill badge={bidGo.badge} />
                  <span className="meta">
                    {bidGo.type} · {bidGo.platform}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3.5">
                  <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-rule bg-white">
                    <Image
                      src={AppImages.bidgoUserImage}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </span>
                  <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-[1.9rem]">
                    {bidGo.title}
                  </h3>
                </div>

                <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-body">
                  {bidGo.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {bidGo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-rule bg-paper px-2.5 py-1 text-[11px] font-medium text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <CardLinks slug={bidGo.slug} links={bidGo.links} />
              </div>

              <div className="relative order-1 flex min-h-[240px] items-center justify-center overflow-hidden border-b border-rule bg-accent-soft p-7 sm:min-h-[280px] sm:p-9 lg:order-2 lg:min-h-[320px] lg:border-b-0 lg:border-l">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_68%_28%,rgba(71,120,245,0.24),transparent_62%)]"
                />
                <div
                  aria-hidden="true"
                  className="dot-grid-dark absolute inset-0 opacity-40"
                />

                <div className="relative flex w-full max-w-[420px] flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-6">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[1.7rem] bg-white shadow-[0_24px_45px_-22px_rgba(23,27,45,0.5)] ring-1 ring-black/5 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-[1.03] sm:h-28 sm:w-28">
                    <Image
                      src={AppImages.bidgoUserImage}
                      alt={`${bidGo.title} app icon`}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </div>

                  <div className="w-full max-w-[260px] rounded-2xl border border-rule bg-panel/95 p-4 shadow-[0_22px_46px_-28px_rgba(23,27,45,0.55)]">
                    <p className="meta font-semibold text-accent-text">
                      {bidGo.scope}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {bidGo.build.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-snug text-ink"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
