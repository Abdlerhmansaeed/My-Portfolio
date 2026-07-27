import { motion } from "framer-motion";
import clsx from "clsx";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div
      className={clsx("flex flex-col gap-2", {
        "items-center text-center": isCenter,
      })}
    >
      {eyebrow ? (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
          <span>{eyebrow}</span>
        </motion.div>
      ) : null}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="text-3xl font-semibold tracking-tight text-black dark:text-white sm:text-4xl"
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="max-w-3xl text-base text-neutral-500 dark:text-neutral-400"
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}
