import { Briefcase, GraduationCap, Quote } from "lucide-react";
import { experiences, testimonials } from "@/data/content";
import { Reveal } from "./motion-provider";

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
              Commercial Flutter engineering work alongside formal Computer
              Science training.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Timeline */}
          <div className="relative space-y-4 before:absolute before:bottom-8 before:left-4 before:top-8 before:w-px before:bg-rule lg:col-span-7">
            {experiences.map((item, index) => {
              const isEducation = item.type === "education";
              return (
                <Reveal
                  key={`${item.company}-${item.role}`}
                  delay={Math.min(index * 0.06, 0.2)}
                >
                  <article className="relative pl-12 sm:pl-14">
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-5 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                        item.current
                          ? "border-accent bg-accent text-white shadow-[0_0_0_4px_var(--accent-soft)]"
                          : "border-rule bg-panel text-muted"
                      }`}
                    >
                      {isEducation ? (
                        <GraduationCap className="h-4 w-4" />
                      ) : (
                        <Briefcase className="h-4 w-4" />
                      )}
                    </span>

                    <div className="rounded-[1.4rem] border border-rule bg-panel p-5 transition-colors duration-200 hover:border-accent/30 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <span className="meta rounded-full bg-surface px-3 py-1">
                          {item.period}
                        </span>
                        {item.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-live-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-live">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-current"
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

                      <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-body">
                        {item.summary}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex gap-2.5 text-sm leading-relaxed text-ink"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-rule pt-4">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-muted"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Testimonials */}
          <Reveal className="lg:col-span-5" delay={0.08}>
            <div id="testimonials" className="scroll-mt-28">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="meta font-semibold text-accent-text">
                    Feedback
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-ink">
                    What collaborators say
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                  <Quote aria-hidden="true" className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Role-attributed feedback from leads and managers across shipped
                projects.
              </p>

              <div className="mt-6 space-y-4">
                {testimonials.map((item, index) => (
                  <figure
                    key={item.quote}
                    className="rounded-[1.4rem] border border-rule bg-panel p-5 transition-colors duration-200 hover:border-accent/25 sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-accent-text">
                        {item.project}
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <blockquote className="mt-4 text-[15px] leading-relaxed text-ink">
                      “{item.quote}”
                    </blockquote>

                    <figcaption className="mt-5 flex items-center gap-3 border-t border-rule pt-4">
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
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
