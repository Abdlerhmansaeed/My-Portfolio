import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-dark relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="absolute -right-20 top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(71,120,245,0.26),transparent_66%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[70vh] max-w-[1240px] flex-col justify-center px-5 pb-20 pt-36 sm:px-8 sm:pt-40">
        <p className="meta font-semibold text-[#9db8ff]">404</p>
        <h1 className="mt-4 max-w-[18ch] text-balance text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-5xl">
          This page does not exist.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#b6bfd6] sm:text-base">
          The link may be old, or the project may have moved. The project
          showcase has everything that shipped.
        </p>
        <Link
          href="/#projects"
          className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-strong"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to projects
        </Link>
      </div>
    </section>
  );
}
