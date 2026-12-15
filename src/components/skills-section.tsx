import { skillGroups } from "@/data/content";
import { Reveal, StaggerItem, StaggerList } from "./motion-provider";
import { SkillIcon, skillColor } from "./skill-icon";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-y border-rule bg-accent-soft/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="meta font-semibold text-accent-text">
              Technologies &amp; Skills
            </p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.5rem] lg:leading-[1.1]">
              The toolkit behind the work.
            </h2>
            <p className="mx-auto mt-4 max-w-[54ch] text-[15px] leading-relaxed text-body sm:text-base">
              Mobile, backend, architecture, data and delivery — the tools used
              across the projects above.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.title}
              delay={Math.min(index * 0.05, 0.2)}
              className={`h-full ${
                index < 3 ? "lg:col-span-2" : "lg:col-span-3"
              } ${index === skillGroups.length - 1 ? "md:max-lg:col-span-2" : ""}`}
            >
              <article className="h-full rounded-[1.75rem] border border-rule bg-panel p-5 shadow-[0_26px_60px_-46px_rgba(23,27,45,0.4)] sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-bold tracking-[-0.01em] text-ink sm:text-lg">
                    {group.title}
                  </h3>
                  <span className="meta">
                    {String(group.items.length).padStart(2, "0")} skills
                  </span>
                </div>

                <StaggerList className="mt-5 grid grid-cols-2 gap-2.5">
                  {group.items.map((item) => (
                    <StaggerItem key={item}>
                      <div
                        className="group/tile flex h-full items-center gap-3 rounded-2xl border border-rule bg-paper px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/35 hover:bg-panel hover:shadow-[0_14px_28px_-22px_rgba(23,27,45,0.5)]"
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ease-out group-hover/tile:-rotate-6 group-hover/tile:scale-110"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${skillColor(item)} 13%, transparent)`,
                        }}
                      >
                        <SkillIcon name={item} className="h-[18px] w-[18px]" />
                      </span>
                      <span className="text-[13px] font-semibold leading-tight text-ink sm:text-sm">
                        {item}
                      </span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerList>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
