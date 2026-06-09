# Shadi Daher — Portfolio ("The Console")

Personal portfolio for a backend & security engineer. A keyboard-first, terminal-flavoured site
treated with editorial restraint — the `⌘K` command palette is the real navigation, and the whole
thing degrades gracefully to a clean, accessible scrollable document.

**Stack:** Next.js 14 (App Router) · TypeScript (strict) · Tailwind CSS · `motion` (Framer Motion).
Fonts (JetBrains Mono + Space Grotesk) are self-hosted in `app/fonts/`, so builds are fully offline.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

This builds and runs cleanly on standard Node 18+ environments (macOS, Linux, Windows) and on Vercel.

### ⚠ This machine's WSL note (native SWC crash)

On this specific WSL2 VM, Next.js's **native SWC compiler core-dumps with a `Bus error`** (a
CPU/VM-feature incompatibility — not a code issue). The project is therefore configured here to use
the **WASM SWC fallback**, which is slower to compile (~15–20s first compile) but works.

If you ever reinstall dependencies in this WSL and `npm run dev` fails with a bus error or hangs at
`✓ Starting…`, restore the fallback:

```bash
npm install --omit=optional               # skip the crashing native @next/swc-* binary
npm install --no-save @next/swc-wasm-nodejs@14.2.18
npm run dev
```

The same code builds with the **native** compiler with no workaround on Windows, on other Linux
hosts, and on Vercel — so production deploys are unaffected.

## Editing content

All copy is typed data — edit these, the layout follows:

- `content/profile.ts` — name, role, links, tagline, CV path
- `content/projects.ts` — featured + secondary projects
- `content/stack.ts` — the stack inventory
- `content/about.ts` — education + highlights

Design tokens (colours, both themes) live in `app/globals.css`; the CV PDF is `public/Shadi_Daher_CV.pdf`.

## Structure

```
app/            layout, page, globals.css, self-hosted fonts
components/     Chrome (⌘K palette + status bar + grain), GutterRail, Reveal, AnimatedNumber, sections/
content/        typed content (profile, projects, stack, about)
lib/            fonts, theme, scroll, nav helpers
design-system/  UI/UX Pro Max generated reference (see CLAUDE.md)
```

## Deploy

Push to a Git host and import into **Vercel** (zero config). Set `profile.url` in
`content/profile.ts` to your real domain first (used for canonical + Open Graph).
