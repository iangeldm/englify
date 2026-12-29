import type { CefrLevel } from "@/libs/cefr"

export interface ExamQuestion {
  id: string
  type:
    | "sentence-builder"
    | "cloze"
    | "native-choice"
    | "listening"
    | "spot-error"
    | "pair-match"
  prompt: string
  sentence?: string
  audioText?: string
  options?: string[]
  tokens?: string[]
  pairs?: Array<{ left: string; right: string }>
  answer: string
  explanation: string
  termToSave?: { front: string; back: string; hint?: string }
}

export interface ExamSet {
  id: string
  title: string
  description: string
  level: CefrLevel | "ALL"
  topic: string
  questions: ExamQuestion[]
}
