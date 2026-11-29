"use client";

import React from "react";
import type { Project } from "@/types/portfolio";
import { PROJECTS } from "@/data/portfolio";
import { sectionCardClass } from "./section-styles";
import ExpandableCardDemo, {
  type ExpandableCardItem,
} from "@/components/expandable-card-demo-grid";

interface ProjectsSectionProps {
  projects?: Project[];
}

export function ProjectsSection({
  projects = PROJECTS,
}: ProjectsSectionProps) {
  // Map portfolio projects to expandable cards with placeholder div for images
  const projectCards: ExpandableCardItem[] = projects.map((p) => {
    return {
      title: p.name,
      description: p.tagline,
      // No external default image link: uses placeholder div with project name
      ctaText: p.github ? "Source Code" : "Visit",
      ctaLink: p.github || "#",
      content: () => (
        <div className="flex flex-col gap-4 text-left w-full">
          {p.status && (
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
                {p.status}
              </span>
            </div>
          )}

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2 dark:text-neutral-400">
              Key Highlights
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {p.highlights.map((h, hIdx) => (
                <li key={hIdx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/90 dark:bg-emerald-400/80" />
                  <span>
                    <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                      {h.label}:
                    </strong>{" "}
                    {h.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2 dark:text-neutral-400">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {p.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ),
    };
  });

  return (
    <section id="projects" className={sectionCardClass}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl dark:text-neutral-100">
            Featured Projects
          </h2>
          <p className="mt-1 text-xs text-neutral-500 sm:text-sm dark:text-neutral-400">
            Real problems solved with clean architecture and practical AI.
          </p>
        </div>
        <span className="rounded-full border border-neutral-200 bg-neutral-100/80 px-3 py-1 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400">
          {projects.length} Shipped
        </span>
      </div>

      <div className="mt-6">
        <ExpandableCardDemo cards={projectCards} />
      </div>
    </section>
  );
}
