import Image from "next/image";
import profilePhoto from "@/assets/profile.png";
import { EXPERIENCE, PROFILE, PROJECTS, SKILLS, SOCIALS } from "@/data/portfolio";
import Icon from "./Icon";
import { Stagger, StaggerItem } from "./Motion";
import Section, { SectionHeading } from "./Section";

const CONTACTS = [
  { icon: "pin", label: "Location", value: PROFILE.location },
  { icon: "mail", label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: "phone", label: "Phone", value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, "")}` },
  { icon: "language", label: "Languages", value: PROFILE.languages },
] as const;

const STATS = [
  { value: PROFILE.experienceYears, label: "Years Experience" },
  { value: String(EXPERIENCE.length), label: "Companies" },
  { value: `${PROJECTS.length}+`, label: "Major Projects" },
  { value: `${SKILLS.length}+`, label: "Technologies" },
];

export default function About() {
  return (
    <Section id="about">
      <Stagger stagger={0.15} className="grid items-center gap-10 md:grid-cols-[auto_1fr] lg:gap-14">
        {/* Photo with a soft glow and an offset dotted pattern */}
        <StaggerItem effect="zoom" className="mx-auto w-full max-w-64 md:w-64">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-blue-400/20 blur-2xl dark:bg-blue-500/15"
            />
            <div
              aria-hidden="true"
              className="absolute -right-4 -bottom-4 h-28 w-28 rounded-xl bg-[radial-gradient(var(--color-blue-500)_1.5px,transparent_1.5px)] bg-size-[12px_12px] opacity-40"
            />
            <div
              aria-hidden="true"
              className="absolute -top-3 -left-3 h-16 w-16 rounded-tl-2xl border-t-4 border-l-4 border-blue-500/70"
            />
            <Image
              src={profilePhoto}
              alt={`Portrait of ${PROFILE.fullName}`}
              placeholder="blur"
              sizes="256px"
              className="relative aspect-4/5 w-full rounded-2xl object-cover object-[50%_20%] shadow-xl ring-4 ring-white dark:ring-slate-900"
            />
            <span className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-slate-900 shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:text-white">
              <Icon name="code" className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              Software Developer
            </span>
          </div>
        </StaggerItem>

        <StaggerItem>
          <SectionHeading icon="user" title="About Me" />
          <p className="mt-4 leading-relaxed text-slate-700 dark:text-slate-300">{PROFILE.about}</p>

          {/* Quick stats */}
          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse rounded-xl border border-blue-100 bg-blue-50/60 px-3 py-3 text-center dark:border-blue-900/60 dark:bg-blue-950/30"
              >
                {/* dt first for screen readers; flex-col-reverse shows the number on top */}
                <dt className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-400">{s.label}</dt>
                <dd className="bg-linear-to-br from-blue-600 to-cyan-500 bg-clip-text text-2xl font-extrabold text-transparent">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Contact details */}
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {CONTACTS.map((c) => (
              <li
                key={c.icon}
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 transition hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-blue-700"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{c.label}</p>
                  {"href" in c ? (
                    <a
                      href={c.href}
                      className="block truncate text-sm font-semibold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{c.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {/* Social profiles */}
          <div className="mt-6 flex flex-wrap gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-blue-700 dark:hover:text-blue-400"
              >
                <Icon name={s.icon} className="h-5 w-5" />
                {s.label}
                <Icon name="external" className="h-3.5 w-3.5 opacity-60" />
              </a>
            ))}
          </div>
        </StaggerItem>
      </Stagger>
    </Section>
  );
}
