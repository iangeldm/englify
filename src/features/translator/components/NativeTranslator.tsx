import {
  AlertCircle,
  ArrowLeftRight,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  Languages,
  Loader2,
  RotateCw,
  Sparkles,
  Volume2,
  X
} from "lucide-preact"
import { useEffect, useMemo, useRef, useState } from "preact/hooks"
import {
  CEFR_COLOR_VAR,
  DICT_CATEGORY_LABELS,
  type UnifiedDictEntry
} from "@/libs/cefr"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import { loadProgress, saveCardToDeck, subscribeProgress } from "@/libs/storage"

interface Props {
  entries: UnifiedDictEntry[]
}

interface NativePhrasePair {
  id: string
  category: "trabajo" | "diario" | "viajes" | "reacciones"
  es: string
  literal: string
  native: string
  casual: string
  note: string
}

interface EverydayExpression {
  es: string
  en: string
  alternatives?: string[]
  esAliases?: string[]
  enAliases?: string[]
}

const MAX_CHARS = 480

/** Expresiones cotidianas verificadas para evitar traducciones literales o ruidosas. */
const EVERYDAY_EXPRESSIONS: EverydayExpression[] = [
  {
    es: "Te extraño",
    en: "I miss you",
    alternatives: ["I really miss you", "I've been missing you"],
    esAliases: ["te extrano", "te echo de menos", "te extraño mucho"]
  },
  {
    es: "Te extraño mucho",
    en: "I miss you so much",
    alternatives: ["I really miss you", "I miss you a lot"],
    esAliases: ["te extrano mucho", "te echo mucho de menos"]
  },
  {
    es: "Te quiero",
    en: "I love you",
    alternatives: ["I care about you a lot"],
    esAliases: ["te quiero mucho"]
  },
  {
    es: "Te amo",
    en: "I love you",
    alternatives: ["I love you so much"]
  },
  {
    es: "Mucho gusto",
    en: "Nice to meet you",
    alternatives: ["Pleased to meet you", "Good to meet you"],
    esAliases: ["encantado de conocerte", "un gusto"]
  },
  {
    es: "¿Cómo estás?",
    en: "How are you doing?",
    alternatives: ["How are you?", "How's it going?"],
    esAliases: ["como estas", "que tal", "como te va"]
  },
  {
    es: "Estoy bien, gracias",
    en: "I'm doing well, thanks",
    alternatives: ["I'm good, thanks", "I'm fine, thank you"]
  },
  {
    es: "No pasa nada",
    en: "No worries",
    alternatives: ["It's all good", "Don't worry about it"],
    esAliases: ["no hay problema", "tranquilo"]
  },
  {
    es: "No importa",
    en: "Never mind",
    alternatives: ["It doesn't matter", "No big deal"],
    esAliases: ["da igual", "me da igual"]
  },
  {
    es: "Tengo hambre",
    en: "I'm hungry",
    alternatives: ["I'm starving"],
    esAliases: ["tengo mucha hambre"]
  },
  {
    es: "Tengo sed",
    en: "I'm thirsty"
  },
  {
    es: "Tengo sueño",
    en: "I'm sleepy",
    alternatives: ["I'm tired", "I need some sleep"],
    esAliases: ["tengo sueno"]
  },
  {
    es: "Tengo frío",
    en: "I'm cold",
    alternatives: ["I'm freezing"],
    esAliases: ["tengo frio"]
  },
  {
    es: "Tengo calor",
    en: "I'm hot",
    alternatives: ["I'm warm"]
  },
  {
    es: "Tengo prisa",
    en: "I'm in a hurry",
    alternatives: ["I'm in a rush"]
  },
  {
    es: "Tengo miedo",
    en: "I'm scared",
    alternatives: ["I'm afraid"]
  },
  {
    es: "Tengo razón",
    en: "I'm right"
  },
  {
    es: "Tienes razón",
    en: "You're right",
    alternatives: ["Fair point", "You have a point"]
  },
  {
    es: "Estoy cansado",
    en: "I'm tired",
    alternatives: ["I'm exhausted", "I'm beat"],
    esAliases: ["estoy cansada", "estoy agotado", "estoy agotada"]
  },
  {
    es: "Estoy ocupado",
    en: "I'm busy",
    alternatives: ["I'm tied up right now"],
    esAliases: ["estoy ocupada"]
  },
  {
    es: "Estoy en camino",
    en: "I'm on my way",
    alternatives: ["I'm heading over now"],
    esAliases: ["ya voy en camino", "voy en camino"]
  },
  {
    es: "Avísame cuando llegues",
    en: "Let me know when you get there",
    alternatives: ["Text me when you make it home"],
    esAliases: ["avisame cuando llegues"]
  },
  {
    es: "Cuídate mucho",
    en: "Take good care of yourself",
    alternatives: ["Take care", "Stay safe"],
    esAliases: ["cuidate", "cuidate mucho"]
  },
  {
    es: "Nos vemos luego",
    en: "See you later",
    alternatives: ["Catch you later", "See you soon"],
    esAliases: ["hasta luego", "nos vemos pronto"]
  },
  {
    es: "Hasta mañana",
    en: "See you tomorrow",
    esAliases: ["hasta manana", "nos vemos manana"]
  },
  {
    es: "Que descanses",
    en: "Get some rest",
    alternatives: ["Sleep well", "Have a good night"]
  },
  {
    es: "Buen provecho",
    en: "Enjoy your meal",
    alternatives: ["Enjoy your food"]
  },
  {
    es: "Lo siento mucho",
    en: "I'm really sorry",
    alternatives: ["I'm so sorry", "My apologies"],
    esAliases: ["lo siento", "perdon"]
  },
  {
    es: "Disculpa la molestia",
    en: "Sorry to bother you",
    alternatives: ["Sorry for the trouble"]
  },
  {
    es: "¿Me puedes ayudar?",
    en: "Could you help me?",
    alternatives: ["Can you give me a hand?"],
    esAliases: ["puedes ayudarme"]
  },
  {
    es: "No entiendo",
    en: "I don't understand",
    alternatives: ["I don't get it"],
    esAliases: ["no lo entiendo"]
  },
  {
    es: "¿Puedes repetir eso, por favor?",
    en: "Could you say that again, please?",
    alternatives: ["Could you repeat that, please?"],
    esAliases: ["puedes repetir eso", "puedes repetir"]
  },
  {
    es: "Más despacio, por favor",
    en: "A bit slower, please",
    alternatives: ["Could you speak more slowly, please?"]
  },
  {
    es: "¿Cuánto cuesta esto?",
    en: "How much is this?",
    alternatives: ["How much does this cost?"],
    esAliases: ["cuanto cuesta", "cuanto vale"]
  },
  {
    es: "La cuenta, por favor",
    en: "Could we get the check, please?",
    alternatives: ["The bill, please"]
  },
  {
    es: "¿Dónde está el baño?",
    en: "Where's the restroom?",
    alternatives: ["Where is the bathroom?"]
  },
  {
    es: "Me encanta",
    en: "I love it",
    alternatives: ["I'm really into it"]
  },
  {
    es: "Qué lástima",
    en: "What a shame",
    alternatives: ["That's too bad", "That's a pity"]
  },
  {
    es: "No tengo ni idea",
    en: "I have no idea",
    alternatives: ["Beats me", "I'm not sure at all"],
    esAliases: ["no tengo idea", "ni idea"]
  },
  {
    es: "Vale la pena",
    en: "It's worth it",
    alternatives: ["It's totally worth it"]
  },
  {
    es: "Con mucho gusto",
    en: "My pleasure",
    alternatives: ["Happy to help", "You're very welcome"],
    esAliases: ["con gusto"]
  },
  {
    es: "De nada",
    en: "You're welcome",
    alternatives: ["No problem", "Anytime"]
  },
  {
    es: "Por supuesto",
    en: "Of course",
    alternatives: ["Absolutely", "Sure thing"]
  },
  {
    es: "¡Buena suerte!",
    en: "Good luck!",
    alternatives: ["Best of luck!", "Fingers crossed!"]
  },
  {
    es: "¡Felicidades!",
    en: "Congratulations!",
    alternatives: ["Congrats!"],
    esAliases: ["felicitaciones"]
  },
  {
    es: "¡Buen viaje!",
    en: "Have a safe trip!",
    alternatives: ["Safe travels!"]
  },
  {
    es: "Qué buena idea",
    en: "What a great idea",
    alternatives: ["That's a great idea", "Sounds like a plan"]
  },
  {
    es: "Tiene sentido",
    en: "That makes sense",
    alternatives: ["Makes total sense"],
    esAliases: ["tiene mucho sentido"]
  }
]

