import Image from "next/image";
import achievementsImage from "@/assets/achievements.png";
import { ACHIEVEMENTS } from "@/data/portfolio";
import Icon from "./Icon";
import { CountUp, Float, Stagger, StaggerItem, TiltCard } from "./Motion";
import Section from "./Section";

// Twinkling sparkles around the trophy: position + delay
const SPARKLES = [
  { className: "top-[14%] left-[16%] h-2 w-2", delay: "0s" },
  { className: "top-[22%] right-[14%] h-1.5 w-1.5", delay: "0.6s" },
  { className: "top-[48%] left-[8%] h-1.5 w-1.5", delay: "1.2s" },
  { className: "top-[38%] right-[20%] h-2.5 w-2.5", delay: "1.8s" },
  { className: "top-[8%] left-[52%] h-1.5 w-1.5", delay: "0.9s" },
];

export default function Achievements() {
  return (
    <Section id="achievements" icon="trophy" title="Achievements">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.4fr]">
        {/* Trophy showcase: the dark panel matches the image's own navy backdrop */}
        <div className="relative flex min-h-80 flex-col overflow-hidden rounded-2xl bg-[#06123a] shadow-xl shadow-blue-900/20 ring-1 ring-blue-500/20">
          {/* Pulsing golden glow behind the trophy */}
          <div
            aria-hidden="true"
            className="absolute top-[38%] left-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-amber-400/25 blur-3xl motion-reduce:animate-none"
          />

          <Float className="relative flex flex-1 items-center justify-center">
            <Image
              src={achievementsImage}
              alt=""
              aria-hidden="true"
              sizes="(min-width: 1024px) 420px, 100vw"
              className="h-full max-h-80 w-full object-cover mix-blend-screen"
            />
          </Float>

          {SPARKLES.map((s) => (
            <span
              key={s.className}
              aria-hidden="true"
              style={{ animationDelay: s.delay }}
              className={`absolute rotate-45 animate-pulse rounded-[2px] bg-amber-200 shadow-[0_0_12px_4px_rgb(252_211_77/0.6)] motion-reduce:animate-none ${s.className}`}
            />
          ))}

          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#06123a] via-[#06123a]/85 to-transparent px-6 pt-16 pb-6 text-white">
            <p className="text-xs font-semibold tracking-widest text-amber-300 uppercase">Impact Highlights</p>
            <p className="mt-1 text-2xl font-bold">{ACHIEVEMENTS.length} key wins, delivered as a team</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ACHIEVEMENTS.map((a) => (
                <span
                  key={a.title}
                  className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-blue-100 ring-1 ring-white/15"
                >
                  <Icon name={a.icon} className="h-3.5 w-3.5 text-amber-300" />
                  {a.title}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Achievement cards */}
        <Stagger as="ul" stagger={0.12} className="grid gap-4">
          {ACHIEVEMENTS.map((a, i) => (
            <StaggerItem as="li" key={a.title}>
              <TiltCard max={4} className="h-full">
                <article className="group relative flex h-full gap-4 overflow-hidden rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-600/10 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-blue-700">
                  {/* Spotlight + accent bar */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(400px_circle_at_var(--x,50%)_var(--y,50%),rgb(59_130_246/0.10),transparent_45%)]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-linear-to-b from-blue-600 to-cyan-400 transition-transform duration-300 group-hover:scale-y-100"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-4 font-mono text-4xl font-black text-slate-100 transition group-hover:text-blue-50 dark:text-slate-700/50 dark:group-hover:text-blue-950"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/25 transition duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon name={a.icon} className="h-6 w-6" />
                  </span>

                  <div className="relative min-w-0">
                    <p className="flex flex-wrap items-baseline gap-x-2">
                      <CountUp
                        value={a.metric}
                        className="bg-linear-to-br from-blue-600 to-cyan-500 bg-clip-text text-3xl font-extrabold text-transparent tabular-nums"
                      />
                      <span className="font-bold text-slate-900 dark:text-white">{a.title}</span>
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{a.description}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {a.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-900/60 dark:text-slate-300"
                        >
                          #{t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
