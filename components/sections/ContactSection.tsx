import { Icon } from "@/components/Icons";
import { PERSONAL } from "@/data/portfolio";

interface ContactSectionProps {
  email?: string;
  github?: string;
  linkedin?: string;
  name?: string;
  resumeUrl?: string;
}

export function ContactSection({
  email = PERSONAL.email,
  github = PERSONAL.github,
  linkedin = PERSONAL.linkedin,
  name = PERSONAL.name,
  resumeUrl = PERSONAL.resumeUrl,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="rounded-2xl border border-neutral-200/90 bg-white/75 p-6 text-center shadow-sm backdrop-blur-md sm:rounded-3xl sm:p-8 dark:border-neutral-800/80 dark:bg-neutral-900/50 dark:shadow-none"
    >
      <h2 className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl dark:text-neutral-100">
        Let&apos;s Connect & Build Something Great
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
        Whether you have an internship opening, an interesting project, or just
        want to chat about web engineering and AI, my inbox is always open.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href={`mailto:${email}`}
          className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2 text-sm font-semibold text-neutral-50 transition hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
        >
          <Icon name="mail" />
          <span>Email</span>
        </a>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white/80 px-4 py-2 text-sm font-medium text-neutral-800 transition hover:bg-neutral-100 hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-800/60 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:hover:text-white"
          >
            <Icon name="github" />
            <span>GitHub</span>
          </a>
        )}
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white/80 px-4 py-2 text-sm font-medium text-neutral-800 transition hover:bg-neutral-100 hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-800/60 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:hover:text-white"
          >
            <Icon name="linkedin" />
            <span>LinkedIn</span>
          </a>
        )}
        {resumeUrl && (
          <a
            href={resumeUrl}
            download="Tejveer-Singh-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white/80 px-4 py-2 text-sm font-medium text-neutral-800 transition hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700 dark:bg-neutral-800/60 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:hover:text-white dark:focus-visible:outline-white"
          >
            <Icon name="download" />
            <span>Resume</span>
          </a>
        )}
      </div>

      <p className="mt-8 text-xs text-neutral-500">
        Designed & Developed by {name}
      </p>
    </section>
  );
}
