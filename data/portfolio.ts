import type {
  Project,
  Experience,
  Leadership,
  Education,
} from "@/types/portfolio";

export const PERSONAL = {
  name: "Tejveer Singh",
  title: "Full-Stack Developer & Generative AI Engineer",
  location: "New Delhi, India",
  email: "tejveersingh.75575@gmail.com",
  github: "https://github.com/ashu75575",
  linkedin: "https://www.linkedin.com/in/tejveer755",
  avatarSrc: "/tejveer2.jpg",
  resumeUrl: "/Tejveer-Singh-Resume.pdf",
};

export const PROJECTS: Project[] = [
  {
    name: "LeadPilot",
    tagline:
      "AI-powered CRM that centralizes lead capture, follow-ups, and analytics with a human-in-the-loop assistant.",
    image: "/leadpilot-poster.jpg",
    github: "https://github.com/ashu75575/glovomega-lms",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Groq SDK",
      "Zod",
      "Argon2id",
      "SSE",
    ],
    highlights: [
      {
        label: "Transactional CRM & Domain Architecture",
        detail:
          "Engineered a full-stack CRM across 39 REST endpoints and 6 Express 5 domain modules on the native MongoDB v7 driver, enforcing data integrity with 11 multi-document ACID transaction paths, 20 targeted indexes, normalized mobile deduplication, linked follow-up reschedule chains, and an immutable activity audit log backing Asia/Kolkata period analytics.",
      },
      {
        label: "Guarded AI Assistant & Approval-Gated Writes",
        detail:
          "Built a Groq tool-calling and SSE streaming assistant with Abort/stop-generation support, 11 read-only CRM tools, and 2 approval-gated write proposals — enforcing zero direct LLM mutations, 15-minute expiry, atomic single-use claims (findOneAndUpdate), and stale lead-state revalidation (409 on drift).",
      },
      {
        label: "End-to-End Security & Verification",
        detail:
          "Hardened web security with Argon2id hashing, SHA-256-hashed opaque httpOnly sessions (TTL-indexed), CSRF origin validation, rate limiting, Zod validation, and XSS-safe Markdown/GFM rendering (rehype-sanitize) in Next.js 16/React 19; verified with 26 integration and security tests covering prompt-injection, forged-role, replay, and cross-operator checks.",
      },
    ],
  },
  {
    name: "ClipForge AI",
    tagline:
      "Turns long videos into viral, captioned short clips and auto-publishes them across platforms.",
    image: "/clipforge-poster.jpg",
    github: "https://github.com/ashu75575/ai-video-generator-and-post-scheduler",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Inngest",
      "AWS S3",
      "Remotion Lambda",
      "Deepgram",
      "Groq",
      "PostgreSQL",
      "Drizzle ORM",
      "Redis",
      "Arcjet",
      "Clerk",
    ],
    highlights: [
      {
        label: "Async Pipeline & Distributed Rendering",
        detail:
          "Built an event-driven video pipeline (Next.js 16, TypeScript, Inngest, AWS S3, Remotion Lambda) that streams uploads to private S3, orchestrates multi-step transcription, AI clipping, and 9:16 H.264 rendering with retries, failure cleanup, and bounded concurrency (limit 3), dynamically computing framesPerLambda to stay under Lambda's 200-function cap and re-signing S3 URLs to eliminate AWS SDK checksum timeouts in headless Chrome.",
      },
      {
        label: "Production AI Engineering & Security",
        detail:
          "Engineered a Deepgram + Groq (llama-3.3-70b-versatile) highlight-extraction engine with token-budgeted transcript chunking (7.5k tokens/chunk) and 25s Inngest sleep pacing to stay within 12k TPM limits, hardened with Arcjet Shield WAF, bot blocking, per-user rate limiting (3 uploads/24h), and live prompt-injection scanning on filenames and transcripts prior to LLM calls.",
      },
      {
        label: "Full-Stack Architecture, Data Modeling & Resilient Caching",
        detail:
          "Designed a full-stack React 19 / Next.js / PostgreSQL (Neon, Drizzle ORM) studio with interactive Remotion Player caption previews, Clerk auth, and Zernio OAuth scheduling across TikTok, Instagram Reels, and YouTube Shorts, backed by a Redis cache (ioredis) featuring automatic in-memory fallback, SCAN-based pattern eviction, and worker-driven cache invalidation.",
      },
    ],
  },
  {
    name: "Excel Analytics Platform",
    tagline:
      "Turns complex, messy spreadsheets into interactive 2D/3D visualizations and conversational insights.",
    image: "/excel-analytics-poster.jpg",
    github: "https://github.com/ashu75575/excel-analytic-platform",
    technologies: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "MongoDB",
      "Three.js",
      "Chart.js",
      "SheetJS",
      "Gemini API",
    ],
    highlights: [
      {
        label: "Instant Spreadsheet Parsing",
        detail:
          "Processes multi-sheet workbooks in milliseconds with SheetJS, dynamically rendering responsive 2D charts and interactive Three.js 3D data models.",
      },
      {
        label: "Conversational AI Insights",
        detail:
          "Piped tabular datasets directly to the Gemini API to surface anomalies, trend summaries, and executive takeaways in plain English.",
      },
      {
        label: "Role-Based Team Dashboard",
        detail:
          "Architected state management with Redux Toolkit and built role-based access controls to safeguard confidential financial datasets in MongoDB.",
      },
    ],
  },
  {
    name: "ClauseGuard",
    tagline:
      "Scans legal contracts in real-time to surface hidden risks, penalties, and unfavorable clauses.",
    image: "/clauseguard-poster.jpg",
    github: "https://github.com/ashu75575/ClauseGuard",
    technologies: ["Next.js", "FastAPI", "Tesseract OCR", "Groq API", "Python"],
    highlights: [
      {
        label: "Real-Time Risk Scoring",
        detail:
          "Built a reactive Next.js frontend with a high-throughput FastAPI backend that evaluates contract language against common legal pitfalls using Groq LLMs.",
      },
      {
        label: "Resilient Fallback Pipeline",
        detail:
          "Integrated Tesseract OCR to accurately parse low-resolution scanned PDFs, paired with local model failovers when cloud API keys are absent.",
      },
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Zidio Development",
    role: "Web Developer Intern",
    period: "June 2025 – September 2025",
    type: "Internship",
    location: "Remote",
    highlights: [
      "Engineered production-grade web interfaces in React and Next.js, connecting responsive UI components to secure JWT-authenticated REST APIs.",
      "Designed and shipped interactive AI dashboard widgets, helping users make sense of complex metrics without feeling overwhelmed.",
      "Collaborated closely with backend engineers and designers to ensure fast page loads, consistent design systems, and cross-device polish.",
    ],
  },
];