const NATIVE_PHRASES: NativePhrasePair[] = [
  {
    id: "np-1",
    category: "trabajo",
    es: "Solo quería ponerme al día contigo antes de la reunión.",
    literal:
      "I only wanted to put myself to the day with you before the meeting.",
    native: "I just wanted to catch up with you before the meeting.",
    casual: "Just wanted to touch base real quick before the call.",
    note: "'Catch up' y 'touch base' reemplazan el literal 'put up to date'."
  },
  {
    id: "np-2",
    category: "trabajo",
    es: "¿Te importaría enviarme el enlace cuando tengas un minuto?",
    literal: "Would you care to send me the link when you have a minute?",
    native: "Would you mind sending me the link when you get a chance?",
    casual: "Could you drop me the link whenever you get a sec?",
    note: "Después de 'Would you mind' siempre va verbo en -ing."
  },
  {
    id: "np-3",
    category: "trabajo",
    es: "Asegurémonos de estar alineados con el alcance.",
    literal: "Let's make sure we are aligned with the reach.",
    native: "Let's make sure we're on the same page about the scope.",
    casual: "Let's sync up so we're all on the same page.",
    note: "'On the same page' es la frase estándar para estar alineados."
  },
  {
    id: "np-4",
    category: "diario",
    es: "Por fin entendí cómo funciona esto.",
    literal: "Finally I understood how this works.",
    native: "I finally figured out how this works.",
    casual: "I finally got the hang of it!",
    note: "'Figure out' = descifrar/resolver; 'get the hang of' = agarrarle el truco."
  },
  {
    id: "np-5",
    category: "diario",
    es: "Llevo dos horas intentando arreglar este error.",
    literal: "I carry two hours trying to fix this error.",
    native: "I've been trying to fix this bug for two hours.",
    casual: "I've been stuck on this bug for like two hours.",
    note: "Para 'llevar + tiempo haciendo algo' usa Present Perfect Continuous."
  },
  {
    id: "np-6",
    category: "diario",
    es: "Voy a dejarlo por hoy, estoy agotado.",
    literal: "I'm going to leave it for today, I'm exhausted.",
    native: "I'm going to call it a day—I'm exhausted.",
    casual: "I'm gonna call it a night, I'm beat.",
    note: "'Call it a day' = dar por terminada la jornada."
  },
  {
    id: "np-7",
    category: "viajes",
    es: "¿Me puedes dar un café para llevar, por favor?",
    literal: "Can you give me a coffee to take, please?",
    native: "Could I get a coffee to go, please?",
    casual: "Can I grab a coffee to go?",
    note: "En cafés/restaurantes, 'Could I get...' o 'Can I grab...' suenan 100% nativos."
  },
  {
    id: "np-8",
    category: "viajes",
    es: "Disculpa, ¿cómo llego a la estación central desde aquí?",
    literal: "Excuse me, how do I arrive to the central station from here?",
    native:
      "Excuse me, what's the best way to get to Central Station from here?",
    casual: "Hey, do you know how to get to Central Station from here?",
    note: "Los nativos usan 'get to' en lugar de 'arrive to' para llegar a un lugar."
  },
  {
    id: "np-9",
    category: "reacciones",
    es: "No te preocupes, nos pasa a todos.",
    literal: "Don't worry yourself, it happens to all of us.",
    native: "No worries, it happens to everyone.",
    casual: "All good! Happens to the best of us.",
    note: "'Happens to the best of us' quita tensión al instante."
  },
  {
    id: "np-10",
    category: "reacciones",
    es: "Tiene sentido, hagámoslo a tu manera.",
    literal: "It has sense, let's do it to your way.",
    native: "That makes sense, let's do it your way.",
    casual: "Fair enough, let's roll with your idea.",
    note: "Nunca digas 'it has sense' — siempre es 'it makes sense'."
  },
  {
    id: "np-11",
    category: "diario",
    es: "Te extraño muchísimo, tenemos que ponernos al día pronto.",
    literal: "I strange you very much, we have to put us up to date soon.",
    native: "I miss you so much—we need to catch up soon.",
    casual: "Miss you tons! Let's catch up real soon.",
    note: "'Extrañar' a alguien siempre es 'miss', nunca 'strange'."
  },
  {
    id: "np-12",
    category: "trabajo",
    es: "Déjame revisarlo y te confirmo antes de las cinco.",
    literal: "Let me revise it and I confirm you before five.",
    native: "Let me look into it and I'll get back to you before five.",
    casual: "Let me check on that and I'll circle back before five.",
    note: "'Get back to you' es la frase real para 'te respondo luego'."
  }
]

