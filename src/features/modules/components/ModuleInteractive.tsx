import gsap from "gsap"
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Volume2,
  XCircle
} from "lucide-preact"
import { useEffect, useMemo, useRef, useState } from "preact/hooks"
import type { CefrLevel } from "@/libs/cefr"
import { stableShuffle } from "@/libs/shuffle"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import {
  getTodayCompletedHabits,
  loadProgress,
  saveCardToDeck,
  subscribeProgress,
  toggleDailyHabit,
  toggleModuleCompleted
} from "@/libs/storage"

export interface ModuleInteractiveProps {
  slug: string
  level: CefrLevel
  shortTitle: string
  realHooks: Array<{
    en: string
    es: string
    highlight: string
    note?: string
  }>
  spanishTraps: Array<{
    wrong: string
    right: string
    why: string
  }>
  useCases?: Array<{
    situation: string
    context: string
    en: string
    es: string
    takeaway: string
  }>
  quickDrills: Array<{
    id: string
    type: "choice" | "cloze" | "order" | "error"
    prompt: string
    sentence?: string
    options?: string[]
    answer: string
    explanation: string
  }>
  neverForget: {
    mnemonicTitle: string
    mnemonicRule: string
    visualAnchor: string
    recallCards: Array<{
      front: string
      back: string
      hint?: string
    }>
  }
  dailyPractice: {
    duration: string
    habits: Array<{
      id: string
      title: string
      action: string
      frequency: string
    }>
  }
  /** Lección siguiente, para ofrecerla al terminar. */
  nextHref?: string
  section: "examples" | "details" | "practice" | "retain"
}

function goToPhase(phase: "understand" | "practice" | "retain") {
  window.dispatchEvent(
    new CustomEvent("englify:set-phase", { detail: { phase } })
  )
}

