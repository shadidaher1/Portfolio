import { profile } from "@/content/profile";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-8 text-xs text-muted">
      <span>
        © {year} {profile.name}
      </span>
      <span>Built by hand — Next.js · motion. No templates.</span>
      <span className="flex items-center gap-1.5">
        press <span className="kbd">⌘K</span>
      </span>
    </footer>
  );
}
