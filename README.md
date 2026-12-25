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

- Interactive 3D "Agent Core" in the hero, built with three.js. It loads after the
  page, and falls back to a static drawing on weak devices or without WebGL
- Five languages: English (`/`), Spanish (`/es`), Arabic (`/ar`, right to left),
  Simplified Chinese (`/zh`) and Japanese (`/ja`),
  with a language menu, translated metadata and `hreflang` links
- 8 shipped AI system showcases with real metrics and live links
- Embedded AI chatbot powered by **Google Gemini** (`gemini-3.5-flash-lite`) with
  tool-calling for grounded answers; it replies in the language of the visitor's
  latest message
- "Earlier Work" expandable section for older projects
- Achievements & Certifications as a moving row with arrows and a click-to-zoom
  certificate lightbox
- FAQ accordion (one answer open at a time) with `FAQPage` JSON-LD
- Dark / Light theme with polished design for both modes
- Mobile-first responsive design with an app-style bottom tab bar on phones
- Animated hero text, portrait, timeline and tilting cards; all animation respects
  `prefers-reduced-motion`
- Downloadable CV (PDF, English)
- Japanese kanji section accents and anime-inspired aesthetics
- Contact form via Web3Forms with a "sent" animation, and a one-click email copy card
- JSON-LD structured data (Person + FAQPage), `sitemap.xml` and a generated `llms.txt` for AI-friendly SEO (LLMO)
- Session-scoped preloader with kanji animation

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

## Systems Showcased

1. **Stockroom Inventory** — Multi-company inventory and purchasing MCP app for Claude and ChatGPT (275 tests, manager-approved purchase orders)
2. **Xyron** — Voice-first, offline-capable AI PC assistant (100+ system tools, 9 agents, Alibaba Cloud Hackathon National Finalist, co-built)
3. **CRM Digital FTE** — 24/7 AI customer success agent (101 tests, 7 MCP tools)
4. **Personal AI Employee** — Autonomous task execution, Platinum tier (122 commits, 97% coverage)
5. **Physical AI Humanoid Textbook** — Open source AI education platform
6. **TaskFlow** — Cloud-native AI task manager on Kubernetes
7. **Factory-de-Odoo** — Architecture advisor for ERP generation framework (33,200+ lines)
8. **MCP-Native Developer Tool** — Multi-MCP orchestration (Cerebral Valley hackathon)

## Development

```bash
pnpm install
pnpm dev
```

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

Create `.env.local` (never commit it). A template lives in `.env.local.example`.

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
