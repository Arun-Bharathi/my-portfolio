import type { CSSProperties } from "react";
import { SKILL_CATEGORIES, SKILLS } from "@/data/portfolio";
import Icon, { type IconName } from "./Icon";
import { Marquee, Stagger, StaggerItem } from "./Motion";
import Section from "./Section";

type Category = (typeof SKILL_CATEGORIES)[number];

const CATEGORY_INFO: Record<Category, { icon: IconName; blurb: string }> = {
  Languages: { icon: "code", blurb: "The foundations I write every day" },
  "Frameworks & Libraries": { icon: "layers", blurb: "Building fast, scalable applications" },
  "UI & Styling": { icon: "palette", blurb: "Polished, consistent interfaces" },
  "Tools & Version Control": { icon: "git", blurb: "Collaboration and clean workflows" },
};

/** Exposes a skill's brand colour to Tailwind classes as var(--brand). */
const brand = (color: string) => ({ "--brand": color }) as CSSProperties;

function Logo({ src, invert, size }: { src: string; invert?: boolean; size: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- remote SVG logos, no optimisation needed
    <img src={src} alt="" width={28} height={28} loading="lazy" className={`${size} ${invert ? "dark:invert" : ""}`} />
  );
}

export default function Skills() {
  return (
    <Section id="skills" icon="layers" title="Technical Skills">
      {/* Scrolling strip of every skill, faded at both edges */}
      <Marquee
        duration={35}
        className="mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] -mx-2 mb-8"
      >
        {SKILLS.map((s) => (
          <span
            key={s.name}
            className="mx-2 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Logo src={s.icon} invert={s.invertInDark} size="h-5 w-5" />
            {s.name}
          </span>
        ))}
      </Marquee>

      <Stagger stagger={0.12} className="grid gap-5 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => {
          const skills = SKILLS.filter((s) => s.category === category);
          if (skills.length === 0) return null;
          const info = CATEGORY_INFO[category];
          return (
            <StaggerItem
              key={category}
              className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-slate-700/80 dark:bg-slate-800/40"
            >
              {/* Soft corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-blue-400/15 blur-2xl"
              />

              <div className="relative mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/25">
                  <Icon name={info.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-slate-900 dark:text-white">{category}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{info.blurb}</p>
                </div>
                <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {skills.length}
                </span>
              </div>

              <ul className="relative grid grid-cols-[repeat(auto-fill,minmax(5.75rem,1fr))] gap-3">
                {skills.map((s) => (
                  <li
                    key={s.name}
                    style={brand(s.color)}
                    className="group relative flex flex-col items-center gap-2 overflow-hidden rounded-xl border border-slate-200/80 bg-white px-2 pt-4 pb-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-(--brand) hover:shadow-[0_10px_24px_-10px_var(--brand)] dark:border-slate-700 dark:bg-slate-800"
                  >
                    {/* Brand-coloured bar that grows in on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-(--brand) transition-transform duration-300 group-hover:scale-x-100"
                    />
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 transition duration-300 group-hover:scale-110 group-hover:bg-[color-mix(in_oklab,var(--brand)_14%,transparent)] dark:bg-slate-900/60">
                      <Logo src={s.icon} invert={s.invertInDark} size="h-7 w-7" />
                    </span>
                    <span className="text-center text-xs font-semibold text-slate-700 dark:text-slate-200">
                      {s.name}
                    </span>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
