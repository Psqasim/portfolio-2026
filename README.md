# Muhammad Qasim — Portfolio 2026

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000?logo=vercel)](https://vercel.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

![Portfolio](public/hero.png)

**Live site:** <https://psqasim-dev.vercel.app/>

## About

Personal portfolio for **Muhammad Qasim**, an Agentic AI Engineer based in
Karachi, Pakistan. Built with the *"Anime × Dark Tech × AI"* design theme —
dark navy backgrounds, sakura pink accents, Japanese kanji decorative
elements, and AI circuit-board motifs.

## Features

- **Five languages:** English (`/`), Spanish (`/es`), Arabic (`/ar`, right to left),
  Simplified Chinese (`/zh`) and Japanese (`/ja`)
- **AI chatbot** on Google Gemini that answers from the site's own data, in the
  language of the visitor's message
- **Interactive 3D "Agent Core"** in the hero (three.js), with a static drawing for
  devices without WebGL
- **8 AI projects · 6 shipped**, with real metrics, code and live links
- **Accessible and fast:** dark and light themes, mobile-first, respects
  `prefers-reduced-motion`, tested with Playwright and axe

## Tech Stack

- **Framework:** Next.js 15 + App Router + TypeScript (strict)
- **Styling:** Tailwind CSS 4 + CSS custom properties
- **Animation:** Framer Motion (LazyMotion / `domAnimation`)
- **3D:** three.js (loaded on demand)
- **AI Chatbot:** Google Gemini (`gemini-3.5-flash-lite`) via `@google/generative-ai`
- **Theme:** `next-themes` (dark / light)
- **Icons:** Lucide React
- **Contact:** Web3Forms
- **Testing:** Vitest, Playwright and axe (accessibility), run by GitHub Actions
- **Deployment:** Vercel
- **Methodology:** Spec-Kit Plus (Spec-Driven Development)

## Architecture

```text
src/
├── app/
│   ├── [lang]/      # The page, once per language
│   └── api/chat/    # AI chatbot streaming endpoint (SSE)
├── components/
│   ├── chat/        # AI chatbot widget
│   ├── hero/        # 3D Agent Core and its static fallback
│   ├── i18n/        # Language menu and content provider
│   ├── layout/      # Navbar, MobileTabBar, Footer, Preloader
│   ├── motion/      # Shared animation wrappers
│   ├── sections/    # Hero, Systems, TechStack, About, Achievements, FAQ, Contact
│   ├── theme/       # Dark / light theme provider
│   └── ui/          # Reusable components
├── data/            # TypeScript data files (systems, skills, personal, achievements, faq)
│   └── locales/     # One file of texts per language
├── fonts/           # Self-hosted font subsets
├── lib/             # Utilities, chat agent, rate limiter
└── types/           # TypeScript interfaces
```

## AI Projects

### Shipped

1. **Stockroom Inventory** — Multi-company inventory and purchasing MCP app for Claude and ChatGPT (275 tests, manager-approved purchase orders)
2. **Xyron** — Voice-first, offline-capable AI PC assistant (100+ system tools, 9 agents, Alibaba Cloud Hackathon National Finalist, co-built)
3. **CRM Digital FTE** — 24/7 AI customer success agent (101 tests, 7 MCP tools)
4. **Personal AI Employee** — Autonomous task execution, Platinum tier (122 commits, 97% coverage)
5. **Physical AI Humanoid Textbook** — Open source AI education platform
6. **TaskFlow** — Cloud-native AI task manager on Kubernetes

### Not shipped

- **[Factory-de-Odoo](https://github.com/TIFAQM/Factory-de-Odoo)** — Team project in progress: ERP generation framework (33,200+ lines). My role: Architecture Reviewer & MCP Advisor
- **MCP-Native Developer Tool** — My proposal (Cerebral Valley hackathon): multi-MCP orchestration for PR reviews, tests and scaffolding

## Setup

```bash
git clone https://github.com/Psqasim/portfolio-2026.git
cd portfolio-2026
cp .env.local.example .env.local
pnpm install
pnpm dev
```

Put your own keys in `.env.local` before the last step (see
[Environment variables](#environment-variables)), then open <http://localhost:3000>.

### Scripts

| Script | What it does |
| --- | --- |
| `pnpm dev` | Start the Next.js dev server on `localhost:3000` |
| `pnpm build` | Regenerate `public/llms.txt` (prebuild) and create a production build |
| `pnpm typecheck` | Run `tsc --noEmit` (TypeScript strict) |
| `pnpm lint` | Run ESLint (zero warnings expected) |
| `pnpm test` | Run the unit tests (Vitest) |
| `pnpm test:e2e` | Run the browser and accessibility tests (Playwright) |
| `pnpm build:fonts` | Rebuild the font subsets after changing a translation |
| `pnpm build:review` | Write all texts side by side to `review/translations.html` |
| `pnpm check:forbidden` | Fail if any forbidden identity term appears in source or build output |
| `pnpm check:bundle` | Verify client JS stays within the bundle budget (run after `build`) |

### Languages

The site is in English (`/`), Spanish (`/es`), Arabic (`/ar`), Simplified
Chinese (`/zh`) and Japanese (`/ja`).
All text lives in `src/data/locales/`. After changing a translation, run
`pnpm build:fonts` (adds new characters to the font) and `pnpm build:review`
(writes a side-by-side list to `review/translations.html`). To add a language,
copy a translation file and list it in `src/data/locales/index.ts`; it needs a
font in `src/lib/fonts.ts` only if its letters are not Latin.

### Environment variables

They go in `.env.local`, which is never committed.

| Variable | Scope | Purpose |
| --- | --- | --- |
| `GOOGLE_GEMINI_API_KEY` | Server-only | Powers the AI chatbot (`/api/chat`). Never prefix with `NEXT_PUBLIC_`. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Public | Web3Forms access key for the contact form (designed to be public). |

On Vercel, set both for **Production** and **Preview**: the build fails without
`GOOGLE_GEMINI_API_KEY`.

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your-key
GOOGLE_GEMINI_API_KEY=your-key
```

## License

[MIT](LICENSE)

## Author

**Muhammad Qasim** — Agentic AI Engineer

- GitHub: <https://github.com/Psqasim>
- LinkedIn: <https://linkedin.com/in/muhammadqasim-dev>
- X: <https://x.com/psqasim0>
- CV (PDF): <https://psqasim-dev.vercel.app/Muhammad_Qasim_CV.pdf>
