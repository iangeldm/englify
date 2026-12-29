import type { CefrLevel } from "@/libs/cefr"

export type ModuleCategory =
  | "meta-learning"
  | "core-grammar"
  | "tenses"
  | "verbs"
  | "phrasal-particles"
  | "prepositions"
  | "spoken-real"
  | "colloquial"
  | "pronunciation"

export type ModuleLabType =
  | "none"
  | "prepositions-3d"
  | "particles-3d"
  | "tense-timeline"
  | "reduction-morph"
  | "register-compare"

export interface RealHook {
  en: string
  es: string
  highlight: string
  note?: string
}

export interface SpanishTrap {
  wrong: string
  right: string
  why: string
}

export interface UseCase {
  situation: string
  context: string
  en: string
  es: string
  takeaway: string
}

export interface QuickDrill {
  id: string
  type: "choice" | "cloze" | "order" | "error"
  prompt: string
  sentence?: string
  options?: string[]
  answer: string
  explanation: string
}

export interface RecallCard {
  front: string
  back: string
  hint?: string
}

export interface NeverForget {
  mnemonicTitle: string
  mnemonicRule: string
  visualAnchor: string
  recallCards: RecallCard[]
}

export interface DailyHabit {
  id: string
  title: string
  action: string
  frequency: string
}

export interface DailyPractice {
  duration: string
  habits: DailyHabit[]
}

export interface ModuleEntry {
  slug: string
  title: string
  shortTitle: string
  summary: string
  level: CefrLevel
  order: number
  category: ModuleCategory
  featured: boolean
  estimatedMinutes: number
  labType: ModuleLabType
  labPreset?: string
  realHooks: RealHook[]
  spanishTraps: SpanishTrap[]
  useCases: UseCase[]
  quickDrills: QuickDrill[]
  neverForget: NeverForget
  dailyPractice: DailyPractice
}
