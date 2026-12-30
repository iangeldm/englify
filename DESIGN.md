# Design System: Englify

## Overview

**Creative North Star: "Cuaderno de Estudio"** — un cuaderno personal de inglés nativo inspirado en manuales de estudio suizo-japoneses y guías de audio de museo: calma diurna, foco en un solo paso a la vez y cero ruido de editor técnico.

El modo claro de papel mineral (`#f7f6fb`) con hojas limpias (`#ffffff`) es el predeterminado para estudiar de día sin fatiga; al cambiar a modo oscuro (`data-theme="dark"`), el lienzo pasa a tinta nocturna violácea (`#12101a`). El color principal de marca **`#b49cff`** se conserva íntegro como protagonista de acciones primarias, discos de audio US/UK, pasos activos y selecciones con texto e iconos en blanco puro (`#ffffff`).

## Colors

Todos los tokens viven en `src/styles/tokens.css` y se mapean semánticamente en `src/styles/global.css` (`@theme`).

| Token                           | Claro (`:root`, por defecto) | Oscuro (`data-theme="dark"`) | Uso                                                               |
| :------------------------------ | :--------------------------- | :--------------------------- | :---------------------------------------------------------------- |
| `--bg`                          | `#f7f6fb`                    | `#12101a`                    | Lienzo de papel mineral / tinta nocturna (nunca `#fff` ni `#000`) |
| `--bg-panel`                    | `#ffffff`                    | `#191625`                    | Hojas de estudio (`.study-sheet`) y superficies elevadas          |
| `--bg-raised`                   | `#f0edf8`                    | `#221e33`                    | Hover suave, pistas de barra de progreso, botones secundarios     |
| `--bg-active`                   | `#ece5ff`                    | `#2e274a`                    | Lavado suave derivado de `#b49cff` para estados seleccionados     |
| `--line-soft` / `--line`        | `#ece9f5` / `#e0dced`        | `#231f35` / `#2f2a45`        | Divisores finos y bordes de hojas                                 |
| `--control-border`              | `#9f98b8`                    | `#625985`                    | Bordes de controles interactivos (WCAG 1.4.11 ≥ 3:1)              |
| `--text-strong` / `--text`      | `#171326` / `#2e2942`        | `#f5f3fc` / `#d8d3ea`        | Tinta ciruela profunda para titulares y lectura prolongada        |
| `--text-muted` / `--text-faint` | `#56506e` / `#676080`        | `#aaa3c4` / `#928ab0`        | Descripciones y metadatos (WCAG AA ≥ 5:1 sobre papel y hojas)     |
| `--brand`                       | `#b49cff`                    | `#b49cff`                    | Morado principal: CTAs, discos de audio, pestaña activa, progreso |
| `--brand-ink`                   | `#ffffff`                    | `#ffffff`                    | Texto e iconos en blanco puro sobre `#b49cff`                     |
| `--accent` (`--syn-violet`)     | `#583eb5`                    | `#b49cff`                    | Enlaces, iconos y acentos de texto legibles sobre el lienzo       |
| `--syn-green` (`ok`)            | `#126b4a`                    | `#7fdcb4`                    | Forma natural («Di natural»), aciertos, lecciones completadas     |
| `--syn-amber` (`warn`)          | `#8a5200`                    | `#f2c97d`                    | Trampas del español y advertencias                                |
| `--syn-coral` (`err`)           | `#b5263e`                    | `#ff9494`                    | Calcos a evitar («Evita»), errores                                |
| `--syn-cyan` (`info`)           | `#0b6b88`                    | `#82d2e8`                    | IPA, laboratorio espacial 3D, nivel A1                            |
| `--syn-pink` (`nuance`)         | `#9e2c76`                    | `#f0a7d8`                    | Expresiones coloquiales, matices, nivel C1                        |

### Regla CEFR por color de letra

Cada nivel usa un rol semántico sutil en su insignia (`.cefr-badge`): `A1` cian, `A2` verde, `B1` violeta, `B2` ámbar, `C1` rosa, `C2` coral.

**Selección y acción:** el morado sólido (`--brand`) queda para la acción principal y los discos de audio. Lo seleccionado (navegación, píldoras, filas, `.segmented`) usa lavado `--bg-active` con tinta `--accent-strong`, que se lee mejor.

## Typography

- **Titulares (`--font-display`):** `Bricolage Grotesque Variable` (`@fontsource-variable/bricolage-grotesque`) para `h1`, `h2` y encabezados de hoja con personalidad editorial cálida.
- **Lectura e interfaz (`--font-sans`):** `Schibsted Grotesk Variable` (`@fontsource-variable/schibsted-grotesk`) para prosa de lecciones (`1.035rem`, `line-height: 1.82`, medida `64ch`), controles, navegación y ejemplos en inglés.
- **Fonética y atajos (`--font-mono`):** `JetBrains Mono Variable` exclusivamente para transcripciones `/IPA/`, atajos (`Ctrl K`) y contadores con `tabular-nums`.

## Architecture & Patterns

- **Navegación de cuatro destinos:** `Hoy`, `Lecciones`, `Practicar` y `Diccionario`, definidos en `src/config/navigation.ts`. Barra superior en escritorio y `.tab-bar` inferior en móvil. Acento, tema y copia de seguridad viven en el menú Ajustes. Las herramientas de práctica se listan en `/dashboard/practice` y vuelven a él con `.back-link`.
- **Portada (`/`):** la frase se escribe como suena: el peso y el tamaño de cada palabra siguen su acento (`LandingPhraseDemo.tsx`, `src/styles/landing.css`). Escenario `.voice-stage` en `--brand` con tinta fija `#171326`, única superficie grande en morado sólido. Abre la página, sin texto encima; el titular y los botones van debajo. Después, el método con un ejemplo real por paso, los niveles A1–C2 en escalera y cinco prácticas cortas.
- **Hoy (`/dashboard`):** un bloque con la siguiente lección y un solo botón; debajo, la frase del día, dos prácticas de cinco minutos y el avance por nivel.
- **Lección (`/dashboard/modules/[slug]`):** columna de `46rem` y tres pasos (`Entender`, `Practicar`, `Recordar`). Primero los ejemplos con audio; la explicación, los errores comunes y los casos reales van en plegables `.fold`.
- **Filas antes que tarjetas:** las listas usan `.row-list` y `.row-link` (título y una línea). Con más de cinco opciones, un selector en lugar de píldoras.
- **Accesibilidad:** Objetivos táctiles ≥ 44×44px en `@media (pointer: coarse)`, menú de Ajustes con cierre por `Escape` y restauración de foco, modal `Ctrl+K` con focus trap, `tablist`/`tabpanel` con flechas de teclado y anuncios `aria-live="polite"`.
