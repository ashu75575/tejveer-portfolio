import { sectionCardClass } from "./section-styles";

export function AboutSection() {
  return (
    <section id="about" className={sectionCardClass}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl dark:text-neutral-100">
          About
        </h2>
        <span className="rounded-full border border-neutral-200 bg-neutral-100/80 px-3 py-1 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400">
          Background
        </span>
      </div>

      <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-neutral-700 sm:text-[16px] dark:text-neutral-300">
        <p>
          I&apos;m a Full-Stack Developer and Generative AI Engineer pursuing my BCA at IITM, GGSIPU (<strong className="font-semibold text-neutral-900 dark:text-neutral-100">8.73 CGPA</strong>). I specialize in building responsive frontend interfaces with Next.js alongside high-performance backend systems in Node.js and FastAPI.
        </p>
        <p>
          My focus centers on practical engineering: building end-to-end GenAI pipelines, managing distributed background jobs on AWS and Inngest, and applying strong CS foundations in Data Structures, System Design, and relational databases.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80">
        <span className="rounded-lg border border-neutral-200 bg-neutral-100/80 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-300">
          ⚡ Next.js & Full-Stack Web
        </span>
        <span className="rounded-lg border border-neutral-200 bg-neutral-100/80 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-300">
          🤖 GenAI Pipelines & LLMs
        </span>
        <span className="rounded-lg border border-neutral-200 bg-neutral-100/80 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-300">
          ⚙️ Distributed Systems & AWS
        </span>
      </div>
    </section>
  );
}
