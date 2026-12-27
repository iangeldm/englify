import type { CefrLevel } from "@/libs/cefr"

export type SrsGrade = "again" | "hard" | "good" | "easy"

export interface SrsCard {
  id: string
  front: string
  back: string
  hint?: string
  audioText?: string
  level: CefrLevel
  deck: string
  easeFactor: number
  intervalDays: number
  repetitions: number
  lapses: number
  nextReviewAt: number
  createdAt: number
}

const DAY_MS = 24 * 60 * 60 * 1000

const GRADE_QUALITY: Record<SrsGrade, number> = {
  again: 1,
  hard: 3,
  good: 4,
  easy: 5
}

export function createSrsCard(input: {
  id: string
  front: string
  back: string
  hint?: string
  audioText?: string
  level: CefrLevel
  deck: string
}): SrsCard {
  const now = Date.now()
  return {
    ...input,
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    lapses: 0,
    nextReviewAt: now,
    createdAt: now
  }
}

export function reviewSrsCard(
  card: SrsCard,
  grade: SrsGrade,
  now = Date.now()
): SrsCard {
  const q = GRADE_QUALITY[grade]
  let easeFactor = card.easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  if (easeFactor < 1.3) easeFactor = 1.3

  if (grade === "again") {
    return {
      ...card,
      easeFactor,
      intervalDays: 0,
      repetitions: 0,
      lapses: card.lapses + 1,
      nextReviewAt: now + 10 * 60 * 1000
    }
  }

  let repetitions = card.repetitions + 1
  let intervalDays: number

  if (repetitions === 1) {
    intervalDays = grade === "easy" ? 4 : 1
  } else if (repetitions === 2) {
    intervalDays = grade === "easy" ? 8 : grade === "hard" ? 3 : 6
  } else {
    const multiplier =
      grade === "hard" ? 1.2 : grade === "easy" ? easeFactor * 1.3 : easeFactor
    intervalDays = Math.max(1, Math.round(card.intervalDays * multiplier))
  }

  if (grade === "hard" && card.repetitions === 0) {
    repetitions = 1
  }

  return {
    ...card,
    easeFactor: Number(easeFactor.toFixed(2)),
    intervalDays,
    repetitions,
    nextReviewAt: now + intervalDays * DAY_MS
  }
}

export function isCardDue(card: SrsCard, now = Date.now()): boolean {
  return card.nextReviewAt <= now
}

export function formatNextInterval(card: SrsCard, grade: SrsGrade): string {
  const next = reviewSrsCard(card, grade)
  if (grade === "again") return "10 min"
  if (next.intervalDays === 1) return "1 día"
  if (next.intervalDays < 30) return `${next.intervalDays} días`
  const months = Math.round(next.intervalDays / 30)
  return months === 1 ? "1 mes" : `${months} meses`
}
