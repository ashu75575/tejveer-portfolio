import type { Metadata } from "next";
import Link from "next/link";
import { PERSONAL } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Tejveer Singh — Full Stack Developer and final-year BCA student experienced in React, Next.js, TypeScript, Node.js, Express, MongoDB, FastAPI, and Generative AI (RAG, LLM tool calling).",
  keywords: [
    "Tejveer Singh Resume",
    "Tejveer Singh CV",
    "Full Stack Developer Resume",
    "Generative AI Engineer Resume",
    "Next.js Developer",
    "React Developer",
    "New Delhi",
  ],
  alternates: {
    canonical: `${SITE_URL}/resume`,
  },
  openGraph: {
    title: "Tejveer Singh — Resume",
    description:
      "Full Stack Developer & Generative AI Engineer resume. View online or download the PDF.",
    url: `${SITE_URL}/resume`,
    type: "profile",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const RESUME_SKILLS = [
  { label: "Languages", value: "JavaScript, TypeScript, Python, C, Java" },
  {
    label: "Frontend",
    value: "React.js, Next.js, Redux Toolkit, Tailwind CSS, Framer Motion, HTML5, CSS3",
  },
  { label: "Backend", value: "Node.js, Express.js, FastAPI, REST APIs" },
  { label: "Databases", value: "MongoDB, PostgreSQL, Redis, ChromaDB" },
  { label: "Cloud & Tools", value: "AWS, Git, GitHub" },
  { label: "AI / LLM", value: "Groq API, Gemini API, RAG" },
];

const RESUME_PROJECTS = [
  {
    name: "LeadPilot — Full-Stack AI-Powered Lead Management System",
    stack:
      "Next.js 16, React 19, TypeScript, Tailwind CSS v4, Node.js, Express 5, MongoDB (v7 driver), Groq SDK, Zod",
    bullets: [
      "Engineered a full-stack CRM across 39 REST endpoints and 6 Express 5 domain modules, enforcing data integrity with 11 multi-document MongoDB ACID transaction paths, 20 targeted indexes, normalized mobile deduplication, linked follow-up reschedule chains, and an immutable activity audit log backing Asia/Kolkata period analytics.",
      "Built a guarded AI assistant and drafting workflow using Groq tool calling and SSE streaming with Abort/stop-generation support, 11 read-only CRM tools, and 2 approval-gated write proposals — enforcing zero direct LLM mutations, 15-minute expiry, atomic single-use claims (findOneAndUpdate), and stale lead-state revalidation (409 on drift).",
      "Hardened end-to-end web security and reliability with Argon2id hashing, SHA-256-hashed opaque httpOnly sessions (TTL-indexed), CSRF origin validation, rate limiting, Zod validation, and XSS-safe Markdown/GFM rendering (rehype-sanitize) in Next.js 16/React 19; verified with 26 integration and security tests covering prompt-injection, forged-role, replay, and cross-operator checks.",
    ],
  },
  {
    name: "ClipForge AI — Video Generator & Post Scheduler",
    stack:
      "Next.js, TypeScript, Inngest, AWS S3/Lambda, PostgreSQL, Redis",
    bullets: [
      "Built an event-driven video pipeline using Inngest, S3, and Remotion Lambda with retries, failure cleanup, concurrency limits, and dynamic scaling for 9:16 renders.",
      "Engineered a Deepgram + Groq AI clipping engine with token-budgeted transcript chunking to respect TPM limits, hardened by Arcjet WAF, rate limiting, and prompt-injection checks.",
      "Shipped a full-stack Next.js/PostgreSQL studio with Remotion Player caption editing, Clerk auth, multi-platform OAuth scheduling, and Redis caching with in-memory fallback.",
    ],
  },
  {
    name: "ClauseGuard: AI Document Analysis",
    stack: "Next.js, FastAPI, ChromaDB, Tesseract OCR, Groq, RAG",
    bullets: [
      "Built contract analysis for PDF, DOCX and TXT files with OCR, clause risk classification and source-linked answers.",
      "Added obligation tracking, two-contract comparison, report export and fallbacks for when the LLM is unavailable.",
    ],
  },
];

export default function ResumePage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">
        {/* Top Action Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 bg-white/80 px-3.5 py-2 text-sm font-medium text-neutral-800 transition hover:bg-neutral-100 dark:border-neutral-700/80 dark:bg-neutral-800/60 dark:text-neutral-200 dark:hover:bg-neutral-800"
          >
            ← Portfolio
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PERSONAL.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 bg-white/80 px-3.5 py-2 text-sm font-medium text-neutral-800 transition hover:bg-neutral-100 dark:border-neutral-700/80 dark:bg-neutral-800/60 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              Open PDF ↗
            </a>
            <a
              href={PERSONAL.resumeUrl}
              download="Tejveer-Singh-Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl bg-neutral-900 px-3.5 py-2 text-sm font-semibold text-neutral-50 transition hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              Download PDF
            </a>
          </div>
        </div>

        {/* Semantic HTML Resume Card */}
        <article className="rounded-2xl border border-neutral-200/90 bg-white/90 p-6 shadow-sm sm:rounded-3xl sm:p-10 dark:border-neutral-800/80 dark:bg-neutral-900/75 dark:shadow-none">
          <header className="border-b border-neutral-200 pb-6 dark:border-neutral-800">
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
              Tejveer Singh
            </h1>
            <p className="mt-1 text-base font-medium text-neutral-700 dark:text-neutral-300">
              Full Stack Developer
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-neutral-600 dark:text-neutral-400">
              <a
                href="tel:+917048926252"
                className="hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                +91 7048926252
              </a>
              <a
                href={`mailto:${PERSONAL.email}`}
                className="hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                {PERSONAL.email}
              </a>
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                github.com/ashu75575
              </a>
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                linkedin.com/in/tejveer755
              </a>
              <a
                href={SITE_URL}
                className="hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                tejveer.runs-on.dev
              </a>
            </div>
          </header>

          <section className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              Full Stack Developer and final-year BCA student experienced in
              React, Next.js, Node.js and TypeScript. Builds web applications
              with REST APIs, database integrations and AI features, including
              LLM tool calling and document retrieval.
            </p>
          </section>

          <section className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Experience
            </h2>
            <div className="mt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                  Web Developer Intern — Zidio Development
                </h3>
                <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  June 2025 – September 2025
                </span>
              </div>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                <li>
                  Built an Excel analytics platform (React, Express, MongoDB)
                  with file upload, interactive charts and Gemini-based
                  insights.
                </li>
                <li>
                  Developed a MERN Blog platform with JWT and Google sign-in,
                  Markdown editing, comments and Cloudinary image uploads.
                </li>
              </ul>
            </div>
          </section>

          <section className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Projects
            </h2>
            <div className="mt-3 space-y-4">
              {RESUME_PROJECTS.map((project) => (
                <div key={project.name}>
                  <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                    {project.name}
                  </h3>
                  <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {project.stack}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Technical Skills
            </h2>
            <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-[130px_1fr]">
              {RESUME_SKILLS.map((skill) => (
                <div key={skill.label} className="contents">
                  <dt className="font-semibold text-neutral-900 dark:text-neutral-100">
                    {skill.label}
                  </dt>
                  <dd className="text-neutral-700 dark:text-neutral-300">
                    {skill.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Education
            </h2>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                  Institute of Information Technology &amp; Management (IITM),
                  GGSIPU
                </h3>
                <p className="text-sm text-neutral-700 dark:text-neutral-300">
                  Bachelor of Computer Applications (BCA) | CGPA: 8.73
                </p>
              </div>
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                2024 – 2027
              </span>
            </div>
          </section>

          <section className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Leadership &amp; Extracurricular
            </h2>
            <div className="mt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                  Head, Web Development Department — Nexverse Society
                </h3>
                <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  2024 – Present
                </span>
              </div>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                <li>
                  Lead a 10+ member web development team; promoted from Co-Head
                  to Head.
                </li>
                <li>
                  Led web development and technical coordination for NexHack 1.0
                  (2025) and 2.0 (2026), a national-level AI hackathon.
                </li>
              </ul>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
