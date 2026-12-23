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
      "TypeScript",
      "Express 5",
      "MongoDB",
      "Groq SDK",
      "Zod",
      "Tailwind CSS",
      "Argon2id",
      "SSE",
    ],
    highlights: [
      {
        label: "Streaming AI CRM Assistant",
        detail:
          "Built a Groq-powered (openai/gpt-oss-120b) SSE assistant with abortable generation, persisted multi-turn history, 11 Zod-validated read-only CRM tools, sanitized Markdown UI blocks, and multilingual (English/Hindi/Hinglish) WhatsApp and email drafting.",
      },
      {
        label: "Approval-Gated AI Writes",
        detail:
          "Designed human-in-the-loop proposals (propose_create_followup, propose_update_lead_status) with 15-minute expiry, atomic single-use execution, lead-state revalidation, and immutable audit logging instead of allowing autonomous database mutations.",
      },
      {
        label: "Transactional CRM & Security",
        detail:
          "Engineered on the native MongoDB v7 driver with multi-document ACID transactions, normalized mobile deduplication, append-only activity timelines, Argon2id auth, SHA-256 httpOnly sessions, and CSRF origin checks.",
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
      "Next.js",
      "Remotion Lambda",
      "Groq (Llama 3.3 70B)",
      "Deepgram",
      "AWS S3",
      "Inngest",
      "Redis",
      "Clerk",
      "Neon",
      "Drizzle ORM",
    ],
    highlights: [
      {
        label: "Automated Clip Extraction",
        detail:
          "Transcribes raw video via Deepgram and flags viral hook moments using Groq's Llama 3.3 70B, cutting manual clip editing down to zero.",
      },
      {
        label: "Distributed Cloud Rendering",
        detail:
          "Renders 9:16 vertical clips at scale across distributed AWS Lambda functions, orchestrated by Inngest event queues with automatic retry logic.",
      },
      {
        label: "Multi-Platform Publishing",
        detail:
          "Automated cross-posting to TikTok, YouTube Shorts, and Instagram Reels via the Zernio API, backed by Clerk auth and Neon/Drizzle.",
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
