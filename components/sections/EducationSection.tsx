import type { Education } from "@/types/portfolio";
import { EDUCATION } from "@/data/portfolio";
import { sectionCardClass } from "./section-styles";

interface EducationSectionProps {
  education?: Education[];
}

export function EducationSection({
  education = EDUCATION,
}: EducationSectionProps) {
  return (
    <section id="education" className={sectionCardClass}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl dark:text-neutral-100">
          Education
        </h2>
        <span className="rounded-full border border-neutral-200 bg-neutral-100/80 px-3 py-1 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400">
          Academics
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        {education.map((edu, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between gap-2 rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-4 sm:flex-row sm:items-center sm:p-5 dark:border-neutral-800/70 dark:bg-neutral-950/40"
          >
            <div>
              <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                {edu.qualification}
              </h3>
              <p className="text-xs text-neutral-500 sm:text-sm dark:text-neutral-400">
                {edu.institution || edu.board}{" "}
                {edu.duration
                  ? `• ${edu.duration}`
                  : edu.year
                  ? `• ${edu.year}`
                  : ""}
              </p>
            </div>
            <div className="flex items-baseline gap-2 sm:flex-col sm:items-end sm:gap-0.5">
              <span className="text-sm font-bold text-neutral-900 sm:text-base dark:text-neutral-100">
                {edu.score}
              </span>
              {edu.scoreLabel && (
                <span className="text-[11px] text-neutral-500 dark:text-neutral-400">
                  {edu.scoreLabel}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
