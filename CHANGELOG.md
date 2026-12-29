# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.1.0] — 2026-12-28

### Changed

- **Feature-Based Sections Architecture:** removed Astro Content Collections (`src/content.config.ts` and `src/content/`) and reorganized the codebase into domain features (`src/features/{landing,dashboard,modules,dictionary,translator,flashcards,practice,games,labs}`).
- **Markdown Lessons to Astro Components:** converted all 32 CEFR modules and retention guide into native `.astro` lesson components (`src/features/modules/components/lessons/`) backed by typed TypeScript data modules.
- **Strict Page-to-Section Boundary:** refactored `DashboardLayout.astro` and all `src/pages/**` routes to import exclusively feature `sections/`, with interactive Preact islands and Astro UI components mounted only inside `sections/`.

### Removed

- `astro:content` collection definitions, loaders, and raw Markdown/JSON collection directory.

## [1.0.1] — 2026-12-28

### Changed

- **Font Loading:** added `<link rel="preload">` for `Onest Variable` and `JetBrains Mono Variable` WOFF2 assets and inlined `@font-face` rules with `font-display: fallback` to prevent reload font flashes.
- **Light-Mode Design Tokens:** updated light-mode sidebar surface to dark charcoal-violet (`#161221`) with `#b49cff` primary accent tokens across `src/styles/tokens.css` and `DESIGN.md`.

## [1.0.0] — 2026-12-27

### Added

- **Editorial Design System & Navigation:** charcoal-violet dark mode (`#131318`) and cold paper light mode (`#fbfbfd`) with persistent dark-purple sidebar (`#2e205e`), `Onest Variable` + `JetBrains Mono Variable` typography, semantic Tailwind v4 `@theme` tokens, `.voice-quote` spoken surfaces, and a 3-pillar dashboard shell (`Aprender`, `Practicar`, `Consultar`).
- **31 CEFR Study Modules (A1–C2) + Retention Guide:** full Astro Content Collections curriculum covering foundations, questions, prepositions, IPA pronunciation, tenses, travel/daily survival, work meetings & emails, connectors, polite softening, phrasal verbs, conditionals, connected speech, persuasion/debate, pragmatics, and memory principles—each presented in a guided 3-step reader (_Entender → Practicar → Fijar_) with real-life use cases and phase/drill persistence.
- **EN ↔ ES Native Translator:** interactive translator with direction swap, local curated expression matching (works offline), online translation with strict error handling, automatic detection of phrasal verbs/reductions/colloquialisms, US/UK audio playback, and one-click flashcard saving.
- **Unified Dictionary & Command Palette (`Ctrl+K`):** searchable master-detail dictionary with pagination, inline IPA pronunciation guide, CEFR/category filters, audio playback, and accessible keyboard modal with focus trapping.
- **Observable Native English Audio Engine:** US/UK playback (`translate.googleapis.com` with `no-referrer` + strict `en-*` local fallback), toggle stop behavior, and non-intrusive `SpeechStatusBanner` status/error indicator.
- **Active Practice & Interactive Labs:**
  - Spaced-repetition Flashcards with custom card creation, starter decks, keyboard shortcuts, and 6-second Undo toast on deletion.
  - Exam & Drill Arena (`sentence-builder`, `listening`, `cloze`, `spot-error`, `native-choice`, `pair-match`) with mistake review, SRS export, exit confirmation, and keyboard controls.
  - Unified **Laboratorios y Retos** hub combining 3D Spatial Prepositions/Particles Sandbox (with WebGL/GSAP cleanup, reduced-motion support, and keyboard rotation), Particle Rush 60s (with mistake review + SRS export), Irregular/Regular Verb & `-ed` Trainer, Spoken Reductions Decoder, and 3-Register Colloquial Explorer.
- **Local Progress & Backup:** `localStorage` persistence for completed modules, daily habits, SRS cards, exam scores, and JSON export/import with confirmation preview.

### Changed

- Migrated typography from `geist` to `@fontsource-variable/onest` and `@fontsource-variable/jetbrains-mono` and removed unused `geist` dependency.
- Consolidated redundant lab/minigame navigation and removed duplicate dashboard shortcut clutter.
- Raised WCAG AA text/border contrast, added 44×44px coarse-pointer touch targets, and added full `tablist`/`tabpanel`, `aria-live`, and mobile drawer accessibility (`inert`, `Escape`, focus restoration).

## [0.1.0] — 2026-12-27

### Added

- Project foundation: Astro 7, Tailwind CSS 4, TypeScript strict, Prettier, ESLint, CI and Dependabot.
- Global `SITE` config and complete Astro SEO (`BaseHead`, `JsonLd`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`).
- Brand identity (`#b49cff` palette, Geist Pixel and Geist fonts), optimized WebP/PNG/ICO brand assets, and Lucide icons.
- GSAP and Three.js dependencies for motion and interactive visuals.
- Project documentation and GitHub templates.
