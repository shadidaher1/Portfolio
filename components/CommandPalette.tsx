"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { sections } from "@/lib/nav";
import { scrollToId } from "@/lib/scroll";
import { toggleTheme } from "@/lib/theme";
import { toggleFx } from "@/lib/fx";
import { profile } from "@/content/profile";
import { featured } from "@/content/projects";

type Cmd = {
  id: string;
  label: string;
  group: string;
  hint?: string;
  keywords?: string;
  run: () => string | void;
};

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [output, setOutput] = useState<string | null>(null);

  const commands: Cmd[] = useMemo(() => {
    const go = (id: string) => () => {
      onClose();
      requestAnimationFrame(() => scrollToId(id));
    };
    const openUrl = (url: string) => () => {
      window.open(url, "_blank", "noopener,noreferrer");
      onClose();
    };
    return [
      ...sections.map((s) => ({
        id: `go-${s.id}`,
        label: `Go to ${s.label}`,
        group: "Navigate",
        keywords: `${s.index} section`,
        run: go(s.id),
      })),
      ...featured.map((p) => ({
        id: `project-${p.id}`,
        label: p.name,
        group: "Projects",
        hint: p.kind,
        keywords: p.stack.join(" "),
        run: go(p.id),
      })),
      {
        id: "open-github",
        label: "GitHub",
        group: "Open",
        hint: profile.githubHandle,
        run: openUrl(profile.github),
      },
      {
        id: "open-linkedin",
        label: "LinkedIn",
        group: "Open",
        hint: profile.linkedinHandle,
        run: openUrl(profile.linkedin),
      },
      {
        id: "open-email",
        label: "Email",
        group: "Open",
        hint: profile.email,
        run: () => {
          window.location.href = `mailto:${profile.email}`;
          onClose();
        },
      },
      {
        id: "open-cv",
        label: "Download CV",
        group: "Open",
        hint: "pdf",
        run: openUrl(profile.cv),
      },
      {
        id: "toggle-theme",
        label: "Toggle theme",
        group: "Settings",
        keywords: "dark light mode",
        run: () => `theme → ${toggleTheme()}`,
      },
      {
        id: "toggle-3d",
        label: "Toggle 3D background",
        group: "Settings",
        keywords: "three webgl fx scene motion",
        run: () => `3d → ${toggleFx()}`,
      },
      {
        id: "whoami",
        label: "whoami",
        group: "Shell",
        keywords: "who am i identity",
        run: () => `${profile.name} · ${profile.role} · ${profile.location}`,
      },
      {
        id: "source",
        label: "source",
        group: "Shell",
        hint: "view the code",
        run: openUrl(profile.github),
      },
      {
        id: "sudo",
        label: "sudo",
        group: "Shell",
        keywords: "root admin",
        run: () => "sudo: permission denied — nice try.",
      },
      {
        id: "help",
        label: "help",
        group: "Shell",
        run: () => "navigate · open a project · jump to links · 'theme' · 'whoami' · esc closes",
      },
      {
        id: "clear",
        label: "clear",
        group: "Shell",
        run: () => {
          setOutput(null);
          setQuery("");
          return;
        },
      },
    ];
  }, [onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    const tokens = q.split(/\s+/);
    return commands.filter((c) => {
      const hay = `${c.label} ${c.hint ?? ""} ${c.keywords ?? ""} ${c.group}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [query, commands]);

  // Open / close lifecycle: focus the input, remember and restore focus.
  useEffect(() => {
    if (open) {
      lastFocused.current = document.activeElement as HTMLElement;
      setQuery("");
      setActive(0);
      setOutput(null);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      lastFocused.current?.focus?.();
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  // Keep the active option scrolled into view.
  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const run = (cmd?: Cmd) => {
    if (!cmd) return;
    const result = cmd.run();
    if (typeof result === "string") setOutput(result);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(filtered[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      if (output) setOutput(null);
      else onClose();
    } else if (e.key === "Tab") {
      e.preventDefault(); // trap focus on the input
    }
  };

  // Render flat list but with group headers injected.
  let renderedGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.15 }}
        >
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-black/55 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="relative w-full max-w-xl overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-2 border-b border-line px-4">
              <span aria-hidden="true" className="text-accent">
                ›
              </span>
              <input
                ref={inputRef}
                role="combobox"
                aria-expanded="true"
                aria-controls="cmd-list"
                aria-activedescendant={filtered[active]?.id}
                aria-autocomplete="list"
                placeholder="Type a command — try 'work', 'theme', 'whoami'…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-12 w-full bg-transparent text-sm text-fg outline-none placeholder:text-muted"
              />
            </div>

            {output && (
              <div className="border-b border-line px-4 py-2.5 text-[13px] text-ok" role="status">
                {output}
              </div>
            )}

            <ul ref={listRef} id="cmd-list" role="listbox" className="max-h-[46vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-[13px] text-muted">no matching command</li>
              )}
              {filtered.map((c, i) => {
                const header = c.group !== renderedGroup ? c.group : null;
                renderedGroup = c.group;
                return (
                  <div key={c.id}>
                    {header && <div className="label px-3 pb-1 pt-3">{header}</div>}
                    <li
                      id={c.id}
                      role="option"
                      aria-selected={i === active}
                      data-index={i}
                      onMouseMove={() => setActive(i)}
                      onClick={() => run(c)}
                      className={`flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-[13px] ${
                        i === active ? "bg-bg text-fg" : "text-muted"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {i === active && <span className="text-accent">›</span>}
                        <span className={i === active ? "text-fg" : ""}>{c.label}</span>
                      </span>
                      {c.hint && <span className="truncate pl-3 text-[11px] text-muted">{c.hint}</span>}
                    </li>
                  </div>
                );
              })}
            </ul>

            <div className="flex items-center justify-between border-t border-line px-4 py-2 text-[11px] text-muted">
              <span className="flex items-center gap-2">
                <span className="kbd">↑↓</span> navigate
                <span className="kbd">↵</span> run
              </span>
              <span className="flex items-center gap-1.5">
                <span className="kbd">esc</span> close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
