import { sectionCardClass } from "./section-styles";

export function AboutSection() {
  return (
    <section id="about" className={sectionCardClass}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-neutral-100 sm:text-2xl">
          About
        </h2>
        <span className="rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 text-xs text-neutral-400">
          Background
        </span>
      </div>

      <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-neutral-300 sm:text-[16px]">
        <p>
          I&apos;m a Full-Stack Developer and Generative AI Engineer pursuing my BCA at IITM, GGSIPU (<strong className="text-neutral-100 font-semibold">8.73 CGPA</strong>). I specialize in building responsive frontend interfaces with Next.js alongside high-performance backend systems in Node.js and FastAPI.
        </p>
        <p>
          My focus centers on practical engineering: building end-to-end GenAI pipelines, managing distributed background jobs on AWS and Inngest, and applying strong CS foundations in Data Structures, System Design, and relational databases.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-neutral-800/80">
        <span className="rounded-lg border border-neutral-800 bg-neutral-900/70 px-2.5 py-1 text-xs font-medium text-neutral-300">
          ⚡ Next.js & Full-Stack Web
        </span>
        <span className="rounded-lg border border-neutral-800 bg-neutral-900/70 px-2.5 py-1 text-xs font-medium text-neutral-300">
          🤖 GenAI Pipelines & LLMs
        </span>
        <span className="rounded-lg border border-neutral-800 bg-neutral-900/70 px-2.5 py-1 text-xs font-medium text-neutral-300">
          ⚙️ Distributed Systems & AWS
        </span>
      </div>
    </section>
  );
}
