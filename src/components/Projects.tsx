import { PROJECTS } from "@/data/portfolio";
import Icon from "./Icon";
import { Stagger, StaggerItem } from "./Motion";
import Section from "./Section";

// Banner gradients, cycled per card (all within the site's blue palette)
const ACCENTS = [
  "from-blue-600 to-cyan-500",
  "from-indigo-600 to-blue-500",
  "from-sky-600 to-indigo-500",
];

export default function Projects() {
  return (
    <Section
      id="projects"
      icon="code"
      title="Projects"
      action={
        <a
          href="https://github.com/Arun-Bharathi?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700"
        >
          View All Projects
          <Icon name="arrowRight" className="h-4 w-4" />
        </a>
      }
    >
      <Stagger as="ul" stagger={0.1} className="grid gap-6 md:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <StaggerItem
            as="li"
            effect="zoom"
            key={p.title}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-600/10 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-700"
          >
            {/* Cover banner */}
            <div className={`relative h-32 overflow-hidden bg-linear-to-br ${ACCENTS[i % ACCENTS.length]}`}>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.22)_1px,transparent_1px)] bg-size-[14px_14px]"
              />
              <Icon
                name={p.icon}
                stroke={1.5}
                className="absolute -right-5 -bottom-8 h-36 w-36 rotate-12 text-white/15 transition duration-500 group-hover:scale-110 group-hover:rotate-0"
              />
              <span className="absolute top-4 left-5 font-mono text-sm font-semibold text-white/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              {p.href && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${p.title}`}
                  className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white hover:text-blue-600"
                >
                  <Icon name="external" className="h-4 w-4" />
                </a>
              )}
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col px-5 pb-5">
              <span className="relative -mt-7 flex h-14 w-14 items-center justify-center rounded-xl bg-white text-blue-600 shadow-lg ring-4 ring-white transition duration-300 group-hover:-translate-y-1 dark:bg-slate-900 dark:text-blue-400 dark:ring-slate-800">
                <Icon name={p.icon} className="h-7 w-7" />
              </span>

              <p className="mt-4 text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                {p.subtitle}
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {p.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-700">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-md border border-blue-100 bg-blue-50/60 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
