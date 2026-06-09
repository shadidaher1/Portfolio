import { Reveal } from "@/components/Reveal";
import { profile } from "@/content/profile";
import { education, highlights } from "@/content/about";

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <header className="flex items-end justify-between border-b border-line pb-4">
        <h2 className="font-display text-sm uppercase tracking-label text-muted">03 — about</h2>
        <span className="text-xs text-muted">{profile.location}</span>
      </header>

      <div className="mt-8 grid gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="font-display text-2xl font-medium leading-snug sm:text-3xl">
            Correctness is the point.
          </p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">{profile.intro}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            <h3 className="label mb-4">education</h3>
            <ul className="space-y-5">
              {education.map((e) => (
                <li key={e.title} className="border-l border-line pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-fg">{e.title}</span>
                    <span className="text-xs text-muted">{e.period}</span>
                  </div>
                  <div className="mt-0.5 text-xs text-muted">{e.place}</div>
                  <div className="mt-1.5 text-sm text-muted">{e.detail}</div>
                </li>
              ))}
            </ul>

            <h3 className="label mb-4 mt-8">highlights</h3>
            <ul className="space-y-2.5">
              {highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm text-muted">
                  <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
