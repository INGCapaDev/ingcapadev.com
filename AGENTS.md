# personal-website (`ingcapadev.com`) — Context & Design Guide

Personal website for **Alvaro Capaceta (`ingcapadev`)**, distinct from his formal printable CV which moves to `cv.ingcapadev.com` (repo: `minimalist-resume`).

## Brand, Taste & Aesthetic Direction

- **Core vibe:** Warm minimalist paper (light mode) + **Kindle / warm sepia charcoal** (dark mode, default) + **quiet terminal / keyboard-first** precision.
- **Personal taste context (subtle atmosphere only — NO literal gaming graphics or clichés):**
  - Books, fantasy (Lord of the Rings), pixel art (Terraria, Children of Morta) → translated into warm paper/ink tones, editorial serif typography, and tiny `12–14px` crisp-edge pixel SVG micro-details (`shape-rendering="crispEdges"`).
  - Terminal & keyboard-first workflow (Neovim, GlazeWM, Herdr, mechanical keyboards) → real keyboard shortcuts (`⌘K`, `/`, `1`–`5`, `t`, `l`, `c`) and clean `<kbd>` hints.
  - Engineering taste inspired by Anomaly (`opencode`, `blood`, `hex`) → quiet, sharp, deliberate, zero marketing fluff.
- **Design references & what each contributes:**
  - `https://funinkina.com/` (primary): `660px` reading measure, warm palette (no `#000`/`#fff`), `Literata` serif + mono, Option A floating bottom section index (no heavy top navbar), calm lowercase copy, live local clock, expandable `work` rows, year-grouped `writing`, footer `colophon`.
  - `https://antfu.me/`: inline editorial pills with tiny icons inside bio prose.
  - `https://ui.8starlabs.com/docs/components/heatmap`: CSS Grid + `<div>` contribution heatmap, **intentionally WITHOUT tooltips** (keep `aria-label` for accessibility). Soft, calm, smooth GitHub green scale.
  - `https://ratneshc.com/`: subtle architectural corner brackets (`.bracket-frame`) on featured project cards.

## Stack & Constraints

- **Framework:** Astro 5 (`output: 'static'`) + Tailwind CSS v4 (`@tailwindcss/vite`) + TypeScript.
- **Deploy:** Static site on **Cloudflare Pages/Workers** (always).
- **Fonts:** `@fontsource-variable/literata` (prose/headings) + `@fontsource/dm-mono` (metadata, dates, tags, `<kbd>`).
- **Transitions:** Native View Transitions (`@view-transition { navigation: auto; }` + Astro `<ClientRouter />`).
- **i18n:** English default (`/`) + Spanish (`/es/`), mirroring `cv.ingcapadev.com`.
- **Design tokens:** All colors, surfaces, borders, and heatmap levels live as Tailwind v4 `@theme inline` + CSS custom properties in `src/styles/global.css`.

## Architecture & Key Files

- `src/styles/global.css` — Tailwind v4 `@theme inline` design tokens (paper light / Kindle dark / calm GitHub green heatmap), subtle grain overlay, `.inline-pill`, `.bracket-frame`, `.live-dot`.
- `src/layouts/BaseLayout.astro` — Fonts, SEO/hreflang, `<ClientRouter />`, flash-free theme script.
- `src/data/profile.ts` — Bilingual (`en`/`es`) profile, `work` (`Voltz`, `Nutriflex`, `Luthor Solutions`), and `projects`.
- `src/lib/github.ts` — Build-time GitHub contributions loader (`GITHUB_TOKEN` GraphQL -> public API -> deterministic calm fallback).
- `src/lib/rss.ts` — Build-time RSS/Atom loader for `blog.ingcapadev.com` (optional `BLOG_RSS_URL` env var).
- `src/components/HomePage.astro` — Composes `TopAtmosphere`, `IntroSection`, `WorkSection`, `ActivityHeatmap`, `ProjectsSection`, `WritingSection`, `Footer`, `BottomIndex`, `CommandPalette`.
- `src/pages/index.astro` & `src/pages/es/index.astro` — Bilingual routes.

## Current State & Next Steps

- Initial scaffold, design tokens, all sections, heatmap (without tooltips), RSS loader, bottom floating index, and keyboard command palette are implemented and passing `bun run build` (`astro check && astro build`) with 0 errors/warnings.
- **Pending refinements:**
  1. Visual review in browser (`bun run dev`) across desktop & mobile, dark (Kindle) & light (paper).
  2. Update `Nutriflex` and latest `Voltz` details in `src/data/profile.ts` using latest LinkedIn info and Nutriflex landing details.
  3. Confirm exact RSS feed URL from `blog.ingcapadev.com` and wire `GITHUB_TOKEN` in Cloudflare Pages build settings.
  4. Migrate current `minimalist-resume` deployment to `cv.ingcapadev.com` and point `ingcapadev.com` to this repo.
