# Build Brief — 3D + Motion upgrade for "The Console"

> Hand this entire file to a capable coding agent. It **extends** the existing portfolio (the
> "Console" direction in `portfolio-build-prompt.md` + `app/globals.css` + `components/`). Do **not**
> rebuild the site — add a 3D layer to what's already there, on the `3d-motion` branch.

---

## 0. Role & prime directive

You are a senior creative engineer who has shipped real-time WebGL and knows that **a janky 3D site is
worse than a clean 2D one.** Two non-negotiables:

1. **It must not look like a Three.js template.** No starter-pack clichés (see §3). The 3D must feel
   hand-built and *specific to a backend/security engineer's console* — engineered, not decorative.
2. **It must hold ~60fps on a normal laptop and stay fully usable without WebGL.** The existing 2D
   Console site is the floor; the 3D is a progressive enhancement layered on top, never a gate.

If a choice trades frame budget or accessibility for "wow," choose the restrained option.

---

## 1. Foundation (extend, don't replace)

- Keep all existing content (`content/*.ts`), design tokens, typography (JetBrains Mono + Space
  Grotesk), the `⌘K` command palette, the status bar, and the section structure
  (`top → work → stack → about → contact`).
- The real DOM stays the source of truth for text (SEO, readability, a11y). **3D is a background /
  accent layer behind the editorial content**, not a replacement for it.
- Reuse the palette: read the CSS tokens (`--bg`, `--fg`, `--accent` = signal amber, `--line`) and
  feed them to materials so dark/light themes both work. One accent only — amber.

---

## 2. Concept — "Live System" (the on-brand 3D direction)

The site's metaphor is an operator's console. Extend it literally: the background is a **living 3D
representation of a system** — a low-poly / wireframe **node-graph or topology** of glowing amber
points connected by faint lines (think: service architecture, a network, an attack surface map). It
breathes slowly, reacts to the cursor, and the **camera is driven by scroll** so you move *through*
the system as you read.

Signature treatment that makes it unmistakably yours: render the scene through a **dot-matrix / ASCII
post-process** (a subtle terminal-readout shading), tying the 3D to the monospace, terminal identity.
Used at low intensity it reads as "a system rendered on a phosphor console," not a gimmick.

- **Hero (`top`):** the boot line triggers the system **powering on** — nodes ignite in amber,
  edges trace in. Camera holds a wide establishing shot. (Reduced-motion: render the final lit state
  instantly, no animation.)
- **Work (`01`):** each flagship project is a **cluster/node** in the system. As you scroll, the
  camera dollies to dock on the active project's cluster; the cluster gently highlights. The 2D
  project panel overlays in the foreground as it does today.
- **Stack (`02`):** the graph reorganizes subtly into grouped constellations (languages / data /
  infra) — motion that *means* the grouping, nothing arbitrary.
- **About / Contact:** camera pulls back to the full system at rest.
- **Palette tie-in:** running a `go to <project>` command flies the camera to that cluster; a generic
  command pulse ripples through the edges. (Cheap, delightful, on-concept.)

