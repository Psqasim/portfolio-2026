---
id: 0002
title: Agent Core hero, Part A
stage: general
date: 2026-12-25
surface: agent
model: claude-opus-5-6
feature: none
branch: feat/agent-core-hero
user: Muhammad Qasim
command: none
labels: ["hero", "3d", "performance", "accessibility"]
links:
  spec: null
  ticket: null
  adr: history/adr/0003-lazy-3d-agent-core-hero.md
  pr: null
files:
  - package.json
  - pnpm-lock.yaml
  - src/components/hero/
  - src/components/sections/Hero.tsx
  - src/components/ui/SystemCard.tsx
tests:
  - tests/unit/agentCore.test.tsx
  - tests/e2e/agent-core.spec.ts
---

## Prompt

Plan approved. Create the branch and build Part A only.

1. Write the ADR for lazy-3d-agent-core-hero. The 200 KB exception is approved only because the 3D is lazy-loaded and the initial JS stays under the limit.
2. Add a local-only way to force each mode: full 3D, static version, and reduced motion. Give me the localhost link for each one.
3. On phones, if the scene makes the hero feel too long, reduce its height before anything else.
4. In step 4, report Lighthouse with the 3D forced on and with the static version, as separate results.
5. Leave the preloader alone. We will handle the 5.0 s LCP as a separate task.

Do not start Part B, commit or push. Stop when Part A is ready for me to test on localhost.

## Response snapshot

Built Part A on `feat/agent-core-hero`: a server-rendered static version, a
lazy-loaded 3D scene and a localhost-only `?core=` switch. ADR-0003 records the
packages and the size exception. Nothing committed or pushed.

## Outcome

- Impact: homepage initial JS 137.5 KB to 140.3 KB gzipped; 3D code about 191 KB, deferred.
- Tests: type check, lint, unit and end-to-end tests pass.
- Next: owner checks localhost, then Part B.
