import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[1220px] flex-col justify-center px-5 py-24 sm:px-8">
      <p className="meta text-accent-text">404</p>
      <h1 className="mt-4 max-w-[18ch] text-4xl font-semibold tracking-[-0.035em] text-ink sm:text-5xl">
        This page does not exist.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The link may be old, or the project may have moved. The work showcase
        has everything that shipped.
      </p>
      <Link
        href="/#work"
        className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Back to the work
      </Link>
    </div>
  );
}
