"use client";

import { useEffect, useState } from "react";
import { sections } from "@/lib/nav";
import { scrollToId } from "@/lib/scroll";

export function GutterRail() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const observed = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5] },
    );

    observed.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="sticky top-24 hidden h-[calc(100vh-8rem)] lg:block">
      <ul className="flex flex-col gap-4">
        {sections.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => scrollToId(s.id)}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center gap-3 text-left"
              >
                <span
                  className={`h-px transition-all duration-300 ${
                    isActive ? "w-7 bg-accent" : "w-3 bg-line group-hover:w-5 group-hover:bg-muted"
                  }`}
                />
                <span
                  className={`text-[11px] uppercase tracking-label transition-colors ${
                    isActive ? "text-fg" : "text-muted group-hover:text-fg"
                  }`}
                >
                  {s.index} {s.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
