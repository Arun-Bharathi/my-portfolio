"use client";

import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from "react";
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useSpring,
  type Variants,
} from "motion/react";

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
export function Float({
  className,
  children,
  delay = 0,
  duration = 6,
  distance = 12,
}: Common & { delay?: number; duration?: number; distance?: number }) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -distance, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Endless horizontal scroll. Children are rendered twice and the track slides
 * by half its width, so the loop is seamless.
 */
export function Marquee({ className, children, duration = 30 }: Common & { duration?: number }) {
  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Tilts slightly towards the cursor in 3D and exposes the cursor position as
 * the CSS variables --x / --y (percent), for spotlight effects in children.
 */
export function TiltCard({ className, children, max = 5 }: Common & { max?: number }) {
  const reduce = useReducedMotion();
  const spring = { stiffness: 200, damping: 20 };
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    e.currentTarget.style.setProperty("--x", `${px * 100}%`);
    e.currentTarget.style.setProperty("--y", `${py * 100}%`);
    if (!reduce) {
      rotateY.set((px - 0.5) * max * 2);
      rotateX.set(-(py - 0.5) * max * 2);
    }
  };
  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}

/** Circular progress ring (0–100) that fills in when scrolled into view. */
export function ProgressRing({
  value,
  size = 64,
  stroke = 6,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  children?: ReactNode;
}) {
  const gradientId = useId();
  const r = (size - stroke) / 2;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className="stroke-slate-200 dark:stroke-slate-700"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: Math.min(Math.max(value, 0), 100) / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

/**
 * Counts the number inside `value` up from 0 when scrolled into view, keeping any
 * prefix/suffix ("~30%" -> "~0%" ... "~30%"). Text without a number is shown as is.
 * The server renders the final value, so it reads correctly without JavaScript.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!el || !match || reduce) return;
    const [, prefix, num, suffix] = match;
    const decimals = (num.split(".")[1] ?? "").length;
    const render = (n: number) => {
      el.textContent = `${prefix}${n.toFixed(decimals)}${suffix}`;
    };
    if (!inView) {
      render(0);
      return;
    }
    const controls = animate(0, parseFloat(num), { duration: 1.4, ease: EASE, onUpdate: render });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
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
