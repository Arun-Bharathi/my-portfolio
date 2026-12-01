import Image from "next/image";
import heroImage from "@/assets/hero-workspace.png";
import { PROFILE, SKILLS } from "@/data/portfolio";
import Icon from "./Icon";
import { Drift, Float, FloatIn, Stagger, StaggerItem } from "./Motion";
import RotatingTitle from "./RotatingTitle";

const TITLES = ["MERN Stack Developer", "React Developer", "Frontend Developer", "Software Developer"];

// Logos shown in the "Tech I work with" strip, taken from the skills list
const STACK = ["React.js", "Next.js", "TypeScript", "Redux", "Tailwind CSS", "Node.js"]
  .map((name) => SKILLS.find((s) => s.name === name))
  .filter((s) => s !== undefined);

export default function Hero() {
  return (
    <section id="home" className="relative scroll-mt-20 overflow-hidden">
      {/* Background: faint grid fading out at the edges, plus two soft glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(37_99_235/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(37_99_235/0.07)_1px,transparent_1px)] bg-size-[44px_44px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)] dark:bg-[linear-gradient(to_right,rgb(96_165_250/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(96_165_250/0.07)_1px,transparent_1px)]"
      />
      <Drift className="pointer-events-none absolute -top-24 right-0 h-120 w-160 rounded-full bg-blue-200/50 blur-3xl dark:bg-blue-900/30" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-cyan-200/40 blur-3xl dark:bg-cyan-900/20"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        {/* Left: text */}
        <Stagger onLoad stagger={0.1} delay={0.1} className="order-2 lg:order-1">
          <StaggerItem>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-1.5 text-sm font-medium text-slate-700 shadow-sm backdrop-blur dark:border-blue-900 dark:bg-slate-900/60 dark:text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.experienceYears} years building for the web
            </span>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-6 text-2xl font-medium text-slate-700 sm:text-3xl dark:text-slate-300">
              Hello, I&apos;m <span className="inline-block origin-[70%_70%] animate-[wave_2.4s_ease-in-out_1s_2] motion-reduce:animate-none">👋</span>
            </p>
          </StaggerItem>
          <StaggerItem>
            <h1 className="mt-1 bg-linear-to-r from-slate-900 via-blue-700 to-cyan-600 bg-clip-text pb-1 text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl dark:from-white dark:via-blue-300 dark:to-cyan-300">
              {PROFILE.fullName}
            </h1>
          </StaggerItem>
          <StaggerItem>
            <RotatingTitle
              titles={TITLES}
              className="mt-2 min-h-[1.25em] text-3xl font-bold text-blue-600 dark:text-blue-400 sm:text-4xl"
            />
          </StaggerItem>
          <StaggerItem>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {PROFILE.intro}
            </p>
          </StaggerItem>

          <StaggerItem className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-blue-600 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/30"
            >
              View Projects
              <Icon name="arrowRight" className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="/resume/ArunKumar.S.pdf"
              download="ArunKumar.S.pdf"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-blue-600 bg-white/60 px-6 py-3 font-semibold text-slate-900 backdrop-blur transition hover:-translate-y-0.5 hover:bg-blue-50 dark:bg-transparent dark:text-white dark:hover:bg-slate-800"
            >
              Download Resume
              <Icon name="download" className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </a>
          </StaggerItem>

          <StaggerItem className="mt-10">
            <p className="text-xs font-semibold tracking-widest text-slate-500 uppercase dark:text-slate-400">
              Tech I work with
            </p>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {STACK.map((s) => (
                <li
                  key={s.name}
                  title={s.name}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- remote SVG logos, no optimisation needed */}
                  <img
                    src={s.icon}
                    alt={s.name}
                    width={24}
                    height={24}
                    className={`h-6 w-6 ${s.invertInDark ? "dark:invert" : ""}`}
                  />
                </li>
              ))}
            </ul>
          </StaggerItem>
        </Stagger>

        {/* Right: image with floating badges */}
        <FloatIn
          className="relative order-1 flex justify-center lg:order-2 lg:justify-end"
          innerClassName="relative w-full max-w-2xl"
        >
          <Image
            src={heroImage}
            alt="Laptop showing React code, with a plant and a coffee mug on a book"
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full drop-shadow-[0_30px_40px_rgba(30,64,175,0.25)]"
          />

          <Float delay={0.5} duration={5} distance={8} className="absolute top-[6%] left-0 hidden sm:block">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/90 px-4 py-2.5 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-800/90">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-cyan-500 text-white">
                <Icon name="briefcase" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-lg leading-none font-extrabold text-slate-900 dark:text-white">
                  {PROFILE.experienceYears}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">Years Experience</p>
              </div>
            </div>
          </Float>

          <Float delay={1.2} duration={6} distance={10} className="absolute right-[4%] bottom-[10%] hidden sm:block">
            <div className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-800/90 dark:text-white">
              <Icon name="code" className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              React · Next.js
            </div>
          </Float>
        </FloatIn>
      </div>
    </section>
  );
}
