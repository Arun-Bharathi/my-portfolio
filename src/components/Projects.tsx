import Image from "next/image";
import { EXPERIENCE, PROJECTS, SKILLS } from "@/data/portfolio";
import Icon from "./Icon";
import { Reveal, Stagger, StaggerItem, TiltCard } from "./Motion";
import Section from "./Section";

type Project = (typeof PROJECTS)[number];

/** The job a project was built in, matched by company name. */
const jobFor = (p: Project) => EXPERIENCE.find((job) => job.company.startsWith(p.company));

// Project tags that are spelled differently in the skills list
const TAG_ALIASES: Record<string, string> = { ShadCN: "ShadCN UI", MUI: "Material UI", "Redux Toolkit": "Redux" };
const skillFor = (tag: string) => SKILLS.find((s) => s.name === (TAG_ALIASES[tag] ?? tag));

const SUMMARY = [
  { value: PROJECTS.length, label: "production apps" },
  { value: new Set(PROJECTS.map((p) => p.company)).size, label: "companies" },
  { value: PROJECTS.reduce((n, p) => n + p.features.length, 0), label: "key features" },
];

// Preview backdrop gradients, cycled per card (all within the site's blue palette)
const ACCENTS = [
  "from-blue-600 to-cyan-500",
  "from-indigo-600 to-blue-500",
  "from-sky-600 to-indigo-500",
];

/* ---------- Preview sketches (decorative wireframes of each kind of app) ---------- */

const bar = "rounded-full bg-slate-200 dark:bg-slate-700";
const block = "rounded-md bg-slate-100 dark:bg-slate-800";

function CourseGrid() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {["bg-blue-400", "bg-cyan-400", "bg-indigo-400"].map((c) => (
        <div key={c} className={`${block} p-1.5`}>
          <div className={`h-8 rounded ${c} opacity-80`} />
          <div className={`${bar} mt-1.5 h-1.5 w-4/5`} />
          <div className={`${bar} mt-1 h-1.5 w-1/2`} />
          <div className="mt-1.5 h-1 rounded-full bg-slate-200 dark:bg-slate-700">
            <div className={`h-1 w-2/3 rounded-full ${c}`} />
          </div>
        </div>
      ))}
    </div>
  );
}

