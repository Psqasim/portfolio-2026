---
id: 0005
title: iPhone hero scene does not rotate
stage: general
date: 2026-12-25
surface: agent
model: claude-opus-5-6
feature: none
branch: feat/agent-core-hero
user: Muhammad Qasim
command: none
labels: ["hero", "3d", "ios", "bug"]
links:
  spec: null
  ticket: null
  adr: history/adr/0003-lazy-3d-agent-core-hero.md
  pr: null
files:
  - src/components/hero/AgentCore.tsx
  - src/components/hero/AgentCoreScene.tsx
  - src/components/hero/AgentCoreStatic.tsx
  - src/components/hero/agentCoreMode.ts
  - src/components/hero/agentCoreQuality.ts
  - src/app/globals.css
tests:
  - tests/unit/agentCore.test.tsx
  - tests/e2e/agent-core.spec.ts
---

## Prompt

Part C approved. Commit it separately on this branch. Do not push.

Bug: on my real iPhone the hero scene does not rotate. On my laptop it does. Everything else on the phone is fine.

1. Find the real cause before changing anything. Check whether the iPhone gets the static version or a frozen 3D scene, and which rule decided it: reduced motion, weak device check, frame rate drop, WebGL failure, or the load trigger never firing.
2. My phone has no console, so add a temporary on-screen debug label showing the mode, the reason and the frame rate. Make the ?core= links work on my local network address too. Neither may work on the deployed site.
3. Check these suspects first: Safari does not report some hardware details, so missing information must not count as a weak device. Low Power Mode can limit animation to about 30 fps, so a steady 30 fps must not trigger the static version.
4. Give the static version a slow CSS orbit, so it never looks dead when 3D is unavailable. With reduced motion it stays still.
5. Add tests for the cause you find.

Tell me the cause in plain words, give me the phone link, and stop. Remove the debug label after I confirm it works.

## Response snapshot

In Safari's engine the load trigger, WebGL and device check all pass. Three
rules can still the scene: reduced motion (by design), the frame-rate rule
(30 fps plus one hitch gave the static version for good) and a lost graphics
context (never recovered). Fixed the last two. The phone label confirmed
the cause on the device: Reduce Motion was on. Forced 3D ran at 60 fps there.
The label was then removed.

## Outcome

- Impact: homepage initial JS 141.6 KB gzipped (limit 162 KB).
- Tests: 74 unit and 63 end-to-end tests pass.
- Next: owner approves the commit, then final checks with Lighthouse.
