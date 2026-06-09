"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { SystemGraph } from "./SystemGraph";
import { CameraRig } from "./CameraRig";

function readAccent(): THREE.Color {
  if (typeof window === "undefined") return new THREE.Color("#e8b341");
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    return new THREE.Color(parts[0] / 255, parts[1] / 255, parts[2] / 255);
  }
  return new THREE.Color("#e8b341");
}

function isDark(): boolean {
  if (typeof document === "undefined") return true;
  return (document.documentElement.getAttribute("data-theme") || "dark") !== "light";
}

export default function Scene({ reduced }: { reduced: boolean }) {
  const [color, setColor] = useState<THREE.Color>(() => readAccent());
  const [dark, setDark] = useState<boolean>(() => isDark());

  useEffect(() => {
    const onTheme = () => {
      setColor(readAccent());
      setDark(isDark());
    };
    window.addEventListener("themechange", onTheme);
    return () => window.removeEventListener("themechange", onTheme);
  }, []);

  return (
    <Canvas
      // On-demand rendering: idle costs nothing; we invalidate on scroll / pointer /
      // power-on. This keeps the GPU quiet when nothing is happening.
      frameloop="demand"
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 1.2, 17.5], fov: 45 }}
    >
      <CameraRig reduced={reduced} />
      <SystemGraph color={color} dark={dark} reduced={reduced} />
    </Canvas>
  );
}
