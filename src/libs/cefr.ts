export type CefrLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2"

export interface CefrMeta {
  level: CefrLevel
  name: string
  stage: "Básico" | "Intermedio" | "Avanzado"
  focus: string
}

export const CEFR_LEVELS: readonly CefrMeta[] = [
  {
    level: "A1",
    name: "Acceso",
    stage: "Básico",
    focus: "Cimientos SVO, in/on/at, artículos y pronunciación base"
  },
  {
    level: "A2",
    name: "Plataforma",
    stage: "Básico",
    focus: "Pasado -ed/irregulares, futuro, gonna/wanna y partículas básicas"
  },
  {
    level: "B1",
    name: "Umbral",
    stage: "Intermedio",
    focus:
      "Presente perfecto, modales, condicionales y phrasal verbs separables"
  },
  {
    level: "B2",
    name: "Avanzado",
    stage: "Intermedio",
    focus:
      "Expresiones coloquiales, gerundios, pasiva, falsos amigos y conectores"
  },
  {
    level: "C1",
    name: "Dominio Operativo",
    stage: "Avanzado",
    focus:
      "Connected speech nativo, inversión, cleft sentences y deducción pasada"
  },
  {
    level: "C2",
    name: "Maestría",
    stage: "Avanzado",
    focus:
      "Matices, control de registro, hedging, subjuntivo y phrasal verbs C2"
  }
] as const

export const CEFR_COLOR_VAR: Record<CefrLevel, string> = {
  A1: "var(--cefr-a1)",
  A2: "var(--cefr-a2)",
  B1: "var(--cefr-b1)",
  B2: "var(--cefr-b2)",
  C1: "var(--cefr-c1)",
  C2: "var(--cefr-c2)"
}

export const CATEGORY_LABELS: Record<string, string> = {
  "meta-learning": "Método",
  "core-grammar": "Gramática",
  tenses: "Tiempos",
  verbs: "Verbos",
  "phrasal-particles": "Phrasal Verbs",
  prepositions: "Preposiciones",
  "spoken-real": "Inglés Hablado",
  colloquial: "Coloquiales",
  pronunciation: "Pronunciación"
}

export const DICT_CATEGORY_LABELS: Record<string, string> = {
  "phrasal-verb": "Phrasal Verb",
  preposition: "Preposición",
  reduction: "Reducción",
  colloquial: "Coloquial",
  verb: "Verbo",
  connector: "Conector",
  "false-friend": "Falso Amigo",
  collocation: "Colocación",
  vocabulary: "Vocabulario"
}

export const DICT_TOPIC_LABELS = {
  food: "Comida",
  home: "Casa",
  body: "Cuerpo y salud",
  clothes: "Ropa",
  city: "Ciudad y transporte",
  travel: "Viajes",
  nature: "Clima y naturaleza",
  work: "Trabajo",
  study: "Estudio",
  money: "Dinero",
  tech: "Tecnología",
  feelings: "Emociones y carácter",
  people: "Familia y relaciones",
  time: "Tiempo y frecuencia",
  ideas: "Ideas y opiniones"
} as const

export type DictTopic = keyof typeof DICT_TOPIC_LABELS

export const REGISTER_LABELS: Record<string, string> = {
  formal: "Formal",
  neutral: "Diario",
  casual: "Casual",
  slang: "Slang"
}

export interface UnifiedDictEntry {
  id: string
  term: string
  ipa: string
  level: CefrLevel
  category:
    | "phrasal-verb"
    | "preposition"
    | "reduction"
    | "colloquial"
    | "verb"
    | "connector"
    | "false-friend"
    | "collocation"
    | "vocabulary"
  register: "formal" | "neutral" | "casual" | "slang"
  topic?: DictTopic
  es: string
  detail: string
  exampleEn: string
  exampleEs: string
  examples: Array<{ en: string; es: string }>
  tip: string
  particle?: string
  related?: string[]
}
