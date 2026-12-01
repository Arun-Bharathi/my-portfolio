"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import Icon from "./Icon";

function ThemeToggle() {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {}
  };

  // Both icons always sit in the track; the knob slides under the active one.
  // Its position comes from the `dark` class via CSS, so it is right on first paint.
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Switch light / dark mode"
      className="relative flex h-9 w-17 items-center justify-between rounded-full border border-slate-200 bg-slate-100 px-2.25 shadow-inner transition-colors dark:border-slate-700 dark:bg-slate-800"
    >
      <span
        aria-hidden="true"
        className="absolute top-0.75 left-0.75 h-7 w-7 rounded-full bg-white shadow-md transition-transform duration-300 dark:translate-x-8 dark:bg-slate-950 dark:ring-1 dark:ring-blue-500/40"
      />
      <Icon name="sun" className="relative h-4 w-4 text-amber-500 transition-colors dark:text-slate-500" />
      <Icon name="moon" className="relative h-4 w-4 text-slate-400 transition-colors dark:text-blue-300" />
    </button>
  );
}

export default function Header() {
  const [active, setActive] = useState("#home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Thin progress bar showing how far down the page the visitor is
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  // Highlight the nav link of the section currently in view
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Solid, shadowed header once the page is scrolled; transparent at the very top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: "-100%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open
          ? "border-slate-200/70 bg-white/80 shadow-lg shadow-slate-900/5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#home" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-cyan-500 text-sm font-bold text-white shadow-md shadow-blue-600/30 transition group-hover:rotate-6">
            {PROFILE.initials}
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-bold text-slate-900 dark:text-white">{PROFILE.name}</span>
            <span className="block text-xs font-medium text-slate-500 lg:hidden xl:block dark:text-slate-400">
              Software Developer
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 rounded-full border border-slate-200/80 bg-white/60 p-1 shadow-sm backdrop-blur lg:flex dark:border-slate-800 dark:bg-slate-900/60">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="relative">
              {active === link.href && (
                <motion.span
                  layoutId="nav-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-linear-to-r from-blue-600 to-cyan-500 shadow-md shadow-blue-600/25"
                />
              )}
              <a
                href={link.href}
                onClick={() => setActive(link.href)}
                aria-current={active === link.href ? "true" : undefined}
                className={`relative block rounded-full px-3 py-1.5 text-sm font-medium transition-colors xl:px-3.5 ${
                  active === link.href
                    ? "text-white"
                    : "text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-blue-600 xl:inline-flex dark:bg-white dark:text-slate-900 dark:hover:bg-blue-400"
          >
            Let&apos;s Talk
            <Icon name="arrowRight" className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white/70 lg:hidden dark:border-slate-700 dark:bg-slate-800/70"
          >
            <span className={`h-0.5 w-5 bg-slate-900 transition dark:bg-white ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-slate-900 transition dark:bg-white ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-slate-900 transition dark:bg-white ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-slate-200 px-4 lg:hidden dark:border-slate-800"
          >
            <ul className="grid gap-1 py-3 sm:grid-cols-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => {
                      setActive(link.href);
                      setOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 font-medium ${
                      active === link.href
                        ? "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400"
                        : "text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    {link.label}
                    {active === link.href && <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-blue-600 to-cyan-400"
      />
    </motion.header>
  );
}
