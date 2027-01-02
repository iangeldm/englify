<div align="center">

<img src="public/brand/logo.webp" width="112" height="112" alt="Nativly logo">

# Nativly

### Personal web app for learning English natively, fast and effectively

[![CI](https://github.com/iangeldm/nativly/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/iangeldm/nativly/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-2.3.0-10B981)](CHANGELOG.md)
[![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![Preact](https://img.shields.io/badge/Preact-673AB8?logo=preact&logoColor=white)](https://preactjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=white)](https://gsap.com/)
[![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white)](https://threejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-000000)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-iangeldm-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

[**Open the site**](https://nativly.vercel.app) &nbsp;•&nbsp;
[**Changelog**](CHANGELOG.md) &nbsp;•&nbsp;
[**Contributing**](CONTRIBUTING.md) &nbsp;•&nbsp;
[**Support**](#support-the-project)

<!-- Uncomment it when docs/img/preview.png exists.
<img src="docs/img/preview.png" width="880" alt="Nativly main interface preview">
-->

</div>

---

## What it is

Nativly is a personal web application designed to learn English natively. It combines a structured A1–C2 curriculum, an EN ↔ ES translator with native expression detection, a unified dictionary with US/UK audio, spaced-repetition flashcards, exams, and interactive spatial/phonetic labs in one fast, distraction-free workspace.

- **Structured A1 → C2 path:** 96 short CEFR lessons plus a cognitive retention guide, each organized in a guided 3-step flow (_Understand → Practice → Lock in_) with real-life use cases and Spanish trap comparisons.
- **Built-in EN ↔ ES Translator:** translates full phrases, plays native US/UK audio, highlights phrasal verbs, reductions, and colloquialisms on the fly, flags 42 typical Spanish-speaker mistakes in your English, and works offline with curated local expressions.
- **Unified Dictionary & `Ctrl+K` Command Search:** instant lookup with IPA notation, inline IPA pronunciation guide, examples, audio playback, and one-click saving to flashcards.
- **Active Practice & Interactive Labs:** exams (sentence builder, listening, cloze, spot-the-error, pair matching), spaced-repetition flashcards with undo support, 3D spatial prepositions/particles visualizer, Particle Rush 60s, verb conjugator & `-ed` sound trainer, spoken reductions decoder, and 3-register colloquial explorer.
- **100% local & accessible:** progress, daily habits, exam history, and flashcards persist in `localStorage` with JSON export/import—no accounts, ads, or tracking.

## Stack

Built with [Astro](https://astro.build/), [Preact](https://preactjs.com/), and
[TypeScript](https://www.typescriptlang.org/), styled with
[Tailwind CSS](https://tailwindcss.com/) 4 (`Bricolage Grotesque Variable`,
`Schibsted Grotesk Variable`, and `JetBrains Mono Variable`), with
[GSAP](https://gsap.com/) and [Three.js](https://threejs.org/) for motion and interactive 3D visuals.

## Getting started

Requirements:

- **Node.js** ≥ 26.13.0
- **pnpm** (the version pinned in `packageManager`)

```bash
git clone https://github.com/iangeldm/nativly.git
cd nativly
pnpm install
pnpm dev
```

The project runs at `http://localhost:4321`.

| Command               | What it does                     |
| --------------------- | -------------------------------- |
| `pnpm dev`            | Development server               |
| `pnpm build`          | Production build                 |
| `pnpm preview`        | Serves the build locally         |
| `pnpm check`          | Type checking                    |
| `pnpm eslint`         | Lint the whole project           |
| `pnpm prettier`       | Format the code                  |
| `pnpm prettier:check` | Check the format without changes |

## Documentation

| Document                             | Contents                                    |
| ------------------------------------ | ------------------------------------------- |
| [`PRODUCT.md`](PRODUCT.md)           | Users, purpose and voice                    |
| [`DESIGN.md`](DESIGN.md)             | Visual system                               |
| [`CHANGELOG.md`](CHANGELOG.md)       | Version history                             |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to contribute                           |
| [`SECURITY.md`](SECURITY.md)         | Supported versions and how to report a flaw |

## Roadmap

- [x] Project foundation: configuration, CI and documentation
- [x] Editorial design system (light and dark themes)
- [x] 96 CEFR A1–C2 lessons, phrasebook, short stories, dictation, unified dictionary, EN ↔ ES translator and US/UK audio engine
- [x] Spaced-repetition flashcards, exams, and 5 interactive labs (3D spatial sandbox, phrasal particles, verbs, reductions, colloquialisms)
- [ ] Preview screenshots and extended listening scenarios

## Support the project

If Nativly helps you, you can buy me a coffee or give the repo a star ⭐.

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support%20Nativly-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

## License

Code released under the [MIT](LICENSE) license, copyright of
[Verlun](https://verlun.com). You can use, copy, modify and distribute it for
anything you like, on one condition: keep the copyright notice.

## Author

**Angel De La Torre**

- GitHub: [@iangeldm](https://github.com/iangeldm)
- LinkedIn: [@iangeldm](https://www.linkedin.com/in/iangeldm)
- X: [@iangeldm](https://x.com/iangeldm)
- Website: [angeldm.dev](https://angeldm.dev)

---

<div align="center">

If anything in this repo helped you, leave a star ⭐

A project by [Angel DM](https://angeldm.dev)

<a href="https://verlun.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/img/verlun-signature-dark.svg">
    <img src="docs/img/verlun-signature-light.svg" width="136" height="48" alt="Developed by Verlun">
  </picture>
</a>

</div>