**Acceptable swaps** (pick one and commit — don't blend): (a) ASCII/dot-shaded node-graph
*(recommended)*; (b) a slowly rotating **wireframe topology / low-poly "rack"**; (c) a tasteful
**raymarched shader plane** as a phosphor backdrop. Reject anything that doesn't reinforce the
console/security identity.

---

## 3. Hard bans (the "generic 3D" tells)

Ship none of these:

- ❌ Spinning torus / torus-knot / lone glossy sphere; default three-point "studio" lighting on
  chrome materials.
- ❌ Generic floating glTF blobs, abstract "liquid glass" shapes, iridescent bubbles.
- ❌ Particle-confetti fields, rotating text rings, a 3D-text name spinning in space.
- ❌ The Bruno-Simon physics-car / portfolio-clone vibe.
- ❌ Heavy HDRI skyboxes, photoreal PBR, kitchen-sink bloom. Any autoplay audio.
- ❌ Scroll-jacking that fights reading; 3D that delays first paint or covers text; mouse-trailing
  cursors that lag.
- ❌ A canvas that steals keyboard focus, blocks scroll, or breaks the `⌘K` palette.

---

## 4. Motion rules

- **Scroll-driven camera** is the spine: map scroll progress → camera path with damping (lerp /
  spring), never 1:1 jitter. Page still scrolls natively; you are not hijacking the scrollbar.
- **Cursor parallax**: subtle camera/object offset toward the pointer, eased, capped (a few degrees /
  pixels). Disabled on touch and reduced-motion.
- Springs over linear; transform/opacity for DOM; GPU transforms only.
- Idle "breathing" of nodes is low-amplitude and low-frequency — felt, not noticed.
- DOM/UI micro-motion stays as-is (`motion`, 150–250ms). 3D and DOM motion share the same easing
  language so it feels like one system.
- **`prefers-reduced-motion: reduce` → freeze the scene on a single composed frame** (or a baked
  poster), kill camera motion, parallax, and breathing. The site stays beautiful, just still.

---

## 5. Performance budget (this is the deliverable's pass/fail)

- **Target 60fps** on a mid laptop; **≥30fps** on mobile. Profile it; don't guess.
- First paint and text **must not wait on WebGL.** Lazy-load the canvas (`next/dynamic`,
  `ssr: false`), wrapped in `<Suspense>` with the current static background as fallback. Mount the
  scene only when it scrolls into view (IntersectionObserver).
- `frameloop="demand"` (or manual `invalidate()`): render on scroll / pointer / animation ticks, not
  a perpetual rAF. **Pause rendering when the tab is hidden or the canvas is offscreen.**
- Clamp `dpr={[1, 1.75]}`. Low-poly geometry; **instanced** nodes/edges; memoize geometries &
  materials; zero per-frame allocations in the render loop.
- Keep added 3D JS lean (target ≲ ~180KB gzip, code-split). Draco/meshopt if any model is loaded
  (prefer procedural geometry over downloaded models).
- No CLS: the canvas is `position: fixed` behind content, sized by CSS, `pointer-events: none`
  except where interaction is intended. Lighthouse Perf should stay **≥90** on desktop.

---

## 6. Accessibility & progressive enhancement

- The canvas is **decorative**: `aria-hidden="true"`, never in the tab order, never traps focus.
- **No WebGL / context-lost / low-power → fall back to the existing 2D Console** (feature-detect;
  also offer a manual "disable 3D" toggle in the status bar that persists).
- **Mobile**: ship a deliberately lighter scene or a static poster frame — do not run the full graph
  on phones. Decide via a GPU/heuristic check, not just width.
- Maintain WCAG AA: foreground text contrast must hold over the 3D at all times (darken/scrim behind
  text if needed). Keyboard operability and the `⌘K` palette are unchanged.
- All real content remains in the DOM. The 3D adds nothing semantic.

---

## 7. Tech & implementation

- **Libraries:** `three`, `@react-three/fiber`, `@react-three/drei`, and `@react-three/postprocessing`
  (for the ASCII/dot effect or restrained bloom). Keep `motion` for DOM UI motion. TypeScript strict.
- **Boundaries:** the Canvas is a client component, dynamically imported with `ssr: false`, rendered
  **behind** the existing layout (`fixed inset-0 -z-10`). Server components and current SSR/SEO must
  not break.
- **Structure (suggested):**
  ```
  components/three/Backdrop.tsx     // dynamic, ssr:false wrapper + WebGL/reduced-motion gate + fallback
  components/three/Scene.tsx        // <Canvas>, lighting, post-process, frameloop=demand
  components/three/SystemGraph.tsx  // instanced nodes + edges, breathing, theme-colored
  components/three/useScrollCamera.ts // scroll progress → damped camera path
  components/three/useSectionFocus.ts  // active section → camera dock target (+ palette hook)
  ```
- Colors come from the CSS tokens (read at mount + on `themechange`), so both themes work.
- Don't regress the existing build. Verify production build is green and the no-JS / no-WebGL paths
  still render the full site.

---

## 8. Definition of done

- [ ] Zero items from the §3 ban list; the scene reads as a bespoke "system console," not a template.
- [ ] Holds ~60fps desktop / ≥30fps mobile; tab-hidden and offscreen pause rendering; `frameloop` is
      on-demand; DPR clamped.
- [ ] First paint/text never blocked by WebGL; canvas lazy-loads; no CLS; Lighthouse Perf ≥90 desktop.
- [ ] Full graceful fallback: no-WebGL and `prefers-reduced-motion` both yield the complete, usable
      2D Console; status-bar "disable 3D" toggle works and persists.
- [ ] `⌘K` palette, keyboard nav, focus order, and AA text contrast all intact over the 3D.
- [ ] Both themes correct; one accent (amber) only.
- [ ] Scroll-driven camera + cursor parallax feel damped and intentional, not jittery.

## 9. Process for the agent

1. Restate the concept and the performance/fallback strategy in a few sentences before coding.
2. Land the **fallback + gating first** (dynamic import, WebGL/reduced-motion detection, 2D still
   perfect) — so the site is never broken mid-build.
3. Add the static scene (instanced graph, theme colors, ASCII post), then the scroll camera, then
   parallax, then the palette/section hooks — verifying fps after each step.
4. Run the §8 checklist, profile honestly, and report fps + bundle numbers and anything you couldn't
   meet.
