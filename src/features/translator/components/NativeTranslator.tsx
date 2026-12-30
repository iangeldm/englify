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
import type { TranslateDirection } from "@/features/translator/types"
import { NATIVE_PHRASES } from "@/features/translator/data"
import {
  COMMON_MISTAKES,
  reviewEnglish
} from "@/features/translator/data/common-mistakes"
import { translateOnline } from "@/features/translator/engines"
import {
  type RecentTranslation,
  addRecent,
  clearRecent,
  loadRecent
} from "@/features/translator/history"
import {
  findLocalMatch,
  findMentionedEntries
} from "@/features/translator/local-match"
import {
  CEFR_COLOR_VAR,
  DICT_CATEGORY_LABELS,
  type UnifiedDictEntry
} from "@/libs/cefr"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import { loadProgress, saveCardToDeck, subscribeProgress } from "@/libs/storage"

const MAX_CHARS = 480
const NO_ENTRIES: UnifiedDictEntry[] = []

const CATEGORY_TABS = [
  { key: "all", label: "Todos los casos" },
  { key: "trabajo", label: "Trabajo y reuniones" },
  { key: "diario", label: "Día a día" },
  { key: "viajes", label: "Viajes y cafés" },
  { key: "reacciones", label: "Reacciones" }
] as const

