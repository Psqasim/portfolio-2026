---
id: 0003
title: Agent Core label fix and card tilt, Part B
stage: general
date: 2026-12-25
surface: agent
model: claude-opus-5-6
feature: none
branch: feat/agent-core-hero
user: Muhammad Qasim
command: none
labels: ["hero", "3d", "cards", "accessibility"]
links:
  spec: null
  ticket: null
  adr: history/adr/0003-lazy-3d-agent-core-hero.md
  pr: null
files:
  - src/components/hero/agentCoreLabel.ts
  - src/components/hero/AgentCoreScene.tsx
  - src/components/ui/TiltCard.tsx
  - src/components/ui/SystemCard.tsx
  - src/components/ui/TerminalCard.tsx
  - src/app/globals.css
tests:
  - tests/unit/agentCoreLabel.test.ts
  - tests/e2e/card-tilt.spec.ts
  - tests/e2e/agent-core.spec.ts
---

## Prompt

Part A approved, with one fix: the hover label can cover the core or another node. Place it on the outer side of the node and keep it inside the scene.

Then build Part B (card tilt) as planned. Stop and let me test on localhost.

After I approve Part B, build Part C: a mobile bottom tab bar.
- Below the breakpoint where the hamburger shows now, replace the hamburger with a floating, rounded, blurred bar at the bottom, in the style of iOS tab bars, using my theme colours.
- Five tabs with icon and label: Home, Systems, About, Contact, More.
- More opens a bottom sheet with Skills, Achievements and FAQ.
- Keep the logo and the theme toggle in the top bar.
- Highlight the active section while scrolling. Skills, Achievements and FAQ highlight More.
- Respect the iPhone safe area. Touch targets at least 44px.
- Move the "Ask Qasim's AI" button above the bar so they never overlap. Hide the bar when the keyboard or the chat is open.
- Add bottom padding so the bar never covers the footer or the form button.
- Full keyboard and screen reader support. Desktop navigation stays unchanged.

Stop again after Part C. Do not commit or push.

## Response snapshot

Labels now sit on the outer side of a node, clear of the core and all nodes.
The 8 project cards tilt with a cursor light, mouse only. Also fixed an existing
hydration error in TerminalCard that rebuilt the page under reduced motion.
Stopped before Part C. Nothing committed or pushed.

## Outcome

- Impact: homepage initial JS 140.7 KB gzipped (limit 162 KB).
- Tests: 57 unit and 51 end-to-end tests pass.
- Next: owner checks Part B, then Part C.
