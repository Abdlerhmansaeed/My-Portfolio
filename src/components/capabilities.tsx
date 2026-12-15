"use client";

import { m } from "motion/react";
import {
  Check,
  Code2,
  Cpu,
  Gauge,
  Layers,
  Rocket,
  Server,
} from "lucide-react";
import { services, skillGroups } from "@/data/content";
import { Reveal } from "./motion-provider";

const serviceIcons = [Rocket, Layers, Server, Gauge, Cpu, Code2];

export function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-24">
      <Reveal>
        <p className="meta text-accent-text">Capabilities</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          How I build &amp;{" "}
          <span className="font-serif font-normal italic">ship</span>
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          End-to-end Flutter engineering: clean architecture, real-time APIs,
          60fps performance profiling, and store delivery.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, idx) => {
          const Icon = serviceIcons[idx % serviceIcons.length];
          return (
            <m.div
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.4,
                delay: Math.min(idx * 0.05, 0.25),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl border border-rule bg-panel p-6 transition-transform duration-200 hover:-translate-y-0.5 hover:border-accent"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="meta">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>

              <ul className="mt-5 space-y-2 border-t border-rule pt-4">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-snug text-ink"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-live"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </m.div>
          );
        })}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-12 rounded-3xl border border-rule bg-surface p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-semibold tracking-tight text-ink">
              Technical stack
            </h3>
            <span className="meta">Production toolkit</span>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-rule bg-panel p-4"
              >
                <h4 className="meta text-accent-text">{group.title}</h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
