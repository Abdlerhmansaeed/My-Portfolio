"use client";

import { m } from "motion/react";
import { Briefcase, GraduationCap } from "lucide-react";
import { experiences } from "@/data/content";
import { Reveal } from "./motion-provider";

export function ExperienceLog() {
  return (
    <section id="experience" className="scroll-mt-24">
      <Reveal>
        <p className="meta text-accent-text">Experience</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Career &amp;{" "}
          <span className="font-serif font-normal italic">foundations</span>
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Commercial Flutter engineering work alongside formal Computer Science
          training.
        </p>
      </Reveal>

      <div className="relative mt-10 space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:w-px before:bg-rule sm:before:left-6">
        {experiences.map((item, idx) => {
          const isEducation = item.type === "education";
          return (
            <m.article
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-14 sm:pl-16"
            >
              <span
                aria-hidden="true"
                className={`absolute left-1 top-6 flex h-8 w-8 items-center justify-center rounded-full border sm:left-2 ${
                  item.current
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-rule bg-panel text-muted"
                }`}
              >
                {isEducation ? (
                  <GraduationCap className="h-4 w-4" />
                ) : (
                  <Briefcase className="h-4 w-4" />
                )}
              </span>

              <div className="rounded-2xl border border-rule bg-panel p-6 transition-colors duration-200 hover:border-accent/60">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-accent-text">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="meta rounded-full bg-surface px-3 py-1">
                      {item.period}
                    </span>
                    {item.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-live-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-live">
                        <span className="h-1.5 w-1.5 rounded-full bg-live" />
                        Current
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-muted">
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
                      className="rounded-full bg-surface px-2.5 py-1 font-mono text-[10px] text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </m.article>
          );
        })}
      </div>
    </section>
  );
}
