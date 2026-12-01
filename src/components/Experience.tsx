import { EXPERIENCE } from "@/data/portfolio";
import Icon from "./Icon";
import { Stagger, StaggerItem } from "./Motion";
import Section from "./Section";

/** "Genrichers Innovations Pvt. Ltd" -> "GI" */
function initials(company: string) {
  return company
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/** "Impacteers – AI Powered B2T Platform" -> ["Impacteers", "AI Powered B2T Platform"] */
function splitProject(name: string) {
  const [title, ...rest] = name.split(/\s+[–-]\s+/);
  return { title, subtitle: rest.join(" – ") };
}

export default function Experience() {
  return (
    <Section id="experience" icon="briefcase" title="Work Experience">
      {/* Timeline: a fading gradient line (::before) with a glowing dot per job */}
      <Stagger
        as="ol"
        stagger={0.15}
        className="relative space-y-8 before:absolute before:top-8 before:bottom-0 before:left-2.75 before:w-0.5 before:rounded-full before:bg-linear-to-b before:from-blue-600 before:via-blue-500/50 before:to-transparent dark:before:from-blue-500 dark:before:via-blue-500/40"
      >
        {EXPERIENCE.map((job, i) => {
          const current = /present/i.test(job.period);
          return (
            <StaggerItem as="li" key={job.company} className="relative pl-10">
              <span
                aria-hidden="true"
                className="absolute top-6 left-0 flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 ring-4 ring-white dark:bg-blue-950 dark:ring-slate-900"
              >
                {current && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-blue-500/30 motion-reduce:hidden" />
                )}
                <span className="relative h-2.5 w-2.5 rounded-full bg-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.8)] dark:bg-blue-400" />
              </span>

              <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/5 sm:p-6 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-blue-900">
                {/* Job header */}
                <header className="flex flex-wrap items-start gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-cyan-500 text-lg font-bold text-white shadow-md shadow-blue-600/25">
                    {initials(job.company)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{job.role}</h3>
                      {current && (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="font-semibold text-blue-600 dark:text-blue-400">{job.company}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-sm font-medium whitespace-nowrap text-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
                      <Icon name="calendar" className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      {job.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <Icon name="code" className="h-3.5 w-3.5" />
                      {job.projects.length} {job.projects.length === 1 ? "project" : "projects"}
                    </span>
                  </div>
                </header>

                {/* Projects */}
                <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 dark:border-slate-700">
                  {job.projects.map((project, j) => {
                    const { title, subtitle } = splitProject(project.name);
                    return (
                      <details
                        key={project.name}
                        open={i === 0 && j === 0}
                        className="group rounded-xl border border-slate-200/80 bg-slate-50/60 transition open:border-blue-200 open:bg-blue-50/40 dark:border-slate-700 dark:bg-slate-900/40 dark:open:border-blue-900 dark:open:bg-blue-950/20"
                      >
                        <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:text-blue-400 dark:ring-slate-700">
                            <Icon name="layers" className="h-5 w-5" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold text-slate-900 dark:text-white">{title}</span>
                            {subtitle && (
                              <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                                {subtitle}
                              </span>
                            )}
                          </span>
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-blue-600 ring-1 ring-slate-200 transition group-open:rotate-180 group-open:bg-blue-600 group-open:text-white group-open:ring-blue-600 dark:bg-slate-800 dark:text-blue-400 dark:ring-slate-700">
                            <Icon name="chevronDown" className="h-4 w-4" />
                          </span>
                        </summary>
                        <ul className="space-y-2.5 px-4 pt-1 pb-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          {project.points.map((point) => (
                            <li key={point} className="flex gap-2.5">
                              <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                                <Icon name="check" className="h-3 w-3" stroke={3} />
                              </span>
                              {point}
                            </li>
                          ))}
                        </ul>
                      </details>
                    );
                  })}
                </div>
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
