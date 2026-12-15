import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { currentPosition, stats } from "@/data/content";
import { CountUp, Reveal } from "./motion-provider";

export function StatsBand() {
  return (
    <section aria-label="Key facts" className="border-b border-rule bg-paper">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <dl className="grid sm:grid-cols-3 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.12fr)]">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col-reverse gap-1.5 py-7 sm:py-9 ${
                  index > 0
                    ? "border-t border-rule sm:border-l sm:border-t-0 sm:pl-7 lg:pl-9"
                    : ""
                } sm:pr-6`}
              >
                <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {stat.label}
                </dt>
                <dd>
                  <span className="block text-4xl font-extrabold leading-none tracking-[-0.05em] text-ink sm:text-[2.9rem] lg:text-5xl">
                    <CountUp value={stat.value} />
                  </span>
                  <span className="mt-2 block max-w-[30ch] text-xs leading-relaxed text-muted sm:text-[13px]">
                    {stat.detail}
                  </span>
                </dd>
              </div>
            ))}

            {currentPosition && (
              <div className="flex flex-col justify-center gap-2 border-t border-rule py-7 sm:col-span-3 sm:py-8 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-9 lg:pr-0">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#4778f5]"
                  />
                  Currently
                </span>
                <p className="text-base font-bold tracking-tight text-ink">
                  {currentPosition.role} · {currentPosition.company}
                </p>
                <p className="text-[13px] leading-relaxed text-muted">
                  {currentPosition.period}
                </p>
                <Link
                  href="/#contact"
                  className="group mt-1 inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-accent-text transition-colors hover:text-accent-strong"
                >
                  Let&apos;s talk
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            )}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
