# ADR-0003: Lazy-loaded 3D Agent Core in the hero

> **Scope**: Adding `three` and `@react-three/fiber` to the locked stack, and
> the loading, fallback and size rules that come with them. The two packages
> and the 200 KB exception are one decision: neither is approved without the
> other.

- **Status:** Accepted
- **Date:** 2026-12-25
- **Feature:** agent-core-hero
- **Context:**

  The hero should show, without reading, that this person builds agentic AI
  systems: a glowing core (the agent), one orbiting node per entry in
  `src/data/systems.ts`, and pulses travelling along the lines between them
  (tool calls). That needs real depth and per-frame motion.

  The constitution locks the stack and caps client JS at 200 KB gzipped per
  route. Before this change the homepage loads 137.5 KB. The 3D code adds
  about 190 KB, so initial plus deferred JS is about 330 KB.

## Decision

- **Add `three` 0.188.0 and `@react-three/fiber` 9.8.2** (runtime) and
  `@types/three` 0.188.0 (dev), pinned exactly. Fiber v9 is the stable line for
  React 19. No alpha, beta or canary versions. No `@react-three/drei`.
- **Exception to the 200 KB rule.** Approved only because the 3D is
  lazy-loaded and the initial JS stays under the limit. It ends if either stops
  being true. `scripts/check-bundle.mjs` keeps its 162 KB homepage budget.
- **One import boundary.** Only `src/components/hero/AgentCoreScene.tsx` may
  import `three` or `@react-three/fiber`. It is reached only through
  `next/dynamic({ ssr: false })` in `AgentCore.tsx`.
- **`createRoot` + `extend` instead of `<Canvas>`**, registering only the
  classes in use: about 191 KB instead of 248 KB gzipped in a test bundle.
- **Static first.** A server-rendered SVG of the same layout is always in the
  HTML, inside a fixed-height box. The 3D loads after the page is idle, the
  preloader has finished and the box is near the viewport, then fades in.
- **Static stays** when WebGL2 is missing or software-only, the device is weak,
  data saver is on, the frame rate stays too low, or anything throws.
- **One canvas on the whole site**, decorative and `aria-hidden`.

## Consequences

### Positive

- The hero explains the work visually, and follows the systems data.
- Text, buttons and the static design do not wait for three.js.
- A failure in the 3D leaves a finished-looking hero.

### Negative

- Visitors who get the 3D download about 190 KB more JS. Mitigation: deferred,
  and skipped with data saver or on weak devices.
- Two more packages to keep in step with React. Mitigation: exact versions and
  a single file that imports them.
- Using `createRoot` means we handle resizing, errors and clean-up ourselves.
- Lighthouse often runs without a GPU and would silently measure the static
  version. Mitigation: `?core=3d` and `?core=static` work on localhost only, and
  both results are reported.

## Alternatives Considered

- **CSS 3D or SVG animation only.** No new packages, but no real depth or
  smooth per-frame lines and pulses. Kept as the fallback.
- **Plain three.js without Fiber.** Smaller, but hand-written lifecycle code in
  a React app. Reconsider if the deferred size becomes a problem.
- **`<Canvas>` from Fiber.** Less code, but about 57 KB more.
- **Pre-rendered video.** No hover or click, cannot follow the systems data,
  and needs one file per theme.

## References

- Constitution: `.specify/memory/constitution.md` (Principle IV and the stack
  amendment procedure)
- Context7 docs consulted: `/pmndrs/react-three-fiber` v9.8.2,
  `/mrdoob/three.js`, `/vercel/next.js` v15.5
- Related ADRs: ADR-0001, ADR-0002
