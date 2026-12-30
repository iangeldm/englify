import { Bookmark, BookmarkCheck, Check, Turtle, Volume2 } from "lucide-preact"
import { useEffect, useRef, useState } from "preact/hooks"
import type { Phrase } from "@/features/phrases/types"
import { compareDictation } from "@/features/dictation/compare"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import { loadProgress, saveCardToDeck, subscribeProgress } from "@/libs/storage"

interface Props {
  phrases: Phrase[]
}

const ROUND_SIZE = 5

const LEVELS = [
  { key: "easy", label: "Fácil", levels: ["A1"] },
  { key: "medium", label: "Medio", levels: ["A2"] },
  { key: "hard", label: "Difícil", levels: ["B1", "B2"] }
] as const

type LevelKey = (typeof LEVELS)[number]["key"]

function pickRound(phrases: Phrase[], levelKey: LevelKey): Phrase[] {
  const levels: readonly string[] =
    LEVELS.find((l) => l.key === levelKey)?.levels ?? []
  const pool = phrases.filter((p) => levels.includes(p.level))
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = pool[i]
    pool[i] = pool[j]
    pool[j] = temp
  }
  return pool.slice(0, ROUND_SIZE)
}

export default function DictationTrainer({ phrases }: Props) {
  const [levelKey, setLevelKey] = useState<LevelKey>("easy")
  const [round, setRound] = useState<Phrase[]>([])
  const [index, setIndex] = useState(0)
  const [text, setText] = useState("")
  const [checked, setChecked] = useState(false)
  const [hits, setHits] = useState(0)
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const [saved, setSaved] = useState<Set<string>>(new Set())
  const inputRef = useRef<HTMLInputElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)

  const startRound = (key: LevelKey) => {
    setLevelKey(key)
    setRound(pickRound(phrases, key))
    setIndex(0)
    setText("")
    setChecked(false)
    setHits(0)
  }

  useEffect(() => {
    const sync = () => {
      const p = loadProgress()
      setAccent(p.preferences.accent)
      setSaved(new Set(Object.keys(p.srsCards)))
    }
    sync()
    startRound("easy")
    return subscribeProgress(sync)
  }, [])

  useEffect(() => {
    if (checked) nextRef.current?.focus()
  }, [checked])

  const current = round[index]
  const finished = round.length > 0 && index >= round.length
  const result = current && checked ? compareDictation(current.en, text) : null

  const play = (rate: number) => {
    if (!current) return
    speakEnglish(current.en, { accent, rate })
    inputRef.current?.focus()
  }

  const check = (e: Event) => {
    e.preventDefault()
    if (!current || checked || !text.trim()) return
    setChecked(true)
    if (compareDictation(current.en, text).perfect) setHits((h) => h + 1)
  }

  const goNext = () => {
    const following = round[index + 1]
    setIndex((i) => i + 1)
    setText("")
    setChecked(false)
    if (following) {
      speakEnglish(following.en, { accent })
      window.setTimeout(() => inputRef.current?.focus(), 0)
    }
  }

  const save = () => {
    if (!current) return
    saveCardToDeck({
      id: current.id,
      front: current.es,
      back: current.en,
      audioText: current.en,
      level: current.level,
      deck: "Frases útiles"
    })
  }

  return (
    <div class="space-y-6">
      <div
        role="group"
        aria-label="Dificultad"
        class="segmented"
      >
        {LEVELS.map((l) => (
          <button
            key={l.key}
            type="button"
            aria-pressed={l.key === levelKey}
            onClick={() => startRound(l.key)}
          >
            {l.label}
          </button>
        ))}
      </div>

      {finished ? (
        <div class="study-sheet p-7 text-center sm:p-10">
          <h2 class="section-title">
            {hits === round.length
              ? "¡Todas perfectas!"
              : `${hits} de ${round.length} perfectas`}
          </h2>
          <p class="mt-2 text-muted">
            {hits === round.length
              ? "Prueba con una dificultad mayor."
              : "Otra ronda te ayudará a afinar el oído."}
          </p>
          <button
            type="button"
            onClick={() => startRound(levelKey)}
            class="btn btn-primary btn-lg mt-6"
          >
            Otra ronda
          </button>
        </div>
      ) : (
        <form
          onSubmit={check}
          class="study-sheet min-h-[24rem] p-6 sm:p-9"
        >
          <p class="text-sm text-muted">
            Frase {index + 1} de {ROUND_SIZE}
          </p>

          <div class="my-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => play(1)}
              aria-label="Escuchar la frase"
              class="audio-disc h-20 w-20"
            >
              <Volume2 class="h-8 w-8" />
            </button>
            <button
              type="button"
              onClick={() => play(0.7)}
              class="btn btn-outline"
            >
              <Turtle class="h-4.5 w-4.5" />
              Lento
            </button>
          </div>

          <label class="block">
            <span class="mb-1.5 block text-sm font-semibold text-strong">
              Escribe lo que oyes
            </span>
            <input
              ref={inputRef}
              type="text"
              lang="en"
              value={text}
              readOnly={checked}
              autocomplete="off"
              autocapitalize="off"
              spellcheck={false}
              onInput={(e) => setText((e.target as HTMLInputElement).value)}
              class="field h-13 text-lg"
            />
          </label>

          <div
            role="status"
            aria-live="polite"
          >
            {result && current && (
              <div
                class={`mt-4 p-4 ${result.perfect ? "callout-ok" : "callout-note"}`}
              >
                {result.perfect && (
                  <p class="mb-1 flex items-center gap-1.5 font-semibold text-ok">
                    <Check class="h-4.5 w-4.5" />
                    ¡Perfecto!
                  </p>
                )}
                <p
                  lang="en"
                  class="text-lg font-semibold text-strong"
                >
                  {result.words.map((w, i) => (
                    <span key={`${w.text}-${i}`}>
                      {i > 0 && " "}
                      {w.ok ? (
                        w.text
                      ) : (
                        <mark class="rounded bg-warn-soft px-1 text-warn underline decoration-2 underline-offset-4">
                          {w.text}
                        </mark>
                      )}
                    </span>
                  ))}
                </p>
                <p class="mt-0.5 text-muted">{current.es}</p>
                {!result.perfect && (
                  <p class="mt-2 text-sm text-muted">
                    Lo subrayado es lo que faltó o cambió.
                  </p>
                )}
              </div>
            )}
          </div>

          <div class="mt-5 flex flex-wrap items-center gap-2">
            {checked ? (
              <>
                <button
                  ref={nextRef}
                  type="button"
                  onClick={goNext}
                  class="btn btn-primary btn-lg"
                >
                  {index + 1 >= round.length ? "Ver resultado" : "Siguiente"}
                </button>
                {current && (
                  <button
                    type="button"
                    disabled={saved.has(current.id)}
                    onClick={save}
                    class="btn btn-ghost btn-lg"
                  >
                    {saved.has(current.id) ? (
                      <BookmarkCheck class="h-4.5 w-4.5" />
                    ) : (
                      <Bookmark class="h-4.5 w-4.5" />
                    )}
                    {saved.has(current.id) ? "Guardada" : "Guardar"}
                  </button>
                )}
              </>
            ) : (
              <>
                <button
                  type="submit"
                  disabled={!text.trim()}
                  class="btn btn-primary btn-lg"
                >
                  Comprobar
                </button>
                <button
                  type="button"
                  onClick={() => setChecked(true)}
                  class="btn btn-ghost btn-lg"
                >
                  Ver respuesta
                </button>
              </>
            )}
          </div>
        </form>
      )}
    </div>
  )
}
