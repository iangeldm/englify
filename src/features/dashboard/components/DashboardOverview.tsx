import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  ChevronRight,
  Clock,
  Ear,
  Layers,
  Volume2
} from "lucide-preact"
import { useEffect, useMemo, useState } from "preact/hooks"
import type { Phrase } from "@/features/phrases/types"
import { CEFR_LEVELS, type CefrLevel } from "@/libs/cefr"
import { speakEnglish } from "@/libs/speech"
import { isCardDue } from "@/libs/srs"
import {
  type EnglifyProgress,
  getDefaultProgress,
  loadProgress,
  removeCardFromDeck,
  saveCardToDeck,
  subscribeProgress
} from "@/libs/storage"

interface ModuleSummary {
  slug: string
  shortTitle: string
  summary: string
  level: CefrLevel
  estimatedMinutes: number
}

interface Props {
  modules: ModuleSummary[]
  phrases: Phrase[]
}

const DAY_MS = 24 * 60 * 60 * 1000

function getDailyPhrase(phrases: Phrase[]): Phrase {
  const now = new Date()
  const day = Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY_MS
  )
  // 37 es primo con el total: recorre todas las frases saltando de situación.
  return phrases[(day * 37) % phrases.length]
}

export default function DashboardOverview({ modules, phrases }: Props) {
  const [progress, setProgress] =
    useState<EnglifyProgress>(getDefaultProgress())
  const [phrase, setPhrase] = useState<Phrase | null>(null)

  useEffect(() => {
    setProgress(loadProgress())
    setPhrase(getDailyPhrase(phrases))
    return subscribeProgress(setProgress)
  }, [phrases])

  const completed = useMemo(
    () => new Set(progress.completedModules),
    [progress.completedModules]
  )
  const doneCount = modules.filter((m) => completed.has(m.slug)).length
  const next = modules.find((m) => !completed.has(m.slug))

  const cards = Object.values(progress.srsCards)
  const dueCount = cards.filter((c) => isCardDue(c)).length
  const cardsLine =
    dueCount > 0
      ? `${dueCount} ${dueCount === 1 ? "pendiente" : "pendientes"} para hoy`
      : cards.length > 0
        ? "Estás al día"
        : "Guarda frases y repásalas aquí"

  const accent = progress.preferences.accent
  const phraseSaved = Boolean(phrase && progress.srsCards[phrase.id])

  const togglePhrase = () => {
    if (!phrase) return
    if (phraseSaved) {
      removeCardFromDeck(phrase.id)
      return
    }
    saveCardToDeck({
      id: phrase.id,
      front: phrase.es,
      back: phrase.en,
      audioText: phrase.en,
      level: phrase.level,
      deck: "Frases útiles"
    })
  }

  return (
    <div class="space-y-10">
      <section aria-labelledby="hoy">
        <h1
          id="hoy"
          class="page-title"
        >
          {doneCount === 0 ? "Empieza por aquí" : "Continúa donde ibas"}
        </h1>

        <div class="mt-5 rounded-[var(--radius-xl)] bg-active p-6 sm:p-9">
          {next ? (
            <>
              <p class="flex items-center gap-2 text-sm font-semibold text-accent-strong">
                Nivel {next.level}
                <span aria-hidden="true">·</span>
                <Clock class="h-4 w-4" />
                {next.estimatedMinutes} min
              </p>
              <h2 class="mt-2 font-display text-[1.85rem] leading-[1.12] font-semibold tracking-[-0.03em] text-strong sm:text-[2.3rem]">
                {next.shortTitle}
              </h2>
              <p class="mt-3 max-w-[48ch] text-body">{next.summary}</p>
              <a
                href={`/dashboard/modules/${next.slug}`}
                class="btn btn-primary btn-lg mt-6 w-full sm:w-auto"
              >
                Empezar lección
                <ArrowRight class="h-5 w-5" />
              </a>
            </>
          ) : (
            <>
              <h2 class="font-display text-[1.85rem] leading-[1.12] font-semibold tracking-[-0.03em] text-strong">
                Terminaste las {modules.length} lecciones
              </h2>
              <p class="mt-3 max-w-[48ch] text-body">
                Mantén vivo lo aprendido con un examen corto.
              </p>
              <a
                href="/dashboard/exams"
                class="btn btn-primary btn-lg mt-6 w-full sm:w-auto"
              >
                Hacer un examen
                <ArrowRight class="h-5 w-5" />
              </a>
            </>
          )}
        </div>
      </section>

      <section aria-labelledby="frase">
        <h2
          id="frase"
          class="section-title mb-3"
        >
          Frase de hoy
        </h2>
        <div class="study-sheet flex min-h-[5.75rem] items-center gap-4 p-4 sm:p-5">
          {phrase && (
            <>
              <button
                type="button"
                onClick={() => speakEnglish(phrase.en, { accent })}
                aria-label={`Escuchar: ${phrase.en}`}
                class="audio-disc h-12 w-12"
              >
                <Volume2 class="h-5 w-5" />
              </button>
              <div class="min-w-0 flex-1">
                <p
                  lang="en"
                  class="text-lg leading-snug font-semibold text-strong"
                >
                  {phrase.en}
                </p>
                <p class="text-muted">{phrase.es}</p>
              </div>
              <button
                type="button"
                aria-pressed={phraseSaved}
                onClick={togglePhrase}
                aria-label={
                  phraseSaved
                    ? "Quitar la frase de tus tarjetas"
                    : "Guardar la frase en tus tarjetas"
                }
                class="btn-icon shrink-0"
              >
                {phraseSaved ? (
                  <BookmarkCheck class="h-4.5 w-4.5" />
                ) : (
                  <Bookmark class="h-4.5 w-4.5" />
                )}
              </button>
            </>
          )}
        </div>
      </section>

      <section aria-labelledby="corto">
        <h2
          id="corto"
          class="section-title mb-3"
        >
          Si tienes cinco minutos
        </h2>
        <ul class="row-list">
          <li>
            <a
              href="/dashboard/flashcards"
              class="row-link"
            >
              <Layers class="h-5.5 w-5.5 shrink-0 text-accent" />
              <span class="flex-1">
                <span class="row-link-title">Repasar tarjetas</span>
                <span class="row-link-line">{cardsLine}</span>
              </span>
              <ChevronRight class="h-5 w-5 shrink-0 text-faint" />
            </a>
          </li>
          <li>
            <a
              href="/dashboard/dictation"
              class="row-link"
            >
              <Ear class="h-5.5 w-5.5 shrink-0 text-accent" />
              <span class="flex-1">
                <span class="row-link-title">Hacer un dictado</span>
                <span class="row-link-line">Cinco frases para tu oído</span>
              </span>
              <ChevronRight class="h-5 w-5 shrink-0 text-faint" />
            </a>
          </li>
        </ul>
      </section>

      <section aria-labelledby="avance">
        <div class="mb-3 flex items-baseline justify-between gap-3">
          <h2
            id="avance"
            class="section-title"
          >
            Tu avance
          </h2>
          <span class="text-sm text-muted">
            {doneCount} de {modules.length} lecciones
          </span>
        </div>
        <ul class="grid grid-cols-3 gap-x-4 gap-y-5 sm:grid-cols-6">
          {CEFR_LEVELS.map(({ level }) => {
            const inLevel = modules.filter((m) => m.level === level)
            const done = inLevel.filter((m) => completed.has(m.slug)).length
            return (
              <li key={level}>
                <a
                  href={`/dashboard/modules?level=${level}`}
                  class="group block"
                >
                  <span class="flex items-baseline justify-between">
                    <span class="font-display text-lg font-semibold text-strong group-hover:text-accent">
                      {level}
                    </span>
                    <span class="text-sm text-muted">
                      {done}/{inLevel.length}
                    </span>
                  </span>
                  <span class="mt-1.5 block h-2 overflow-hidden rounded-full bg-active">
                    <span
                      class="block h-full rounded-full bg-brand"
                      style={{
                        width: `${inLevel.length ? (done / inLevel.length) * 100 : 0}%`
                      }}
                    />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
