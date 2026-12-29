import type { CefrLevel } from "@/libs/cefr"

export interface PhrasalItem {
  id: string
  verb: string
  particle: string
  phrase: string
  ipa: string
  level: CefrLevel
  separable: "separable" | "inseparable" | "three-word"
  es: string
  particleLogic: string
  example: string
  exampleEs: string
  pronounRight: string
  pronounWrong?: string
  register: "neutral" | "casual" | "formal"
}

export interface VerbItem {
  id: string
  base: string
  past: string
  participle: string
  es: string
  ipa: string
  level: CefrLevel
  kind: "irregular" | "regular"
  group: string
  edSound?: "/t/" | "/d/" | "/ɪd/"
  example: string
  exampleEs: string
}

export interface ReductionItem {
  id: string
  spoken: string
  standard: string
  ipa: string
  level: CefrLevel
  category: "contraction" | "connected-speech" | "casual-short" | "modal-past"
  es: string
  formalSentence: string
  spokenSentence: string
  sentenceEs: string
  writingRule: string
}

export interface ColloquialItem {
  id: string
  expression: string
  ipa: string
  level: CefrLevel
  situation:
    | "daily"
    | "work-casual"
    | "reactions"
    | "emotions"
    | "decisions"
    | "modern-slang"
  es: string
  formalVersion: string
  naturalVersion: string
  casualVersion: string
  example: string
  exampleEs: string
  note: string
}
