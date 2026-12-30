import type {
  TranslateDirection,
  TranslationResult
} from "@/features/translator/types"
import { PHRASES } from "@/features/phrases/data"
import {
  EVERYDAY_EXPRESSIONS,
  NATIVE_PHRASES
} from "@/features/translator/data"
import type { UnifiedDictEntry } from "@/libs/cefr"
import { getSenses, getTermForms } from "@/libs/dictionary-search"
import { normalizeText } from "@/libs/text"

const same = (value: string, q: string) => normalizeText(value) === q
const some = (values: string[] | undefined, q: string) =>
  values?.some((value) => same(value, q)) ?? false

function matchExpression(
  q: string,
  dir: TranslateDirection
): TranslationResult | null {
  if (dir === "es-en") {
    // La frase exacta gana a un alias parecido de otra entrada.
    const hit =
      EVERYDAY_EXPRESSIONS.find((e) => same(e.es, q)) ??
      EVERYDAY_EXPRESSIONS.find((e) => some(e.esAliases, q))
    if (hit) return { text: hit.en, alternatives: hit.alternatives ?? [] }
  } else {
    const hit =
      EVERYDAY_EXPRESSIONS.find((e) => same(e.en, q)) ??
      EVERYDAY_EXPRESSIONS.find(
        (e) => some(e.enAliases, q) || some(e.alternatives, q)
      )
    if (hit) return { text: hit.es, alternatives: [] }
  }

  const pair = NATIVE_PHRASES.find((p) =>
    dir === "es-en" ? same(p.es, q) : same(p.native, q) || same(p.casual, q)
  )
  if (pair) {
    return dir === "es-en"
      ? { text: pair.native, alternatives: [pair.casual] }
      : { text: pair.es, alternatives: [] }
  }

  const phrase = PHRASES.find((p) => same(dir === "es-en" ? p.es : p.en, q))
  if (phrase) {
    return { text: dir === "es-en" ? phrase.en : phrase.es, alternatives: [] }
  }
  return null
}

function matchDictionary(
  q: string,
  dir: TranslateDirection,
  entries: UnifiedDictEntry[],
  allowSecondary: boolean
): TranslationResult | null {
  // «to vs. for» explica una duda: no sirve como traducción.
  const usable = entries.filter((e) => !e.term.includes(" vs. "))

  if (dir === "en-es") {
    const word = q.replace(/^to /, "")
    const senses = usable
      .filter((e) => same(getTermForms(e)[0] ?? "", word))
      .flatMap(getSenses)
    return toResult(senses)
  }

  const word = q.replace(/^(el|la|los|las|un|una) /, "")
  const matches = (sense: string | undefined) =>
    sense !== undefined && (same(sense, q) || same(sense, word))
  const byLevel = [...usable].sort((x, y) => x.level.localeCompare(y.level))
  const main = byLevel.filter((e) => matches(getSenses(e)[0]))
  // Un significado secundario, por sí solo, no da una traducción fiable.
  if (main.length === 0 && !allowSecondary) return null
  const secondary = byLevel.filter((e) => getSenses(e).slice(1).some(matches))
  return toResult([...main, ...secondary].map((e) => getTermForms(e)[0] ?? ""))
}

function toResult(values: string[]): TranslationResult | null {
  const unique = [...new Set(values.filter(Boolean))]
  if (unique.length === 0) return null
  return { text: unique[0], alternatives: unique.slice(1, 4) }
}

/**
 * Respuesta curada, sin salir del navegador. `allowSecondary` acepta también
 * significados secundarios: es el respaldo cuando no hay conexión.
 */
export function findLocalMatch(
  text: string,
  dir: TranslateDirection,
  entries: UnifiedDictEntry[],
  allowSecondary = false
): TranslationResult | null {
  const q = normalizeText(text)
  if (!q) return null
  return (
    matchExpression(q, dir) ?? matchDictionary(q, dir, entries, allowSecondary)
  )
}

/** Entradas del diccionario que aparecen, como palabra completa, en el texto. */
export function findMentionedEntries(
  english: string,
  spanish: string,
  entries: UnifiedDictEntry[],
  max = 6
): UnifiedDictEntry[] {
  const en = ` ${normalizeText(english)} `
  const es = ` ${normalizeText(spanish)} `
  const mentions = (haystack: string, value: string, min: number) => {
    const needle = normalizeText(value)
    return needle.length >= min && haystack.includes(` ${needle} `)
  }
  const seen = new Set<string>()
  return entries
    .filter((entry) => {
      const forms = getTermForms(entry)
      const key = normalizeText(forms[0] ?? "")
      if (seen.has(key)) return false
      const found =
        forms.some((form) => mentions(en, form, 3)) ||
        (en.trim() === "" &&
          getSenses(entry).some((sense) => mentions(es, sense, 4)))
      if (found) seen.add(key)
      return found
    })
    .sort(
      (a, b) =>
        (getTermForms(b)[0]?.length ?? 0) - (getTermForms(a)[0]?.length ?? 0)
    )
    .slice(0, max)
}
