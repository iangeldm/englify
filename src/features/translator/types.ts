export type TranslateDirection = "es-en" | "en-es"

export interface TranslationResult {
  text: string
  alternatives: string[]
}

export interface NativePhrasePair {
  id: string
  category: "trabajo" | "diario" | "viajes" | "reacciones"
  es: string
  literal: string
  native: string
  casual: string
  note: string
}

export interface EverydayExpression {
  es: string
  en: string
  alternatives?: string[]
  esAliases?: string[]
  enAliases?: string[]
}

export interface CommonMistake {
  id: string
  wrong: string
  right: string
  why: string
  /** Detecta el error en un texto en inglés. Siempre con la bandera `g`. */
  pattern: RegExp
  replace: string | ((match: string, ...groups: string[]) => string)
}
