import { Reveal } from "@/components/Reveal";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { featured, secondary, type FeaturedProject } from "@/content/projects";

function ProjectPanel({ project, n }: { project: FeaturedProject; n: string }) {
  return (
    <Reveal>
      <article
        id={project.id}
        className="grid gap-6 border-t border-line py-12 md:grid-cols-[7rem_1fr] md:gap-10"
      >
        <div className="flex flex-row items-baseline gap-3 md:flex-col md:items-start md:gap-2">
          <span className="font-display text-2xl text-muted">{n}</span>
          <span className="text-xs text-muted">{project.year}</span>
          {project.award && <span className="text-xs text-accent">{project.award}</span>}
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-2 text-xs uppercase tracking-label text-muted">{project.kind}</p>
          {project.context && <p className="mt-1 text-xs text-muted">{project.context}</p>}

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg/90">{project.thesis}</p>

          <dl className="mt-6 max-w-2xl space-y-4">
            <div>
              <dt className="label">the problem</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{project.problem}</dd>
            </div>
            <div>
              <dt className="label">the decision</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{project.decision}</dd>
            </div>
          </dl>

          {project.stats && (
            <div className="mt-7 flex flex-wrap gap-x-10 gap-y-5">
              {project.stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl font-bold sm:text-4xl">
                    <AnimatedNumber
                      value={s.value}
                      decimals={s.decimals}
                      prefix={s.prefix}
                      suffix={s.suffix}
                    />
                  </div>
                  <div className="label mt-1.5">{s.label}</div>
                </div>
              ))}
            </div>
          )}

          <ul className="mt-7 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="work" className="py-20 md:py-28">
      <header className="flex items-end justify-between border-b border-line pb-4">
        <h2 className="font-display text-sm uppercase tracking-label text-muted">01 — work</h2>
        <span className="text-xs text-muted">
          {featured.length} flagship · {secondary.length} more
        </span>
      </header>

      <div>
        {featured.map((p, i) => (
          <ProjectPanel key={p.id} project={p} n={String(i + 1).padStart(2, "0")} />
        ))}
      </div>

      <div className="mt-14">
        <h3 className="label mb-4">also shipped</h3>
        <ul className="border-y border-line">
          {secondary.map((s) => (
            <li
              key={s.id}
              className="grid gap-2 border-b border-line py-6 last:border-b-0 md:grid-cols-[1fr_2fr] md:gap-10"
            >
              <div>
                <div className="font-display text-lg font-bold">{s.name}</div>
                <div className="mt-1 text-xs text-muted">{s.meta}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-label text-muted">{s.kind}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
