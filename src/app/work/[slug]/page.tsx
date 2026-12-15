import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { getProject, projects } from "@/data/content";
import { PhoneMockup } from "@/components/phone-mockup";
import { CaseStudyGallery } from "@/components/case-study-gallery";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  const image = project.image ?? project.screenshots?.[0]?.src ?? undefined;

  return {
    title: `${project.title} — case study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — case study`,
      description: project.summary,
      url: `/work/${project.slug}`,
      images: image ? [{ url: image }] : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const isStoreRelease = project.links.some((link) =>
    /play\.google|apps\.apple/i.test(link.href),
  );

  return (
    <article className="mx-auto max-w-[1240px] px-5 pb-4 pt-28 sm:px-8 sm:pt-32">
      <div>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-full border border-rule bg-panel px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:border-accent/40 hover:text-accent-text"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          All projects
        </Link>
      </div>

      <header className="section-dark relative mt-6 overflow-hidden rounded-[2rem] p-5 sm:p-10 lg:p-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_75%)]" />
          <div className="absolute -right-24 -top-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(71,120,245,0.3),transparent_66%)]" />
        </div>

        <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_auto] lg:gap-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  isStoreRelease ? "bg-[#4ade9b]" : "bg-[#7fa2ff]"
                }`}
              />
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c7d2fe]">
                {project.domain} · {project.badge}
              </span>
            </div>

            <h1 className="mt-5 max-w-[16ch] text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.6rem]">
              {project.title}
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#c3cade]">
              {project.summary}
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {project.links.length > 0 ? (
                project.links.map((link, linkIdx) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      linkIdx === 0
                        ? "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white shadow-[0_14px_28px_-14px_rgba(71,120,245,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-strong"
                        : "inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:border-white/30 hover:bg-white/10"
                    }
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                ))
              ) : (
                <span className="rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                  {project.badge}
                </span>
              )}
            </div>

            <dl className="mt-9 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <dt className="meta">Role</dt>
                <dd className="mt-1.5 text-sm leading-snug text-white">
                  {project.role}
                </dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <dt className="meta">Scope</dt>
                <dd className="mt-1.5 text-sm leading-snug text-white">
                  {project.scope}
                </dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <dt className="meta">Platform</dt>
                <dd className="mt-1.5 text-sm leading-snug text-white">
                  {project.platform}
                </dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <dt className="meta">Status</dt>
                <dd className="mt-1.5 text-sm leading-snug text-white">
                  {project.badge}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex justify-center rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 sm:p-7">
            <PhoneMockup project={project} showCaseLink={false} />
          </div>
        </div>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
        <div className="space-y-5">
          <section className="rounded-[1.4rem] border border-rule bg-panel p-6">
            <p className="meta font-semibold text-accent-text">01</p>
            <h2 className="mt-2 text-lg font-extrabold tracking-[-0.02em] text-ink">
              Context
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-body">
              {project.context}
            </p>
          </section>

          <section className="rounded-[1.4rem] border border-rule bg-panel p-6">
            <p className="meta font-semibold text-accent-text">02</p>
            <h2 className="mt-2 text-lg font-extrabold tracking-[-0.02em] text-ink">
              Result
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-body">
              {project.result}
            </p>
          </section>

          <section className="rounded-[1.4rem] border border-rule bg-panel p-6">
            <p className="meta font-semibold text-accent-text">Stack</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-rule bg-surface px-3 py-1 text-[11px] font-medium text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

        <section className="rounded-[1.4rem] border border-rule bg-panel p-6 sm:p-8">
          <p className="meta font-semibold text-accent-text">Build</p>
          <h2 className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-ink">
            What I built
          </h2>
          <ul className="mt-5 space-y-3">
            {project.build.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-2xl border border-rule bg-paper p-4 text-sm leading-relaxed text-ink"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-live"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <CaseStudyGallery project={project} />

      <nav
        aria-label="Case studies"
        className="mt-16 grid gap-4 sm:grid-cols-2"
      >
        <Link
          href={`/work/${previous.slug}`}
          className="group rounded-[1.4rem] border border-rule bg-panel p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/35 sm:p-6"
        >
          <span className="meta inline-flex items-center gap-2">
            <ArrowLeft aria-hidden="true" className="h-3 w-3" />
            Previous
          </span>
          <span className="mt-2 block text-lg font-extrabold tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-text">
            {previous.title}
          </span>
        </Link>

        <Link
          href={`/work/${next.slug}`}
          className="group rounded-[1.4rem] border border-rule bg-panel p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/35 sm:p-6 sm:text-right"
        >
          <span className="meta inline-flex items-center gap-2 sm:justify-end">
            Next
            <ArrowRight aria-hidden="true" className="h-3 w-3" />
          </span>
          <span className="mt-2 block text-lg font-extrabold tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-text">
            {next.title}
          </span>
        </Link>
      </nav>

      <div className="section-dark relative mt-14 overflow-hidden rounded-[2rem] px-6 py-10 text-center sm:px-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(71,120,245,0.3),transparent_62%)]"
        />
        <div className="relative">
          <p className="meta font-semibold text-[#9db8ff]">Let&apos;s talk</p>
          <p className="mt-3 text-balance text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl">
            Building something similar?
          </p>
          <Link
            href="/#contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_32px_-14px_rgba(71,120,245,0.95)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-strong"
          >
            Start a conversation
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
