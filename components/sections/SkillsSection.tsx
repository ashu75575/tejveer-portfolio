import type { SkillCategory } from "@/types/portfolio";
import { SKILLS } from "@/data/portfolio";
import { TechLogo } from "@/components/TechLogo";
import { sectionCardClass } from "./section-styles";

interface SkillsSectionProps {
  skills?: string[] | SkillCategory[];
}

export function SkillsSection({ skills = SKILLS }: SkillsSectionProps) {
  const normalizedSkills: string[] = Array.isArray(skills)
    ? skills.flatMap((s) => (typeof s === "string" ? s : s.skills || []))
    : SKILLS;

  return (
    <section id="skills" className={sectionCardClass}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-neutral-100 sm:text-2xl">
            Skills & Technologies
          </h2>
          <p className="mt-1 text-xs text-neutral-400 sm:text-sm">
            Languages, frameworks, databases, and developer tools I work with daily.
          </p>
        </div>
        <span className="rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 text-xs text-neutral-400">
          {normalizedSkills.length} Tools
        </span>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 sm:gap-2.5">
        {normalizedSkills.map((skill) => (
          <div
            key={skill}
            className="group flex items-center gap-2 rounded-xl border border-neutral-800/80 bg-neutral-950/60 px-3 py-2 text-xs font-medium text-neutral-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-600 hover:bg-neutral-900/90 hover:text-white hover:shadow-md sm:text-sm"
          >
            <TechLogo name={skill} />
            <span>{skill}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
