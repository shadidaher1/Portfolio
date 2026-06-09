# Build Brief — Shadi Daher Portfolio ("The Console")

> Hand this entire file to a capable coding agent (Claude Code, Cursor, v0, etc.) as the build prompt.
> It is written to produce a portfolio that reads as **hand-crafted by a senior engineer**, not generated.

---

## 0. Role & prime directive

You are a senior front-end engineer **and** an art director with strong opinions. Build a personal
portfolio for **Shadi Daher**, a backend & security engineer. The single non-negotiable success
criterion:

> **It must not look AI-generated.** If a hiring manager who has seen 200 dev portfolios this month
> would think "another template," you have failed. Aim for the feeling of a site a thoughtful
> engineer hand-built over a month because they cared.

When in doubt, choose the more specific, more opinionated, more restrained option. Specificity is the
whole game — generic is the enemy.

---

## 1. Concept — "The Console"

A personal site styled as a **refined operator's console / terminal**, treated with the typographic
discipline of a print magazine rather than a hacker movie. The terminal is not a gimmick skin; it is
the **real navigation model**: the site is keyboard-first and command-driven, and degrades gracefully
into a beautiful, fully scrollable, fully accessible document for anyone who never touches the keyboard.

Tone of voice: precise, dry, confident, a little wry. Short declarative sentences. No hype words
("passionate," "ninja," "rockstar," "I love to build amazing things"). Show the work; let it carry.

**Mental references** (for *quality bar and restraint*, do not clone): Linear's keyboard UX, Vercel's
typographic calm, the density of a man-page, the layout discipline of a Swiss editorial spread.

---

## 2. Hard bans (the anti-"AI look" list)

Do **NOT** ship any of the following. Each is an instant tell:

- ❌ Centered hero with an oversized gradient headline + "Hi, I'm Shadi 👋".
- ❌ Purple→blue / pink→indigo gradients anywhere. No glassmorphism blur cards. No floating blobs/orbs.
- ❌ The Inter font as the primary face. (Inter as a fallback only.)
- ❌ Three identical evenly-spaced "feature cards" in a row.
- ❌ Emoji used as section icons or bullets. SVG only (Lucide / custom).
- ❌ Generic stock phrases: "Let's build something amazing together", "I'm a passionate developer",
  "turning ideas into reality", "crafted with ❤️".
- ❌ Fake testimonials, fake company logos, fake star ratings, invented metrics.
- ❌ Perfectly symmetric, evenly padded everything. Embrace deliberate asymmetry and a real grid.
- ❌ Auto-playing carousels, parallax for its own sake, scroll-jacking that fights the user.
- ❌ Animation on every element. Motion must mean something (see §6).

---

## 3. Art direction (commit to these specifics)

**Color — dark "ink terminal" as default, with an opt-in light "paper" mode.**
Use semantic CSS variables, never raw hex in components. Suggested values (tune for AA contrast):

| Token | Dark (default) | Light ("paper") | Use |
|---|---|---|---|
| `--ink` (bg) | `#0C0D10` | `#FAF9F6` | page background (not pure black/white) |
| `--paper` (fg) | `#E7E8EA` | `#16181D` | primary text |
| `--mute` | `#8A8F98` | `#5B606B` | secondary text, labels |
| `--line` | `#23262D` | `#E3E1DB` | hairlines, borders, grid |
| `--surface` | `#121419` | `#FFFFFF` | raised panels |
| `--accent` | `#E8B341` (signal amber) | same | one accent only: prompt caret, active state, links-on-hover |
| `--ok` / `--warn` / `--err` | `#5BD6A0` / `#E8B341` / `#FF6B6B` | adjusted | terminal status semantics |

One accent, used sparingly and meaningfully (the cursor, the active command, a single key number).
**No second accent.** Restraint reads as intentional.

**Typography — characterful, not default.**
- **Mono** (UI chrome, commands, labels, code, data): a mono with personality — JetBrains Mono,
  IBM Plex Mono, Commit Mono, or Berkeley Mono if licensed. Used at small sizes with letter-spacing.
- **Display/headings**: a strong grotesque or editorial face that is *not* Inter — e.g. Neue Montreal,
  Space Grotesk, or a serif for contrast (e.g. Newsreader / Fraunces) if going editorial. Pick ONE
  pairing and commit.
- Tabular figures for all numbers (CGPA, dates, counts, leaderboard). Real type scale, big jumps
  between display and body — no timid 1.1× steps.

**Layout & texture.**
- A visible **structural grid**: monospace column gutters, hairline rules (`--line`), and a thin
  left "gutter rail" with line numbers / section indices (`01`, `02`…) like a code editor.
