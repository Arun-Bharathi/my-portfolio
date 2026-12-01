import { NAV_LINKS, PROFILE, SKILLS, SOCIALS } from "@/data/portfolio";
import Icon, { type IconName } from "./Icon";
import { Reveal } from "./Motion";

async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

const CONTACTS: { icon: IconName; value: string; href?: string }[] = [
  { icon: "mail", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: "phone", value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, "")}` },
  { icon: "pin", value: PROFILE.location },
];

// Logos for the "Built with" line
const BUILT_WITH = ["Next.js", "Tailwind CSS"]
  .map((name) => SKILLS.find((s) => s.name === name))
  .filter((s) => s !== undefined);

const headingClass = "text-xs font-semibold tracking-widest text-blue-300 uppercase";

export default function Footer() {
  return (
    // Always dark, in both themes, so the page has a clear ending
    <footer className="relative mt-16 overflow-hidden bg-[#050b1f] text-slate-300">
      {/* Top glow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blue-500 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-3xl -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(148_163_184/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(148_163_184/0.05)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
      />

      <Reveal className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pt-12 pb-10 text-center sm:grid-cols-2 sm:pt-16 sm:pb-12 sm:text-left lg:grid-cols-[1.5fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="group inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-cyan-500 text-lg font-bold text-white shadow-lg shadow-blue-600/40 transition group-hover:rotate-6">
                {PROFILE.initials}
              </span>
              <span className="text-left leading-tight">
                <span className="block text-xl font-bold text-white">{PROFILE.fullName}</span>
                <span className="block text-sm text-slate-400">Software Developer</span>
              </span>
            </a>
            <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-slate-400 sm:mx-0">{PROFILE.intro}</p>
            <div className="mt-6 flex justify-center gap-3 sm:justify-start">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-3.5 py-2 text-sm font-semibold text-slate-200 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-blue-600 hover:text-white hover:ring-blue-500"
                >
                  <Icon name={s.icon} className="h-4.5 w-4.5" />
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className={headingClass}>Quick Links</h2>
            <ul className="mx-auto mt-5 grid max-w-xs grid-cols-2 gap-x-6 gap-y-3 text-sm sm:mx-0 sm:max-w-none">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-1.5 text-slate-400 transition hover:text-white"
                  >
                    <span className="h-px w-0 bg-blue-400 transition-all duration-300 group-hover:w-3" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className={headingClass}>Get In Touch</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {CONTACTS.map((c) => (
                <li key={c.icon} className="flex items-center justify-center gap-3 sm:justify-start">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-blue-300 ring-1 ring-white/10">
                    <Icon name={c.icon} className="h-4 w-4" />
                  </span>
                  {c.href ? (
                    <a href={c.href} className="min-w-0 break-all text-slate-300 transition hover:text-white">
                      {c.value}
                    </a>
                  ) : (
                    <span className="text-slate-300">{c.value}</span>
                  )}
                </li>
              ))}
            </ul>
            <a
              href="/resume/ArunKumar.S.pdf"
              download="ArunKumar.S.pdf"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/40"
            >
              <Icon name="download" className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 border-t border-white/10 py-6 text-center text-sm text-slate-500 sm:flex-row sm:justify-between sm:text-left">
          <p>
            © <CurrentYear /> {PROFILE.fullName}. All rights reserved.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              Built with
              {BUILT_WITH.map((s) => (
                <span key={s.name} className="inline-flex items-center gap-1 font-semibold text-slate-300">
                  {/* eslint-disable-next-line @next/next/no-img-element -- remote SVG logos, no optimisation needed */}
                  <img
                    src={s.icon}
                    alt=""
                    width={14}
                    height={14}
                    className={`h-3.5 w-3.5 ${s.invertInDark ? "invert" : ""}`}
                  />
                  {s.name}
                </span>
              ))}
            </p>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white ring-1 ring-white/15 transition hover:-translate-y-1 hover:bg-blue-600 hover:ring-blue-500"
            >
              <Icon name="arrowUp" className="h-5 w-5" />
            </a>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
