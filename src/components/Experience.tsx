import { EXPERIENCE } from "@/data/portfolio";
import Icon from "./Icon";
import { Stagger, StaggerItem } from "./Motion";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" icon="briefcase" title="Work Experience">
      {/* Timeline: a fading gradient line (::before) with a glowing dot per job */}
      <Stagger
        as="ol"
        stagger={0.15}
        className="relative space-y-10 before:absolute before:top-3 before:bottom-0 before:left-2.75 before:w-0.5 before:rounded-full before:bg-linear-to-b before:from-blue-600 before:via-blue-500/50 before:to-transparent sm:ml-14 dark:before:from-blue-500 dark:before:via-blue-500/40"
      >
        {EXPERIENCE.map((job, i) => (
          <StaggerItem
            as="li"
            key={job.company}
            className="relative grid gap-4 pl-10 md:grid-cols-[16rem_1fr] md:gap-8"
          >
            <span
              aria-hidden="true"
              className="absolute top-0.5 left-0 flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 ring-4 ring-white dark:bg-blue-950 dark:ring-slate-900"
            >
              {i === 0 && (
                <span className="absolute inset-0 animate-ping rounded-full bg-blue-500/30 motion-reduce:hidden" />
              )}
              <span className="relative h-2.5 w-2.5 rounded-full bg-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.8)] dark:bg-blue-400" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{job.role}</h3>
              <p className="font-semibold text-blue-600 dark:text-blue-400">{job.company}</p>
              <span className="mt-2 inline-block rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium whitespace-nowrap text-slate-800 dark:bg-blue-950/60 dark:text-slate-200">
                {job.period}
              </span>
            </div>

            <div className="space-y-3">
              {job.projects.map((project, j) => (
                <details
                  key={project.name}
                  open={i === 0 && j === 0}
                  className="group rounded-xl border border-slate-200/80 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/50"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-slate-900 dark:text-white [&::-webkit-details-marker]:hidden">
                    <span>Project: {project.name}</span>
                    <Icon
                      name="chevronDown"
                      className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 marker:text-blue-600 dark:marker:text-blue-400 dark:text-slate-300">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
