import type { CefrLevel } from "@/libs/cefr"

export interface StoryLine {
  en: string
  es: string
}

export interface StoryQuestion {
  question: string
  options: string[]
  answer: string
}

export interface Story {
  id: string
  title: string
  teaser: string
  level: CefrLevel
  lines: StoryLine[]
  questions: StoryQuestion[]
}