- Subtle film grain or scanline texture at **≤3% opacity** — felt, not seen. Never a loud CRT effect.
- A persistent slim **status bar** (top or bottom) showing context like a real terminal:
  `~/shadi · main · 41.2°N · LOCAL 14:32` — real, live where cheap (clock, theme), static otherwise.
- Asymmetry: content hangs on a left axis; let the right side breathe or hold marginalia/annotations.

---

## 4. Information architecture & content (use this REAL content — no lorem)

Sections, in order. Keep copy terse and factual; numbers are tabular.

**`00 — boot / hero`**
- Not a slogan. A blinking-caret line that resolves to identity:
  `shadi daher — backend & security engineer · Saida, LB`
- One honest sub-line: *"I build scalable, secure, well-architected backend systems. Currently
  Core-Curriculum at 42 Beirut."*
- A hint that this is interactive: `type 'help' or press ⌘K` — and it must actually work.

**`01 — work`** (the spine of the site — most attention goes here). Three flagship case studies,
each its own panel with: name, year, one-line thesis, the hard problem, the architecture decision,
the stack, and links. Real data:

1. **CyberLearn** — *Full-stack gamified cybersecurity platform* (2026).
   Next.js/TypeScript platform: hands-on courses + **44** capture-the-flag challenges across Web
   (OWASP Top 10), Linux, and OSINT, with a live leaderboard, ranks, and progress tracking.
   Clean three-layer architecture (API route handlers → domain/service layer → Prisma/PostgreSQL) so
   every security-critical rule lives in one auditable place. Production-grade auth from scratch:
   argon2id hashing, JWT access + rotating refresh tokens in httpOnly cookies, email verification,
   GitHub OAuth, server-side RBAC. ~**50** automated tests via GitHub Actions CI, continuous deploy to
   Vercel + Neon. Stack: Next.js (App Router), TypeScript, Prisma, PostgreSQL, Redis, GitHub Actions,
   Vercel, Neon.

2. **BridgeCare** — *Secure AI orchestration layer* — **HackSanté 2026, 3rd place** (Hôtel-Dieu de
   France, Beirut). A secure AI orchestration layer enabling intelligent automation **inside DX-Care
   without modifying the production system**. Lead with that constraint — it's the interesting part.

3. **CrisisAid (Takatafo)** — *Humanitarian aid coordination platform* — LIU senior project (2026).
   Full-stack platform to manage affected families, donors, resources, and benefit distribution in
   crisis scenarios. Role-based access control, location tracking, interactive maps, secure workflow
   automation. Stack: Laravel, Tailwind CSS, Livewire, Alpine.js, MySQL, n8n.

Secondary, smaller (a compact list, not full panels):
- **Born2beroot** — Linux security hardening (2025, 42 Network): SSH, UFW firewall, strict password
  policies, sudo/privilege management, service minimization, monitoring scripts.
- **SOC-analyst n8n workflow** — Agentic AI Hackathon @ 42 Beirut (Nov 14–16, 2025): an n8n workflow
  that collects logs, examines events, and auto-classifies True/False Positives via detection rules.

**`02 — stack`** — Not a wall of logos. A terse, categorized inventory rendered like a config block:
- Languages: Java · Python · C · SQL · JavaScript · TypeScript
- Backend: PHP · Node.js · Express.js · Laravel · REST APIs · JWT · RBAC
- Data: MySQL · PostgreSQL · Prisma · Redis · Neon
- Infra/DevOps: Git · GitHub Actions · CI/CD · Vercel · Linux hardening
- Practice: SOLID · design patterns (Repository, Factory, Builder, Bridge, Singleton, Chain of
  Responsibility) · middleware design · auth (JWT, refresh tokens, RBAC) · Jest

**`03 — about`** — Short, specific, first person, no clichés.
- BSc Communications Engineering, LIU Saida (2023–2026), **CGPA 3.78/4.0**, Dean's Honor List 2023–25.
- 42 Beirut Core-Curriculum, Level 2 (2025–2026): C, UNIX, memory management, data structures &
  algorithms, peer code review. Done: Libft, get_next_line, Born2beroot, ft_printf.
- Lebanese Universities CTF 2025 — qualified for the final at AUB.
- IELTS Academic 7.0 (CEFR C1).
- Based in Saida, Lebanon.

