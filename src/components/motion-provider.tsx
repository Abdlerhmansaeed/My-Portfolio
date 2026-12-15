"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  LazyMotion,
  MotionConfig,
  animate,
  domAnimation,
  m,
  useInView,
  useReducedMotion,
} from "motion/react";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** GPU-composited scroll reveal tuned for 60fps on mobile devices. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
}: RevealProps) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const staggerChild = {
  hidden: { opacity: 0, y: 12, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/** One observer for the list; children animate in sequence. */
export function StaggerList({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.ul
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className={className}
    >
      {children}
    </m.ul>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.li variants={staggerChild} className={className}>
      {children}
    </m.li>
  );
}

/**
 * Counts a zero-padded number up once it scrolls into view. Writes to the DOM
 * directly, so it never re-renders React. Server HTML keeps the final value.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const target = Number.parseInt(value, 10);

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduceMotion || Number.isNaN(target)) return;
    const pad = value.length;
    const controls = animate(0, target, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (n) => {
        el.textContent = String(Math.round(n)).padStart(pad, "0");
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, target, value]);

  return <span ref={ref}>{value}</span>;
}

/** Horizontal timeline rail (lg+) that draws in from the left once. */
export function TimelineRail() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-4 top-4 hidden h-px bg-rule lg:block"
    >
      <m.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="block h-full origin-left bg-gradient-to-r from-accent via-[#7fa2ff] to-rule"
      />
    </div>
  );
}
