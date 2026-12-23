import WavingHand from "@/app/components/WavingHand";
import { Icon } from "@/components/Icons";
import { PERSONAL } from "@/data/portfolio";

function Avatar({
  src,
  label,
  size,
}: {
  src?: string;
  label: string;
  size: number;
}) {
  const frameClass =
    "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-neutral-200 bg-neutral-100 shadow-xl transition-transform duration-300 hover:scale-105 dark:border-neutral-700/80 dark:bg-neutral-900";

  if (src) {
    return (
      <div className={frameClass} style={{ width: size, height: size }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={label}
          className="h-full w-full object-cover object-top scale-125 transition-transform duration-300"
        />
      </div>
    );
  }

  return (
    <div
      className={`${frameClass} font-semibold text-neutral-700 dark:text-neutral-300`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {label.charAt(0)}
    </div>
  );
}

interface HeroSectionProps {
  name?: string;
  title?: string;
  location?: string;
  email?: string;
  avatarSrc?: string;
  resumeUrl?: string;
}

export function HeroSection({
  name = PERSONAL.name,
  title = PERSONAL.title,
  location = PERSONAL.location,
  email = PERSONAL.email,
  avatarSrc = PERSONAL.avatarSrc,
  resumeUrl = PERSONAL.resumeUrl,
}: HeroSectionProps) {
  return (
    <header className="relative overflow-hidden rounded-2xl border border-neutral-200/90 bg-white/75 p-6 shadow-sm backdrop-blur-md sm:rounded-3xl sm:p-8 dark:border-neutral-800/80 dark:bg-neutral-900/50 dark:shadow-none">
      <div className="flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-neutral-900 dark:text-neutral-100">
            <WavingHand className="mr-2" /> Hey, I&apos;m {name.split(" ")[0]}
          </h1>

          <p className="mt-2 text-base font-medium text-neutral-700 sm:text-lg dark:text-neutral-300">
            {title}
          </p>

          {/* Location & Quick Credential */}
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-neutral-500 sm:text-sm dark:text-neutral-400">
            <span className="inline-flex items-center gap-1.5">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              IITM, GGSIPU
            </span>
          </div>

          {/* Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2 text-sm font-semibold text-neutral-50 shadow-sm transition hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200 dark:focus-visible:outline-white"
            >
              <Icon name="mail" />
              <span>Say Hello</span>
            </a>
            {resumeUrl && (
              <a
                href="/resume"
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white/80 px-4 py-2 text-sm font-medium text-neutral-800 transition hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-700/80 dark:bg-neutral-800/50 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:hover:text-white dark:focus-visible:outline-white"
              >
                <Icon name="download" />
                <span>Resume</span>
              </a>
            )}
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white/80 px-4 py-2 text-sm font-medium text-neutral-800 transition hover:bg-neutral-100 hover:text-neutral-950 dark:border-neutral-700/80 dark:bg-neutral-800/50 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:hover:text-white"
            >
              <span>See What I&apos;ve Built</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
              </svg>
            </a>
          </div>
        </div>

        <Avatar src={avatarSrc} label={name} size={135} />
      </div>
    </header>
  );
}
