import Image from "next/image";
import type { ProjectItem } from "@/data/content";

interface ProjectPlateProps {
  project: ProjectItem;
  priority?: boolean;
}

export function ProjectPlate({ project, priority }: ProjectPlateProps) {
  const screenshots = project.screenshots ?? [];

  if (screenshots.length > 0) {
    const shown = screenshots.slice(0, 2);

    return (
      <div
        className={
          shown.length > 1
            ? "grid grid-cols-2 items-start gap-3 sm:gap-4"
            : "flex justify-center"
        }
      >
        {shown.map((shot, index) => (
          <div
            key={shot.src}
            className="overflow-hidden rounded-2xl border border-rule bg-panel"
          >
            <Image
              src={shot.src}
              alt={`${project.title} screen ${index + 1}`}
              width={shot.width}
              height={shot.height}
              sizes="(max-width: 640px) 45vw, 260px"
              priority={priority && index === 0}
              className="h-auto w-full"
            />
          </div>
        ))}
      </div>
    );
  }

  if (project.image) {
    return (
      <div className="flex aspect-[5/2] flex-col justify-between rounded-3xl border border-rule bg-panel p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <span className="meta text-accent-text">{project.domain}</span>
          <span className="rounded-full bg-live-soft px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-live">
            {project.badge}
          </span>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-rule bg-white p-2.5 shadow-sm sm:h-24 sm:w-24">
            <Image
              src={project.image}
              alt={`${project.title} app icon`}
              fill
              sizes="96px"
              priority={priority}
              className="object-contain"
            />
          </div>
        </div>

        <div className="flex items-end justify-between gap-4">
          <span className="meta">{project.type}</span>
          <span className="meta">{project.scope}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[2/1] flex-col items-center justify-center gap-3 rounded-3xl border border-rule bg-panel p-10 text-center">
      <span className="meta text-accent-text">{project.type}</span>
      <span className="text-lg font-semibold tracking-tight text-ink">
        {project.title}
      </span>
    </div>
  );
}
