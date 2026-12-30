import type { CefrLevel } from "@/libs/cefr"

export interface Phrase {
  id: string
  en: string
  es: string
  level: CefrLevel
}

export interface PhraseGroup {
  id: string
  title: string
  phrases: Phrase[]
}
