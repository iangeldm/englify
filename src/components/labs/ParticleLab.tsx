import gsap from "gsap"
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  GitBranch,
  RotateCcw,
  Timer,
  Volume2,
  XCircle
} from "lucide-preact"
import { useEffect, useMemo, useRef, useState } from "preact/hooks"
import { CEFR_COLOR_VAR, type CefrLevel } from "@/libs/cefr"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import {
  loadProgress,
  recordGameHighScore,
  removeCardFromDeck,
  saveCardToDeck,
  subscribeProgress
} from "@/libs/storage"

export interface PhrasalItem {
  id: string
  verb: string
  particle: string
  phrase: string
  ipa: string
  level: CefrLevel
  separable: "separable" | "inseparable" | "three-word"
  es: string
  particleLogic: string
  example: string
  exampleEs: string
  pronounRight: string
  pronounWrong?: string
  register: "neutral" | "casual" | "formal"
}

interface Props {
  items: PhrasalItem[]
  startInGame?: boolean
}

const PARTICLE_GROUPS: Array<{ label: string; particles: string[] }> = [
  { label: "Dirección", particles: ["up", "down", "back", "away"] },
  { label: "Contacto y espacio", particles: ["in", "out", "on", "off"] },
  { label: "Cruce", particles: ["over", "through"] }
]

