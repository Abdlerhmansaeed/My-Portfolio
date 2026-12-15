import { Briefcase, GraduationCap, Quote } from "lucide-react";
import { experiences, testimonials } from "@/data/content";
import { Reveal, TimelineRail } from "./motion-provider";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="meta font-semibold text-accent-text">Experience</p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.5rem] lg:leading-[1.1]">
              Career &amp; foundations.
            </h2>
            <p className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-body sm:text-base">
              Commercial mobile and backend engineering alongside formal
              Computer Science training.
            </p>
          </div>
        </Reveal>

        {/* Timeline: vertical on mobile, a horizontal row on large screens */}
        <div role="list" className="relative mt-10 grid gap-5 before:absolute before:bottom-6 before:left-4 before:top-6 before:w-px before:bg-rule lg:grid-cols-3 lg:gap-6 lg:before:hidden">
          <TimelineRail />
          {experiences.map((item, index) => {
            const isEducation = item.type === "education";
            return (
              <Reveal
                key={`${item.company}-${item.role}`}
                delay={Math.min(index * 0.08, 0.24)}
                className="h-full"
              >
                <div role="listitem" className="relative flex h-full flex-col pl-12 lg:pl-0">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-5 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 lg:relative lg:top-0 lg:mb-4 ${
                      item.current
                        ? "border-accent bg-accent text-white shadow-[0_0_0_5px_var(--accent-soft)]"
                        : "border-rule bg-panel text-muted"
                    }`}
                  >
                    {item.current && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-30" />
                    )}
                    {isEducation ? (
                      <GraduationCap className="relative h-4 w-4" />
                    ) : (
                      <Briefcase className="relative h-4 w-4" />
                    )}
                  </span>

                  <article className="group flex flex-1 flex-col rounded-[1.4rem] border border-rule bg-panel p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_28px_56px_-38px_rgba(23,27,45,0.55)] sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <span className="meta rounded-full bg-surface px-3 py-1">
                        {item.period}
                      </span>
                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-live-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-live">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 animate-pulse rounded-full bg-current"
                          />
                          Current
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-lg font-extrabold tracking-[-0.02em] text-ink sm:text-xl">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-accent-text">
                      {item.company}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-body">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-2.5 text-[13px] leading-relaxed text-ink"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div aria-hidden="true" className="min-h-5 flex-1" />
                    <div className="flex flex-wrap gap-1.5 border-t border-rule pt-4">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-muted"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Feedback: a full-width row under the timeline */}
        <div id="testimonials" className="mt-16 scroll-mt-28 sm:mt-20">
          <Reveal>
            <div className="flex items-end justify-between gap-4 border-b border-rule pb-4">
              <div>
                <p className="meta font-semibold text-accent-text">Feedback</p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-[1.75rem]">
                  What collaborators say
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Role-attributed feedback from leads and managers across
                  shipped projects.
                </p>
              </div>
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text sm:flex">
                <Quote aria-hidden="true" className="h-5 w-5" />
              </span>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal
                key={item.quote}
                delay={Math.min(index * 0.08, 0.24)}
                className="h-full"
              >
                <figure className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-rule bg-panel p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_28px_56px_-38px_rgba(23,27,45,0.55)] sm:p-6">
                  <Quote
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-2 h-20 w-20 rotate-180 text-accent-text opacity-[0.07] transition-transform duration-500 group-hover:-rotate-[170deg] group-hover:scale-110"
                  />
                  <span className="relative inline-flex w-fit items-center rounded-full bg-accent-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-accent-text">
                    {item.project}
                  </span>

                  <blockquote className="relative mt-4 text-[15px] leading-relaxed text-ink">
                    “{item.quote}”
                  </blockquote>

                  <div aria-hidden="true" className="min-h-5 flex-1" />
                  <figcaption className="flex items-center gap-3 border-t border-rule pt-4">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-[11px] font-bold text-ink"
                    >
                      {initials(item.name)}
                    </span>
                    <div>
                      <span className="block text-sm font-bold text-ink">
                        {item.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted">
                        {item.role}
                      </span>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
