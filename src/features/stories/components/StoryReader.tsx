import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Languages,
  Volume2,
  XCircle
} from "lucide-preact"
import { useEffect, useState } from "preact/hooks"
import type { Story } from "@/features/stories/types"
import { CEFR_COLOR_VAR } from "@/libs/cefr"
import { stableShuffle } from "@/libs/shuffle"
import { type SpeechAccent, speakEnglish, stopSpeaking } from "@/libs/speech"
import { loadProgress, subscribeProgress } from "@/libs/storage"

interface Props {
  stories: Story[]
}

export default function StoryReader({ stories }: Props) {
  const [storyId, setStoryId] = useState<string | null>(null)
  const [openLines, setOpenLines] = useState<Set<number>>(new Set())
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [accent, setAccent] = useState<SpeechAccent>("en-US")

  useEffect(() => {
    setAccent(loadProgress().preferences.accent)
    const unsubscribe = subscribeProgress((p) =>
      setAccent(p.preferences.accent)
    )
    // La historia abierta vive en la URL para que «atrás» funcione.
    const readHash = () => {
      const id = window.location.hash.slice(1)
      stopSpeaking()
      setStoryId(stories.some((s) => s.id === id) ? id : null)
      setOpenLines(new Set())
      setAnswers({})
      window.scrollTo({ top: 0 })
    }
    if (window.location.hash) readHash()
    window.addEventListener("hashchange", readHash)
    return () => {
      unsubscribe()
      window.removeEventListener("hashchange", readHash)
    }
  }, [stories])

  const story = stories.find((s) => s.id === storyId)

  if (!story) {
    return (
      <div>
        <header class="mb-8">
          <h1 class="page-title">Historias cortas</h1>
          <p class="page-lead">Un minuto de lectura, de fácil a difícil.</p>
        </header>
        <ul class="row-list">
          {stories.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                class="row-link"
              >
                <span
                  class="cefr-badge shrink-0"
                  style={`--level-color: ${CEFR_COLOR_VAR[s.level]}`}
                >
                  {s.level}
                </span>
                <span class="min-w-0 flex-1">
                  <span
                    lang="en"
                    class="row-link-title"
                  >
                    {s.title}
                  </span>
                  <span class="row-link-line">{s.teaser}</span>
                </span>
                <ChevronRight class="h-5 w-5 shrink-0 text-faint" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const allOpen = openLines.size === story.lines.length
  const next = stories[stories.indexOf(story) + 1]

  const toggleLine = (idx: number) => {
    setOpenLines((prev) => {
      const copy = new Set(prev)
      if (copy.has(idx)) copy.delete(idx)
      else copy.add(idx)
      return copy
    })
  }

  return (
    <article>
      <header class="mb-6">
        <h1
          lang="en"
          class="page-title"
        >
          {story.title}
        </h1>
        <p class="page-lead">Toca una frase para ver su traducción.</p>
        <div class="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              speakEnglish(story.lines.map((l) => l.en).join(" "), { accent })
            }
            class="btn btn-primary"
          >
            <Volume2 class="h-4.5 w-4.5" />
            Escuchar todo
          </button>
          <button
            type="button"
            aria-pressed={allOpen}
            onClick={() =>
              setOpenLines(
                allOpen ? new Set() : new Set(story.lines.map((_, i) => i))
              )
            }
            class="btn btn-outline"
          >
            <Languages class="h-4.5 w-4.5" />
            {allOpen ? "Ocultar traducción" : "Traducir todo"}
          </button>
        </div>
      </header>

      <ol class="study-sheet space-y-1 p-3 sm:p-5">
        {story.lines.map((line, i) => {
          const open = openLines.has(i)
          return (
            <li
              key={line.en}
              class="flex items-start gap-1"
            >
              <button
                type="button"
                aria-expanded={open}
                onClick={() => toggleLine(i)}
                class="min-w-0 flex-1 rounded-xl px-3 py-2 text-left transition-colors hover:bg-raised"
              >
                <span
                  lang="en"
                  class="block text-[1.12rem] leading-[1.65] text-strong"
                >
                  {line.en}
                </span>
                {open && <span class="block text-muted">{line.es}</span>}
              </button>
              <button
                type="button"
                onClick={() => speakEnglish(line.en, { accent, rate: 0.85 })}
                aria-label={`Escuchar: ${line.en}`}
                class="btn-icon mt-1 shrink-0 border-transparent bg-transparent"
              >
                <Volume2 class="h-4.5 w-4.5 text-accent" />
              </button>
            </li>
          )
        })}
      </ol>

      <section class="mt-10">
        <h2 class="section-title">¿Lo entendiste?</h2>
        <div class="mt-4 space-y-7">
          {story.questions.map((q, qi) => {
            const chosen = answers[qi]
            return (
              <fieldset key={q.question}>
                <legend
                  lang="en"
                  class="mb-2.5 font-semibold text-strong"
                >
                  {q.question}
                </legend>
                <div class="grid gap-2">
                  {stableShuffle(q.options, `${story.id}-${qi}`).map((opt) => {
                    const isRight = opt === q.answer
                    let cls =
                      "border-line bg-panel text-strong hover:border-brand"
                    if (chosen) {
                      if (isRight) cls = "callout-ok font-semibold text-strong"
                      else if (chosen === opt) cls = "callout-err text-strong"
                      else cls = "border-line-soft bg-bg text-faint"
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        lang="en"
                        disabled={Boolean(chosen)}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [qi]: opt }))
                        }
                        class={`flex min-h-12 items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left transition-colors ${cls}`}
                      >
                        {opt}
                        {chosen && isRight && (
                          <CheckCircle2
                            aria-label="Correcta"
                            class="h-5 w-5 shrink-0 text-ok"
                          />
                        )}
                        {chosen === opt && !isRight && (
                          <XCircle
                            aria-label="Incorrecta"
                            class="h-5 w-5 shrink-0 text-err"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            )
          })}
        </div>
      </section>

      <nav
        aria-label="Más historias"
        class="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6"
      >
        <a
          href="#lista"
          class="back-link"
        >
          <ArrowLeft class="h-4 w-4" />
          Todas las historias
        </a>
        {next && (
          <a
            href={`#${next.id}`}
            class="btn btn-secondary"
          >
            Siguiente historia
            <ChevronRight class="h-4.5 w-4.5" />
          </a>
        )}
      </nav>
    </article>
  )
}
