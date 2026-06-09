import { BootLine } from "@/components/BootLine";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <section id="top" className="flex min-h-[88vh] flex-col justify-center pt-16">
      <div className="label mb-6">00 — boot</div>

      <div className="mb-8 text-sm">
        <span className="text-accent">shadi@console</span>
        <span className="text-muted">:</span>
        <span className="text-link">~</span>
        <span className="text-muted">$ </span>
        <BootLine text="whoami --verbose" className="text-fg" />
      </div>

      <h1 className="font-display text-5xl font-bold leading-[0.92] tracking-tight sm:text-7xl">
        {profile.name}
      </h1>

      <p className="mt-5 text-xs uppercase tracking-label text-muted sm:text-sm">
        {profile.role} · {profile.location}
      </p>

      <p className="mt-8 max-w-xl text-base leading-relaxed text-fg/90">{profile.tagline}</p>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        Currently {profile.status}.
      </p>

      <p className="mt-10 flex items-center gap-2 text-xs text-muted">
        type <span className="text-fg">help</span> or press <span className="kbd">⌘K</span>
      </p>
    </section>
  );
}
