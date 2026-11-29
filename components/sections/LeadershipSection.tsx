import type { Leadership } from "@/types/portfolio";
import { LEADERSHIP } from "@/data/portfolio";
import { ArrowUpRightIcon } from "@/components/Icons";
import { sectionCardClass } from "./section-styles";

interface LeadershipSectionProps {
  leadership?: Leadership[];
}

export function LeadershipSection({
  leadership = LEADERSHIP,
}: LeadershipSectionProps) {
  return (
    <section id="leadership" className={sectionCardClass}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl dark:text-neutral-100">
          Leadership & Community
        </h2>
        <span className="rounded-full border border-neutral-200 bg-neutral-100/80 px-3 py-1 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400">
          Team & Events
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        {leadership.map((item) => (
          <div
            key={item.organization}
            className="rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-5 sm:rounded-2xl dark:border-neutral-800/80 dark:bg-neutral-950/40"
          >
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-neutral-900 sm:text-lg dark:text-neutral-100">
                    {item.organization}
                  </h3>
                  {item.website && (
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                      aria-label={`Visit ${item.organization} website`}
                    >
                      <span className="underline underline-offset-2">nexverse-iitm.com</span>
                      <ArrowUpRightIcon />
                    </a>
                  )}
                </div>
                <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  {item.position}
                </p>
              </div>
              <span className="rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                {item.duration}
              </span>
            </div>

            <ul className="mt-3.5 flex flex-col gap-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {item.highlights.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
