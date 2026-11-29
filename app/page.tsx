import SmoothScroll from "@/app/components/SmoothScroll";
import ThemedPatternWaves from "@/app/components/ThemedPatternWaves";
import { PortfolioDock, DEFAULT_DOCK_ITEMS } from "@/components/PortfolioDock";
import {
  HeroSection,
  AboutSection,
  ProjectsSection,
  SkillsSection,
  ExperienceSection,
  LeadershipSection,
  EducationSection,
  ContactSection,
} from "@/components/sections";
import {
  PERSONAL,
  EXPERIENCES,
  PROJECTS,
  SKILLS,
  LEADERSHIP,
  EDUCATION,
} from "@/data/portfolio";
import type { PortfolioProps } from "@/types/portfolio";

export type {
  ProjectBullet,
  Project,
  Experience,
  Leadership,
  Education,
  SkillCategory,
  DockIcon,
  DockLink,
  PortfolioProps,
} from "@/types/portfolio";

export { DEFAULT_DOCK_ITEMS };

export function Portfolio({
  name = PERSONAL.name,
  title = PERSONAL.title,
  location = PERSONAL.location,
  email = PERSONAL.email,
  github = PERSONAL.github,
  linkedin = PERSONAL.linkedin,
  avatarSrc = PERSONAL.avatarSrc,
  experiences = EXPERIENCES,
  projects = PROJECTS,
  skills = SKILLS,
  leadership = LEADERSHIP,
  education = EDUCATION,
}: PortfolioProps) {
  return (
    <div id="top" className="relative w-full text-neutral-900 dark:text-neutral-100">
      <main className="relative mx-auto flex max-w-3xl flex-col gap-6 px-4 pb-36 pt-16 sm:gap-8 sm:px-6 sm:pt-24">
        <HeroSection
          name={name}
          title={title}
          location={location}
          email={email}
          avatarSrc={avatarSrc}
        />
        <AboutSection />
        <ProjectsSection projects={projects} />
        <SkillsSection skills={skills} />
        <ExperienceSection experiences={experiences} />
        <LeadershipSection leadership={leadership} />
        <EducationSection education={education} />
        <ContactSection
          email={email}
          github={github}
          linkedin={linkedin}
          name={name}
        />
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative mx-auto min-h-screen">
      {/* Interactive Background Waves */}
      <div
        className="fixed inset-0 pointer-events-none -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <ThemedPatternWaves />
      </div>

      <SmoothScroll>
        <Portfolio />
      </SmoothScroll>

      {/* Bottom ambient blur gradient to prevent scrolling content from mixing behind the dock */}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-28 bg-gradient-to-t from-[#f5f4f0] via-[#f5f4f0]/85 to-transparent dark:from-[#141518] dark:via-[#141518]/85 backdrop-blur-xs"
        aria-hidden="true"
      />

      {/* Floating dock fixed permanently to the viewport */}
      <PortfolioDock />
    </main>
  );
}
