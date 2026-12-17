export type ProjectCategory =
  | "All"
  | "Web Dev"
  | "AI/ML Harnesses"
  | "Testing & QA"
  | "Networking";

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  role: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  image: string;
  liveUrl?: string;
  repoUrl?: string;
}

export const PROFILE = {
  name: "Tanush Arunprasad",
  initials: "TA",
  major: "Computer Science Major",
  location: "Texas Tech University",
  rotatingWords: [
    "web applications",
    "AI/ML harnesses",
    "bulletproof tests",
    "network systems",
  ],
  bio: "Computer Science major at Texas Tech University specializing in website development, AI/ML harness engineering, testing & bugproofing, and computer networking. Former TAAL Technologies contractor and 4-year Texas Tech Club Volleyball captain.",
  aboutParagraphs: [
    "I'm a Computer Science major at Texas Tech University focused on building reliable systems from browser to packet level—combining clean web engineering with rigorous AI/ML evaluation harnesses and automated testing.",
    "Outside of code, I spent the last 4 years as captain of Texas Tech Club Volleyball—leading team organization, preparation, and high-pressure execution—alongside contract engineering work with TAAL Technologies.",
  ],
  email: "tanusharunprasad@gmail.com",
  phone: "(562) 242-5128",
  phoneHref: "tel:+15622425128",
  socials: [
    { label: "GitHub", href: "https://github.com/tanusharunprasad" },
    { label: "LinkedIn", href: "https://linkedin.com/in/tanusharunprasad" },
    { label: "X / Twitter", href: "https://x.com/tanusharunprasad" },
  ],
};

export const CATEGORIES: ProjectCategory[] = [
  "All",
  "Web Dev",
  "AI/ML Harnesses",
  "Testing & QA",
  "Networking",
];

export const TOPICS = [
  "Full-Time Role",
  "Contract Work",
  "AI/ML Harness",
  "Testing / Networking",
];

export const PROJECTS: Project[] = [
  {
    id: "web-platform",
    title: "VolleyOps Hub",
    category: "Web Dev",
    year: "2026",
    role: "Full-Stack Developer",
    summary:
      "Full-stack team portal for managing rosters, tournament schedules, travel logistics, and match analytics.",
    overview:
      "Built a centralized web platform with Next.js App Router, TypeScript, and Tailwind CSS to replace messy spreadsheets and group chats. Includes role-based access for captains and players, real-time schedule updates, and mobile-first views optimized for quick sideline check-ins.",
    highlights: [
      "Responsive dashboard and mobile schedule cards built with Next.js & Tailwind CSS",
      "REST API routes with strict TypeScript schema validation and graceful error handling",
      "Automated roster reminders and exportable tournament travel sheets",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    image: "/images/project-web.jpg",
    liveUrl: "https://github.com/tanusharunprasad/volleyops-hub",
    repoUrl: "https://github.com/tanusharunprasad/volleyops-hub",
  },
  {
    id: "ai-ml-harness",
    title: "BenchLoop",
    category: "AI/ML Harnesses",
    year: "2026",
    role: "AI/ML Harness Engineer",
    summary:
      "Reproducible evaluation harness for benchmarking model outputs, prompt revisions, and agent workflows.",
    overview:
      "Designed a modular Python harness that executes evaluation suites inside isolated Docker containers, logs structured JSONL telemetry (accuracy, latency, token usage), and diffs results across model or prompt commits to catch regressions before release.",
    highlights: [
      "Deterministic dataset replay runner with configurable scoring rubrics",
      "Side-by-side regression diffs comparing prompt and model versions",
      "Containerized sandbox execution with timeout guards and cost telemetry",
    ],
    stack: ["Python", "PyTorch", "Pytest", "Docker"],
    image: "/images/project-ml.jpg",
    liveUrl: "https://github.com/tanusharunprasad/benchloop",
    repoUrl: "https://github.com/tanusharunprasad/benchloop",
  },
  {
    id: "testing-suite",
    title: "GuardRail CI",
    category: "Testing & QA",
    year: "2025",
    role: "QA & Reliability Engineer",
    summary:
      "Automated E2E, integration, and fuzz-testing suite that blocks brittle builds before they ship.",
    overview:
      "Engineered a multi-layer testing framework pairing Playwright browser flows with Pytest and Jest unit suites, deterministic API mocks, and edge-case fuzz generators wired directly into GitHub Actions merge gates.",
    highlights: [
      "Cross-browser E2E flows with automatic trace & screenshot artifacts on failure",
      "Property-based input fuzzing to expose boundary bugs and unhandled exceptions",
      "CI quality gates enforcing lint, type-check, and coverage thresholds per PR",
    ],
    stack: ["Playwright", "Pytest", "Jest", "GitHub Actions"],
    image: "/images/project-testing.jpg",
    repoUrl: "https://github.com/tanusharunprasad/guardrail-ci",
  },
  {
    id: "networking-lab",
    title: "PulseTrace",
    category: "Networking",
    year: "2025",
    role: "Systems & Network Engineer",
    summary:
      "Multi-threaded TCP/UDP telemetry and packet diagnostics tool for profiling latency, jitter, and loss.",
    overview:
      "Built a lightweight socket-level diagnostic utility for stress-testing networked services under simulated packet loss, delay, and timeout conditions. Exports structured latency histograms and Wireshark-ready captures for root-cause debugging.",
    highlights: [
      "Custom binary protocol framing over non-blocking TCP and UDP sockets",
      "Packet-loss and jitter simulation to verify retry and backoff behavior",
      "Low-overhead telemetry logs aligned with Wireshark inspection workflows",
    ],
    stack: ["C / C++", "Python", "TCP/IP", "Wireshark", "Linux"],
    image: "/images/project-network.jpg",
    repoUrl: "https://github.com/tanusharunprasad/pulsetrace",
  },
];

export const TOOLBOX: Record<string, string[]> = {
  "Web Dev": ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "REST APIs"],
  "AI/ML": ["Python", "Eval Harnesses", "PyTorch", "Prompt/Agent Tests", "Docker", "JSONL"],
  Testing: ["Playwright", "Pytest", "Jest", "Fuzz Testing", "CI/CD Gates", "Debugging"],
  Networking: ["TCP/IP", "HTTP / DNS", "Sockets", "Wireshark", "Linux CLI", "Routing"],
};

export const EXPERIENCE = [
  {
    period: "May 2025 – Aug 2026",
    role: "Contractor",
    company: "TAAL Technologies",
    details:
      "Contributed to web application features, automated QA/testing workflows, and technical reliability checks—isolating edge-case bugs and improving deployment confidence across releases.",
  },
  {
    period: "2022 – 2026 (4 Years)",
    role: "Team Captain",
    company: "Texas Tech Club Volleyball",
    details:
      "Captained the club volleyball team for 4 consecutive years—leading practices, coordinating schedules and competition logistics, and keeping teammates aligned under pressure.",
  },
  {
    period: "December 2026",
    role: "B.S. in Computer Science",
    company: "Texas Tech University",
    details:
      "Coursework focus: Web Development, AI/ML Harness Engineering, Software Testing & Bugproofing, Computer Networks, Data Structures & Algorithms.",
  },
];