export const LEADERSHIP: Leadership[] = [
  {
    position: "Head of Web Development",
    organization: "Nexverse Society",
    website: "https://www.nexverse-iitm.com/",
    duration: "2024 – Present",
    highlights: [
      "Lead a team of 12+ student developers building web apps and digital experiences for our campus tech ecosystem (promoted from Co-Head).",
      "Spearheaded technical infrastructure and website operations for NexHack 1.0 (national-level hackathon, 2025); currently directing tech for NexHack 2.0 (September 2026).",
      "Run regular code reviews, mentor juniors on modern React/Next.js conventions, and establish reusable component workflows.",
    ],
  },
];

export const SKILLS: string[] = [
  "Next.js",
  "React.js",
  "TypeScript",
  "JavaScript",
  "Python",
  "Node.js",
  "FastAPI",
  "Express.js",
  "Tailwind CSS",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "MySQL",
  "Neon DB",
  "Docker",
  "AWS",
  "Redux Toolkit",
  "Three.js",
  "Inngest",
  "Git",
  "GitHub",
  "REST APIs",
  "Java",
  "C",
  "HTML5",
  "CSS3",
];

export const EDUCATION: Education[] = [
  {
    qualification: "Bachelor of Computer Applications (BCA)",
    institution:
      "Institute of Information Technology & Management (IITM), GGSIPU",
    duration: "2024 – 2027",
    score: "8.73 CGPA",
    scoreLabel: "1st & 2nd Year Cumulative",
  },
  {
    qualification: "Class XII — PCM (Physics, Chemistry, Maths)",
    board: "CBSE",
    year: "2022 – 2024",
    score: "74.8%",
    scoreLabel: "Senior Secondary",
  },
  {
    qualification: "Class X",
    board: "CBSE",
    year: "2022",
    score: "82.4%",
    scoreLabel: "Secondary School",
  },
];
