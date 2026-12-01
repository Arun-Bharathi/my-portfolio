"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion, type Variants } from "motion/react";

/*
 * Small animation building blocks (Motion, formerly Framer Motion) that server
 * components can use without becoming client components themselves.
 */

const EASE = [0.2, 0.7, 0.2, 1] as const;
const VIEWPORT = { once: true, margin: "0px 0px -10% 0px" } as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const zoomIn: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.94 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } },
};

const container = (stagger: number, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

/** Respects the visitor's "reduce motion" setting for every animation below. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type Common = { className?: string; children: ReactNode };

/** Fades its content up once it scrolls into view. */
export function Reveal({ className, children }: Common) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

const containers = { div: motion.div, ul: motion.ul, ol: motion.ol };
const items = { div: motion.div, li: motion.li };

/**
 * Animates its <StaggerItem> children one after another.
 * `onLoad` plays on page load instead of waiting to scroll into view.
 */
export function Stagger({
  as = "div",
  className,
  children,
  stagger = 0.08,
  delay = 0,
  onLoad = false,
}: Common & { as?: keyof typeof containers; stagger?: number; delay?: number; onLoad?: boolean }) {
  const Tag = containers[as];
  return (
    <Tag
      className={className}
      variants={container(stagger, delay)}
      initial="hidden"
      {...(onLoad ? { animate: "visible" } : { whileInView: "visible", viewport: VIEWPORT })}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  as = "div",
  className,
  children,
  effect = "fadeUp",
}: Common & { as?: keyof typeof items; effect?: "fadeUp" | "zoom" }) {
  const Tag = items[as];
  return (
    <Tag className={className} variants={effect === "zoom" ? zoomIn : fadeUp}>
      {children}
    </Tag>
  );
}

/** Zooms in on load, then floats gently up and down. */
export function FloatIn({
  className,
  innerClassName,
  children,
  delay = 0.2,
}: Common & { innerClassName?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      <motion.div
        className={innerClassName}
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, delay: delay + 0.9, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Floats gently up and down forever. */
export function Float({ className, children }: Common) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

/** Slowly drifting background glow. */
export function Drift({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      className={className}
      animate={{ x: [0, -40, 0], y: [0, 30, 0], scale: [1, 1.08, 1] }}
      transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