export default function ParticleLab({ items, startInGame = false }: Props) {
  const [tab, setTab] = useState<"explore" | "rush">(
    startInGame ? "rush" : "explore"
  )
  // Enfocado en una partícula a la vez para captar su lógica espacial sin ruido.
  const [particle, setParticle] = useState("up")
  const [verbFilter, setVerbFilter] = useState("ALL")
  const [showPronounMode, setShowPronounMode] = useState(true)
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({})
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const [bestScore, setBestScore] = useState(0)

  const [rushActive, setRushActive] = useState(false)
  const [timeLeft, setTimeLeft] = useState(60)
  const [score, setScore] = useState(0)
  const [rushItem, setRushItem] = useState<PhrasalItem | null>(null)
  const [rushFeedback, setRushFeedback] = useState<"ok" | "err" | null>(null)
  const [missedRushItems, setMissedRushItems] = useState<PhrasalItem[]>([])
  const [savedMissed, setSavedMissed] = useState(false)
  const rushCardRef = useRef<HTMLDivElement>(null)
  const rushTimerRef = useRef<number | null>(null)

  const clearRushTimer = () => {
    if (rushTimerRef.current !== null) {
      window.clearTimeout(rushTimerRef.current)
      rushTimerRef.current = null
    }
  }

  useEffect(() => {
    const sync = () => {
      const p = loadProgress()
      setAccent(p.preferences.accent)
      setBestScore(p.gameHighScores["particle-rush"] ?? 0)
      const map: Record<string, boolean> = {}
      Object.keys(p.srsCards).forEach((k) => {
        map[k] = true
      })
      setSavedIds(map)
    }
    sync()
    const unsub = subscribeProgress(sync)
    return () => {
      unsub()
      clearRushTimer()
    }
  }, [])

  const coreVerbs = useMemo(() => {
    const counts: Record<string, number> = {}
    items.forEach((i) => {
      counts[i.verb] = (counts[i.verb] ?? 0) + 1
    })
    return [
      "ALL",
      ...Object.entries(counts)
        .filter(([, n]) => n >= 2)
        .sort((a, b) => b[1] - a[1])
        .map(([v]) => v)
    ]
  }, [items])

  const filtered = useMemo(() => {
    return items.filter((i) => {
      if (particle !== "ALL" && i.particle !== particle) return false
      if (verbFilter !== "ALL" && i.verb !== verbFilter) return false
      return true
    })
  }, [items, particle, verbFilter])

  const pickRandomRush = (excludeId?: string) => {
    const pool = items.filter((i) => i.id !== excludeId)
    return pool[Math.floor(Math.random() * pool.length)] ?? items[0] ?? null
  }

  const rushOptions = useMemo(() => {
    if (!rushItem) return []
    const unique = new Set<string>([rushItem.particle])
    const candidates = [
      "up",
      "down",
      "off",
      "on",
      "in",
      "out",
      "over",
      "away",
      "back"
    ]
    for (const c of candidates) {
      if (unique.size >= 4) break
      if (c !== rushItem.particle) unique.add(c)
    }
    return Array.from(unique).sort((a, b) => a.localeCompare(b))
  }, [rushItem])

  useEffect(() => {
    if (!rushActive) return
    const timer = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearRushTimer()
          setRushActive(false)
          setRushFeedback(null)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [rushActive])

  useEffect(() => {
    if (!rushActive && timeLeft === 0 && score > 0) {
      recordGameHighScore("particle-rush", score)
    }
  }, [rushActive, timeLeft, score])

  const startRush = () => {
    clearRushTimer()
    setScore(0)
    setTimeLeft(60)
    setRushFeedback(null)
    setMissedRushItems([])
    setSavedMissed(false)
    setRushItem(pickRandomRush())
    setRushActive(true)
  }

  const stopRush = () => {
    clearRushTimer()
    setRushActive(false)
    setRushFeedback(null)
    setTimeLeft(60)
  }

  const answerRush = (chosenParticle: string) => {
    if (!rushItem || !rushActive || rushFeedback !== null) return
    const ok = chosenParticle === rushItem.particle
    setRushFeedback(ok ? "ok" : "err")
    if (ok) {
      setScore((s) => s + 1)
    } else {
      setMissedRushItems((prev) =>
        prev.some((p) => p.id === rushItem.id) ? prev : [...prev, rushItem]
      )
    }
    if (rushCardRef.current) {
      gsap.fromTo(
        rushCardRef.current,
        { scale: 0.99 },
        { scale: 1, duration: 0.18, ease: "power2.out" }
      )
    }
    const answeredId = rushItem.id
    clearRushTimer()
    rushTimerRef.current = window.setTimeout(() => {
      setRushFeedback(null)
      setRushItem(pickRandomRush(answeredId))
      rushTimerRef.current = null
    }, 340)
  }

  // Atajos 1-4 durante Particle Rush
  useEffect(() => {
    if (tab !== "rush" || !rushActive || !rushItem) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (document.querySelector('[aria-modal="true"]')) return
      const target = e.target as HTMLElement | null
      if (
        target?.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return
      }
      if (["1", "2", "3", "4"].includes(e.key)) {
        const opt = rushOptions[Number(e.key) - 1]
        if (opt) {
          e.preventDefault()
          answerRush(opt)
        }
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [tab, rushActive, rushItem, rushOptions, rushFeedback])

  const saveMissedToSrs = () => {
    missedRushItems.forEach((item) => {
      saveCardToDeck({
        id: item.id,
        front: item.es,
        back: `${item.phrase} — ${item.example}`,
        hint: `${item.particleLogic} · ${item.pronounRight}`,
        audioText: item.example,
        level: item.level,
        deck: "Phrasal Verbs"
      })
    })
    setSavedMissed(true)
  }

  const toggleSave = (item: PhrasalItem) => {
    if (savedIds[item.id]) {
      removeCardFromDeck(item.id)
    } else {
      saveCardToDeck({
        id: item.id,
        front: item.es,
        back: `${item.phrase} — ${item.example}`,
        hint: `${item.particleLogic} · ${item.pronounRight}`,
        audioText: item.example,
        level: item.level,
        deck: "Phrasal Verbs"
      })
    }
  }

  return (
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <GitBranch class="h-4 w-4 text-accent" />
          <h2 class="text-lg font-semibold text-strong">
            Explorador de Partículas ({items.length})
          </h2>
        </div>

        <div
          class="flex items-center gap-1.5"
          role="group"
          aria-label="Modo de phrasal verbs"
        >
          <button
            type="button"
            aria-pressed={tab === "explore"}
            onClick={() => setTab("explore")}
            class={`chip ${tab === "explore" ? "chip-active" : ""}`}
          >
            Explorar
          </button>
          <button
            type="button"
            aria-pressed={tab === "rush"}
            onClick={() => setTab("rush")}
            class={`chip ${tab === "rush" ? "chip-active" : ""}`}
          >
            <Timer class="h-3.5 w-3.5 text-accent" />
            Particle Rush 60s
          </button>
        </div>
      </div>

      {tab === "rush" ? (
        <div class="mx-auto max-w-xl space-y-4">
          <div
            ref={rushCardRef}
            class="panel-xl overflow-hidden text-center"
          >
            <div class="panel-chrome font-mono text-xs">
              <span class="text-muted">
                Tiempo: <strong class="text-strong">{timeLeft}s</strong>
              </span>
              <span class="text-muted">
                Aciertos: <strong class="text-ok">{score}</strong>
              </span>
              <span class="text-muted">
                Récord: <strong class="text-accent">{bestScore}</strong>
              </span>
            </div>

            <div class="p-6 sm:p-7">
              {!rushActive ? (
                <div class="py-5">
                  <h3 class="text-2xl font-semibold text-strong">
                    {timeLeft === 0
                      ? `¡Fin! Lograste ${score} aciertos`
                      : "Particle Rush (60 segundos)"}
                  </h3>
                  <p class="mx-auto mt-2 max-w-[44ch] text-sm text-muted">
                    Elige la partícula exacta (up, down, off, on, in, out...) lo
                    más rápido posible. También puedes usar teclas{" "}
                    <kbd class="kbd">1</kbd>–<kbd class="kbd">4</kbd>.
                  </p>
                  <div class="mt-6 flex flex-wrap justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={startRush}
                      class="btn btn-primary"
                    >
                      {timeLeft === 0
                        ? "Jugar otra ronda"
                        : "Empezar ronda de 60s"}
                    </button>
                    {timeLeft === 0 && missedRushItems.length > 0 && (
                      <button
                        type="button"
                        disabled={savedMissed}
                        onClick={saveMissedToSrs}
                        class="btn btn-outline"
                      >
                        <Bookmark class="h-4 w-4 text-accent" />
                        {savedMissed
                          ? "Fallos guardados en SRS"
                          : `Enviar ${missedRushItems.length} fallos a SRS`}
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                rushItem && (
                  <div class="space-y-4">
                    <p class="text-xs text-muted">{rushItem.particleLogic}</p>
                    <p class="text-3xl font-semibold tracking-tight text-strong">
                      {rushItem.verb} <span class="text-accent">___</span>
                    </p>
                    <p class="text-[0.95rem] font-medium text-body">
                      {rushItem.es}
                    </p>

                    <div class="grid grid-cols-2 gap-2.5 pt-2">
                      {rushOptions.map((opt, idx) => (
                        <button
                          key={opt}
                          type="button"
                          disabled={rushFeedback !== null}
                          onClick={() => answerRush(opt)}
                          class="btn btn-outline btn-lg justify-between font-mono uppercase hover:border-accent-line hover:bg-active hover:text-accent-strong disabled:opacity-60"
                        >
                          <span>{opt}</span>
                          <kbd class="kbd">{idx + 1}</kbd>
                        </button>
                      ))}
                    </div>

                    <div
                      role="status"
                      aria-live="polite"
                      class="min-h-6"
                    >
                      {rushFeedback && (
                        <p
                          class={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                            rushFeedback === "ok" ? "text-ok" : "text-err"
                          }`}
                        >
                          {rushFeedback === "ok" ? (
                            <>
                              <CheckCircle2 class="h-4 w-4" /> ¡Exacto!{" "}
                              {rushItem.phrase}
                            </>
                          ) : (
                            <>
                              <XCircle class="h-4 w-4" /> Era: {rushItem.phrase}
                            </>
                          )}
                        </p>
                      )}
                    </div>

                    <div class="flex justify-center gap-2 border-t border-line-soft pt-3">
                      <button
                        type="button"
                        onClick={startRush}
                        class="btn btn-ghost btn-sm"
                      >
                        <RotateCcw class="h-3.5 w-3.5" />
                        Reiniciar
                      </button>
                      <button
                        type="button"
                        onClick={stopRush}
                        class="btn btn-ghost btn-sm text-faint"
                      >
                        Terminar ronda
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          {!rushActive && timeLeft === 0 && missedRushItems.length > 0 && (
            <section class="panel p-5">
              <div class="section-head">
                <h3 class="section-head-title text-sm">Repaso de fallos</h3>
                <span class="section-head-rule" />
                <span class="section-head-meta">{missedRushItems.length}</span>
              </div>
              <ul class="mt-3 divide-y divide-line-soft text-sm">
                {missedRushItems.map((m) => (
                  <li
                    key={m.id}
                    class="flex items-center justify-between gap-3 py-2.5"
                  >
                    <div>
                      <p class="font-semibold text-strong">
                        {m.phrase}{" "}
                        <span class="font-normal text-muted">— {m.es}</span>
                      </p>
                      <p class="mt-0.5 text-xs text-faint">{m.example}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(m.example, { accent })}
                      aria-label={`Escuchar ${m.phrase}`}
                      class="btn-icon shrink-0"
                    >
                      <Volume2 class="h-3.5 w-3.5 text-accent" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      ) : (
        <div class="space-y-5">
          <div class="space-y-3">
            <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
              {PARTICLE_GROUPS.map((group) => (
                <div
                  key={group.label}
                  class="flex flex-wrap items-center gap-1.5"
                  role="group"
                  aria-label={`Partículas de ${group.label}`}
                >
                  <span class="text-[11px] font-medium text-faint">
                    {group.label}:
                  </span>
                  {group.particles.map((p) => (
                    <button
                      key={p}
                      type="button"
                      aria-pressed={particle === p}
                      onClick={() => setParticle(p)}
                      class={`chip font-mono uppercase ${
                        particle === p ? "chip-active" : ""
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              ))}
              <button
                type="button"
                aria-pressed={particle === "ALL"}
                onClick={() => setParticle("ALL")}
                class={`chip ${particle === "ALL" ? "chip-active" : ""}`}
              >
                Todas ({items.length})
              </button>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <select
                  aria-label="Filtrar por verbo base"
                  value={verbFilter}
                  onChange={(e) =>
                    setVerbFilter((e.target as HTMLSelectElement).value)
                  }
                  class="field h-8 w-44 text-xs"
                >
                  {coreVerbs.map((v) => (
                    <option
                      key={v}
                      value={v}
                    >
                      {v === "ALL" ? "Todos los verbos" : `Verbo: ${v}`}
                    </option>
                  ))}
                </select>
                <span class="font-mono text-xs text-faint">
                  {filtered.length} resultados
                </span>
              </div>

              <label class="flex cursor-pointer items-center gap-2 text-xs font-medium text-muted select-none">
                <input
                  type="checkbox"
                  checked={showPronounMode}
                  onChange={(e) =>
                    setShowPronounMode((e.target as HTMLInputElement).checked)
                  }
                  class="accent-accent"
                />
                Regla del pronombre
              </label>
            </div>
          </div>

          <div class="strip-list">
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
                      <h3 class="text-[1.08rem] font-semibold text-strong">
                        {item.phrase}
                      </h3>
                      <span class="font-mono text-xs text-info">
                        {item.ipa}
                      </span>
                      <span class="rounded bg-active px-1.5 py-0.5 font-mono text-[11px] font-semibold text-accent-strong uppercase">
                        {item.particle}
                      </span>
                      <span class="text-xs text-faint">
                        {item.separable === "separable"
                          ? "Separable"
                          : item.separable === "three-word"
                            ? "3 palabras"
                            : "Inseparable"}
                      </span>
                    </div>

                    <p class="text-[0.94rem] font-medium text-strong">
                      {item.es}
                    </p>
                    <p class="text-xs text-muted">{item.particleLogic}</p>

                    <div class="voice-quote text-sm">
                      <p class="font-medium text-strong">{item.example}</p>
                      <p class="mt-0.5 text-xs text-muted">{item.exampleEs}</p>
                    </div>

                    {showPronounMode && (
                      <div class="flex flex-wrap items-center gap-3 font-mono text-xs">
                        <span class="font-medium text-ok">
                          Di: {item.pronounRight}
                        </span>
                        {item.pronounWrong && (
                          <span class="text-err line-through">
                            {item.pronounWrong}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div class="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.example, { accent })}
                      aria-label={`Escuchar ejemplo de ${item.phrase}`}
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
                          ? `Quitar ${item.phrase} de Flashcards`
                          : `Guardar ${item.phrase} en Flashcards`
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
        </div>
      )}
    </div>
  )
}
