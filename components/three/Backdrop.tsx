"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { getFx, type Fx } from "@/lib/fx";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

function supportsWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext("webgl") || c.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

const LIGHT_DEVICE = "(max-width: 820px), (pointer: coarse)";

export function Backdrop() {
  const [enabled, setEnabled] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const compute = () =>
      getFx() === "on" && supportsWebGL() && !window.matchMedia(LIGHT_DEVICE).matches;

    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setEnabled(compute());

    const onFx = (e: Event) => setEnabled((e as CustomEvent<Fx>).detail === "on" && compute());
    window.addEventListener("fx3dchange", onFx);
    return () => window.removeEventListener("fx3dchange", onFx);
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Scene reduced={reduced} />
    </div>
  );
}
