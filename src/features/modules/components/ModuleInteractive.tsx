import gsap from "gsap"
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Brain,
  Briefcase,
  CalendarCheck,
  Check,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Volume2,
  XCircle
} from "lucide-preact"
import { useEffect, useRef, useState } from "preact/hooks"
import type { CefrLevel } from "@/libs/cefr"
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
  section: "understand" | "practice" | "retain"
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

  const hasTraps = props.spanishTraps.length > 0
  const hasUseCases = (props.useCases?.length ?? 0) > 0
  const [detailTab, setDetailTab] = useState<"traps" | "cases">(
    hasTraps ? "traps" : "cases"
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

      const drill = props.quickDrills[drillIdx]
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
        if (drillIdx + 1 < props.quickDrills.length) {
          setDrillIdx((i) => i + 1)
        } else {
          goToPhase("retain")
        }
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [props.section, props.quickDrills, drillIdx, answers])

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
  if (props.section === "understand") {
    return (
      <div class="space-y-12">
        <section aria-label="Ejemplos reales con audio">
          <div class="section-head">
            <h2 class="section-head-title">Escúchalo en inglés real</h2>
            <span class="section-head-rule" />
            <span class="section-head-meta">
              Audio {accent === "en-US" ? "US" : "UK"}
            </span>
          </div>

          <div class="strip-list">
            {props.realHooks.map((hook, idx) => (
              <div
                key={idx}
                class="strip-row flex items-start gap-4"
              >
                <button
                  type="button"
                  onClick={() => speakEnglish(hook.en, { accent, rate: 1 })}
                  aria-label={`Escuchar: ${hook.en}`}
                  title="Escuchar en inglés (1.0x)"
                  class="audio-disc mt-0.5"
                >
                  <Volume2 class="h-4 w-4" />
                </button>

                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-baseline gap-2">
                    <p class="text-[1.06rem] leading-snug font-semibold text-strong">
                      {hook.en}
                    </p>
                    <span class="rounded-full bg-brand-wash px-2.5 py-0.5 font-mono text-xs font-medium text-accent-strong">
                      {hook.highlight}
                    </span>
                  </div>
                  <p class="mt-1 text-[0.9rem] text-muted">{hook.es}</p>
                  {hook.note && (
                    <p class="mt-1.5 text-xs leading-relaxed text-faint">
                      {hook.note}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => speakEnglish(hook.en, { accent, rate: 0.75 })}
                  aria-label={`Escuchar lento: ${hook.en}`}
                  title="Escuchar lento (0.75x)"
                  class="btn btn-ghost btn-sm shrink-0 font-mono text-xs"
                >
                  0.75x
                </button>
              </div>
            ))}
          </div>
        </section>

        {(hasTraps || hasUseCases) && (
          <section aria-label="Trampas y casos reales">
            <div class="mb-5 flex flex-wrap items-center gap-2">
              {hasTraps && (
                <button
                  type="button"
                  aria-pressed={detailTab === "traps"}
                  onClick={() => setDetailTab("traps")}
                  class={`chip ${detailTab === "traps" ? "chip-active" : ""}`}
                >
                  <AlertTriangle
                    class={`h-3.5 w-3.5 ${detailTab === "traps" ? "text-brand-ink" : "text-warn"}`}
                  />
                  <span>Trampas del español ({props.spanishTraps.length})</span>
                </button>
              )}
              {hasUseCases && (
                <button
                  type="button"
                  aria-pressed={detailTab === "cases"}
                  onClick={() => setDetailTab("cases")}
                  class={`chip ${detailTab === "cases" ? "chip-active" : ""}`}
                >
                  <Briefcase
                    class={`h-3.5 w-3.5 ${detailTab === "cases" ? "text-brand-ink" : "text-info"}`}
                  />
                  <span>Casos de uso reales ({props.useCases!.length})</span>
                </button>
              )}
            </div>

            {detailTab === "traps" && hasTraps && (
              <div class="strip-list">
                {props.spanishTraps.map((trap, i) => (
                  <div
                    key={i}
                    class="strip-row space-y-2.5"
                  >
                    <div class="grid gap-2.5 sm:grid-cols-2">
                      <div class="rounded-xl bg-err-soft/75 px-3.5 py-2.5">
                        <span class="block font-mono text-[11px] font-semibold text-err">
                          Evita
                        </span>
                        <span class="mt-0.5 block text-[0.94rem] text-muted line-through decoration-err/55">
                          {trap.wrong}
                        </span>
                      </div>

                      <div class="flex items-center justify-between gap-2 rounded-xl bg-ok-soft/80 px-3.5 py-2.5">
                        <div class="min-w-0">
                          <span class="block font-mono text-[11px] font-semibold text-ok">
                            Di natural
                          </span>
                          <span class="mt-0.5 block text-[0.95rem] font-semibold text-strong">
                            {trap.right}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(trap.right, { accent })}
                          aria-label={`Escuchar forma correcta: ${trap.right}`}
                          class="audio-disc h-9 w-9"
                        >
                          <Volume2 class="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p class="max-w-[62ch] text-[0.86rem] leading-relaxed text-muted">
                      {trap.why}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {detailTab === "cases" && hasUseCases && (
              <div class="strip-list">
                {props.useCases!.map((uc, idx) => (
                  <div
                    key={idx}
                    class="strip-row space-y-2.5"
                  >
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="rounded-full bg-active px-2.5 py-0.5 text-xs font-semibold text-accent-strong">
                        {uc.situation}
                      </span>
                      <span class="text-xs text-faint">{uc.context}</span>
                    </div>

                    <div class="voice-quote flex items-start justify-between gap-3">
                      <div>
                        <p class="font-semibold text-strong">
                          &ldquo;{uc.en}&rdquo;
                        </p>
                        <p class="mt-1 text-[0.88rem] text-muted">{uc.es}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(uc.en, { accent })}
                        aria-label={`Escuchar caso de uso: ${uc.en}`}
                        class="audio-disc h-9 w-9"
                      >
                        <Volume2 class="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p class="text-xs leading-relaxed text-muted">
                      <strong class="font-semibold text-strong">Clave: </strong>
                      {uc.takeaway}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <div
          data-phase-jump
          class="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6"
        >
          <p class="text-sm text-muted">
            ¿Claro el patrón? Ponlo a prueba en un minuto.
          </p>
          <button
            type="button"
            onClick={() => goToPhase("practice")}
            class="btn btn-primary"
          >
            <span>2 · Ir a practicar</span>
            <ArrowRight class="h-4 w-4" />
          </button>
        </div>
      </div>
    )
  }

  /* --------------------------------------------------- FASE 2: PRACTICAR */
  if (props.section === "practice") {
    const totalDrills = props.quickDrills.length
    const drill = props.quickDrills[drillIdx] ?? props.quickDrills[0]
    const answeredCount = Object.keys(answers).length
    const correctDrills = props.quickDrills.filter(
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
          <div>
            <h2 class="font-display text-xl font-semibold text-strong">
              Práctica inmediata
            </h2>
            <p class="text-xs text-muted">
              Un reto a la vez · Atajos <kbd class="kbd">1–4</kbd> y{" "}
              <kbd class="kbd">Enter</kbd>.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-expanded={showRuleHint}
              onClick={() => setShowRuleHint((v) => !v)}
              class="btn btn-ghost btn-sm text-xs"
            >
              <Lightbulb class="h-3.5 w-3.5 text-warn" />
              {showRuleHint ? "Ocultar regla" : "Ver regla clave"}
            </button>

            <div class="flex items-center gap-1.5">
              {props.quickDrills.map((d, idx) => {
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
                  cls =
                    "border-transparent bg-brand text-brand-ink font-semibold"
                }
                return (
                  <button
                    key={d.id}
                    type="button"
                    aria-label={`Ir al reto ${idx + 1}`}
                    aria-current={isCurrent ? "step" : undefined}
                    onClick={() => setDrillIdx(idx)}
                    class={`flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs transition-colors ${cls}`}
                  >
                    {idx + 1}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {showRuleHint && (
          <div class="callout-note p-4 text-xs leading-relaxed text-body">
            <strong class="font-semibold text-accent-strong">
              {props.neverForget.mnemonicTitle}:{" "}
            </strong>
            {props.neverForget.mnemonicRule}
          </div>
        )}

        <div class="h-2 w-full overflow-hidden rounded-full bg-raised">
          <div
            class="h-full rounded-full bg-brand transition-all duration-300"
            style={{
              width: `${Math.round((answeredCount / Math.max(totalDrills, 1)) * 100)}%`
            }}
          />
        </div>

        {drill && (
          <div
            ref={drillCardRef}
            class="study-sheet space-y-5 p-6 sm:p-8"
          >
            <div class="flex items-center justify-between font-mono text-xs text-faint">
              <span>
                Reto {String(drillIdx + 1).padStart(2, "0")} /{" "}
                {String(totalDrills).padStart(2, "0")}
              </span>
              <span>
                Aciertos: <strong class="text-strong">{correctDrills}</strong>
              </span>
            </div>

            <p class="font-display text-[1.2rem] leading-snug font-semibold text-strong">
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
                      class={`flex items-center gap-2.5 rounded-xl border px-4 py-3.5 text-left text-[0.94rem] font-medium transition-colors ${cls}`}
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
                ← Anterior
              </button>

              {drillIdx + 1 < totalDrills ? (
                <button
                  type="button"
                  onClick={() => setDrillIdx((i) => i + 1)}
                  class={`btn btn-sm ${chosen ? "btn-primary" : "btn-outline"}`}
                >
                  <span>Siguiente reto</span>
                  <ArrowRight class="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  data-phase-jump
                  onClick={() => goToPhase("retain")}
                  class="btn btn-primary btn-sm"
                >
                  <span>
                    {allDone
                      ? `3 · Fijar en memoria (${correctDrills}/${totalDrills})`
                      : "3 · Ir a retener"}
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
      class="space-y-12"
    >
      <section aria-label="Cómo nunca olvidarlo">
        <div class="section-head">
          <h2 class="section-head-title flex items-center gap-2">
            <Brain class="h-4 w-4 text-accent" />
            Cómo nunca olvidarlo
          </h2>
          <span class="section-head-rule" />
          <button
            type="button"
            aria-pressed={allRecallSaved}
            onClick={sendRecallToSrs}
            class={`btn btn-sm ${
              allRecallSaved ? "btn-secondary" : "btn-primary"
            }`}
          >
            {allRecallSaved ? (
              <BookmarkCheck class="h-3.5 w-3.5 text-ok" />
            ) : (
              <Bookmark class="h-3.5 w-3.5" />
            )}
            {allRecallSaved
              ? "En tu mazo SRS"
              : `Enviar ${recallCount} tarjetas a SRS`}
          </button>
        </div>

        <div class="callout-note space-y-2.5 p-6">
          <p class="font-display text-[1.12rem] font-semibold text-strong">
            {props.neverForget.mnemonicTitle}
          </p>
          <p class="text-[0.95rem] leading-[1.74] text-body">
            {props.neverForget.mnemonicRule}
          </p>
          <p class="pt-1 text-[0.9rem] text-muted">
            <strong class="font-semibold text-accent-strong">
              Ancla mental:{" "}
            </strong>
            {props.neverForget.visualAnchor}
          </p>
        </div>

        <div class="mt-7">
          <p class="mb-2 text-xs font-medium text-muted">
            Responde en voz alta antes de tocar para revelar:
          </p>
          <div class="strip-list">
            {props.neverForget.recallCards.map((card, i) => {
              const open = Boolean(revealedRecall[i])
              return (
                <div
                  key={i}
                  data-recall={i}
                  class="strip-row"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => revealCard(i)}
                    class="flex w-full items-start justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-panel"
                  >
                    <div class="min-w-0 flex-1">
                      <p class="text-[0.96rem] font-semibold text-strong">
                        {card.front}
                      </p>
                      {open && (
                        <p class="mt-2 text-[0.92rem] leading-relaxed font-medium text-ok">
                          {card.back}
                        </p>
                      )}
                    </div>
                    <span class="shrink-0 font-mono text-xs font-medium text-accent">
                      {open ? "Ocultar" : "Revelar →"}
                    </span>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section aria-label="Rutina diaria">
        <div class="section-head">
          <h2 class="section-head-title flex items-center gap-2">
            <CalendarCheck class="h-4 w-4 text-ok" />
            Rutina diaria
          </h2>
          <span class="section-head-rule" />
          <span class="section-head-meta">{props.dailyPractice.duration}</span>
        </div>

        <ul class="strip-list">
          {props.dailyPractice.habits.map((habit) => {
            const checked = doneHabits.includes(habit.id)
            return (
              <li
                key={habit.id}
                class="strip-row"
              >
                <button
                  type="button"
                  aria-pressed={checked}
                  onClick={() => toggleDailyHabit(habit.id)}
                  class="flex w-full items-start gap-3.5 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-panel"
                >
                  <span
                    class={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      checked
                        ? "border-transparent bg-brand text-brand-ink"
                        : "border-control-border bg-panel"
                    }`}
                  >
                    {checked && <Check class="h-3.5 w-3.5" />}
                  </span>
                  <div class="min-w-0 flex-1">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span
                        class={`text-[0.95rem] font-semibold ${
                          checked ? "text-accent-strong" : "text-strong"
                        }`}
                      >
                        {habit.title}
                      </span>
                      <span class="font-mono text-xs text-faint">
                        {habit.frequency}
                      </span>
                    </div>
                    <p class="mt-0.5 text-[0.88rem] leading-relaxed text-muted">
                      {habit.action}
                    </p>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>

        <div class="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p class="text-sm text-muted">
            Marca esta lección al completar los retos y el patrón.
          </p>
          <button
            type="button"
            aria-pressed={completedModule}
            onClick={() => toggleModuleCompleted(props.slug)}
            class={`btn ${
              completedModule
                ? "callout-ok font-semibold text-ok"
                : "btn-primary"
            }`}
          >
            <CheckCircle2 class="h-4 w-4" />
            {completedModule
              ? "Lección completada"
              : "Marcar lección como completada"}
          </button>
        </div>
      </section>
    </div>
  )
}
