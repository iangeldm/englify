import type { CefrLevel, DictTopic } from "@/libs/cefr"

export type DictionaryCategory =
  | "phrasal-verb"
  | "preposition"
  | "reduction"
  | "colloquial"
  | "verb"
  | "connector"
  | "false-friend"
  | "collocation"
  | "vocabulary"

export type DictionaryRegister = "formal" | "neutral" | "casual" | "slang"

export interface DictionaryExample {
  en: string
  es: string
}

export interface DictionaryEntry {
  id: string
  term: string
  ipa: string
  level: CefrLevel
  category: DictionaryCategory
  register: DictionaryRegister
  topic?: DictTopic
  es: string
  enDefinition: string
  examples: DictionaryExample[]
  tip: string
  falseFriendOf?: string
  particle?: string
  related: string[]
}
