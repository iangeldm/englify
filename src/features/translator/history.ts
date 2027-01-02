import type { TranslateDirection } from "@/features/translator/types"

export interface RecentTranslation {
  source: string
  target: string
  direction: TranslateDirection
}

const STORAGE_KEY = "nativly:translations"
const LEGACY_STORAGE_KEY = "englify:translations"
const MAX_RECENT = 8

export function loadRecent(): RecentTranslation[] {
  try {
    let raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      raw = window.localStorage.getItem(LEGACY_STORAGE_KEY)
      if (raw) {
        window.localStorage.setItem(STORAGE_KEY, raw)
      }
    }
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? (parsed as RecentTranslation[]) : []
  } catch {
    return []
  }
}

function store(list: RecentTranslation[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    // Sin espacio o en modo privado: el historial es opcional.
  }
}

export function addRecent(item: RecentTranslation): RecentTranslation[] {
  const rest = loadRecent().filter(
    (r) =>
      r.direction !== item.direction ||
      r.source.toLowerCase() !== item.source.toLowerCase()
  )
  const next = [item, ...rest].slice(0, MAX_RECENT)
  store(next)
  return next
}

export function clearRecent(): RecentTranslation[] {
  store([])
  return []
}
