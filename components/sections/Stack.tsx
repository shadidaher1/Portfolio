import { Reveal } from "@/components/Reveal";
import { stack } from "@/content/stack";

export function Stack() {
  return (
    <section id="stack" className="py-20 md:py-28">
      <header className="flex items-end justify-between border-b border-line pb-4">
        <h2 className="font-display text-sm uppercase tracking-label text-muted">02 — stack</h2>
        <span className="text-xs text-muted">what I reach for</span>
      </header>

      <Reveal>
        <div className="mt-8 overflow-hidden rounded-lg border border-line bg-surface">
          <div className="flex items-center gap-2 border-b border-line px-4 py-2.5 text-xs text-muted">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
            </span>
            <span className="ml-1">stack.config</span>
          </div>

          <div className="divide-y divide-line p-2 text-sm">
            {stack.map((g) => (
              <div
                key={g.key}
                className="flex flex-col gap-1 px-3 py-3 md:flex-row md:items-baseline md:gap-6"
              >
                <span className="w-24 shrink-0 text-accent">{g.key}</span>
                <span className="leading-relaxed text-fg/90">{g.items.join("  ·  ")}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
