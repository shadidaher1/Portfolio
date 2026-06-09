"use client";

import { useEffect, useState } from "react";

export function BootLine({ text, className }: { text: string; className?: string }) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOut(text);
      setDone(true);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(id);
        setDone(true);
      }
    }, 26);
    return () => window.clearInterval(id);
  }, [text]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
      {!done && <span className="caret" aria-hidden="true" />}
    </span>
  );
}
