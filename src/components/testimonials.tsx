"use client";

import { m } from "motion/react";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/content";
import { Reveal } from "./motion-provider";

export function Testimonials() {
  return (
    <section id="feedback" className="scroll-mt-24">
      <Reveal>
        <p className="meta text-accent-text">Feedback</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Team &amp; lead{" "}
          <span className="font-serif font-normal italic">notes</span>
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Role-attributed feedback from leads and managers across shipped
          projects.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {testimonials.map((item, idx) => (
          <m.figure
            key={item.quote}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.4,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-between rounded-2xl border border-rule bg-panel p-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-warm-soft text-warm">
                  <Quote className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  {item.project}
                </span>
              </div>
              <blockquote className="mt-5 text-sm leading-relaxed text-ink">
                “{item.quote}”
              </blockquote>
            </div>

            <figcaption className="mt-6 border-t border-rule pt-4">
              <span className="block text-sm font-semibold text-ink">
                {item.name}
              </span>
              <span className="mt-0.5 block text-xs text-muted">
                {item.role}
              </span>
            </figcaption>
          </m.figure>
        ))}
      </div>
    </section>
  );
}
