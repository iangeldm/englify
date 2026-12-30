import type { UnifiedDictEntry } from "@/libs/cefr"
import { normalizeText } from "@/libs/text"

/** Formas en inglés de una entrada: «go · went · gone» → las tres. */
export function getTermForms(entry: UnifiedDictEntry): string[] {
  return entry.term
    .split("(")[0]
    .split(/\s*[·/]\s*/)
    .map((form) => form.trim())
    .filter(Boolean)
}

/** Significados en español, sin las aclaraciones entre paréntesis. */
export function getSenses(entry: UnifiedDictEntry): string[] {
  return entry.es
    .replace(/\([^)]*\)/g, "")
    .split(/\s*\/\s*/)
    .map((sense) => sense.trim())
    .filter(Boolean)
}

function rankEntry(entry: UnifiedDictEntry, q: string): number {
  const forms = getTermForms(entry).map(normalizeText)
  const senses = getSenses(entry).map(normalizeText)
  if (forms.includes(q)) return 0
  if (senses.includes(q)) return 1
  if (entry.particle && normalizeText(entry.particle) === q) return 2
  const term = normalizeText(entry.term)
  if (` ${term}`.includes(` ${q}`)) return 2
  const es = normalizeText(entry.es)
  if (` ${es}`.includes(` ${q}`)) return 3
  if (q.length < 3) return -1
  if (term.includes(q) || es.includes(q)) return 4
  if (
    q.length >= 4 &&
    normalizeText(`${entry.detail} ${entry.exampleEn}`).includes(q)
  ) {
    return 5
  }
  return -1
}

/** Busca sin tildes ni mayúsculas y pone primero la coincidencia exacta. */
export function searchDictionary(
  entries: UnifiedDictEntry[],
  query: string
): UnifiedDictEntry[] {
  const q = normalizeText(query)
  if (!q) return entries
  return entries
    .map((entry) => ({ entry, rank: rankEntry(entry, q) }))
    .filter((hit) => hit.rank >= 0)
    .sort((a, b) => a.rank - b.rank)
    .map((hit) => hit.entry)
}
