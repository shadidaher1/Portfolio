"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "@/content/profile";

// Framed portrait that sits in the hero, above the 3D system. Clean terminal
// frame + corner ticks + a one-time scan reveal — no glassmorphism (kept
// on-brand with the Console identity and to avoid a generic look).
export function Portrait() {
  const reduce = useReducedMotion();

  return (
    <motion.figure
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={reduce ? {} : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px]"
    >
      <div className="portrait-frame relative aspect-[4/5] overflow-hidden rounded-md">
        <Image
          src="/portrait.webp"
          alt={`${profile.name}, ${profile.role}`}
          fill
          priority
          sizes="(max-width: 640px) 70vw, 300px"
          className="object-cover object-center contrast-[1.03] saturate-[0.9]"
        />

        {/* ink scrim so the photo settles into the dark palette + caption legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/75 via-bg/5 to-bg/15"
        />

        {/* one-time scan-line reveal */}
        {!reduce && (
          <motion.div
            aria-hidden="true"
            initial={{ y: "-110%" }}
            animate={{ y: "120%" }}
            transition={{ duration: 1.15, ease: "easeInOut", delay: 0.55 }}
            className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-accent/25 to-transparent"
          />
        )}

        {/* terminal corner ticks */}
        <span aria-hidden="true" className="absolute left-2 top-2 h-3 w-3 border-l border-t border-accent/70" />
        <span aria-hidden="true" className="absolute right-2 top-2 h-3 w-3 border-r border-t border-accent/70" />
        <span aria-hidden="true" className="absolute bottom-2 left-2 h-3 w-3 border-l border-b border-accent/70" />
        <span aria-hidden="true" className="absolute bottom-2 right-2 h-3 w-3 border-r border-b border-accent/70" />
      </div>

      <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-muted">
        <span>// 42 Beirut</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-ok" />
          available
        </span>
      </figcaption>
    </motion.figure>
  );
}
