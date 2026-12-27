# Design System: Englify

## Overview

**Creative North Star: "Estudio de editor"** — sistema hermano de Angel Library adaptado al aprendizaje diario de inglés nativo.

La interfaz prioriza lectura cómoda, estructura clara de módulos A1–C2 y cero saturación de cuadros o tablas pesadas. El tema oscuro carbón violáceo (`#131318`) es el predeterminado para sesiones largas sin fatiga visual; al cambiar a modo claro (`data-theme="light"`), el lienzo pasa a papel frío (`#fbfbfd`) mientras el sidebar mantiene una presencia morada editorial (`#2e205e`) que separa navegación de lectura al instante.

## Colors

Todos los tokens viven en `src/styles/tokens.css` y se mapean semánticamente en `src/styles/global.css` (`@theme`), evitando clases `dark:` duplicadas en componentes.

| Token                           | Oscuro (`:root`)      | Claro (`data-theme="light"`) | Uso                                                           |
| :------------------------------ | :-------------------- | :--------------------------- | :------------------------------------------------------------ |
| `--bg`                          | `#131318`             | `#fbfbfd`                    | Lienzo principal (nunca `#000` ni `#fff`)                     |
| `--bg-panel`                    | `#17171e`             | `#f4f4f9`                    | Superficies secundarias y bloques enfocados                   |
| `--bg-raised`                   | `#1e1e27`             | `#ececf4`                    | Hover de filas, botones secundarios, código en línea          |
| `--bg-active`                   | `#272238`             | `#ece6ff`                    | Estado seleccionado y fila activa                             |
| `--line` / `--line-soft`        | `#2a2a35` / `#1f1f28` | `#dfdfe9` / `#ececf2`        | Separadores horizontales de 1px                               |
| `--text-strong` / `--text`      | `#f2f2f7` / `#cfcfdb` | `#15151d` / `#34343f`        | Títulos y lectura principal                                   |
| `--text-muted` / `--text-faint` | `#a3a3b4` / `#9292a6` | `#555566` / `#5c5c70`        | Descripciones y metadatos (WCAG AA ≥ 4.5:1 en panel y active) |
| `--control-border`              | `#3d3d4e`             | `#9292a6`                    | Bordes de controles interactivos (≥ 3:1 contraste no textual) |
| `--accent` (`--syn-violet`)     | `#b49cff`             | `#5b3fd1`                    | Morado principal: acciones primarias, foco, navegación        |
| `--syn-green` (`ok`)            | `#7fdcb4`             | `#16714f`                    | Forma correcta ("Di:"), aciertos, patrones literales          |
| `--syn-amber` (`warn`)          | `#f2c97d`             | `#8a5600`                    | Trampas del español, advertencias, reducciones                |
| `--syn-coral` (`err`)           | `#ff9090`             | `#b8283f`                    | Errores ("Evita:"), respuestas incorrectas                    |
| `--syn-cyan` (`info`)           | `#80d0e6`             | `#0a6f8c`                    | IPA, fonética, laboratorio espacial 3D, nivel A1              |
| `--syn-pink` (`nuance`)         | `#f0a7d8`             | `#a3317a`                    | Expresiones coloquiales, matices, nivel C1                    |
| `--sidebar-bg`                  | `#131318`             | `#2e205e`                    | Fondo del sidebar (morado editorial en modo claro)            |
| `--sidebar-ring`                | `#b49cff`             | `#f8f6ff`                    | Anillo de foco accesible sobre el sidebar                     |

Todos los tintes semánticos (`--ok-soft`, `--ok-line`, `--warn-soft`, `--warn-line`, `--err-soft`, `--err-line`, `--info-soft`, `--info-line`, `--nuance-soft`, `--nuance-line`) están registrados como `--color-*` en `@theme` de `src/styles/global.css`.

### Regla CEFR por color de letra

Cada nivel usa un rol semántico como color de texto o tinte suave (nunca relleno pesado): `A1` cian, `A2` verde, `B1` violeta, `B2` ámbar, `C1` rosa, `C2` coral.

## Typography

- **Lectura e interfaz:** `Onest Variable` (`@fontsource-variable/onest`) para titulares, navegación, prosa (`1rem`, `line-height: 1.78`, medida `68ch`) y citas habladas en inglés (`.voice-quote`, nunca `bg-code`).
- **Datos medidos y fonética:** `JetBrains Mono Variable` (`@fontsource-variable/jetbrains-mono`) exclusivamente para IPA, fórmulas, códigos CEFR, atajos (`Ctrl K`), numeración (`01`, `02`...) y métricas con `tabular-nums`.

## Architecture & Patterns

- **Tokens y estilos:** `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/primitives.css`, `src/styles/global.css`.
- **Menos cajas, más flujo visual:** listas editoriales abiertas (`.strip-list` / `.strip-row`), comparaciones `Evita → Di`, bloques de `Casos de uso reales`, diccionario maestro-detalle con paginación y guía IPA integrada, familias fonéticas visuales para verbos y tablas editoriales con scroll horizontal seguro.
- **Arquitectura de 3 pilares y flujo de 3 pasos:** el sidebar agrupa `1 · Aprender`, `2 · Practicar` (con `Laboratorios y Retos` unificado + desplegable por tema) y `3 · Consultar`. Cada módulo se organiza en `Paso 1 · Entender`, `Paso 2 · Practicar` y `Paso 3 · Fijar` con persistencia de fase y atajos de teclado.
- **Accesibilidad:** objetivos táctiles ≥ 44×44px en `@media (pointer: coarse)`, cajón móvil a la izquierda con `inert`, cierre por `Escape` y restauración de foco, modal `Ctrl+K` con focus trap real, `tablist`/`tabpanel` con flechas y anuncios `aria-live="polite"`.
- **Audio nativo observable:** `src/libs/speech.ts` prioriza audio inglés real US/UK (`translate.googleapis.com` con `no-referrer`) con respaldo estricto de voces locales `en-*`, toggle de pausa/detener y banner de estado/error en `SpeechStatusBanner.tsx`.
