import type { Experience } from "@/types/portfolio";
import { EXPERIENCES } from "@/data/portfolio";
import { sectionCardClass } from "./section-styles";

interface ExperienceSectionProps {
  experiences?: Experience[];
}

export function ExperienceSection({
  experiences = EXPERIENCES,
}: ExperienceSectionProps) {
  return (
    <section id="experience" className={sectionCardClass}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-neutral-100 sm:text-2xl">
          Work Experience
        </h2>
        <span className="rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 text-xs text-neutral-400">
          Industry Experience
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        {experiences.map((item) => (
          <div
            key={`${item.company}-${item.role}`}
            className="rounded-xl border border-neutral-800/80 bg-neutral-950/40 p-5 sm:rounded-2xl"
          >
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-bold text-neutral-100 sm:text-lg">
                  {item.company}
                </h3>
                <p className="text-sm font-medium text-neutral-300">
                  {item.role}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <span className="rounded-md border border-neutral-800 bg-neutral-900 px-2.5 py-1 font-medium text-neutral-300">
                  {item.period}
                </span>
              </div>
            </div>

            <ul className="mt-3.5 flex flex-col gap-2 text-sm leading-relaxed text-neutral-300">
              {item.highlights.map((resp, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-500" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