const CATEGORY_TABS = [
  { key: "all", label: "Todos los casos" },
  { key: "trabajo", label: "Trabajo y reuniones" },
  { key: "diario", label: "Día a día" },
  { key: "viajes", label: "Viajes y cafés" },
  { key: "reacciones", label: "Reacciones" }
] as const

function normalizeQuery(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿¡?!.,;:"'()—–-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
}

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
  dir: "es-en" | "en-es",
  signal: AbortSignal
): Promise<{ text: string; alternatives: string[] }> {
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
  const seen = new Set<string>([normalizeQuery(translated)])
  const rawAlts = Array.isArray(data[5]) ? data[5] : []
  for (const block of rawAlts) {
    if (!Array.isArray(block) || !Array.isArray(block[2])) continue
    for (const option of block[2]) {
      if (!Array.isArray(option) || typeof option[0] !== "string") continue
      const candidate = decodeHtmlEntities(option[0])
      const key = normalizeQuery(candidate)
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
  dir: "es-en" | "en-es",
  signal: AbortSignal
): Promise<{ text: string; alternatives: string[] }> {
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

export default function NativeTranslator({ entries }: Props) {
  const [direction, setDirection] = useState<"es-en" | "en-es">("es-en")
  // Arranca con una frase curada local para no disparar peticiones externas al abrir la página.
  const [sourceText, setSourceText] = useState(NATIVE_PHRASES[3].es)
  const [translatedText, setTranslatedText] = useState(NATIVE_PHRASES[3].native)
  const [alternatives, setAlternatives] = useState<string[]>([
    NATIVE_PHRASES[3].casual
  ])
  const [status, setStatus] = useState<
    "idle" | "loading" | "online" | "local" | "error"
  >("local")
  const [errorDetail, setErrorDetail] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [savedCurrent, setSavedCurrent] = useState(false)
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const [viewTab, setViewTab] = useState<"translator" | "phrases">("translator")
  const [phraseCat, setPhraseCat] = useState<string>("all")

  const abortRef = useRef<AbortController | null>(null)
  const didMountRef = useRef(false)

  useEffect(() => {
    setAccent(loadProgress().preferences.accent)
    const unsub = subscribeProgress((p) => setAccent(p.preferences.accent))
    return () => {
      unsub()
      abortRef.current?.abort()
    }
  }, [])

  const matchedEntries = useMemo(() => {
    const combined = `${sourceText} ${translatedText}`.toLowerCase()
    if (!combined.trim()) return []

    const hits: UnifiedDictEntry[] = []
    const seen = new Set<string>()

    for (const entry of entries) {
      const cleanTerm = entry.term
        .split("(")[0]
        .split("·")[0]
        .trim()
        .toLowerCase()
      if (cleanTerm.length < 3) continue
      const esCore = entry.es.split("/")[0].split("(")[0].trim().toLowerCase()

      const termMatch = cleanTerm.includes(" ")
        ? combined.includes(cleanTerm)
        : new RegExp(
            `\\b${cleanTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
            "i"
          ).test(combined)

      const esMatch = esCore.length >= 4 && combined.includes(esCore)

      if ((termMatch || esMatch) && !seen.has(entry.id)) {
        seen.add(entry.id)
        hits.push(entry)
        if (hits.length >= 6) break
      }
    }
    return hits
  }, [entries, sourceText, translatedText])

  const findLocalMatch = (
    text: string,
    dir: "es-en" | "en-es"
  ): { text: string; alternatives: string[] } | null => {
    const q = normalizeQuery(text)
    if (!q) return null

    const exprHit = EVERYDAY_EXPRESSIONS.find((item) => {
      if (dir === "es-en") {
        return (
          normalizeQuery(item.es) === q ||
          (item.esAliases?.some((a) => normalizeQuery(a) === q) ?? false)
        )
      }
      return (
        normalizeQuery(item.en) === q ||
        (item.enAliases?.some((a) => normalizeQuery(a) === q) ?? false) ||
        (item.alternatives?.some((a) => normalizeQuery(a) === q) ?? false)
      )
    })
    if (exprHit) {
      return dir === "es-en"
        ? { text: exprHit.en, alternatives: exprHit.alternatives ?? [] }
        : { text: exprHit.es, alternatives: [] }
    }

    const phraseHit = NATIVE_PHRASES.find(
      (p) =>
        normalizeQuery(p.es) === q ||
        normalizeQuery(p.native) === q ||
        normalizeQuery(p.casual) === q
    )
    if (phraseHit) {
      return dir === "es-en"
        ? { text: phraseHit.native, alternatives: [phraseHit.casual] }
        : { text: phraseHit.es, alternatives: [] }
    }

    const dictHit = entries.find((e) => {
      const cleanTerm = normalizeQuery(e.term.split("(")[0].split("·")[0])
      const cleanEs = normalizeQuery(e.es.split("/")[0].split("(")[0])
      return (
        (dir === "en-es" && cleanTerm === q) ||
        (dir === "es-en" && cleanEs === q)
      )
    })
    if (dictHit) {
      return dir === "es-en"
        ? { text: dictHit.term, alternatives: [] }
        : { text: dictHit.es, alternatives: [] }
    }

    return null
  }

  const runTranslate = async (text: string, dir: "es-en" | "en-es") => {
    const clean = text.trim().slice(0, MAX_CHARS)
    if (!clean) {
      setTranslatedText("")
      setAlternatives([])
      setErrorDetail(null)
      setStatus("idle")
      return
    }

    setSavedCurrent(false)
    setErrorDetail(null)

    const localHit = findLocalMatch(clean, dir)
    if (localHit) {
      setTranslatedText(localHit.text)
      setAlternatives(localHit.alternatives)
      setStatus("local")
      return
    }

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    setStatus("loading")

    try {
      let result: { text: string; alternatives: string[] }
      try {
        result = await translateWithGoogle(clean, dir, controller.signal)
      } catch (googleErr) {
        if ((googleErr as Error).name === "AbortError") throw googleErr
        result = await translateWithMyMemoryFallback(
          clean,
          dir,
          controller.signal
        )
      }

      setTranslatedText(result.text)
      setAlternatives(result.alternatives)
      setStatus("online")
    } catch (err) {
      if ((err as Error).name === "AbortError") return
      setTranslatedText("")
      setAlternatives([])
      setStatus("error")
      setErrorDetail(
        err instanceof Error && err.message.includes("límite")
          ? err.message
          : "No se pudo conectar al motor de traducción. Revisa tu conexión o explora las coincidencias locales."
      )
    }
  }

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true
      return
    }
    const timer = window.setTimeout(() => {
      void runTranslate(sourceText, direction)
    }, 380)
    return () => window.clearTimeout(timer)
  }, [sourceText, direction])

  const swapLanguages = () => {
    const nextDir = direction === "es-en" ? "en-es" : "es-en"
    const hasValidTarget =
      translatedText.trim().length > 0 && status !== "error"
    const nextSource = hasValidTarget ? translatedText : sourceText
    setDirection(nextDir)
    setTranslatedText("")
    setAlternatives([])
    setErrorDetail(null)
    setSourceText(nextSource)
  }

  const hasValidOutput =
    translatedText.trim().length > 0 &&
    (status === "online" || status === "local")
  const englishOutput = direction === "es-en" ? translatedText : sourceText

  const copyTranslation = async () => {
    if (!hasValidOutput) return
    try {
      await navigator.clipboard.writeText(translatedText)
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch {
      // ignore clipboard errors
    }
  }

  const saveTranslationToSrs = () => {
    const cleanSource = sourceText.trim()
    const cleanTarget = translatedText.trim()
    if (!cleanSource || !cleanTarget || !hasValidOutput) return
    const front = direction === "es-en" ? cleanSource : cleanTarget
    const back = direction === "es-en" ? cleanTarget : cleanSource
    const stableId = `tr-${front
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 48)}`
    saveCardToDeck({
      id: stableId,
      front,
      back,
      audioText: back,
      level: "B1",
      deck: "Traductor"
    })
    setSavedCurrent(true)
  }

  const visiblePhrases = useMemo(
    () =>
      phraseCat === "all"
        ? NATIVE_PHRASES
        : NATIVE_PHRASES.filter((p) => p.category === phraseCat),
    [phraseCat]
  )

  return (
    <div class="mx-auto max-w-[58rem] space-y-8">
      <header class="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 class="font-display text-[1.85rem] leading-tight font-semibold tracking-[-0.03em] text-strong sm:text-[2.15rem]">
            Traductor EN ↔ ES
          </h1>
          <p class="mt-1.5 text-sm text-muted">
            Traduce frases con precisión natural, escucha en inglés real (
            {accent === "en-US" ? "US" : "UK"}) y detecta modismos de tu
            diccionario.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Vistas del traductor"
          class="flex shrink-0 items-center gap-1.5"
        >
          <button
            type="button"
            role="tab"
            id="tr-tab-free"
            aria-controls="tr-panel-free"
            aria-selected={viewTab === "translator"}
            onClick={() => setViewTab("translator")}
            class={`chip ${viewTab === "translator" ? "chip-active" : ""}`}
          >
            Traductor libre
          </button>
          <button
            type="button"
            role="tab"
            id="tr-tab-phrases"
            aria-controls="tr-panel-phrases"
            aria-selected={viewTab === "phrases"}
            onClick={() => setViewTab("phrases")}
            class={`chip ${viewTab === "phrases" ? "chip-active" : ""}`}
          >
            Literal vs. Nativo ({NATIVE_PHRASES.length})
          </button>
        </div>
      </header>

      {viewTab === "translator" && (
        <section
          id="tr-panel-free"
          role="tabpanel"
          aria-labelledby="tr-tab-free"
        >
          <div class="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <span class="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-ink">
                {direction === "es-en" ? "Español" : "Inglés"}
              </span>
              <button
                type="button"
                onClick={swapLanguages}
                aria-label="Intercambiar idioma de origen y destino"
                title="Intercambiar idiomas"
                class="btn-icon"
              >
                <ArrowLeftRight class="h-3.5 w-3.5 text-accent" />
              </button>
              <span class="rounded-full border border-line bg-panel px-3 py-1 text-xs font-semibold text-strong">
                {direction === "es-en" ? "Inglés" : "Español"}
              </span>
            </div>

            <div
              role="status"
              aria-live="polite"
              class="flex items-center gap-2 font-mono text-xs text-faint"
            >
              {status === "loading" && (
                <span class="inline-flex items-center gap-1.5 text-accent">
                  <Loader2 class="h-3.5 w-3.5 animate-spin" />
                  Traduciendo...
                </span>
              )}
              {status === "online" && (
                <span class="text-ok">Motor neuronal · EN/ES</span>
              )}
              {status === "local" && (
                <span class="text-ok">Expresión verificada local</span>
              )}
              {status === "error" && (
                <span class="text-err">Sin respuesta del servidor</span>
              )}
            </div>
          </div>

          <div class="study-sheet grid divide-y divide-line overflow-hidden lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {/* Entrada */}
            <div class="flex flex-col justify-between bg-bg p-5">
              <div>
                <div class="mb-2 flex items-center justify-between">
                  <label
                    for="translator-input"
                    class="font-mono text-xs text-faint"
                  >
                    {direction === "es-en"
                      ? "Escribe en español"
                      : "Write in English"}
                  </label>
                  {sourceText && (
                    <button
                      type="button"
                      onClick={() => {
                        setSourceText("")
                        setTranslatedText("")
                        setAlternatives([])
                        setErrorDetail(null)
                        setStatus("idle")
                      }}
                      class="inline-flex items-center gap-1 text-xs text-faint hover:text-strong"
                    >
                      <X class="h-3.5 w-3.5" />
                      Limpiar
                    </button>
                  )}
                </div>

                <textarea
                  id="translator-input"
                  rows={5}
                  maxLength={MAX_CHARS}
                  value={sourceText}
                  onInput={(e) =>
                    setSourceText((e.target as HTMLTextAreaElement).value)
                  }
                  placeholder={
                    direction === "es-en"
                      ? "Escribe una frase real que quieras decir en inglés..."
                      : "Paste or write any English sentence to understand it..."
                  }
                  class="w-full resize-none bg-transparent text-[1.05rem] leading-[1.65] text-strong outline-none placeholder:text-faint"
                />
              </div>

              <div class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line-soft pt-3">
                <span
                  class={`font-mono text-[11px] ${
                    sourceText.length >= MAX_CHARS - 30
                      ? "text-warn"
                      : "text-faint"
                  }`}
                >
                  {sourceText.length}/{MAX_CHARS}
                </span>
                <div class="flex items-center gap-2">
                  {direction === "en-es" && sourceText.trim() && (
                    <button
                      type="button"
                      onClick={() => speakEnglish(sourceText, { accent })}
                      class="btn btn-ghost btn-sm"
                    >
                      <Volume2 class="h-3.5 w-3.5 text-accent" />
                      Escuchar inglés
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void runTranslate(sourceText, direction)}
                    class="btn btn-primary btn-sm"
                  >
                    <Languages class="h-3.5 w-3.5" />
                    Traducir
                  </button>
                </div>
              </div>
            </div>

            {/* Salida */}
            <div class="flex flex-col justify-between bg-panel p-5">
              <div>
                <div class="mb-2 flex items-center justify-between">
                  <span class="font-mono text-xs text-faint">
                    {direction === "es-en"
                      ? "Traducción en inglés"
                      : "Traducción al español"}
                  </span>
                  {hasValidOutput && englishOutput && (
                    <div class="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          speakEnglish(englishOutput, { accent, rate: 1 })
                        }
                        class="btn btn-secondary btn-sm"
                      >
                        <Volume2 class="h-3.5 w-3.5 text-accent" />
                        1.0x
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          speakEnglish(englishOutput, { accent, rate: 0.75 })
                        }
                        class="btn btn-outline btn-sm font-mono"
                      >
                        0.75x
                      </button>
                    </div>
                  )}
                </div>

                <div class="min-h-[8.25rem]">
                  {status === "error" && errorDetail ? (
                    <div class="callout-err space-y-3 p-4 text-xs">
                      <p class="flex items-start gap-2 font-medium text-strong">
                        <AlertCircle class="mt-0.5 h-4 w-4 shrink-0 text-err" />
                        <span>{errorDetail}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => void runTranslate(sourceText, direction)}
                        class="btn btn-secondary btn-sm"
                      >
                        <RotateCw class="h-3.5 w-3.5" />
                        Reintentar
                      </button>
                    </div>
                  ) : translatedText ? (
                    <div class="space-y-4">
                      <p class="text-[1.1rem] leading-[1.68] font-medium text-strong">
                        {translatedText}
                      </p>

                      {alternatives.length > 0 && (
                        <div class="space-y-1.5 border-t border-line-soft pt-3">
                          <span class="block text-[11px] font-medium text-faint">
                            También puedes decirlo así:
                          </span>
                          <div class="flex flex-wrap gap-1.5">
                            {alternatives.map((alt) => (
                              <button
                                key={alt}
                                type="button"
                                onClick={() => {
                                  const prev = translatedText
                                  setTranslatedText(alt)
                                  setAlternatives((list) => [
                                    prev,
                                    ...list.filter((item) => item !== alt)
                                  ])
                                  if (direction === "es-en") {
                                    speakEnglish(alt, { accent, rate: 1 })
                                  }
                                }}
                                class="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1 text-xs font-medium text-body transition-colors hover:border-brand hover:text-strong"
                              >
                                {direction === "es-en" && (
                                  <Volume2 class="h-3 w-3 text-accent" />
                                )}
                                <span>{alt}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p class="text-[1.05rem] text-faint">
                      La traducción aparecerá aquí al instante...
                    </p>
                  )}
                </div>
              </div>

              <div class="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-line-soft pt-3">
                <button
                  type="button"
                  disabled={!hasValidOutput}
                  onClick={copyTranslation}
                  class="btn btn-outline btn-sm"
                >
                  {copied ? (
                    <>
                      <Check class="h-3.5 w-3.5 text-ok" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy class="h-3.5 w-3.5" />
                      Copiar
                    </>
                  )}
                </button>
                <button
                  type="button"
                  aria-pressed={savedCurrent}
                  disabled={!hasValidOutput}
                  onClick={saveTranslationToSrs}
                  class={`btn btn-sm ${
                    savedCurrent ? "btn-secondary" : "btn-primary"
                  }`}
                >
                  {savedCurrent ? (
                    <>
                      <BookmarkCheck class="h-3.5 w-3.5 text-ok" />
                      Guardada en SRS
                    </>
                  ) : (
                    <>
                      <Bookmark class="h-3.5 w-3.5" />
                      Guardar en SRS
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {matchedEntries.length > 0 && (
            <div class="mt-6">
              <div class="mb-2 flex items-center gap-2 text-xs font-semibold text-strong">
                <Sparkles class="h-3.5 w-3.5 text-accent" />
                <span>
                  Expresiones detectadas en tu diccionario (
                  {matchedEntries.length})
                </span>
              </div>
              <div class="strip-list">
                {matchedEntries.map((item) => (
                  <div
                    key={item.id}
                    class="strip-row flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div class="min-w-0 flex-1">
                      <div class="flex flex-wrap items-center gap-2">
                        <span
                          class="cefr-badge"
                          style={`--level-color: ${CEFR_COLOR_VAR[item.level]}`}
                        >
                          {item.level}
                        </span>
                        <span class="font-semibold text-strong">
                          {item.term}
                        </span>
                        <span class="font-mono text-xs text-info">
                          {item.ipa}
                        </span>
                        <span class="text-xs text-faint">
                          · {DICT_CATEGORY_LABELS[item.category]}
                        </span>
                      </div>
                      <p class="mt-0.5 text-xs text-muted">
                        {item.es} — <span class="text-faint">{item.tip}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(item.exampleEn || item.term, { accent })
                      }
                      aria-label={`Escuchar ${item.term}`}
                      class="btn-icon shrink-0"
                    >
                      <Volume2 class="h-3.5 w-3.5 text-accent" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {viewTab === "phrases" && (
        <section
          id="tr-panel-phrases"
          role="tabpanel"
          aria-labelledby="tr-tab-phrases"
        >
          <div class="section-head">
            <h2 class="section-head-title">
              De traducción literal a inglés nativo
            </h2>
            <span class="section-head-rule" />
            <span class="section-head-meta">{visiblePhrases.length} casos</span>
          </div>

          <div class="mb-5 flex flex-wrap gap-1.5">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                aria-pressed={phraseCat === tab.key}
                onClick={() => setPhraseCat(tab.key)}
                class={`chip text-xs ${phraseCat === tab.key ? "chip-active" : ""}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div class="strip-list">
            {visiblePhrases.map((p) => (
              <div
                key={p.id}
                class="strip-row space-y-2.5 py-5"
              >
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <p class="text-[0.95rem] font-semibold text-strong">{p.es}</p>
                  <div class="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setDirection("es-en")
                        setSourceText(p.es)
                        setTranslatedText(p.native)
                        setAlternatives([p.casual])
                        setStatus("local")
                        setErrorDetail(null)
                        setViewTab("translator")
                        window.scrollTo({ top: 0, behavior: "smooth" })
                      }}
                      class="btn btn-ghost btn-sm text-xs"
                    >
                      Abrir en traductor
                    </button>
                    <button
                      type="button"
                      onClick={() => speakEnglish(p.native, { accent })}
                      aria-label={`Escuchar versión nativa: ${p.native}`}
                      class="btn-icon"
                    >
                      <Volume2 class="h-3.5 w-3.5 text-accent" />
                    </button>
                  </div>
                </div>

                <div class="grid gap-2 text-sm sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center">
                  <div class="text-xs">
                    <span class="mr-1.5 font-mono font-semibold text-err">
                      Literal
                    </span>
                    <span class="text-muted line-through">{p.literal}</span>
                  </div>

                  <ArrowRight class="hidden h-4 w-4 text-faint sm:block" />

                  <div class="space-y-1">
                    <p class="text-[0.92rem]">
                      <span class="mr-1.5 font-mono text-xs font-semibold text-ok">
                        Nativo
                      </span>
                      <span class="font-semibold text-strong">{p.native}</span>
                    </p>
                    <p class="text-xs text-muted">
                      <span class="mr-1.5 font-mono text-[11px] text-accent">
                        Casual
                      </span>
                      {p.casual}
                    </p>
                  </div>
                </div>

                <p class="text-xs text-faint">{p.note}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