**`04 — contact`** — Plain, confident, no contact form theater unless wired to a real endpoint.
- email: shadidaher441@gmail.com
- github: github.com/shadidaher1
- linkedin: linkedin.com/in/shadi-daher
- (Phone optional / on request — don't expose `+961-3263581` publicly by default.)
- Offer a "download CV (PDF)" action.

---

## 5. Signature interactions (the "innovative" layer — must degrade gracefully)

Build these as **progressive enhancement**. The site is fully usable, readable, and navigable with
zero JS and zero keyboard. The console layer is a delightful upgrade, never a gate.

1. **Command palette (`⌘K` / `Ctrl-K`)** — the real navigation. Fuzzy commands: `work`, `cyberlearn`,
   `bridgecare`, `crisisaid`, `stack`, `about`, `contact`, `cv`, `theme`, `source`, `help`. Full
   keyboard loop (arrow/enter/esc), focus trap, `aria` roles, restores focus on close.
2. **Boot/hero typing line** — the caret resolves the identity line once on load (respect
   `prefers-reduced-motion`: render final state instantly, no typing). Never block content.
3. **`theme` command** toggles dark↔light ("paper") with a real, persisted preference.
4. **A few honest easter eggs** for the curious (these signal a human built it):
   `sudo` → a dry permission-denied joke; `clear`; `source` → opens the GitHub repo of the site itself.
   Keep them subtle; do not let them clutter the default experience.
5. **Hover/active states** are crisp (≤150–250ms, transform/opacity only). Links underline-on-hover
   in `--accent`. No layout-shifting hovers.

Everything keyboard-reachable; visible focus rings (do not remove outlines — restyle them).

---

## 6. Motion rules (using `motion` / `motion/react`)

- Animate **transform & opacity only**. Never width/height/top/left.
- Micro-interactions 150–250ms; section/page transitions ≤400ms. Ease-out on enter; exits ~60–70% of
  enter duration. Prefer spring physics for anything that "moves."
- Entrance: stagger list/grid items 30–50ms apart, once, on scroll-into-view — not on every re-render.
- Animate **1–2 meaningful elements per view**, max. Motion conveys cause/effect or hierarchy.
- **`prefers-reduced-motion: reduce` must disable/zero all non-essential motion** and the typing effect.
- No CLS: reserve space for everything async; declare image dimensions.

---

## 7. Tech & engineering standards

- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + `motion`. (`motion` is already
  installed.) Self-host fonts via `next/font` (no FOIT; `display: swap`).
- **Architecture:** content as typed data (e.g. `content/projects.ts`) so copy is editable in one
  place and the layout is data-driven — mirror Shadi's own clean-architecture habit.
- **Accessibility (WCAG AA, non-negotiable):** semantic landmarks, logical heading order (one `h1`),
  ≥4.5:1 text contrast in **both** themes, full keyboard operability, `aria-live` for the palette,
  skip-to-content link, all interactive targets ≥44px.
- **Performance:** Lighthouse ≥95 across the board. Ship minimal JS; the console layer is code-split
  and lazy. Static-render everything that can be. Optimize/responsive images.
- **SEO/meta:** title, description, Open Graph + a generated OG image, `theme-color`, sitemap, JSON-LD
  `Person`. Favicon set.
- **Responsive:** verify at 375 / 768 / 1024 / 1440. On mobile the palette becomes a tap-to-open
  search; the status bar simplifies. No horizontal scroll. Use `min-h-dvh`, not `100vh`.
- **Quality:** TypeScript strict, ESLint + Prettier clean, sensible commits. A short `README` with run
  instructions. Deployable to Vercel out of the box.
- **External components:** You MAY reference 21st.dev / `cmdk` for interaction *mechanics* only (e.g.
  animated counters, command palette, scroll-reveal timing). You MUST re-skin anything borrowed to
  this project's tokens and never ship a recognizable off-the-shelf block as-is — a borrowed look is
  the fastest way to fail the §0 prime directive.

---

## 8. Definition of done (acceptance checklist)

- [ ] Zero items from the §2 ban list are present.
- [ ] All content is Shadi's real CV data — no placeholder/lorem, no invented metrics.
- [ ] `⌘K` command palette works, is fully keyboard-navigable, and is accessible; site is 100% usable
      without it and without JS.
- [ ] Dark + light themes both pass AA contrast and look intentional; preference persists.
- [ ] `prefers-reduced-motion` fully respected; no CLS; Lighthouse ≥95 (Perf/A11y/Best/SEO).
- [ ] Responsive and clean at 375/768/1024/1440 with no horizontal scroll.
- [ ] Typography is a deliberate, non-Inter pairing; one accent color only.
- [ ] Reads, to an experienced engineer, like a human spent real care on it.

---

## 9. Process for the agent

1. Restate your interpretation of the concept and art direction in 3–4 sentences before coding.
2. Lock the design tokens (color vars, type scale, spacing) first; show them.
3. Build the data layer + static document version (works with no JS).
4. Layer in the console/command-palette enhancement.
5. Run the §8 checklist yourself, fix gaps, and report results honestly (including any item you
   couldn't meet and why).
