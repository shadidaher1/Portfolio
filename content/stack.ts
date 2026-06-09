export type StackGroup = { key: string; items: string[] };

export const stack: StackGroup[] = [
  { key: "languages", items: ["Java", "Python", "C", "SQL", "JavaScript", "TypeScript"] },
  { key: "backend", items: ["PHP", "Node.js", "Express.js", "Laravel", "REST APIs", "JWT", "RBAC"] },
  { key: "data", items: ["MySQL", "PostgreSQL", "Prisma", "Redis", "Neon"] },
  { key: "infra", items: ["Git", "GitHub Actions", "CI/CD", "Vercel", "Linux hardening"] },
  {
    key: "practice",
    items: [
      "SOLID",
      "Design patterns",
      "Middleware design",
      "Auth (JWT · refresh tokens · RBAC)",
      "Jest",
    ],
  },
];
