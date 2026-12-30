import type {
  TranslateDirection,
  TranslationResult
} from "@/features/translator/types"
import { normalizeText } from "@/libs/text"

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim()
}

function isReasonableTranslation(source: string, candidate: string): boolean {
  const cleanOut = candidate.trim()
  if (!cleanOut) return false
  if (
    /MYMEMORY WARNING|QUERY LENGTH LIMIT|PLEASE SELECT TWO DISTINCT/i.test(
      cleanOut
    )
  ) {
    return false
  }
  const srcWords = source.trim().split(/\s+/).filter(Boolean).length
  const outWords = cleanOut.split(/\s+/).filter(Boolean).length
  const maxAllowedWords = Math.max(srcWords * 3 + 3, 9)
  return outWords <= maxAllowedWords
}

async function translateWithGoogle(
  text: string,
  dir: TranslateDirection,
  signal: AbortSignal
): Promise<TranslationResult> {
  const sl = dir === "es-en" ? "es" : "en"
  const tl = dir === "es-en" ? "en" : "es"
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&dt=at&q=${encodeURIComponent(
    text
  )}`

  const res = await fetch(url, {
    signal,
    referrerPolicy: "no-referrer"
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)

  const data = (await res.json()) as unknown[]
  const segments = Array.isArray(data[0]) ? data[0] : []
  const translated = decodeHtmlEntities(
    segments
      .map((seg) =>
        Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""
      )
      .join("")
  )

  if (!translated || !isReasonableTranslation(text, translated)) {
    throw new Error("Empty or noisy Google translation")
  }

  const alts: string[] = []
  const seen = new Set<string>([normalizeText(translated)])
  const rawAlts = Array.isArray(data[5]) ? data[5] : []
  for (const block of rawAlts) {
    if (!Array.isArray(block) || !Array.isArray(block[2])) continue
    for (const option of block[2]) {
      if (!Array.isArray(option) || typeof option[0] !== "string") continue
      const candidate = decodeHtmlEntities(option[0])
      const key = normalizeText(candidate)
      if (
        candidate &&
        key &&
        !seen.has(key) &&
        isReasonableTranslation(text, candidate)
      ) {
        seen.add(key)
        alts.push(candidate)
        if (alts.length >= 3) break
      }
    }
    if (alts.length >= 3) break
  }

  return { text: translated, alternatives: alts }
}

async function translateWithMyMemoryFallback(
  text: string,
  dir: TranslateDirection,
  signal: AbortSignal
): Promise<TranslationResult> {
  const langpair = dir === "es-en" ? "es|en" : "en|es"
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
    text
  )}&langpair=${langpair}&mt=1`
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)

  const data = (await res.json()) as {
    responseStatus?: number | string
    responseData?: { translatedText?: string }
    matches?: Array<{
      translation?: string
      quality?: number | string
      match?: number
      "created-by"?: string
    }>
  }

  const apiStatus = Number(data.responseStatus ?? 200)
  const matches = Array.isArray(data.matches) ? data.matches : []

  // Priorizar traducción neuronal MT limpia sobre entradas comunitarias sin verificar.
  const mtMatch = matches.find(
    (m) =>
      m["created-by"] === "MT!" &&
      typeof m.translation === "string" &&
      isReasonableTranslation(text, decodeHtmlEntities(m.translation))
  )

  const highQualityMatch = matches
    .filter(
      (m) =>
        typeof m.translation === "string" &&
        Number(m.quality ?? 0) >= 70 &&
        Number(m.match ?? 0) >= 0.85 &&
        isReasonableTranslation(text, decodeHtmlEntities(m.translation))
    )
    .sort((a, b) => Number(b.match ?? 0) - Number(a.match ?? 0))[0]

  const primaryRaw =
    mtMatch?.translation ??
    highQualityMatch?.translation ??
    data.responseData?.translatedText ??
    ""
  const out = decodeHtmlEntities(primaryRaw)

  if (apiStatus !== 200 || !isReasonableTranslation(text, out)) {
    throw new Error(
      "El servicio de traducción alcanzó su límite temporal. Intenta de nuevo en unos momentos."
    )
  }

  return { text: out, alternatives: [] }
}

/** Traduce en línea: primer motor y, si falla, el de respaldo. */
export async function translateOnline(
  text: string,
  dir: TranslateDirection,
  signal: AbortSignal
): Promise<TranslationResult> {
  try {
    return await translateWithGoogle(text, dir, signal)
  } catch (err) {
    if ((err as Error).name === "AbortError") throw err
    return translateWithMyMemoryFallback(text, dir, signal)
  }
}
