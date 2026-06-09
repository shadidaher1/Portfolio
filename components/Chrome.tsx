"use client";

import { useEffect, useState } from "react";
import { StatusBar } from "./StatusBar";
import { CommandPalette } from "./CommandPalette";
import { Grain } from "./Grain";

export function Chrome() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <StatusBar onOpenPalette={() => setOpen(true)} />
      <CommandPalette open={open} onClose={() => setOpen(false)} />
      <Grain />
    </>
  );
}