function TaskBoard() {
  const columns = [
    { dot: "bg-amber-400", cards: 3 },
    { dot: "bg-blue-400", cards: 2 },
    { dot: "bg-emerald-400", cards: 2 },
  ];
  return (
    <div className="grid grid-cols-3 gap-2">
      {columns.map((col, i) => (
        <div key={i} className={`${block} space-y-1.5 p-1.5`}>
          <div className="flex items-center gap-1">
            <span className={`h-1.5 w-1.5 rounded-full ${col.dot}`} />
            <div className={`${bar} h-1.5 w-2/3`} />
          </div>
          {Array.from({ length: col.cards }, (_, j) => (
            <div key={j} className="rounded bg-white p-1 shadow-sm dark:bg-slate-900">
              <div className={`${bar} h-1.5 w-full`} />
              <div className={`${bar} mt-1 h-1.5 w-3/5`} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Feed() {
  return (
    <div className="space-y-2">
      {[0, 1].map((i) => (
        <div key={i} className={`${block} flex gap-2 p-1.5`}>
          <span className={`h-6 w-6 shrink-0 rounded-full ${i ? "bg-cyan-400" : "bg-indigo-400"}`} />
          <div className="flex-1">
            <div className={`${bar} h-1.5 w-1/3`} />
            <div className={`${bar} mt-1.5 h-1.5 w-full`} />
            <div className={`${bar} mt-1 h-1.5 w-4/5`} />
            {i === 0 && <div className="mt-1.5 h-7 rounded bg-linear-to-r from-blue-300 to-cyan-300 opacity-70" />}
          </div>
        </div>
      ))}
    </div>
  );
}

const SKETCHES = { cap: CourseGrid, briefcase: TaskBoard, users: Feed };

/** A small browser window showing a wireframe of the app. */
function BrowserPreview({ project, featured }: { project: Project; featured: boolean }) {
  const Sketch = SKETCHES[project.icon];
  return (
    <div
      aria-hidden={project.image ? undefined : true}
      className="w-full overflow-hidden rounded-xl bg-white shadow-2xl shadow-slate-900/30 ring-1 ring-white/40 transition duration-500 group-hover:-translate-y-2 group-hover:-rotate-1 dark:bg-slate-900 dark:ring-slate-700"
    >
      <div className="flex items-center gap-1.5 border-b border-slate-100 px-3 py-2 dark:border-slate-800">
        <span className="h-2 w-2 rounded-full bg-red-400" />
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        <span className="ml-2 flex-1 truncate rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          {project.title.toLowerCase().replace(/\s+/g, "-")}
        </span>
      </div>
      {project.image ? (
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          placeholder="blur"
          sizes={featured ? "(min-width: 1024px) 448px, 90vw" : "(min-width: 768px) 384px, 90vw"}
          className="aspect-16/10 w-full object-cover object-top"
        />
      ) : (
      <div className="flex gap-2 p-2.5">
        {/* Sidebar */}
        <div className="hidden w-1/5 space-y-1.5 sm:block">
          <div className="h-3 w-3 rounded bg-linear-to-br from-blue-600 to-cyan-500" />
          {[100, 80, 90, 70].map((w) => (
            <div key={w} className={`${bar} h-1.5`} style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="flex-1">
          <div className="mb-2 flex items-center justify-between">
            <div className={`${bar} h-2 w-1/3`} />
            <div className="h-3 w-8 rounded-full bg-blue-500/80" />
          </div>
          <Sketch />
        </div>
      </div>
      )}
    </div>
  );
}

/* ---------- Case-study row ---------- */

function TechTags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => {
        const skill = skillFor(t);
        return (
          <li
            key={t}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200"
          >
            {skill ? (
              // eslint-disable-next-line @next/next/no-img-element -- remote SVG logos, no optimisation needed
              <img
                src={skill.icon}
                alt=""
                width={14}
                height={14}
                loading="lazy"
                className={`h-3.5 w-3.5 ${skill.invertInDark ? "dark:invert" : ""}`}
              />
            ) : (
              <Icon name="code" className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            )}
            {t}
          </li>
        );
      })}
    </ul>
  );
}

function CaseStudy({ project: p, index }: { project: Project; index: number }) {
  const job = jobFor(p);
  const flipped = index % 2 === 1;
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      {/* Preview */}
      <TiltCard max={4} className={flipped ? "lg:order-2" : ""}>
        <div
          className={`group relative flex items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br p-6 shadow-xl shadow-blue-900/15 sm:p-10 ${
            ACCENTS[index % ACCENTS.length]
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.2)_1px,transparent_1px)] bg-size-[14px_14px]"
          />
          <div aria-hidden="true" className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <span
            aria-hidden="true"
            className="absolute -top-4 right-4 font-mono text-8xl font-black text-white/10 select-none"
          >
            {number}
          </span>
          <div className="relative w-full max-w-md">
            <BrowserPreview project={p} featured />
          </div>
        </div>
      </TiltCard>

      {/* Story */}
      <div className={flipped ? "lg:order-1" : ""}>
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-bold text-blue-600 dark:text-blue-400">{number}</span>
          <span className="h-px w-10 bg-blue-600/40 dark:bg-blue-400/40" />
          <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
            {p.subtitle}
          </span>
        </div>

        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">{p.title}</h3>
          {p.href && (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${p.title}`}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-slate-700 dark:text-slate-300"
            >
              <Icon name="external" className="h-4 w-4" />
            </a>
          )}
        </div>

        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Icon name="briefcase" className="h-4 w-4" />
            {p.company}
          </span>
          {job && (
            <>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600" />
              <span className="inline-flex items-center gap-1.5">
                <Icon name="calendar" className="h-4 w-4" />
                {job.period}
              </span>
            </>
          )}
        </p>

        {/* Problem -> What I built -> Impact */}
        <ol className="relative mt-6 space-y-5 border-l-2 border-slate-200 pl-6 dark:border-slate-700">
          <li className="relative">
            <span className="absolute top-0 -left-[39px] flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-600 ring-4 ring-white dark:bg-amber-950 dark:text-amber-400 dark:ring-slate-900">
              <Icon name="target" className="h-4 w-4" />
            </span>
            <h4 className="text-xs font-bold tracking-wider text-amber-600 uppercase dark:text-amber-400">
              The problem
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{p.caseStudy.problem}</p>
          </li>
          <li className="relative">
            <span className="absolute top-0 -left-[39px] flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-600 ring-4 ring-white dark:bg-blue-950 dark:text-blue-400 dark:ring-slate-900">
              <Icon name="code" className="h-4 w-4" />
            </span>
            <h4 className="text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-blue-400">What I built</h4>
            <ul className="mt-2 space-y-1.5">
              {p.caseStudy.built.map((b) => (
                <li key={b} className="flex gap-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <Icon name="check" className="mt-1 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" stroke={3} />
                  {b}
                </li>
              ))}
            </ul>
          </li>
          <li className="relative">
            <span className="absolute top-0 -left-[39px] flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 ring-4 ring-white dark:bg-emerald-950 dark:text-emerald-400 dark:ring-slate-900">
              <Icon name="rocket" className="h-4 w-4" />
            </span>
            <h4 className="text-xs font-bold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Impact
            </h4>
            <p className="mt-1 rounded-lg bg-emerald-50 px-3 py-2 text-sm leading-relaxed font-medium text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200">
              {p.caseStudy.impact}
            </p>
          </li>
        </ol>

        <div className="mt-6">
          <TechTags tags={p.tags} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" icon="code" title="Projects">
      <Reveal className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
        {SUMMARY.map((s, i) => (
          <span key={s.label} className="inline-flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600" />}
            <span className="bg-linear-to-br from-blue-600 to-cyan-500 bg-clip-text text-lg font-extrabold text-transparent">
              {s.value}
            </span>
            {s.label}
          </span>
        ))}
      </Reveal>

      <Stagger as="ul" stagger={0.15} className="space-y-16 lg:space-y-20">
        {PROJECTS.map((p, i) => (
          <StaggerItem as="li" key={p.title}>
            <CaseStudy project={p} index={i} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
