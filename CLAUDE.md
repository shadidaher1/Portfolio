# Portfolio — Shadi Daher ("The Console")

Personal portfolio for a backend & security engineer. Next.js 14 (App Router) · TypeScript ·
Tailwind · `motion`. A keyboard-first, terminal-flavoured site with editorial restraint; the `⌘K`
command palette is the real navigation and the site degrades gracefully without JS.

## Design — source of truth

The implemented design is **"The Console"** direction, specified in **`portfolio-build-prompt.md`**
and realised in **`app/globals.css`** (tokens) + `components/`. Follow those.

> ⚠ `design-system/portfolio/MASTER.md` was an early auto-generated reference (a generic
> "Motion-Driven, monochrome + blue" system). It is **superseded** by the Console direction below —
> do **not** follow MASTER.md's palette/typography. It's kept only as a historical artifact.

### Locked decisions (as built)

- **Concept:** refined operator's console / terminal — not a hacker-movie skin. Keyboard-first,
  command-driven, editorial typography. Must never read as AI-generated (see the ban list in
  `portfolio-build-prompt.md` §2).
- **Themes:** dark "ink" default + light "paper" mode. Tokens are RGB channels in `app/globals.css`
  exposed as Tailwind colours (`bg fg muted line surface accent ...`) so `/opacity` works. Use the
  tokens, never raw hex.
- **Accent:** one only — signal amber (`--accent`). Sparingly: caret, active state, link hover.
- **Type:** JetBrains Mono carries the UI/body; Space Grotesk for display headings only. Both are
  **self-hosted** in `app/fonts/` (no Google Fonts fetch at build/dev).
- **Sections:** `top` (boot/hero) → `work` → `stack` → `about` → `contact` (`lib/nav.ts`).
- **Motion** (`motion/react`): transform/opacity only; 150–250ms micro, ≤400ms transitions; staggered
  reveals once on scroll; fully respects `prefers-reduced-motion`; no CLS.

### Content

All copy is typed data — edit these, not the JSX: `content/profile.ts`, `content/projects.ts`,
`content/stack.ts`, `content/about.ts`. CV is `public/Shadi_Daher_CV.pdf`.

### Always avoid

Emojis as icons (use SVG); gradient hero + "Hi I'm 👋"; glassmorphism/blobs; Inter as primary; three
identical feature cards; fake testimonials/metrics; layout-shifting hovers; invisible focus rings;
sub-4.5:1 contrast.

## Running locally

See `README.md`. Standard `npm install && npm run dev` works on macOS/Linux/Windows/Vercel.

> ⚠ **This machine's WSL only:** Next's native SWC compiler core-dumps (`Bus error`) on this WSL2 VM
> (CPU/VM incompatibility, not a code bug). The repo is set up here to use the **WASM SWC fallback**
> (slower compile, works). If you reinstall `node_modules` and dev bus-errors or hangs at
> `✓ Starting…`, restore it: `npm install --omit=optional && npm install --no-save @next/swc-wasm-nodejs@14.2.18`.
> Builds natively (no workaround) on Windows and Vercel. Verify production builds on the Windows
> toolchain or Vercel, not this WSL (low RAM + the SWC issue).
