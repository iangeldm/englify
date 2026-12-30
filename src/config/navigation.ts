/** Mapa único de navegación: cuatro destinos y las herramientas de práctica. */

export interface PracticeTool {
  href: string
  label: string
  line: string
}

export interface PracticeGroup {
  title: string
  tools: PracticeTool[]
}

export const PRACTICE_HOME = "/dashboard/practice"

export const PRACTICE_GROUPS: PracticeGroup[] = [
  {
    title: "Escuchar y leer",
    tools: [
      {
        href: "/dashboard/dictation",
        label: "Dictado",
        line: "Escucha una frase y escríbela."
      },
      {
        href: "/dashboard/stories",
        label: "Historias cortas",
        line: "Lee, escucha y toca para traducir."
      },
      {
        href: "/dashboard/phrases",
        label: "Frases por situación",
        line: "Qué decir en una tienda, un hotel o una reunión."
      }
    ]
  },
  {
    title: "Ponerte a prueba",
    tools: [
      {
        href: "/dashboard/flashcards",
        label: "Tarjetas",
        line: "Repasa lo guardado justo antes de olvidarlo."
      },
      {
        href: "/dashboard/exams",
        label: "Exámenes",
        line: "Pruebas cortas por tema."
      },
      {
        href: "/dashboard/games",
        label: "Retos rápidos",
        line: "Cinco juegos para ganar reflejos."
      }
    ]
  },
  {
    title: "Entender un tema",
    tools: [
      {
        href: "/dashboard/prepositions",
        label: "Preposiciones en 3D",
        line: "In, on y at con movimiento."
      },
      {
        href: "/dashboard/phrasal-verbs",
        label: "Phrasal verbs",
        line: "La lógica de up, off, out y compañía."
      },
      {
        href: "/dashboard/verbs",
        label: "Verbos",
        line: "Irregulares por familias y sonido de -ed."
      },
      {
        href: "/dashboard/reductions",
        label: "Reducciones",
        line: "Gonna, wanna, shoulda."
      },
      {
        href: "/dashboard/colloquial",
        label: "Coloquiales",
        line: "La misma idea en tono formal, diario y casual."
      }
    ]
  }
]

export const PRACTICE_PATHS = [
  PRACTICE_HOME,
  ...PRACTICE_GROUPS.flatMap((g) => g.tools.map((t) => t.href))
]

export const REFERENCE_LINKS = [
  { href: "/dashboard/dictionary", label: "Diccionario" },
  { href: "/dashboard/translator", label: "Traductor" }
]

export type NavKey = "today" | "lessons" | "practice" | "reference"

export const PRIMARY_NAV: Array<{ key: NavKey; href: string; label: string }> =
  [
    { key: "today", href: "/dashboard", label: "Hoy" },
    { key: "lessons", href: "/dashboard/modules", label: "Lecciones" },
    { key: "practice", href: PRACTICE_HOME, label: "Practicar" },
    { key: "reference", href: "/dashboard/dictionary", label: "Diccionario" }
  ]

export function getActiveNav(path: string): NavKey {
  if (path.startsWith("/dashboard/modules")) return "lessons"
  if (PRACTICE_PATHS.some((p) => path.startsWith(p))) return "practice"
  if (REFERENCE_LINKS.some((l) => path.startsWith(l.href))) return "reference"
  return "today"
}
