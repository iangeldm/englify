import gsap from "gsap"
import {
  Bookmark,
  BookmarkCheck,
  MessageSquareQuote,
  Volume2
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

export interface ColloquialItem {
  id: string
  expression: string
  ipa: string
  level: CefrLevel
  situation:
    | "daily"
    | "work-casual"
    | "reactions"
    | "emotions"
    | "decisions"
    | "modern-slang"
  es: string
  formalVersion: string
  naturalVersion: string
  casualVersion: string
  example: string
  exampleEs: string
  note: string
}

const SITUATION_LABELS: Record<string, string> = {
  ALL: "Todas las situaciones",
  daily: "Día a día",
  "work-casual": "Trabajo moderno",
  reactions: "Reacciones",
  decisions: "Decisiones",
  emotions: "Emociones",
  "modern-slang": "Slang actual"
}

interface Props {
  items: ColloquialItem[]
  compact?: boolean
  initialSituation?: string
}

export default function ColloquialExplorer({
  items,
  compact = false,
  initialSituation = "daily"
}: Props) {
  const [situation, setSituation] = useState(initialSituation)
  const [registerView, setRegisterView] = useState<
    "formal" | "natural" | "casual"
  >("natural")
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({})
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const gridRef = useRef<HTMLDivElement>(null)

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

  const switchRegister = (next: "formal" | "natural" | "casual") => {
    setRegisterView(next)
    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.querySelectorAll("[data-reg]"),
        { opacity: 0.65, y: 3 },
        { opacity: 1, y: 0, duration: 0.2, stagger: 0.015, ease: "power2.out" }
      )
    }
  }

  const filtered = useMemo(() => {
    const list =
      situation === "ALL"
        ? items
        : items.filter((i) => i.situation === situation)
    return compact ? list.slice(0, 6) : list
  }, [items, situation, compact])

  const toggleSave = (item: ColloquialItem) => {
    if (savedIds[item.id]) {
      removeCardFromDeck(item.id)
    } else {
      saveCardToDeck({
        id: item.id,
        front: item.es,
        back: `${item.expression} — ${item.example}`,
        hint: `Formal: ${item.formalVersion}`,
        audioText: item.example,
        level: item.level,
        deck: "Coloquiales"
      })
    }
  }

  return (
    <section class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <MessageSquareQuote class="h-4 w-4 text-nuance" />
          <h2 class="text-lg font-semibold text-strong">
            Escalera de 3 Registros (Formal · Diario · Street)
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Registro de tono"
          class="inline-flex rounded-md border border-control-border bg-panel p-0.5"
        >
          {(
            [
              { key: "formal", label: "Formal" },
              { key: "natural", label: "Natural Diario" },
              { key: "casual", label: "Casual / Street" }
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={registerView === tab.key}
              onClick={() => switchRegister(tab.key)}
              class={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                registerView === tab.key
                  ? "bg-active text-accent-strong"
                  : "text-muted hover:text-strong"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {!compact && (
        <div
          class="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filtrar por situación"
        >
          {Object.entries(SITUATION_LABELS).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={situation === key}
              onClick={() => setSituation(key)}
              class={`chip ${situation === key ? "chip-active" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Franjas editoriales abiertas sin sobrecarga de cuadros */}
      <div
        ref={gridRef}
        class="strip-list"
      >
        {filtered.map((item) => {
          const activeText =
            registerView === "formal"
              ? item.formalVersion
              : registerView === "casual"
                ? item.casualVersion
                : item.naturalVersion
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
                    {item.expression}
                  </h3>
                  <span class="font-mono text-xs text-info">{item.ipa}</span>
                  <span class="text-xs text-faint">
                    · {SITUATION_LABELS[item.situation]}
                  </span>
                </div>

                <p class="text-[0.94rem] font-medium text-body">{item.es}</p>

                <div
                  data-reg
                  class="voice-quote text-[0.92rem] font-medium text-strong"
                >
                  {activeText}
                </div>

                <p class="text-xs leading-relaxed text-muted">
                  <strong class="font-semibold text-strong">Escena: </strong>
                  {item.example}{" "}
                  <span class="text-faint">({item.exampleEs})</span>
                </p>
                <p class="text-xs text-faint">{item.note}</p>
              </div>

              <div class="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => speakEnglish(activeText, { accent })}
                  aria-label={`Escuchar versión activa de ${item.expression}`}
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
                      ? `Quitar ${item.expression} de Flashcards`
                      : `Guardar ${item.expression} en Flashcards`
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
    </section>
  )
}
