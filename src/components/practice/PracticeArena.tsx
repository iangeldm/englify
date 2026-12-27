import gsap from "gsap"
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  GraduationCap,
  RotateCcw,
  Volume2,
  XCircle
} from "lucide-preact"
import { useEffect, useMemo, useRef, useState } from "preact/hooks"
import { CEFR_COLOR_VAR, type CefrLevel } from "@/libs/cefr"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import {
  type ExamResult,
  loadProgress,
  recordExamResult,
  saveCardToDeck,
  subscribeProgress
} from "@/libs/storage"

export interface ExamQuestion {
  id: string
  type:
    | "sentence-builder"
    | "cloze"
    | "native-choice"
    | "listening"
    | "spot-error"
    | "pair-match"
  prompt: string
  sentence?: string
  audioText?: string
  options?: string[]
  tokens?: string[]
  pairs?: Array<{ left: string; right: string }>
  answer: string
  explanation: string
  termToSave?: { front: string; back: string; hint?: string }
}

export interface ExamSet {
  id: string
  title: string
  description: string
  level: CefrLevel | "ALL"
  topic: string
  questions: ExamQuestion[]
}

interface Props {
  exams: ExamSet[]
}

export default function PracticeArena({ exams }: Props) {
  const [activeExam, setActiveExam] = useState<ExamSet | null>(null)
  const [questions, setQuestions] = useState<ExamQuestion[]>([])
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [builtTokens, setBuiltTokens] = useState<string[]>([])
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({})
  const [pickedLeft, setPickedLeft] = useState<string | null>(null)
  const [wrongRightVal, setWrongRightVal] = useState<string | null>(null)
  const [pairHadMistake, setPairHadMistake] = useState(false)
  const [confirmExit, setConfirmExit] = useState(false)
  const [checked, setChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [wrongQuestions, setWrongQuestions] = useState<ExamQuestion[]>([])
  const [finished, setFinished] = useState(false)
  const [savedNotice, setSavedNotice] = useState(false)

  const [history, setHistory] = useState<ExamResult[]>([])
  const [accent, setAccent] = useState<SpeechAccent>("en-US")

  const cardRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const pairTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const sync = () => {
      const p = loadProgress()
      setHistory(p.examHistory)
      setAccent(p.preferences.accent)
    }
    sync()
    const unsub = subscribeProgress(sync)

    const params = new URLSearchParams(window.location.search)
    const examParam = params.get("exam")
    if (examParam) {
      const found = exams.find((e) => e.id === examParam)
      if (found) startExam(found)
    }

    return () => {
      unsub()
      if (pairTimerRef.current !== null) {
        window.clearTimeout(pairTimerRef.current)
      }
    }
  }, [exams])

  const clearPairTimer = () => {
    if (pairTimerRef.current !== null) {
      window.clearTimeout(pairTimerRef.current)
      pairTimerRef.current = null
    }
  }

  const startExam = (exam: ExamSet, subset?: ExamQuestion[]) => {
    clearPairTimer()
    setActiveExam(exam)
    setQuestions(subset ?? exam.questions)
    setIndex(0)
    setSelected(null)
    setBuiltTokens([])
    setMatchedPairs({})
    setPickedLeft(null)
    setWrongRightVal(null)
    setPairHadMistake(false)
    setConfirmExit(false)
    setChecked(false)
    setIsCorrect(false)
    setCorrectCount(0)
    setWrongQuestions([])
    setFinished(false)
    setSavedNotice(false)
  }

  const current = questions[index]

  const shuffledRightPairs = useMemo(() => {
    if (!current?.pairs) return []
    const arr = current.pairs.map((p) => p.right)
    return [...arr].sort((a, b) => a.localeCompare(b))
  }, [current?.id])

  useEffect(() => {
    if (barRef.current && questions.length > 0) {
      const pct = finished ? 100 : (index / questions.length) * 100
      gsap.to(barRef.current, {
        width: `${pct}%`,
        duration: 0.35,
        ease: "power2.out"
      })
    }
    if (cardRef.current && current) {
      gsap.fromTo(
        cardRef.current,
        { y: 8, opacity: 0.78 },
        { y: 0, opacity: 1, duration: 0.22, ease: "power2.out" }
      )
    }
  }, [index, finished, questions.length, current?.id])

  const handlePairRightClick = (rightVal: string) => {
    if (!pickedLeft || !current?.pairs || checked) return
    const correctPair = current.pairs.find((p) => p.left === pickedLeft)
    if (correctPair && correctPair.right === rightVal) {
      const next = { ...matchedPairs, [pickedLeft]: rightVal }
      setMatchedPairs(next)
      setPickedLeft(null)
      setWrongRightVal(null)
      clearPairTimer()
      if (Object.keys(next).length === current.pairs.length) {
        const perfect = !pairHadMistake
        setChecked(true)
        setIsCorrect(perfect)
        if (perfect) {
          setCorrectCount((c) => c + 1)
        } else {
          setWrongQuestions((prev) => [...prev, current])
        }
      }
    } else {
      setPairHadMistake(true)
      setWrongRightVal(rightVal)
      clearPairTimer()
      pairTimerRef.current = window.setTimeout(() => {
        setWrongRightVal(null)
        pairTimerRef.current = null
      }, 600)
    }
  }

  const verifyAnswer = () => {
    if (!current || checked) return
    const ok =
      current.type === "sentence-builder"
        ? builtTokens.join(" ").trim() === current.answer.trim()
        : selected === current.answer

    setChecked(true)
    setIsCorrect(ok)
    if (ok) {
      setCorrectCount((c) => c + 1)
    } else {
      setWrongQuestions((prev) => [...prev, current])
    }
  }

  const goNext = () => {
    if (!activeExam) return
    clearPairTimer()
    setConfirmExit(false)
    if (index + 1 >= questions.length) {
      setFinished(true)
      const total = questions.length
      const percent = Math.round((correctCount / total) * 100)
      recordExamResult({
        examId: activeExam.id,
        title: activeExam.title,
        score: correctCount,
        total,
        percent
      })
    } else {
      setIndex((i) => i + 1)
      setSelected(null)
      setBuiltTokens([])
      setMatchedPairs({})
      setPickedLeft(null)
      setWrongRightVal(null)
      setPairHadMistake(false)
      setChecked(false)
      setIsCorrect(false)
    }
  }

  // Atajos de teclado en examen activo: 1-4 opciones, Enter comprobar/avanzar, R audio
  useEffect(() => {
    if (!activeExam || finished || !current) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (document.querySelector('[aria-modal="true"]')) return
      const target = e.target as HTMLElement | null
      if (
        target?.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return
      }

      if (
        e.key.toLowerCase() === "r" &&
        current.type === "listening" &&
        current.audioText
      ) {
        e.preventDefault()
        speakEnglish(current.audioText, { accent, rate: 1 })
        return
      }

      if (
        !checked &&
        current.options &&
        current.type !== "sentence-builder" &&
        current.type !== "pair-match" &&
        ["1", "2", "3", "4"].includes(e.key)
      ) {
        const opt = current.options[Number(e.key) - 1]
        if (opt) {
          e.preventDefault()
          setSelected(opt)
        }
        return
      }

      if (e.key === "Enter") {
        if (target?.closest("button, a")) return
        if (checked) {
          e.preventDefault()
          goNext()
        } else if (
          (current.type === "sentence-builder" && builtTokens.length > 0) ||
          (current.type !== "sentence-builder" &&
            current.type !== "pair-match" &&
            selected !== null)
        ) {
          e.preventDefault()
          verifyAnswer()
        }
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [
    activeExam,
    finished,
    current,
    checked,
    selected,
    builtTokens,
    accent,
    index,
    questions.length,
    correctCount
  ])

  const saveMistakesToSrs = () => {
    if (!activeExam) return
    wrongQuestions.forEach((q) => {
      const front = q.termToSave?.front ?? q.prompt
      const back = q.termToSave?.back ?? `${q.answer} — ${q.explanation}`
      saveCardToDeck({
        id: `mistake-${q.id}`,
        front,
        back,
        hint: q.termToSave?.hint ?? activeExam.topic,
        audioText: q.audioText ?? q.answer,
        level: activeExam.level === "ALL" ? "B1" : activeExam.level,
        deck: "Errores de Examen"
      })
    })
    setSavedNotice(true)
  }

  if (!activeExam) {
    return (
      <div class="space-y-8">
        <header class="border-b border-line pb-6">
          <h1 class="text-[1.7rem] leading-tight font-semibold tracking-[-0.03em] text-strong sm:text-[2rem]">
            Exámenes y Práctica Activa
          </h1>
          <p class="mt-2 max-w-[60ch] text-[0.95rem] leading-relaxed text-muted">
            Sesiones interactivas enfocadas en producir inglés real:
            construcción de frases, escucha con reducciones, detección de
            errores, emparejamiento y elección nativa.
          </p>
        </header>

        <div class="grid gap-3.5 md:grid-cols-2">
          {exams.map((exam) => {
            const best = history
              .filter((h) => h.examId === exam.id)
              .reduce((max, h) => Math.max(max, h.percent), -1)
            const badgeColor =
              exam.level === "ALL"
                ? "var(--accent)"
                : CEFR_COLOR_VAR[exam.level]
            return (
              <div
                key={exam.id}
                class="panel flex flex-col justify-between p-5 transition-colors hover:border-accent-line"
              >
                <div>
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                      <span
                        class="cefr-badge"
                        style={`--level-color: ${badgeColor}`}
                      >
                        {exam.level === "ALL" ? "A1–C2" : exam.level}
                      </span>
                      <span class="text-xs text-muted">{exam.topic}</span>
                    </div>
                    {best >= 0 && (
                      <span class="font-mono text-xs font-semibold text-ok">
                        Mejor: {best}%
                      </span>
                    )}
                  </div>
                  <h2 class="mt-3 text-[1.08rem] font-semibold text-strong">
                    {exam.title}
                  </h2>
                  <p class="mt-1.5 text-[0.875rem] leading-relaxed text-muted">
                    {exam.description}
                  </p>
                </div>

                <div class="mt-5 flex items-center justify-between border-t border-line-soft pt-3.5">
                  <span class="font-mono text-xs text-faint">
                    {exam.questions.length} retos
                  </span>
                  <button
                    type="button"
                    onClick={() => startExam(exam)}
                    class="btn btn-primary btn-sm"
                  >
                    <GraduationCap class="h-3.5 w-3.5" />
                    Empezar
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {history.length > 0 && (
          <section class="panel-xl overflow-hidden">
            <div class="panel-chrome">
              <span class="panel-chrome-title">Historial reciente</span>
              <span class="font-mono text-xs text-faint">
                {history.length} intentos
              </span>
            </div>
            <ul class="divide-y divide-line-soft px-5 text-sm">
              {history.slice(0, 6).map((item, i) => (
                <li
                  key={`${item.examId}-${i}`}
                  class="flex items-center justify-between py-3"
                >
                  <span class="font-medium text-strong">{item.title}</span>
                  <span class="font-mono text-xs text-muted">
                    {item.score}/{item.total} ({item.percent}%)
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    )
  }

  if (finished) {
    const pct = Math.round((correctCount / questions.length) * 100)
    return (
      <div class="mx-auto max-w-2xl space-y-6">
        <div class="panel-xl p-7 text-center">
          <CheckCircle2 class="mx-auto h-10 w-10 text-accent" />
          <h1 class="mt-3 text-2xl font-semibold text-strong">
            Sesión completada
          </h1>
          <p class="mt-1 text-sm text-muted">{activeExam.title}</p>
          <p class="mt-5 font-mono text-4xl font-semibold text-strong">
            {correctCount}/{questions.length}{" "}
            <span class="text-xl text-accent">({pct}%)</span>
          </p>

          <div class="mt-6 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => startExam(activeExam)}
              class="btn btn-primary btn-sm"
            >
              <RotateCcw class="h-3.5 w-3.5" />
              Repetir completo
            </button>
            {wrongQuestions.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => startExam(activeExam, wrongQuestions)}
                  class="btn btn-secondary btn-sm"
                >
                  Reintentar {wrongQuestions.length} fallos
                </button>
                <button
                  type="button"
                  onClick={saveMistakesToSrs}
                  disabled={savedNotice}
                  class="btn btn-outline btn-sm"
                >
                  <Bookmark class="h-3.5 w-3.5 text-accent" />
                  {savedNotice
                    ? "Fallos guardados en SRS"
                    : "Enviar fallos a SRS"}
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setActiveExam(null)}
              class="btn btn-ghost btn-sm"
            >
              Elegir otro examen
            </button>
          </div>
        </div>

        {wrongQuestions.length > 0 && (
          <div class="space-y-3">
            <div class="section-head">
              <h2 class="section-head-title">Repaso de fallos</h2>
              <span class="section-head-rule" />
              <span class="section-head-meta">{wrongQuestions.length}</span>
            </div>
            {wrongQuestions.map((q) => (
              <div
                key={q.id}
                class="panel p-4 text-sm"
              >
                <p class="font-semibold text-strong">{q.prompt}</p>
                <p class="mt-1.5 text-xs text-ok">
                  Respuesta correcta: <strong>{q.answer}</strong>
                </p>
                <p class="mt-1 text-xs leading-relaxed text-muted">
                  {q.explanation}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  if (!current) return null

  const hasProgress = index > 0 || checked || correctCount > 0

  const requestExit = () => {
    if (hasProgress && !confirmExit) {
      setConfirmExit(true)
      return
    }
    clearPairTimer()
    setConfirmExit(false)
    setActiveExam(null)
  }

  const canCheck =
    current.type === "sentence-builder"
      ? builtTokens.length > 0
      : current.type === "pair-match"
        ? false
        : selected !== null

  return (
    <div class="mx-auto max-w-2xl space-y-5">
      <div class="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={requestExit}
          class="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-strong"
        >
          <ArrowLeft class="h-3.5 w-3.5" />
          Salir de la sesión
        </button>
        <span class="font-mono text-xs text-faint">
          Reto {String(index + 1).padStart(2, "0")} /{" "}
          {String(questions.length).padStart(2, "0")}
        </span>
      </div>

      {confirmExit && (
        <div
          role="alert"
          class="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-warn-line bg-warn-soft px-4 py-3 text-xs"
        >
          <span class="font-medium text-strong">
            ¿Salir de esta sesión? Se perderá el progreso de este intento.
          </span>
          <div class="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmExit(false)}
              class="btn btn-secondary btn-sm"
            >
              Seguir practicando
            </button>
            <button
              type="button"
              onClick={() => {
                clearPairTimer()
                setConfirmExit(false)
                setActiveExam(null)
              }}
              class="btn btn-outline btn-sm text-err hover:border-err-line"
            >
              Sí, salir
            </button>
          </div>
        </div>
      )}

      <div class="h-1.5 w-full overflow-hidden rounded-full bg-raised">
        <div
          ref={barRef}
          class="h-full rounded-full bg-accent"
          style={{ width: "0%" }}
        />
      </div>

      <div
        ref={cardRef}
        class="panel-xl p-6 sm:p-7"
      >
        <p class="text-[1.0625rem] leading-snug font-semibold text-strong">
          {current.prompt}
        </p>

        {current.sentence && (
          <p class="voice-quote mt-3.5 text-[0.98rem] font-medium text-strong">
            {current.sentence}
          </p>
        )}

        {current.type === "listening" && current.audioText && (
          <div class="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                speakEnglish(current.audioText!, { accent, rate: 1 })
              }
              class="btn btn-primary btn-sm"
            >
              <Volume2 class="h-4 w-4" />
              Escuchar normal (1.0x)
            </button>
            <button
              type="button"
              onClick={() =>
                speakEnglish(current.audioText!, { accent, rate: 0.75 })
              }
              class="btn btn-outline btn-sm"
            >
              Escuchar lento (0.75x)
            </button>
            <span class="hidden text-xs text-faint sm:inline">
              Atajo: <kbd class="kbd">R</kbd>
            </span>
          </div>
        )}

        {current.type === "sentence-builder" && current.tokens && (
          <div class="mt-5 space-y-4">
            <div class="flex min-h-14 flex-wrap items-center gap-2 rounded-lg border border-dashed border-line-strong bg-bg p-3">
              {builtTokens.length === 0 ? (
                <span class="text-xs text-faint">
                  Toca las fichas abajo en el orden exacto...
                </span>
              ) : (
                builtTokens.map((tok, ti) => (
                  <button
                    key={`${tok}-${ti}`}
                    type="button"
                    disabled={checked}
                    onClick={() =>
                      setBuiltTokens((prev) => prev.filter((_, i) => i !== ti))
                    }
                    class="chip chip-active text-sm"
                  >
                    {tok}
                  </button>
                ))
              )}
            </div>

            <div class="flex flex-wrap gap-2">
              {current.tokens.map((tok, ti) => {
                const used = builtTokens.filter((t) => t === tok).length
                const avail = current.tokens!.filter((t) => t === tok).length
                const disabled = checked || used >= avail
                return (
                  <button
                    key={`${tok}-${ti}`}
                    type="button"
                    disabled={disabled}
                    onClick={() => setBuiltTokens((prev) => [...prev, tok])}
                    class="chip text-sm disabled:opacity-30"
                  >
                    {tok}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {current.type === "pair-match" && current.pairs && (
          <div class="mt-5 grid gap-3 sm:grid-cols-2">
            <div class="space-y-2">
              {current.pairs.map((p) => {
                const isMatched = Boolean(matchedPairs[p.left])
                const isPicked = pickedLeft === p.left
                return (
                  <button
                    key={p.left}
                    type="button"
                    disabled={isMatched}
                    aria-pressed={isPicked}
                    onClick={() => setPickedLeft(p.left)}
                    class={`w-full rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                      isMatched
                        ? "callout-ok text-ok opacity-65"
                        : isPicked
                          ? "border-accent bg-active text-accent-strong"
                          : "border-line bg-bg text-strong hover:border-accent-line hover:bg-raised"
                    }`}
                  >
                    {p.left}
                  </button>
                )
              })}
            </div>

            <div class="space-y-2">
              {shuffledRightPairs.map((rightVal) => {
                const isMatched = Object.values(matchedPairs).includes(rightVal)
                const isThisWrong = wrongRightVal === rightVal
                return (
                  <button
                    key={rightVal}
                    type="button"
                    disabled={isMatched || !pickedLeft}
                    onClick={() => handlePairRightClick(rightVal)}
                    class={`w-full rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                      isMatched
                        ? "callout-ok text-ok opacity-65"
                        : isThisWrong
                          ? "callout-err text-err"
                          : "border-line bg-bg text-body hover:border-accent-line hover:bg-raised disabled:opacity-55"
                    }`}
                  >
                    {rightVal}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {current.options &&
          current.type !== "sentence-builder" &&
          current.type !== "pair-match" && (
            <div class="mt-5 grid gap-2.5">
              {current.options.map((opt, optIdx) => {
                const isSelected = selected === opt
                const isRight = opt === current.answer
                let cls =
                  "border-line bg-bg text-body hover:border-accent-line hover:bg-raised hover:text-strong"
                if (checked) {
                  if (isRight) {
                    cls = "callout-ok text-strong font-semibold"
                  } else if (isSelected && !isRight) {
                    cls = "callout-err text-strong"
                  } else {
                    cls = "border-line-soft bg-bg text-faint opacity-65"
                  }
                } else if (isSelected) {
                  cls = "border-accent bg-active text-accent-strong"
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={checked}
                    aria-pressed={isSelected}
                    onClick={() => setSelected(opt)}
                    class={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-[0.92rem] font-medium transition-colors ${cls}`}
                  >
                    <span>{opt}</span>
                    <kbd class="kbd hidden sm:inline-flex">{optIdx + 1}</kbd>
                  </button>
                )
              })}
            </div>
          )}

        {checked && (
          <div
            role="status"
            aria-live="polite"
            class={`mt-5 flex items-start gap-2.5 p-4 text-[0.875rem] ${
              isCorrect ? "callout-ok" : "callout-err"
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-ok" />
            ) : (
              <XCircle class="mt-0.5 h-4 w-4 shrink-0 text-err" />
            )}
            <div class="space-y-1">
              <p class="font-semibold text-strong">
                {isCorrect
                  ? "¡Excelente!"
                  : current.type === "pair-match"
                    ? "Completado con tropiezos — lo añadimos a tu repaso de fallos."
                    : `Respuesta correcta: ${current.answer}`}
              </p>
              <p class="leading-relaxed text-muted">{current.explanation}</p>
            </div>
          </div>
        )}

        <div class="mt-6 flex items-center justify-between gap-2">
          <span class="hidden text-xs text-faint sm:inline">
            {current.type !== "pair-match" &&
              (checked ? (
                <>
                  Pulsa <kbd class="kbd">Enter</kbd> para continuar
                </>
              ) : (
                <>
                  Teclas <kbd class="kbd">1</kbd>–<kbd class="kbd">4</kbd> y{" "}
                  <kbd class="kbd">Enter</kbd>
                </>
              ))}
          </span>
          <div class="ml-auto flex items-center gap-2">
            {!checked ? (
              current.type !== "pair-match" && (
                <button
                  type="button"
                  disabled={!canCheck}
                  onClick={verifyAnswer}
                  class="btn btn-primary"
                >
                  Comprobar
                </button>
              )
            ) : (
              <button
                type="button"
                onClick={goNext}
                class="btn btn-primary"
              >
                <span>
                  {index + 1 >= questions.length
                    ? "Ver resultado"
                    : "Siguiente reto"}
                </span>
                <ArrowRight class="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
