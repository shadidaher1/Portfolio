export const profile = {
  name: "Shadi Daher",
  role: "Backend & Security Engineer",
  location: "Saida, Lebanon",
  email: "shadidaher441@gmail.com",
  github: "https://github.com/shadidaher1",
  githubHandle: "shadidaher1",
  linkedin: "https://www.linkedin.com/in/shadi-daher",
  linkedinHandle: "shadi-daher",
  cv: "/Shadi_Daher_CV.pdf",
  // Replace with your real domain before deploying (used for canonical + OG).
  url: "https://shadidaher.dev",
  tagline: "I build scalable, secure, well-architected backend systems.",
  status: "Core-Curriculum at 42 Beirut",
  intro:
    "Communications-engineering graduate who fell for backend systems and security. I like problems where correctness is the point — authentication, access control, hardening — and I care about clean, auditable architecture over clever shortcuts.",
} as const;

export type Profile = typeof profile;
