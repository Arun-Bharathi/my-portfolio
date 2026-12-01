import { SKILL_CATEGORIES, SKILLS } from "@/data/portfolio";
import Icon, { type IconName } from "./Icon";
import { Stagger, StaggerItem } from "./Motion";
import Section from "./Section";

const CATEGORY_ICONS: Record<(typeof SKILL_CATEGORIES)[number], IconName> = {
  Languages: "code",
  "Frameworks & Libraries": "layers",
  "UI & Styling": "palette",
  "Tools & Version Control": "git",
};

export default function Skills() {
  return (
    <Section id="skills" icon="layers" title="Technical Skills">
      <Stagger stagger={0.12} className="grid gap-5 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => {
          const skills = SKILLS.filter((s) => s.category === category);
          if (skills.length === 0) return null;
          return (
            <StaggerItem
              key={category}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-slate-700/80 dark:bg-slate-800/40"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-blue-400 text-white shadow-md shadow-blue-600/25">
                  <Icon name={CATEGORY_ICONS[category]} className="h-5 w-5" />
                </span>
                <h3 className="font-bold text-slate-900 dark:text-white">{category}</h3>
                <span className="ml-auto rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {skills.length}
                </span>
              </div>

              <ul className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-3">
                {skills.map((s) => (
                  <li
                    key={s.name}
                    className="group flex flex-col items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-2 py-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-600/10 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-700"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 transition duration-300 group-hover:scale-110 group-hover:bg-blue-50 dark:bg-slate-900/60 dark:group-hover:bg-blue-950/60">
                      {/* eslint-disable-next-line @next/next/no-img-element -- remote SVG logos, no optimisation needed */}
                      <img
                        src={s.icon}
                        alt=""
                        width={28}
                        height={28}
                        loading="lazy"
                        className={`h-7 w-7 ${s.invertInDark ? "dark:invert" : ""}`}
                      />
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
