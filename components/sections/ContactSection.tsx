import { Icon } from "@/components/Icons";
import { PERSONAL } from "@/data/portfolio";

interface ContactSectionProps {
  email?: string;
  github?: string;
  linkedin?: string;
  name?: string;
}

export function ContactSection({
  email = PERSONAL.email,
  github = PERSONAL.github,
  linkedin = PERSONAL.linkedin,
  name = PERSONAL.name,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="rounded-2xl border border-neutral-800/80 bg-neutral-900/50 p-6 text-center backdrop-blur-md sm:rounded-3xl sm:p-8"
    >
      <h2 className="text-xl font-bold tracking-tight text-neutral-100 sm:text-2xl">
        Let&apos;s Connect & Build Something Great
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-neutral-300">
        Whether you have an internship opening, an interesting project, or just
        want to chat about web engineering and AI, my inbox is always open.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href={`mailto:${email}`}
          className="inline-flex items-center gap-2 rounded-xl bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-200"
        >
          <Icon name="mail" />
          <span>Email</span>
        </a>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-800/60 px-4 py-2 text-sm font-medium text-neutral-200 transition hover:bg-neutral-800 hover:text-white"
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
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-800/60 px-4 py-2 text-sm font-medium text-neutral-200 transition hover:bg-neutral-800 hover:text-white"
          >
            <Icon name="linkedin" />
            <span>LinkedIn</span>
          </a>
        )}
      </div>

      <p className="mt-8 text-xs text-neutral-500">
        Designed & Developed by {name}
      </p>
    </section>
  );
}
