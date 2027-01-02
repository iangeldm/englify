# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **Verlun Brand Signature & Expanded Landing Footer:** added the official "Developed by Verlun" SVG signature (`src/components/icons/VerlunSignature.astro` and `docs/img/verlun-signature-*.svg`), social brand icons, and a multi-column landing footer with product navigation, repository/support links, social profiles, contact info, version, and MIT license bar.

### Changed

- **Verlun Product Identity:** updated `src/config/site.ts`, `LICENSE`, and `README.md` with Verlun brand metadata, contact details, version badge (`2.3.0`), and the Verlun README signature.

## [2.3.0] — 2026-12-30

### Added

- **11 New Lessons (61 → 72 total):** likes and preferences (A1); `another/both/either`, uses of `get`, `still/yet/already`, difficult sounds (A2); prefixes and suffixes, renting a home (B1); `had better / would rather`, presentations (B2); formal writing (C1); US vs. UK English (C2).
- **24 Lessons from University Syllabi (72 → 96 total):** topics found in university English programs that were missing between levels, such as past of `be` and plural nouns (A1), verb patterns and `be able to` (A2), passive voice, modals of deduction and indirect questions (B1), reporting verbs and essay writing (B2), inverted conditionals (C1), and paraphrasing sources (C2).
- **269 New Dictionary Words (420 → 689 terms):** everyday vocabulary in 15 topics, with a new topic filter in the dictionary.
- **Translator Mistake Check:** English typed in the translator is checked for typical Spanish-speaker mistakes, with a corrected version. The full list has its own tab.
- **Recent Translations:** the last eight are kept in the browser and can be reopened or cleared.
- **More Practice:** 48 phrases in 6 situations, 4 short stories (up to C2) and 2 exams.

### Changed

- **Landing Page (`/`):** the live phrase now opens the page in a full-width purple stage, with the headline and actions below it; word size and weight follow spoken stress and move with the audio. Study method shown as large rows with real examples, and CEFR levels as a rising staircase.
- **Deeper Lessons:** 245 new sections across 71 short lessons, with step-by-step rules, special cases, translated examples and dialogues. Real-life use cases added to 22 lessons that had none.
- **Lesson Titles and Descriptions:** every lesson is now named after its topic, and its description says what it covers. Lesson URLs and saved progress are unchanged.
- **Translator:** more curated expressions and literal-vs-native pairs, answers from the phrasebook, and every main meaning of a word. The dictionary is now fetched instead of embedded in the page.
- **Dictionary Search:** ignores accents and shows exact matches first.

### Fixed

- English examples inside lesson text now stand out from the Spanish explanation; the font has no italics, so they looked the same.
- A slow online translation could overwrite the result of newer text.

## [2.2.0] — 2026-12-29

### Added

- **12 New Everyday Lessons (49 → 61 total):** numbers, dates & prices, family & describing people, directions (A1); `too/enough/so/such`, restaurants & shopping, health (A2); opinions, job interviews (B1); `wish / if only`, small talk (B2); ellipsis (C1); stress and meaning (C2).
- **Phrasebook (`/dashboard/phrases`):** 96 phrases in 12 situations with audio and one-tap flashcards.
- **Short Stories (`/dashboard/stories`):** 8 original A1–C1 stories with per-line audio, translation and comprehension questions.
- **Dictation (`/dashboard/dictation`):** listen-and-type rounds with word-level correction.

### Changed

- **Simpler Navigation:** four destinations (`Hoy`, `Lecciones`, `Practicar`, `Diccionario`) with a bottom tab bar on mobile, replacing the index drawer and the secondary pill bar. Accent, theme and progress backup live in one settings menu.
- **Lighter Screens:** larger base type, collapsible lesson sections, plain rows instead of cards, and selects instead of long chip lists. The landing page and all tool headers were shortened.
- **Practice Hub:** `/dashboard/practice` now lists every practice tool; exams moved to `/dashboard/exams` (old `?exam=` links redirect).
- **On-Demand Dictionary:** the `Ctrl+K` dictionary is fetched from `/dictionary.json` on first open instead of being embedded in every page.

### Fixed

- Drill and exam answers are now shuffled; the correct option was almost always first and sentence-builder words were already in order.
- Dictionary page no longer overflows horizontally on mobile.

## [2.1.0] — 2026-12-28

### Added

- **18 New CEFR Lessons (A1–C2, 31 → 49 total):** added dedicated modules for Verb To Be (`am/is/are`), Pronouns/Possessives/Demonstratives, `There is/There are` & Quantifiers, Present Continuous vs. Present Simple, `Can/Can't` & Time/Routines (A1); Past Continuous with `when/while`, Adverbs & Adjective Order, Indefinite/Reflexive Pronouns, Obligation/Advice Modals (A2); Relative Clauses, Question Tags & Short Answers, Confusing Verb Pairs (`make/do`, `say/tell`, `borrow/lend`) (B1); Future Continuous/Perfect, Participle Clauses (B2); Discourse Markers & Cohesion, Diplomatic Register/Subjunctive (C1); Irony/Understatement & Rhetoric/Idiomatic Mastery (C2).
- **Expanded Core Dictionary (325 → 420 unified terms):** added 95 curated entries across A1–C2 covering everyday vocabulary, verbs, false friends, connectors, and high-frequency collocations with IPA, natural examples, and Spanish-speaker tips.

### Fixed

- **EN ↔ ES Translator Accuracy:** replaced MyMemory crowd-sourced responses as the primary online engine with neural translation (`translate.googleapis.com/translate_a/single`) plus clickable natural alternatives, hardened the MyMemory fallback with `MT!` filtering and word-ratio sanity checks, and expanded normalized local matching for common everyday Spanish expressions (such as _"Te extraño"_ → _"I miss you"_).

## [2.0.0] — 2026-12-28

### Changed

- **Complete Visual Redesign ("Cuaderno de Estudio"):** replaced the dark code-editor UI and fixed file-tree sidebar with a minimalist, daylight-first study workbook (`#f7f6fb` mineral paper, `#ffffff` elevated study sheets, `#171326` deep plum ink) plus a redesigned dark mode (`#12101a`), preserving `#b49cff` as the primary brand color across CTAs, active tabs, progress bars, and tactile audio-play discs.
- **Typography:** migrated display and reading typography to self-hosted `Bricolage Grotesque Variable` and `Schibsted Grotesk Variable` with preloaded WOFF2 assets, reserving `JetBrains Mono Variable` strictly for `/IPA/` phonetics and keyboard shortcuts.
- **Navigation Shell:** replaced the permanent left explorer sidebar with a whisper-quiet 4-destination top bar (`Hoy`, `Ruta`, `Practicar`, `Consultar`), contextual secondary pills for practice/reference tools, and an on-demand slide-over study index drawer (`Índice`).
- **Landing Page (`/`):** introduced a live playable spoken-English comparator (`LandingPhraseDemo`) in the first viewport (_Evita el calco → Di natural_ with US/UK `1.0x`/`0.75x` audio and IPA), inline 3-step learning flow, and cleaner CEFR and tools indices.
- **Study & Tool Surfaces:** redesigned the dashboard overview into a single-focus daily sheet with a symmetrical 6-level `A1–C2` pill bar, simplified the module catalog and 3-step lesson reader into a distraction-free single column with side-by-side `Evita / Di natural` contrast strips, and harmonized the `Ctrl+K` dictionary, full dictionary explorer, translator, practice arena, games hub, and interactive labs.
- **Design Documentation:** updated `DESIGN.md` to document the new Cuaderno de Estudio tokens, typography, and component patterns.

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
