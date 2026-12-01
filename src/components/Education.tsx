import { EDUCATION } from "@/data/portfolio";
import Icon from "./Icon";
import { ProgressRing, Stagger, StaggerItem, TiltCard } from "./Motion";
import Section from "./Section";

/** "Master of Computer Applications (MCA)" -> { name: "Master of Computer Applications", short: "MCA" } */
function splitDegree(degree: string) {
  const match = degree.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  return match ? { name: match[1], short: match[2] } : { name: degree, short: null };
}

/** "CGPA: 7.4" -> { label: "CGPA", value: "7.4", percent: 74 }; "Percentage: 86%" -> 86 */
function parseScore(score: string) {
  const [label, raw = ""] = score.split(":").map((s) => s.trim());
  const num = parseFloat(raw);
  if (Number.isNaN(num)) return { label: score, value: "", percent: 0 };
  const isCgpa = /cgpa|gpa/i.test(label);
  return { label, value: raw, percent: isCgpa ? num * 10 : num };
}

const LEVELS: Record<string, string> = {
  MCA: "Postgraduate",
  BCA: "Undergraduate",
  HSC: "Higher Secondary",
  SSLC: "Secondary",
};

export default function Education() {
  // Data lists the latest first; the journey reads oldest -> latest
  const journey = [...EDUCATION].reverse();
  const latest = EDUCATION[0]?.degree;

  return (
    <Section id="education" icon="cap" title="Education">
      {/* ::before draws the connector through the step markers (desktop, one row) */}
      <Stagger
        as="ol"
        stagger={0.12}
        className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 lg:before:absolute lg:before:top-7 lg:before:right-[12.5%] lg:before:left-[12.5%] lg:before:h-0.5 lg:before:rounded-full lg:before:bg-linear-to-r lg:before:from-blue-200 lg:before:via-blue-500 lg:before:to-cyan-400 dark:lg:before:from-blue-900"
      >

        {journey.map((e, i) => {
          const { name, short } = splitDegree(e.degree);
          const score = parseScore(e.score);
          const isLatest = e.degree === latest;
          return (
            <StaggerItem as="li" key={e.degree} className="flex flex-col items-center">
              {/* Step marker */}
              <span
                className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br text-xs font-bold tracking-wide text-white shadow-lg ring-8 ring-white dark:ring-slate-900 ${
                  isLatest ? "from-blue-600 to-cyan-500 shadow-blue-600/40" : "from-blue-500 to-indigo-500 shadow-blue-600/20"
                }`}
              >
                {short ?? <Icon name="cap" className="h-6 w-6" />}
                <span className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-bold text-blue-600 shadow ring-1 ring-blue-100 dark:bg-slate-800 dark:text-blue-300 dark:ring-slate-700">
                  {i + 1}
                </span>
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                <Icon name="calendar" className="h-3.5 w-3.5" />
                {e.period}
              </span>

              {/* Card */}
              <TiltCard className="mt-4 h-full w-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-600/10 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-700">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(320px_circle_at_var(--x,50%)_var(--y,50%),rgb(59_130_246/0.10),transparent_45%)]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-blue-600 to-cyan-400"
                  />

                  <div className="relative flex flex-wrap items-center gap-2">
                    {short && LEVELS[short] && (
                      <span className="text-[11px] font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                        {LEVELS[short]}
                      </span>
                    )}
                    {isLatest && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        Highest
                      </span>
                    )}
                  </div>
                  <h3 className="relative mt-1.5 leading-snug font-bold text-slate-900 dark:text-white">{name}</h3>
                  <p className="relative mt-2 flex flex-1 items-start gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                    <Icon name="building" className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                    {e.school}
                  </p>

                  {/* Score */}
                  <div className="relative mt-4 flex items-center gap-3 border-t border-dashed border-slate-200 pt-4 dark:border-slate-700">
                    <ProgressRing value={score.percent} size={56} stroke={5}>
                      <Icon name="award" className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </ProgressRing>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{score.label}</p>
                      <p className="bg-linear-to-br from-blue-600 to-cyan-500 bg-clip-text text-2xl font-extrabold text-transparent">
                        {score.value}
                      </p>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
