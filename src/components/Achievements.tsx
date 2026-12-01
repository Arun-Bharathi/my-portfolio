import Image from "next/image";
import achievementsImage from "@/assets/achievements.png";
import { ACHIEVEMENTS } from "@/data/portfolio";
import Icon from "./Icon";
import { Float, Stagger, StaggerItem } from "./Motion";
import Section from "./Section";

export default function Achievements() {
  return (
    <Section id="achievements">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:text-blue-400 ring-1 ring-blue-100 dark:bg-blue-950/60 dark:ring-blue-900">
              <Icon name="trophy" className="h-6 w-6" />
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Achievements</h2>
          </div>
          <Stagger as="ul" stagger={0.1} className="mt-4 space-y-2.5 sm:pl-14">
            {ACHIEVEMENTS.map((a) => (
              <StaggerItem as="li" key={a} className="flex items-center gap-3 text-slate-800 dark:text-slate-200">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                  <Icon name="check" className="h-3 w-3" />
                </span>
                {a}
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Decorative trophy on a podium */}
        <Float className="mx-auto w-64 shrink-0 overflow-hidden rounded-2xl shadow-lg shadow-blue-900/20 sm:mx-0 sm:mr-12 sm:w-72">
          <Image
            src={achievementsImage}
            alt=""
            aria-hidden="true"
            sizes="(min-width: 640px) 288px, 256px"
            className="h-auto w-full"
          />
        </Float>
      </div>
    </Section>
  );
}
