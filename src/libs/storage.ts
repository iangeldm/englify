import type { CefrLevel } from "@/libs/cefr"
import type { SpeechAccent } from "@/libs/speech"
import {
  type SrsCard,
  type SrsGrade,
  createSrsCard,
  reviewSrsCard
} from "@/libs/srs"

const STORAGE_KEY = "nativly:v1"
const LEGACY_STORAGE_KEY = "englify:v1"
export const STORE_EVENT = "nativly:store-updated"

export interface ExamResult {
  examId: string
  title: string
  score: number
  total: number
  percent: number
  completedAt: number
}

export interface NativlyProgress {
  version: 1
  completedModules: string[]
  dailyHabits: Record<string, string[]>
  srsCards: Record<string, SrsCard>
  examHistory: ExamResult[]
  gameHighScores: Record<string, number>
  preferences: {
    accent: SpeechAccent
    speechRate: 0.75 | 1
    activeLevel: CefrLevel | "ALL"
  }
}

function getTodayKey(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}

export function getDefaultProgress(): NativlyProgress {
  return {
    version: 1,
    completedModules: [],
    dailyHabits: {},
    srsCards: {},
    examHistory: [],
    gameHighScores: {},
    preferences: {
      accent: "en-US",
      speechRate: 1,
      activeLevel: "ALL"
    }
  }
}

export function loadProgress(): NativlyProgress {
  if (typeof window === "undefined") return getDefaultProgress()
  try {
    let raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      raw = window.localStorage.getItem(LEGACY_STORAGE_KEY)
      if (raw) {
        window.localStorage.setItem(STORAGE_KEY, raw)
      }
    }
    if (!raw) return getDefaultProgress()
    const parsed = JSON.parse(raw) as Partial<NativlyProgress>
    const base = getDefaultProgress()
    return {
      ...base,
      ...parsed,
      completedModules: Array.isArray(parsed.completedModules)
        ? parsed.completedModules
        : [],
      dailyHabits: parsed.dailyHabits ?? {},
      srsCards: parsed.srsCards ?? {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      gameHighScores: parsed.gameHighScores ?? {},
      preferences: {
        ...base.preferences,
        ...(parsed.preferences ?? {})
      }
    }
  } catch {
    return getDefaultProgress()
  }
}

export function saveProgress(next: NativlyProgress): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    window.dispatchEvent(new CustomEvent(STORE_EVENT, { detail: next }))
  } catch {
    // Ignore quota errors
  }
}

export function subscribeProgress(
  callback: (state: NativlyProgress) => void
): () => void {
  if (typeof window === "undefined") return () => {}
  const onUpdate = () => callback(loadProgress())
  window.addEventListener(STORE_EVENT, onUpdate)
  window.addEventListener("storage", onUpdate)
  return () => {
    window.removeEventListener(STORE_EVENT, onUpdate)
    window.removeEventListener("storage", onUpdate)
  }
}

export function toggleModuleCompleted(slug: string): NativlyProgress {
  const state = loadProgress()
  const exists = state.completedModules.includes(slug)
  const completedModules = exists
    ? state.completedModules.filter((s) => s !== slug)
    : [...state.completedModules, slug]
  const next = { ...state, completedModules }
  saveProgress(next)
  return next
}

export function toggleDailyHabit(habitId: string): NativlyProgress {
  const state = loadProgress()
  const today = getTodayKey()
  const current = state.dailyHabits[today] ?? []
  const exists = current.includes(habitId)
  const updated = exists
    ? current.filter((h) => h !== habitId)
    : [...current, habitId]
  const next: NativlyProgress = {
    ...state,
    dailyHabits: {
      ...state.dailyHabits,
      [today]: updated
    }
  }
  saveProgress(next)
  return next
}

export function getTodayCompletedHabits(state: NativlyProgress): string[] {
  return state.dailyHabits[getTodayKey()] ?? []
}

export function saveCardToDeck(input: {
  id: string
  front: string
  back: string
  hint?: string
  audioText?: string
  level: CefrLevel
  deck: string
}): NativlyProgress {
  const state = loadProgress()
  if (state.srsCards[input.id]) return state
  const card = createSrsCard(input)
  const next: NativlyProgress = {
    ...state,
    srsCards: {
      ...state.srsCards,
      [input.id]: card
    }
  }
  saveProgress(next)
  return next
}

export function removeCardFromDeck(cardId: string): NativlyProgress {
  const state = loadProgress()
  if (!state.srsCards[cardId]) return state
  const srsCards = { ...state.srsCards }
  delete srsCards[cardId]
  const next: NativlyProgress = { ...state, srsCards }
  saveProgress(next)
  return next
}

export function restoreSrsCard(card: SrsCard): NativlyProgress {
  const state = loadProgress()
  const next: NativlyProgress = {
    ...state,
    srsCards: {
      ...state.srsCards,
      [card.id]: card
    }
  }
  saveProgress(next)
  return next
}

export function gradeSrsCard(cardId: string, grade: SrsGrade): NativlyProgress {
  const state = loadProgress()
  const card = state.srsCards[cardId]
  if (!card) return state
  const next: NativlyProgress = {
    ...state,
    srsCards: {
      ...state.srsCards,
      [cardId]: reviewSrsCard(card, grade)
    }
  }
  saveProgress(next)
  return next
}

export function recordExamResult(
  result: Omit<ExamResult, "completedAt">
): NativlyProgress {
  const state = loadProgress()
  const next: NativlyProgress = {
    ...state,
    examHistory: [
      { ...result, completedAt: Date.now() },
      ...state.examHistory
    ].slice(0, 50)
  }
  saveProgress(next)
  return next
}

export function recordGameHighScore(
  gameId: string,
  score: number
): NativlyProgress {
  const state = loadProgress()
  const best = state.gameHighScores[gameId] ?? 0
  if (score <= best) return state
  const next: NativlyProgress = {
    ...state,
    gameHighScores: {
      ...state.gameHighScores,
      [gameId]: score
    }
  }
  saveProgress(next)
  return next
}

export function updatePreferences(
  patch: Partial<NativlyProgress["preferences"]>
): NativlyProgress {
  const state = loadProgress()
  const next: NativlyProgress = {
    ...state,
    preferences: {
      ...state.preferences,
      ...patch
    }
  }
  saveProgress(next)
  return next
}

export function exportProgressJson(): string {
  return JSON.stringify(loadProgress(), null, 2)
}

export function importProgressJson(raw: string): {
  ok: boolean
  error?: string
} {
  try {
    const parsed = JSON.parse(raw) as Partial<NativlyProgress>
    if (parsed.version !== 1 || typeof parsed !== "object") {
      return {
        ok: false,
        error: "Formato de respaldo no válido (esperado Nativly v1)."
      }
    }
    const merged: NativlyProgress = {
      ...getDefaultProgress(),
      ...parsed,
      preferences: {
        ...getDefaultProgress().preferences,
        ...(parsed.preferences ?? {})
      }
    }
    saveProgress(merged)
    return { ok: true }
  } catch {
    return { ok: false, error: "El archivo JSON no se pudo leer." }
  }
}
