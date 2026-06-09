"use client";

import { useEffect, useState } from "react";
import { getTheme, toggleTheme, type Theme } from "@/lib/theme";
import { getFx, toggleFx, type Fx } from "@/lib/fx";

function Clock() {
  const [time, setTime] = useState<string>("--:--");
  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }),
      );
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time}</span>;
}

function ThemeToggle() {
  const [theme, setThemeState] = useState<Theme>("dark");
  useEffect(() => {
    setThemeState(getTheme());
    const onChange = (e: Event) => setThemeState((e as CustomEvent<Theme>).detail);
    window.addEventListener("themechange", onChange);
    return () => window.removeEventListener("themechange", onChange);
  }, []);

  return (
    <button
      type="button"
      onClick={() => toggleTheme()}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="flex items-center gap-1.5 text-muted transition-colors hover:text-fg focus-visible:text-fg"
    >
      {theme === "dark" ? (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      ) : (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      )}
      <span className="hidden sm:inline">{theme}</span>
    </button>
  );
}

function FxToggle() {
  const [fx, setFxState] = useState<Fx>("on");
  useEffect(() => {
    setFxState(getFx());
    const onChange = (e: Event) => setFxState((e as CustomEvent<Fx>).detail);
    window.addEventListener("fx3dchange", onChange);
    return () => window.removeEventListener("fx3dchange", onChange);
  }, []);

  return (
    <button
      type="button"
      onClick={() => toggleFx()}
      aria-label={`Turn 3D background ${fx === "on" ? "off" : "on"}`}
      aria-pressed={fx === "on"}
      className={`flex items-center gap-1.5 transition-colors hover:text-fg ${
        fx === "on" ? "text-accent" : "text-muted"
      }`}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 2 2 7l10 5 10-5-10-5Z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
      <span className="hidden sm:inline">3d</span>
    </button>
  );
}

export function StatusBar({ onOpenPalette }: { onOpenPalette: () => void }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-8 border-b border-line bg-bg/85 backdrop-blur supports-[backdrop-filter]:bg-bg/70">
      <div className="mx-auto flex h-full max-w-content items-center justify-between px-4 text-[11px] text-muted sm:px-6">
        <div className="flex items-center gap-2">
          <span className="text-fg">~/shadi</span>
          <span className="text-line">·</span>
          <span className="text-accent">main</span>
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-1.5 text-muted transition-colors hover:text-fg sm:flex"
            aria-label="Open command palette"
          >
            <span>command</span>
            <span className="kbd">⌘K</span>
          </button>
          <FxToggle />
          <ThemeToggle />
          <Clock />
        </div>
      </div>
    </header>
  );
}
