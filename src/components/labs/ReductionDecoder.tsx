import gsap from "gsap"
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Volume2,
  XCircle,
  Zap
} from "lucide-preact"
import { useEffect, useMemo, useRef, useState } from "preact/hooks"
import { CEFR_COLOR_VAR, type CefrLevel } from "@/libs/cefr"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import {
  loadProgress,
  removeCardFromDeck,
  saveCardToDeck,
  subscribeProgress
} from "@/libs/storage"

export interface ReductionItem {
  id: string
  spoken: string
  standard: string
  ipa: string
  level: CefrLevel
  category: "contraction" | "connected-speech" | "casual-short" | "modal-past"
  es: string
  formalSentence: string
  spokenSentence: string
  sentenceEs: string
  writingRule: string
}

interface Props {
  items: ReductionItem[]
  compact?: boolean
  startInQuiz?: boolean
}

function shuffleReductions(arr: ReductionItem[]): ReductionItem[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function ReductionDecoder({
  items,
  compact = false,
  startInQuiz = false
}: Props) {
  const [streetMode, setStreetMode] = useState(true)
  const [quizMode, setQuizMode] = useState(startInQuiz)
  const [quizDeck, setQuizDeck] = useState<ReductionItem[]>(() =>
    shuffleReductions(items)
  )
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizPick, setQuizPick] = useState<string | null>(null)
  // Por defecto muestra un grupo enfocado para evitar listas infinitas.
  const [category, setCategory] = useState(compact ? "ALL" : "casual-short")
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({})
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sync = () => {
      const p = loadProgress()
      setAccent(p.preferences.accent)
      const map: Record<string, boolean> = {}
      Object.keys(p.srsCards).forEach((k) => {
        map[k] = true
      })
      setSavedIds(map)
    }
    sync()
    return subscribeProgress(sync)
  }, [])

  const toggleStreetMode = (next: boolean) => {
    setStreetMode(next)
    if (listRef.current) {
      gsap.fromTo(
        listRef.current.querySelectorAll("[data-morph]"),
        { y: 3, opacity: 0.65 },
        { y: 0, opacity: 1, duration: 0.2, stagger: 0.015, ease: "power2.out" }
      )
    }
  }

  const filtered = useMemo(() => {
    const base =
      category === "ALL" ? items : items.filter((i) => i.category === category)
    return compact ? base.slice(0, 8) : base
  }, [items, category, compact])

  const quizItem =
    quizDeck.length > 0 ? quizDeck[quizIndex % quizDeck.length] : null
  const quizOptions = useMemo(() => {
    if (!quizItem) return []
    const set = new Set<string>([quizItem.standard])
    for (const other of quizDeck) {
      if (set.size >= 4) break
      if (other.id !== quizItem.id) set.add(other.standard)
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b))
  }, [quizItem, quizDeck])

  const nextQuizItem = () => {
    const nextI = quizIndex + 1
    if (quizDeck.length > 0 && nextI % quizDeck.length === 0) {
      setQuizDeck(shuffleReductions(items))
    }
    setQuizIndex(nextI)
    setQuizPick(null)
  }

  const toggleSave = (item: ReductionItem) => {
    if (savedIds[item.id]) {
      removeCardFromDeck(item.id)
    } else {
      saveCardToDeck({
        id: item.id,
        front: `${item.es} (${item.standard})`,
        back: `${item.spoken} — ${item.spokenSentence}`,
        hint: item.writingRule,
        audioText: item.formalSentence,
        level: item.level,
        deck: "Reducciones"
      })
    }
  }

  return (
    <section class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <Zap class="h-4 w-4 text-warn" />
          <h2 class="text-lg font-semibold text-strong">
            Libro de Texto ↔ Inglés Hablado Real
          </h2>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          {!quizMode && (
            <div
              class="inline-flex rounded-md border border-control-border bg-panel p-0.5"
              role="group"
              aria-label="Estilo de frase"
            >
              <button
                type="button"
                aria-pressed={!streetMode}
                onClick={() => toggleStreetMode(false)}
                class={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  !streetMode
                    ? "bg-active text-accent-strong"
                    : "text-muted hover:text-strong"
                }`}
              >
                Estándar
              </button>
              <button
                type="button"
                aria-pressed={streetMode}
                onClick={() => toggleStreetMode(true)}
                class={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  streetMode
                    ? "bg-active text-accent-strong"
                    : "text-muted hover:text-strong"
                }`}
              >
                Hablado Real
              </button>
            </div>
          )}

          <button
            type="button"
            aria-pressed={quizMode}
            onClick={() => {
              setQuizMode((q) => !q)
              setQuizPick(null)
            }}
            class={`btn btn-sm ${quizMode ? "btn-primary" : "btn-outline"}`}
          >
            {quizMode ? "Volver al explorador" : "Street Decoder Quiz"}
          </button>
        </div>
      </div>

      {quizMode && quizItem ? (
        <div class="panel-xl mx-auto max-w-xl overflow-hidden">
          <div class="panel-chrome">
            <span class="panel-chrome-title">
              Decodifica la reducción hablada
            </span>
            <span
              class="cefr-badge"
              style={`--level-color: ${CEFR_COLOR_VAR[quizItem.level]}`}
            >
              {quizItem.level}
            </span>
          </div>

          <div class="p-6">
            <p class="text-3xl font-semibold tracking-tight text-accent">
              &ldquo;{quizItem.spoken}&rdquo;
            </p>
            <p class="voice-quote mt-3 text-sm font-medium text-strong">
              {quizItem.spokenSentence}
            </p>
            <div class="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  speakEnglish(quizItem.formalSentence, { accent, rate: 1 })
                }
                class="btn btn-secondary btn-sm"
              >
                <Volume2 class="h-3.5 w-3.5 text-accent" />
                Escuchar natural (1.0x)
              </button>
              <button
                type="button"
                onClick={() =>
                  speakEnglish(quizItem.formalSentence, { accent, rate: 0.78 })
                }
                class="btn btn-outline btn-sm"
              >
                Lento (0.78x)
              </button>
            </div>

            <div class="mt-5 grid gap-2 sm:grid-cols-2">
              {quizOptions.map((opt) => {
                const isRight = opt === quizItem.standard
                const picked = quizPick === opt
                let cls =
                  "border-line bg-bg text-body hover:border-accent-line hover:bg-raised hover:text-strong"
                if (quizPick) {
                  if (isRight) cls = "callout-ok text-strong font-semibold"
                  else if (picked) cls = "callout-err text-strong"
                  else cls = "border-line-soft bg-bg text-faint opacity-65"
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={Boolean(quizPick)}
                    onClick={() => setQuizPick(opt)}
                    class={`rounded-md border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${cls}`}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>

            {quizPick && (
              <div
                role="status"
                aria-live="polite"
                class={`mt-4 flex flex-wrap items-center justify-between gap-3 p-3.5 text-xs ${
                  quizPick === quizItem.standard ? "callout-ok" : "callout-err"
                }`}
              >
                <div class="flex items-start gap-2">
                  {quizPick === quizItem.standard ? (
                    <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-ok" />
                  ) : (
                    <XCircle class="mt-0.5 h-4 w-4 shrink-0 text-err" />
                  )}
                  <div>
                    <p class="font-semibold text-strong">
                      {quizItem.spoken} = {quizItem.standard} ({quizItem.es})
                    </p>
                    <p class="mt-0.5 text-muted">{quizItem.writingRule}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={nextQuizItem}
                  class="btn btn-primary btn-sm shrink-0"
                >
                  Siguiente
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          {!compact && (
            <div
              class="flex flex-wrap gap-1.5"
              role="group"
              aria-label="Filtrar categoría de reducciones"
            >
              {[
                { key: "ALL", label: `Todas (${items.length})` },
                { key: "casual-short", label: "Acortadas (gonna/wanna)" },
                {
                  key: "connected-speech",
                  label: "Connected Speech (didja/lemme)"
                },
                { key: "modal-past", label: "Modales Pasados (shoulda)" },
                { key: "contraction", label: "Contracciones ('cause/y'all)" }
              ].map((c) => (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={category === c.key}
                  onClick={() => setCategory(c.key)}
                  class={`chip ${category === c.key ? "chip-active" : ""}`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}

          {/* Lista visual de transformación Estándar → Hablado */}
          <div
            ref={listRef}
            class="strip-list"
          >
            {filtered.map((item) => {
              const saved = Boolean(savedIds[item.id])
              return (
                <article
                  key={item.id}
                  class="strip-row flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div class="min-w-0 flex-1 space-y-2">
                    <div class="flex flex-wrap items-center gap-2.5">
                      <span
                        class="cefr-badge"
                        style={`--level-color: ${CEFR_COLOR_VAR[item.level]}`}
                      >
                        {item.level}
                      </span>
                      <span class="text-sm text-muted">{item.standard}</span>
                      <ArrowRight class="h-3.5 w-3.5 text-faint" />
                      <h3
                        data-morph
                        class="text-lg font-semibold text-accent"
                      >
                        {item.spoken}
                      </h3>
                      <span class="font-mono text-xs text-info">
                        {item.ipa}
                      </span>
                    </div>

                    <p class="text-[0.94rem] font-medium text-strong">
                      {item.es}
                    </p>

                    <div
                      data-morph
                      class="voice-quote"
                    >
                      <p class="text-[0.92rem] font-medium text-strong">
                        {streetMode ? item.spokenSentence : item.formalSentence}
                      </p>
                      <p class="mt-0.5 text-xs text-muted">{item.sentenceEs}</p>
                    </div>

                    <p class="text-xs text-faint">
                      <strong class="font-semibold text-muted">
                        Escritura:{" "}
                      </strong>
                      {item.writingRule}
                    </p>
                  </div>

                  <div class="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(item.formalSentence, {
                          accent,
                          rate: streetMode ? 1 : 0.78
                        })
                      }
                      title={
                        streetMode
                          ? "Escuchar pronunciación natural (1.0x)"
                          : "Escuchar pronunciación lenta (0.78x)"
                      }
                      aria-label={
                        streetMode
                          ? `Escuchar ${item.spoken} a velocidad natural`
                          : `Escuchar ${item.standard} a velocidad lenta`
                      }
                      class="btn-icon"
                    >
                      <Volume2 class="h-3.5 w-3.5 text-accent" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSave(item)}
                      aria-pressed={saved}
                      data-active={saved ? "true" : "false"}
                      aria-label={
                        saved
                          ? `Quitar ${item.spoken} de Flashcards`
                          : `Guardar ${item.spoken} en Flashcards`
                      }
                      class="btn-icon"
                    >
                      {saved ? (
                        <BookmarkCheck class="h-3.5 w-3.5" />
                      ) : (
                        <Bookmark class="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </>
      )}
    </section>
  )
}
