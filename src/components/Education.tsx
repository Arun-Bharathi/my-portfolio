import { EDUCATION } from "@/data/portfolio";
import Icon from "./Icon";
import { Stagger, StaggerItem } from "./Motion";
import Section from "./Section";

/** "Master of Computer Applications (MCA)" -> { name: "Master of Computer Applications", short: "MCA" } */
function splitDegree(degree: string) {
  const match = degree.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  return match ? { name: match[1], short: match[2] } : { name: degree, short: null };
}

export default function Education() {
  return (
    <Section id="education" icon="cap" title="Education">
      <Stagger as="ul" stagger={0.12} className="grid gap-5 sm:grid-cols-2">
        {EDUCATION.map((e) => {
          const { name, short } = splitDegree(e.degree);
          return (
            <StaggerItem
              as="li"
              effect="zoom"
              key={e.degree}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white p-5 pl-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-blue-700"
            >
              {/* Accent bar */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-blue-600 to-blue-400"
              />

              <div className="flex items-start justify-between gap-3">
                <span className="flex h-14 min-w-14 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-blue-400 px-2 text-sm font-bold tracking-wide text-white shadow-md shadow-blue-600/25 transition group-hover:scale-105">
                  {short ?? <Icon name="cap" className="h-6 w-6" />}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium whitespace-nowrap text-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
                  <Icon name="calendar" className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  {e.period}
                </span>
              </div>

              <h3 className="mt-4 text-lg leading-snug font-bold text-slate-900 dark:text-white">
                {name}
              </h3>
              <p className="mt-1.5 flex flex-1 items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                <Icon name="building" className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                {e.school}
              </p>

              <div className="mt-4 border-t border-dashed border-slate-200 pt-4 dark:border-slate-700">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                  <Icon name="award" className="h-4 w-4" />
                  {e.score}
                </span>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