export default function NativeTranslator() {
  const [direction, setDirection] = useState<TranslateDirection>("es-en")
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
  const [entries, setEntries] = useState(NO_ENTRIES)
  const [recent, setRecent] = useState<RecentTranslation[]>([])
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const [viewTab, setViewTab] = useState<"translator" | "phrases" | "mistakes">(
    "translator"
  )
  const [phraseCat, setPhraseCat] = useState<string>("all")

  const abortRef = useRef<AbortController | null>(null)
  const didMountRef = useRef(false)
  const editedRef = useRef(false)

  useEffect(() => {
    setAccent(loadProgress().preferences.accent)
    setRecent(loadRecent())
    const unsub = subscribeProgress((p) => setAccent(p.preferences.accent))
    // Sin diccionario el traductor sigue funcionando: solo faltan las fichas.
    fetch("/dictionary.json")
      .then((res) => (res.ok ? res.json() : NO_ENTRIES))
      .then((data: UnifiedDictEntry[]) => setEntries(data))
      .catch(() => {})
    return () => {
      unsub()
      abortRef.current?.abort()
    }
  }, [])

  const englishText = direction === "es-en" ? translatedText : sourceText
  const spanishText = direction === "es-en" ? sourceText : translatedText

  const matchedEntries = useMemo(
    () => findMentionedEntries(englishText, spanishText, entries),
    [entries, englishText, spanishText]
  )

  // Solo se revisa el inglés que escribe el usuario.
  const review = useMemo(
    () => (direction === "en-es" ? reviewEnglish(sourceText) : null),
    [direction, sourceText]
  )

  const runTranslate = async (text: string, dir: TranslateDirection) => {
    const clean = text.trim().slice(0, MAX_CHARS)
    // Una respuesta en curso ya no debe pisar lo que se escribió después.
    abortRef.current?.abort()
    if (!clean) {
      setTranslatedText("")
      setAlternatives([])
      setErrorDetail(null)
      setStatus("idle")
      return
    }

    setSavedCurrent(false)
    setErrorDetail(null)

    const localHit = findLocalMatch(clean, dir, entries)
    if (localHit) {
      setTranslatedText(localHit.text)
      setAlternatives(localHit.alternatives)
      setStatus("local")
      return
    }

    const controller = new AbortController()
    abortRef.current = controller
    setStatus("loading")

    try {
      const result = await translateOnline(clean, dir, controller.signal)
      setTranslatedText(result.text)
      setAlternatives(result.alternatives)
      setStatus("online")
    } catch (err) {
      if ((err as Error).name === "AbortError") return
      const fallback = findLocalMatch(clean, dir, entries, true)
      if (fallback) {
        setTranslatedText(fallback.text)
        setAlternatives(fallback.alternatives)
        setStatus("local")
        return
      }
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
    editedRef.current = true
    const timer = window.setTimeout(() => {
      void runTranslate(sourceText, direction)
    }, 380)
    return () => window.clearTimeout(timer)
  }, [sourceText, direction])

  // Se guarda cuando el texto deja de cambiar, no con cada letra.
  useEffect(() => {
    if (!editedRef.current || (status !== "online" && status !== "local")) {
      return
    }
    const source = sourceText.trim()
    const target = translatedText.trim()
    if (!source || !target) return
    const timer = window.setTimeout(
      () => setRecent(addRecent({ source, target, direction })),
      1800
    )
    return () => window.clearTimeout(timer)
  }, [sourceText, translatedText, direction, status])

  const openTranslation = (item: RecentTranslation) => {
    abortRef.current?.abort()
    setDirection(item.direction)
    setSourceText(item.source)
    setViewTab("translator")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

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
    <div class="space-y-8">
      <header class="flex flex-wrap items-center justify-between gap-4">
        <h1 class="page-title">Traductor</h1>

        <div
          role="tablist"
          aria-label="Vistas del traductor"
          class="flex flex-wrap items-center gap-1.5"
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
          <button
            type="button"
            role="tab"
            id="tr-tab-mistakes"
            aria-controls="tr-panel-mistakes"
            aria-selected={viewTab === "mistakes"}
            onClick={() => setViewTab("mistakes")}
            class={`chip ${viewTab === "mistakes" ? "chip-active" : ""}`}
          >
            Errores comunes ({COMMON_MISTAKES.length})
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
              <span class="rounded-full bg-active px-3 py-1 text-sm font-semibold text-accent-strong">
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
              <span class="rounded-full border border-line bg-panel px-3 py-1 text-sm font-semibold text-strong">
                {direction === "es-en" ? "Inglés" : "Español"}
              </span>
            </div>

            <div
              role="status"
              aria-live="polite"
              class="flex items-center gap-2 text-sm text-muted"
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
                    class="text-sm text-muted"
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
                  class={`font-mono text-xs ${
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
                  <span class="text-sm text-muted">
                    {direction === "es-en"
                      ? "Traducción en inglés"
                      : "Traducción al español"}
                  </span>
                  {hasValidOutput && englishText && (
                    <div class="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          speakEnglish(englishText, { accent, rate: 1 })
                        }
                        class="btn btn-secondary btn-sm"
                      >
                        <Volume2 class="h-3.5 w-3.5 text-accent" />
                        Escuchar
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          speakEnglish(englishText, { accent, rate: 0.75 })
                        }
                        class="btn btn-outline btn-sm font-mono"
                      >
                        Lento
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
                          <span class="block text-xs font-medium text-faint">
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
                      Guardada
                    </>
                  ) : (
                    <>
                      <Bookmark class="h-3.5 w-3.5" />
                      Guardar tarjeta
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div aria-live="polite">
            {review && review.hits.length > 0 && (
              <div class="callout-note mt-4 space-y-3 p-4 sm:p-5">
                <p class="text-sm font-semibold text-accent-strong">
                  Mejor así
                </p>
                <p
                  lang="en"
                  class="text-[1.1rem] leading-relaxed font-medium text-strong"
                >
                  {review.corrected}
                </p>
                <ul class="space-y-1.5 text-[0.94rem] text-body">
                  {review.hits.map(({ mistake, found }) => (
                    <li key={mistake.id}>
                      <s
                        lang="en"
                        class="mr-1.5 text-err"
                      >
                        {found}
                      </s>
                      {mistake.why}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setSourceText(review.corrected)}
                  class="btn btn-secondary btn-sm"
                >
                  <Check class="h-3.5 w-3.5" />
                  Corregir mi texto
                </button>
              </div>
            )}
          </div>

          {recent.length > 0 && (
            <div class="mt-6">
              <div class="mb-1 flex items-center justify-between gap-3">
                <h2 class="text-sm font-semibold text-strong">Recientes</h2>
                <button
                  type="button"
                  onClick={() => setRecent(clearRecent())}
                  class="btn btn-ghost btn-sm"
                >
                  Borrar
                </button>
              </div>
              <ul class="flex flex-wrap gap-1.5">
                {recent.map((item) => (
                  <li
                    key={`${item.direction}-${item.source}`}
                    class="max-w-full"
                  >
                    <button
                      type="button"
                      title={item.target}
                      onClick={() => openTranslation(item)}
                      class="chip max-w-full"
                    >
                      <span class="max-w-[16rem] truncate">{item.source}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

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
                      <span class="mr-1.5 font-mono text-xs text-accent">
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

      {viewTab === "mistakes" && (
        <section
          id="tr-panel-mistakes"
          role="tabpanel"
          aria-labelledby="tr-tab-mistakes"
        >
          <p class="mb-4 max-w-[60ch] text-muted">
            Escribe en inglés en el traductor y estos errores se marcan solos.
          </p>
          <div class="strip-list">
            {COMMON_MISTAKES.map((m) => (
              <div
                key={m.id}
                class="strip-row flex items-start justify-between gap-3 py-4"
              >
                <div class="min-w-0">
                  <p
                    lang="en"
                    class="text-sm text-muted line-through"
                  >
                    {m.wrong}
                  </p>
                  <p
                    lang="en"
                    class="mt-0.5 text-[1.05rem] font-semibold text-strong"
                  >
                    {m.right}
                  </p>
                  <p class="mt-1 text-[0.94rem] text-muted">{m.why}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(m.right, { accent })}
                  aria-label={`Escuchar: ${m.right}`}
                  class="btn-icon shrink-0"
                >
                  <Volume2 class="h-3.5 w-3.5 text-accent" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