export default function ModuleInteractive(props: ModuleInteractiveProps) {
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const [completedModule, setCompletedModule] = useState(false)
  const [doneHabits, setDoneHabits] = useState<string[]>([])
  const [savedCards, setSavedCards] = useState<Record<string, boolean>>({})

  const useCases = props.useCases ?? []

  // En los datos la respuesta suele ir primero: se mezcla siempre igual por reto.
  const drills = useMemo(
    () =>
      props.quickDrills.map((d) => ({
        ...d,
        options: d.options && stableShuffle(d.options, d.id)
      })),
    [props.quickDrills]
  )
  const [drillIdx, setDrillIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [orderSelected, setOrderSelected] = useState<Record<string, string[]>>(
    {}
  )
  const [showRuleHint, setShowRuleHint] = useState(false)
  const drillCardRef = useRef<HTMLDivElement>(null)

  const [revealedRecall, setRevealedRecall] = useState<Record<number, boolean>>(
    {}
  )
  const recallRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(`englify:drills:${props.slug}`)
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, string>
        if (parsed && typeof parsed === "object") setAnswers(parsed)
      }
    } catch {
      // ignore
    }
  }, [props.slug])

  useEffect(() => {
    if (Object.keys(answers).length === 0) return
    try {
      sessionStorage.setItem(
        `englify:drills:${props.slug}`,
        JSON.stringify(answers)
      )
    } catch {
      // ignore
    }
  }, [answers, props.slug])

  useEffect(() => {
    const sync = () => {
      const p = loadProgress()
      setAccent(p.preferences.accent)
      setCompletedModule(p.completedModules.includes(props.slug))
      setDoneHabits(getTodayCompletedHabits(p))
      const map: Record<string, boolean> = {}
      Object.keys(p.srsCards).forEach((k) => {
        map[k] = true
      })
      setSavedCards(map)
    }
    sync()
    return subscribeProgress(sync)
  }, [props.slug])

  useEffect(() => {
    if (drillCardRef.current) {
      gsap.fromTo(
        drillCardRef.current,
        { y: 6, opacity: 0.85 },
        { y: 0, opacity: 1, duration: 0.2, ease: "power2.out" }
      )
    }
  }, [drillIdx])

  useEffect(() => {
    if (props.section !== "practice") return
    const onKey = (e: KeyboardEvent) => {
      const panel = document.getElementById("panel-practice")
      if (!panel || panel.classList.contains("hidden")) return
      if (document.querySelector('[aria-modal="true"]')) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return

      const drill = drills[drillIdx]
      if (!drill) return
      const chosen = answers[drill.id]

      if (
        !chosen &&
        drill.type !== "order" &&
        drill.options &&
        ["1", "2", "3", "4"].includes(e.key)
      ) {
        const opt = drill.options[Number(e.key) - 1]
        if (opt) {
          e.preventDefault()
          setAnswers((prev) => ({ ...prev, [drill.id]: opt }))
        }
      } else if (chosen && e.key === "Enter" && tag !== "BUTTON") {
        e.preventDefault()
        if (drillIdx + 1 < drills.length) {
          setDrillIdx((i) => i + 1)
        } else {
          goToPhase("retain")
        }
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [props.section, drills, drillIdx, answers])

  const revealCard = (index: number) => {
    setRevealedRecall((prev) => ({ ...prev, [index]: !prev[index] }))
    if (recallRef.current) {
      const el = recallRef.current.querySelector(`[data-recall="${index}"]`)
      if (el) {
        gsap.fromTo(
          el,
          { y: 3, opacity: 0.85 },
          { y: 0, opacity: 1, duration: 0.18, ease: "power2.out" }
        )
      }
    }
  }

  const sendRecallToSrs = () => {
    props.neverForget.recallCards.forEach((card, idx) => {
      saveCardToDeck({
        id: `${props.slug}-rc-${idx}`,
        front: card.front,
        back: card.back,
        hint: card.hint ?? props.neverForget.mnemonicTitle,
        level: props.level,
        deck: props.shortTitle
      })
    })
  }

  /* --------------------------------------------------- FASE 1: ENTENDER */
  if (props.section === "examples") {
    return (
      <section aria-label="Ejemplos con audio">
        <ul class="study-sheet divide-y divide-line-soft px-5 sm:px-7">
          {props.realHooks.map((hook) => (
            <li
              key={hook.en}
              class="flex items-start gap-4 py-5"
            >
              <button
                type="button"
                onClick={() => speakEnglish(hook.en, { accent, rate: 1 })}
                aria-label={`Escuchar: ${hook.en}`}
                class="audio-disc h-11 w-11"
              >
                <Volume2 class="h-5 w-5" />
              </button>
              <div class="min-w-0 flex-1">
                <p
                  lang="en"
                  class="text-[1.15rem] leading-snug font-semibold text-strong"
                >
                  {hook.en}
                </p>
                <p class="mt-1 text-muted">{hook.es}</p>
                {hook.note && (
                  <p class="mt-1.5 text-sm text-accent">{hook.note}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => speakEnglish(hook.en, { accent, rate: 0.75 })}
                aria-label={`Escuchar lento: ${hook.en}`}
                class="btn btn-ghost btn-sm shrink-0"
              >
                Lento
              </button>
            </li>
          ))}
        </ul>
      </section>
    )
  }

  if (props.section === "details") {
    return (
      <div>
        {props.spanishTraps.length > 0 && (
          <details class="fold">
            <summary>Errores comunes</summary>
            <ul class="fold-body space-y-7">
              {props.spanishTraps.map((trap) => (
                <li key={trap.wrong}>
                  <p class="flex items-start gap-2.5 text-muted">
                    <XCircle
                      aria-label="Evita"
                      class="mt-1 h-5 w-5 shrink-0 text-err"
                    />
                    <span class="line-through decoration-err/60">
                      {trap.wrong}
                    </span>
                  </p>
                  <p class="mt-1 flex items-start gap-2.5 text-[1.08rem] font-semibold text-strong">
                    <CheckCircle2
                      aria-label="Di"
                      class="mt-1 h-5 w-5 shrink-0 text-ok"
                    />
                    <button
                      type="button"
                      onClick={() => speakEnglish(trap.right, { accent })}
                      aria-label={`Escuchar: ${trap.right}`}
                      class="inline-flex items-start gap-2 text-left hover:text-accent"
                    >
                      {trap.right}
                      <Volume2 class="mt-1 h-4.5 w-4.5 shrink-0 text-accent" />
                    </button>
                  </p>
                  <p class="mt-1 max-w-[60ch] pl-[1.9rem] text-muted">
                    {trap.why}
                  </p>
                </li>
              ))}
            </ul>
          </details>
        )}

        {useCases.length > 0 && (
          <details class="fold">
            <summary>En la vida real</summary>
            <ul class="fold-body space-y-7">
              {useCases.map((uc) => (
                <li
                  key={uc.en}
                  class="flex items-start gap-4"
                >
                  <button
                    type="button"
                    onClick={() => speakEnglish(uc.en, { accent })}
                    aria-label={`Escuchar: ${uc.en}`}
                    class="audio-disc"
                  >
                    <Volume2 class="h-4.5 w-4.5" />
                  </button>
                  <div class="min-w-0">
                    <p class="text-sm font-semibold text-accent">
                      {uc.situation}
                    </p>
                    <p
                      lang="en"
                      class="text-[1.08rem] leading-snug font-semibold text-strong"
                    >
                      {uc.en}
                    </p>
                    <p class="mt-1 text-muted">{uc.es}</p>
                    <p class="mt-1.5 max-w-[60ch] text-sm text-body">
                      {uc.takeaway}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </details>
        )}

        <button
          type="button"
          data-phase-jump
          onClick={() => goToPhase("practice")}
          class="btn btn-primary btn-lg mt-8 w-full sm:w-auto"
        >
          Ir a practicar
          <ArrowRight class="h-5 w-5" />
        </button>
      </div>
    )
  }

  /* --------------------------------------------------- FASE 2: PRACTICAR */
  if (props.section === "practice") {
    const totalDrills = drills.length
    const drill = drills[drillIdx] ?? drills[0]
    const answeredCount = Object.keys(answers).length
    const correctDrills = drills.filter(
      (d) => answers[d.id] === d.answer
    ).length
    const chosen = drill ? answers[drill.id] : undefined
    const isCorrect = drill ? chosen === drill.answer : false
    const currentOrder = drill ? (orderSelected[drill.id] ?? []) : []
    const allDone = answeredCount >= totalDrills

    return (
      <section
        aria-label="Práctica inmediata paso a paso"
        class="space-y-5"
      >
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-1.5">
            {drills.map((d, idx) => {
              const ans = answers[d.id]
              const ok = ans === d.answer
              const isCurrent = idx === drillIdx
              let cls =
                "border-line bg-panel text-muted hover:border-line-strong hover:text-strong"
              if (ans) {
                cls = ok
                  ? "border-ok-line bg-ok-soft text-ok"
                  : "border-err-line bg-err-soft text-err"
              }
              if (isCurrent) {
                cls = "border-brand bg-active text-accent-strong"
              }
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-label={`Ir al reto ${idx + 1}`}
                  aria-current={isCurrent ? "step" : undefined}
                  onClick={() => setDrillIdx(idx)}
                  class={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-colors ${cls}`}
                >
                  {idx + 1}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            aria-expanded={showRuleHint}
            onClick={() => setShowRuleHint((v) => !v)}
            class="btn btn-ghost btn-sm"
          >
            <Lightbulb class="h-4.5 w-4.5" />
            {showRuleHint ? "Ocultar pista" : "Pista"}
          </button>
        </div>

        {showRuleHint && (
          <div class="callout-note p-4 text-body">
            <strong class="font-semibold text-accent-strong">
              {props.neverForget.mnemonicTitle}:{" "}
            </strong>
            {props.neverForget.mnemonicRule}
          </div>
        )}

        {drill && (
          <div
            ref={drillCardRef}
            class="study-sheet space-y-5 p-6 sm:p-8"
          >
            <p class="font-display text-[1.35rem] leading-snug font-semibold text-strong">
              {drill.prompt}
            </p>

            {drill.sentence && (
              <p class="voice-quote font-medium">{drill.sentence}</p>
            )}

            {drill.type === "order" && drill.options ? (
              <div class="space-y-3">
                <div class="flex min-h-14 flex-wrap items-center gap-1.5 rounded-2xl border border-dashed border-control-border bg-bg p-3">
                  {currentOrder.length === 0 ? (
                    <span class="text-xs text-faint">
                      Toca las palabras en orden para armar la frase...
                    </span>
                  ) : (
                    currentOrder.map((word, wi) => (
                      <button
                        key={`${word}-${wi}`}
                        type="button"
                        disabled={Boolean(chosen)}
                        onClick={() =>
                          setOrderSelected((prev) => ({
                            ...prev,
                            [drill.id]: currentOrder.filter((_, i) => i !== wi)
                          }))
                        }
                        class="chip chip-active text-sm"
                      >
                        {word}
                      </button>
                    ))
                  )}
                </div>

                <div class="flex flex-wrap gap-1.5">
                  {drill.options.map((word, wi) => {
                    const usedCount = currentOrder.filter(
                      (w) => w === word
                    ).length
                    const totalCount = drill.options!.filter(
                      (w) => w === word
                    ).length
                    const disabled = Boolean(chosen) || usedCount >= totalCount
                    return (
                      <button
                        key={`${word}-${wi}`}
                        type="button"
                        disabled={disabled}
                        onClick={() =>
                          setOrderSelected((prev) => ({
                            ...prev,
                            [drill.id]: [...currentOrder, word]
                          }))
                        }
                        class="chip text-sm disabled:opacity-30"
                      >
                        {word}
                      </button>
                    )
                  })}
                </div>

                {!chosen && (
                  <div class="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      disabled={currentOrder.length === 0}
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [drill.id]: currentOrder.join(" ")
                        }))
                      }
                      class="btn btn-primary btn-sm"
                    >
                      Comprobar frase
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setOrderSelected((prev) => ({
                          ...prev,
                          [drill.id]: []
                        }))
                      }
                      class="btn btn-ghost btn-sm"
                    >
                      <RotateCcw class="h-3.5 w-3.5" />
                      Reiniciar
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div class="grid gap-2.5 sm:grid-cols-2">
                {(drill.options ?? []).map((opt, optIdx) => {
                  const selected = chosen === opt
                  const isRightOpt = opt === drill.answer
                  let cls =
                    "border-line bg-bg text-body hover:border-brand hover:bg-raised hover:text-strong"
                  if (chosen) {
                    if (isRightOpt) {
                      cls = "callout-ok text-strong font-semibold"
                    } else if (selected && !isRightOpt) {
                      cls = "callout-err text-strong"
                    } else {
                      cls = "border-line-soft bg-bg text-faint opacity-55"
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(chosen)}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [drill.id]: opt }))
                      }
                      class={`flex min-h-13 items-center gap-2.5 rounded-xl border px-4 py-3 text-left font-medium transition-colors ${cls}`}
                    >
                      <kbd class="kbd hidden sm:inline-flex">{optIdx + 1}</kbd>
                      <span>{opt}</span>
                    </button>
                  )
                })}
              </div>
            )}

            <div
              role="status"
              aria-live="polite"
            >
              {chosen && (
                <div
                  class={`flex items-start gap-2.5 p-4 text-[0.9rem] ${
                    isCorrect ? "callout-ok" : "callout-err"
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-ok" />
                  ) : (
                    <XCircle class="mt-0.5 h-4 w-4 shrink-0 text-err" />
                  )}
                  <div>
                    <p class="font-semibold text-strong">
                      {isCorrect
                        ? "Correcto."
                        : `Respuesta correcta: ${drill.answer}`}
                    </p>
                    <p class="mt-0.5 leading-relaxed text-muted">
                      {drill.explanation}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div class="flex items-center justify-between border-t border-line-soft pt-4">
              <button
                type="button"
                disabled={drillIdx === 0}
                onClick={() => setDrillIdx((i) => Math.max(0, i - 1))}
                class="btn btn-ghost btn-sm"
              >
                Anterior
              </button>

              {drillIdx + 1 < totalDrills ? (
                <button
                  type="button"
                  onClick={() => setDrillIdx((i) => i + 1)}
                  class={`btn ${chosen ? "btn-primary" : "btn-outline"}`}
                >
                  <span>Siguiente</span>
                  <ArrowRight class="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  data-phase-jump
                  onClick={() => goToPhase("retain")}
                  class="btn btn-primary"
                >
                  <span>
                    {allDone
                      ? `Ir a recordar (${correctDrills} de ${totalDrills} bien)`
                      : "Ir a recordar"}
                  </span>
                  <ArrowRight class="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </section>
    )
  }

  /* --------------------------------------------------- FASE 3: RETENER */
  const recallCount = props.neverForget.recallCards.length
  const allRecallSaved = props.neverForget.recallCards.every(
    (_, idx) => savedCards[`${props.slug}-rc-${idx}`]
  )

  return (
    <div
      ref={recallRef}
      class="space-y-9"
    >
      <section
        aria-label="El truco"
        class="rounded-[var(--radius-xl)] bg-active p-6 sm:p-8"
      >
        <h2 class="font-display text-[1.6rem] leading-tight font-semibold tracking-[-0.025em] text-strong">
          {props.neverForget.mnemonicTitle}
        </h2>
        <p class="mt-3 max-w-[60ch] text-body">
          {props.neverForget.mnemonicRule}
        </p>
        <p class="mt-3 max-w-[60ch] text-sm text-accent-strong">
          <strong class="font-semibold">Imagínalo: </strong>
          {props.neverForget.visualAnchor}
        </p>
      </section>

      <section aria-label="Tarjetas de repaso">
        <h2 class="section-title mb-3">Responde en voz alta</h2>
        <ul class="row-list">
          {props.neverForget.recallCards.map((card, i) => {
            const open = Boolean(revealedRecall[i])
            return (
              <li
                key={card.front}
                data-recall={i}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => revealCard(i)}
                  class="row-link"
                >
                  <span class="min-w-0 flex-1">
                    <span class="row-link-title">{card.front}</span>
                    {open && (
                      <span class="mt-1 block font-semibold text-ok">
                        {card.back}
                      </span>
                    )}
                  </span>
                  <span class="shrink-0 text-sm font-semibold text-accent">
                    {open ? "Ocultar" : "Ver"}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        <button
          type="button"
          disabled={allRecallSaved}
          onClick={sendRecallToSrs}
          class="btn btn-outline mt-4"
        >
          {allRecallSaved ? (
            <BookmarkCheck class="h-4.5 w-4.5" />
          ) : (
            <Bookmark class="h-4.5 w-4.5" />
          )}
          {allRecallSaved
            ? "Guardadas en tus tarjetas"
            : `Guardar estas ${recallCount} tarjetas`}
        </button>
      </section>

      <details class="fold border-t border-line">
        <summary>Rutina para esta semana</summary>
        <ul class="fold-body space-y-1">
          {props.dailyPractice.habits.map((habit) => {
            const checked = doneHabits.includes(habit.id)
            return (
              <li key={habit.id}>
                <button
                  type="button"
                  aria-pressed={checked}
                  onClick={() => toggleDailyHabit(habit.id)}
                  class="flex w-full items-start gap-3.5 rounded-xl p-3 text-left transition-colors hover:bg-raised"
                >
                  <span
                    class={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                      checked
                        ? "bg-ok-soft text-ok"
                        : "border-2 border-control-border"
                    }`}
                  >
                    {checked && (
                      <Check
                        class="h-4 w-4"
                        strokeWidth={3}
                      />
                    )}
                  </span>
                  <span class="min-w-0">
                    <span class="row-link-title">{habit.title}</span>
                    <span class="row-link-line">{habit.action}</span>
                    <span class="mt-0.5 block text-sm text-accent">
                      {habit.frequency}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </details>

      {completedModule ? (
        <div class="callout-ok flex flex-wrap items-center justify-between gap-4 p-5">
          <p class="flex items-center gap-2 text-lg font-semibold text-strong">
            <CheckCircle2 class="h-6 w-6 text-ok" />
            Lección completada
          </p>
          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleModuleCompleted(props.slug)}
              class="btn btn-ghost"
            >
              Deshacer
            </button>
            {props.nextHref && (
              <a
                href={props.nextHref}
                class="btn btn-primary"
              >
                Siguiente lección
                <ArrowRight class="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => toggleModuleCompleted(props.slug)}
          class="btn btn-primary btn-lg w-full sm:w-auto"
        >
          <Check class="h-5 w-5" />
          Terminar lección
        </button>
      )}
    </div>
  )
}
