import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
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

  const image =
    project.image ?? project.screenshots?.[0]?.src ?? undefined;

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

  return (
    <article className="mx-auto max-w-[1220px] px-5 sm:px-8">
      <div className="pt-8">
        <Link
          href="/#work"
          className="meta inline-flex items-center gap-2 rounded-full border border-rule bg-panel px-4 py-2 text-ink transition-colors duration-200 hover:border-accent-text hover:text-accent-text"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          All work
        </Link>
      </div>

      <header className="mt-8 grid items-center gap-12 border-b border-rule pb-12 lg:grid-cols-[minmax(0,1.1fr)_auto] lg:gap-16">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-rule bg-panel px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-live" />
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink">
              {project.domain} · {project.badge}
            </span>
          </div>

          <h1 className="mt-5 max-w-[16ch] text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem]">
            {project.title}
          </h1>

          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-muted">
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
                      ? "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-medium text-accent-ink transition-opacity hover:opacity-90"
                      : "inline-flex items-center gap-2 rounded-full border border-rule bg-panel px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-accent-text hover:text-accent-text"
                  }
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              ))
            ) : (
              <span className="rounded-full border border-rule bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
                {project.badge}
              </span>
            )}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-rule pt-6 sm:grid-cols-4">
            <div className="rounded-2xl border border-rule bg-panel p-4">
              <dt className="meta">Role</dt>
              <dd className="mt-1.5 text-sm leading-snug text-ink">
                {project.role}
              </dd>
            </div>
            <div className="rounded-2xl border border-rule bg-panel p-4">
              <dt className="meta">Scope</dt>
              <dd className="mt-1.5 text-sm leading-snug text-ink">
                {project.scope}
              </dd>
            </div>
            <div className="rounded-2xl border border-rule bg-panel p-4">
              <dt className="meta">Platform</dt>
              <dd className="mt-1.5 text-sm leading-snug text-ink">
                {project.platform}
              </dd>
            </div>
            <div className="rounded-2xl border border-rule bg-panel p-4">
              <dt className="meta">Status</dt>
              <dd className="mt-1.5 text-sm leading-snug text-ink">
                {project.badge}
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex justify-center rounded-3xl border border-rule bg-surface p-5 sm:p-7">
          <PhoneMockup project={project} showCaseLink={false} />
        </div>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
        <div className="space-y-6">
          <section className="rounded-2xl border border-rule bg-panel p-6">
            <h2 className="text-lg font-semibold tracking-tight text-ink">
              Context
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.context}
            </p>
          </section>

          <section className="rounded-2xl border border-rule bg-panel p-6">
            <h2 className="text-lg font-semibold tracking-tight text-ink">
              Result
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.result}
            </p>
          </section>

          <section className="rounded-2xl border border-rule bg-panel p-6">
            <h2 className="text-lg font-semibold tracking-tight text-ink">
              Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-surface px-3 py-1 font-mono text-[11px] text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

        <section className="rounded-2xl border border-rule bg-panel p-6 sm:p-8">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            What I built
          </h2>
          <ul className="mt-5 space-y-4">
            {project.build.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border border-rule bg-surface p-4 text-sm leading-relaxed text-ink"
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
          className="group rounded-2xl border border-rule bg-panel p-5 transition-colors hover:border-accent-text"
        >
          <span className="meta inline-flex items-center gap-2">
            <ArrowLeft aria-hidden="true" className="h-3 w-3" />
            Previous
          </span>
          <span className="mt-2 block text-lg font-semibold tracking-tight text-ink group-hover:text-accent-text">
            {previous.title}
          </span>
        </Link>

        <Link
          href={`/work/${next.slug}`}
          className="group rounded-2xl border border-rule bg-panel p-5 transition-colors hover:border-accent-text sm:text-right"
        >
          <span className="meta inline-flex items-center gap-2 sm:justify-end">
            Next
            <ArrowRight aria-hidden="true" className="h-3 w-3" />
          </span>
          <span className="mt-2 block text-lg font-semibold tracking-tight text-ink group-hover:text-accent-text">
            {next.title}
          </span>
        </Link>
      </nav>

      <div className="mt-12 rounded-3xl border border-rule bg-surface p-8 text-center">
        <p className="text-2xl font-semibold tracking-tight text-ink">
          Building something similar?
        </p>
        <Link
          href="/#contact"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
        >
          Start a project
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
