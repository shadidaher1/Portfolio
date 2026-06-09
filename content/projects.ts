export type Stat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export type ProjectLink = { label: string; href: string };

export type FeaturedProject = {
  id: string;
  name: string;
  year: string;
  kind: string;
  context?: string;
  award?: string;
  thesis: string;
  problem: string;
  decision: string;
  stats?: Stat[];
  stack: string[];
  links?: ProjectLink[];
};

export type SecondaryProject = {
  id: string;
  name: string;
  kind: string;
  meta: string;
  detail: string;
};

export const featured: FeaturedProject[] = [
  {
    id: "cyberlearn",
    name: "CyberLearn",
    year: "2026",
    kind: "Full-stack gamified cybersecurity platform",
    thesis: "Teach security by letting people break things — safely.",
    problem:
      "Security education is mostly passive reading. I wanted hands-on, gamified practice against real attack surfaces, with a scoreboard that makes people come back.",
    decision:
      "A clean three-layer architecture — API route handlers → domain/service layer → Prisma/PostgreSQL — so every security-critical rule lives in one auditable place. Authentication built from scratch: argon2id hashing, JWT access with rotating refresh tokens in httpOnly cookies, email verification, GitHub OAuth, and server-side RBAC.",
    stats: [
      { value: 44, label: "CTF challenges" },
      { value: 50, prefix: "~", label: "automated tests in CI" },
      { value: 3, label: "tracks — Web · Linux · OSINT" },
    ],
    stack: [
      "Next.js (App Router)",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "GitHub Actions",
      "Vercel",
      "Neon",
    ],
  },
  {
    id: "bridgecare",
    name: "BridgeCare",
    year: "2026",
    kind: "Secure AI orchestration layer",
    award: "HackSanté 2026 — 3rd place",
    context: "Hôtel-Dieu de France, Beirut",
    thesis: "Add intelligent automation to a hospital system you are not allowed to touch.",
    problem:
      "DX-Care is live clinical software. The brief: enable AI-driven automation inside it without modifying the production system of record.",
    decision:
      "A secure orchestration layer that sits alongside DX-Care and mediates automation through controlled interfaces — intelligence on top, zero changes underneath.",
    stack: ["AI orchestration", "Secure integration", "Healthcare (DX-Care)"],
  },
  {
    id: "crisisaid",
    name: "CrisisAid",
    year: "2026",
    kind: "Humanitarian aid coordination platform",
    context: "Senior project · LIU (Takatafo)",
    thesis: "Coordinate families, donors, and resources when everything is on fire.",
    problem:
      "In a crisis, aid distribution is chaotic and hard to audit. The platform tracks affected families, donors, resources, and benefit distribution end to end.",
    decision:
      "Role-based access control, location tracking, interactive maps, and secure workflow automation — built so every distribution decision is traceable.",
    stack: ["Laravel", "Tailwind CSS", "Livewire", "Alpine.js", "MySQL", "n8n"],
  },
];

export const secondary: SecondaryProject[] = [
  {
    id: "born2beroot",
    name: "Born2beroot",
    kind: "Linux security hardening",
    meta: "2025 · 42 Network",
    detail:
      "Hardened a Linux server from scratch — SSH, UFW firewall, strict password policy, sudo and privilege management, service minimization, and monitoring scripts.",
  },
  {
    id: "soc-n8n",
    name: "SOC-analyst workflow",
    kind: "Agentic AI",
    meta: "Nov 2025 · Agentic AI Hackathon @ 42 Beirut",
    detail:
      "An n8n workflow that behaves like a SOC analyst — collecting logs, examining events, and auto-classifying them as True or False Positives via detection rules.",
  },
];
