import type { Project } from "@/types/portfolio";
import { PROJECTS } from "@/data/portfolio";
import { Icon, ArrowUpRightIcon } from "@/components/Icons";
import { sectionCardClass } from "./section-styles";

interface ProjectsSectionProps {
  projects?: Project[];
}

export function ProjectsSection({
  projects = PROJECTS,
}: ProjectsSectionProps) {
  return (
    <section id="projects" className={sectionCardClass}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-neutral-100 sm:text-2xl">
            Featured Projects
          </h2>
          <p className="mt-1 text-xs text-neutral-400 sm:text-sm">
            Real problems solved with clean architecture and practical AI.
          </p>
        </div>
        <span className="rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 text-xs text-neutral-400">
          {projects.length} Shipped
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        {projects.map((project) => (
          <article
            key={project.name}
            className="group relative rounded-xl border border-neutral-800/80 bg-neutral-950/50 p-5 transition-all hover:border-neutral-700/80 sm:rounded-2xl sm:p-6"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <div className="flex items-center gap-2.5">
                <h3 className="text-lg font-bold text-neutral-100 sm:text-xl">
                  {project.name}
                </h3>
                {project.status && (
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                    {project.status}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900/90 px-3 py-1 text-xs font-medium text-neutral-300 transition hover:border-neutral-700 hover:text-white"
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <Icon name="github" />
                    <span>Source Code</span>
                    <ArrowUpRightIcon />
                  </a>
                )}
              </div>
            </div>

            <p className="mt-1 text-sm font-medium text-neutral-400">
              {project.tagline}
            </p>

            {/* Clear Google ABC bullets */}
            <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-neutral-300">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80" />
                  <span>
                    <strong className="text-neutral-100 font-semibold">
                      {item.label}:
                    </strong>{" "}
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>

            {/* Tech Pills */}
            <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-neutral-800/60">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-neutral-800 bg-neutral-900/60 px-2 py-0.5 text-[11px] font-medium text-neutral-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
