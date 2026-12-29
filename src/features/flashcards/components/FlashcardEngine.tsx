import gsap from "gsap"
import {
  CheckCircle2,
  Layers,
  Plus,
  RotateCcw,
  RotateCw,
  Trash2,
  Volume2
} from "lucide-preact"
import { useEffect, useMemo, useRef, useState } from "preact/hooks"
import { CEFR_COLOR_VAR, type CefrLevel } from "@/libs/cefr"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import {
  type SrsCard,
  type SrsGrade,
  formatNextInterval,
  isCardDue
} from "@/libs/srs"
import {
  gradeSrsCard,
  loadProgress,
  removeCardFromDeck,
  restoreSrsCard,
  saveCardToDeck,
  subscribeProgress
} from "@/libs/storage"

export interface StarterCard {
  id: string
  front: string
  back: string
  hint?: string
  audioText?: string
  level: CefrLevel
  deck: string
}

interface Props {
  starterDecks: Record<string, StarterCard[]>
}

export default function FlashcardEngine({ starterDecks }: Props) {
  const [cards, setCards] = useState<Record<string, SrsCard>>({})
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const [selectedDeck, setSelectedDeck] = useState<string>("ALL")
  const [flipped, setFlipped] = useState(false)
  const [showAllMode, setShowAllMode] = useState(false)
  const [newFront, setNewFront] = useState("")
  const [newBack, setNewBack] = useState("")
  const [formError, setFormError] = useState("")
  const [showAdd, setShowAdd] = useState(false)
  const [deletedCard, setDeletedCard] = useState<SrsCard | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const undoTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const sync = () => {
      const p = loadProgress()
      setCards(p.srsCards)
      setAccent(p.preferences.accent)
    }
    sync()
    const unsub = subscribeProgress(sync)
    return () => {
      unsub()
      if (undoTimerRef.current !== null) {
        window.clearTimeout(undoTimerRef.current)
      }
    }
  }, [])

  const cardList = useMemo(() => Object.values(cards), [cards])

  const decks = useMemo(() => {
    const names = new Set<string>()
    cardList.forEach((c) => names.add(c.deck))
    return Array.from(names).sort()
  }, [cardList])

  const queue = useMemo(() => {
    return cardList
      .filter((c) => (selectedDeck === "ALL" ? true : c.deck === selectedDeck))
      .filter((c) => (showAllMode ? true : isCardDue(c)))
      .sort((a, b) => a.nextReviewAt - b.nextReviewAt)
  }, [cardList, selectedDeck, showAllMode])

  const current = queue[0]

  const flipCard = () => {
    setFlipped((prev) => !prev)
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { rotateY: -8, opacity: 0.85 },
        { rotateY: 0, opacity: 1, duration: 0.22, ease: "power2.out" }
      )
    }
  }

  const handleGrade = (grade: SrsGrade) => {
    if (!current) return
    gradeSrsCard(current.id, grade)
    setFlipped(false)
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { x: 14, opacity: 0.7 },
        { x: 0, opacity: 1, duration: 0.2, ease: "power2.out" }
      )
    }
  }

  const handleDeleteCurrent = () => {
    if (!current) return
    const snapshot = { ...current }
    removeCardFromDeck(current.id)
    setFlipped(false)
    setDeletedCard(snapshot)
    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current)
    }
    undoTimerRef.current = window.setTimeout(() => {
      setDeletedCard(null)
      undoTimerRef.current = null
    }, 6000)
  }

  const handleUndoDelete = () => {
    if (!deletedCard) return
    restoreSrsCard(deletedCard)
    setDeletedCard(null)
    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current)
      undoTimerRef.current = null
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (document.querySelector('[aria-modal="true"]')) return

      const target = e.target as HTMLElement | null
      if (
        target?.closest("input, textarea, select, [contenteditable='true']") ||
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement ||
        document.activeElement instanceof HTMLSelectElement
      ) {
        return
      }
      if (!current) return

      if (e.code === "Space") {
        // No interferir si el foco está en un botón o enlace interactivo
        if (target?.closest("button, a, [role='button']")) return
        e.preventDefault()
        flipCard()
      } else if (e.key.toLowerCase() === "r") {
        e.preventDefault()
        speakEnglish(current.audioText ?? current.back, { accent })
      } else if (flipped) {
        if (e.key === "1") handleGrade("again")
        else if (e.key === "2") handleGrade("hard")
        else if (e.key === "3") handleGrade("good")
        else if (e.key === "4") handleGrade("easy")
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [current, flipped, accent])

  const loadStarterDeck = (deckName: string) => {
    const items = starterDecks[deckName] ?? []
    items.forEach((item) => saveCardToDeck(item))
    setSelectedDeck(deckName)
    setShowAllMode(false)
  }

  const addCustomCard = (e: Event) => {
    e.preventDefault()
    if (!newFront.trim() || !newBack.trim()) {
      setFormError(
        "Completa tanto el frente en español como el reverso en inglés."
      )
      return
    }
    saveCardToDeck({
      id: `custom-${Date.now()}`,
      front: newFront.trim(),
      back: newBack.trim(),
      audioText: newBack.trim(),
      level: "B1",
      deck: "Mis Tarjetas"
    })
    setNewFront("")
    setNewBack("")
    setFormError("")
    setShowAdd(false)
  }

  const dueCount = cardList.filter((c) => isCardDue(c)).length

  return (
    <div class="space-y-7">
      <header class="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 class="text-[1.7rem] leading-tight font-semibold tracking-[-0.03em] text-strong sm:text-[2rem]">
            Flashcards con Repaso Inteligente
          </h1>
          <p class="mt-2 max-w-[60ch] text-[0.95rem] leading-relaxed text-muted">
            Lee el contexto en español, di la frase en inglés en voz alta y
            voltea con <kbd class="kbd">Espacio</kbd>. Califica con teclas{" "}
            <kbd class="kbd">1</kbd>–<kbd class="kbd">4</kbd> o escucha con{" "}
            <kbd class="kbd">R</kbd>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowAdd((s) => !s)
            setFormError("")
          }}
          aria-expanded={showAdd}
          class="btn btn-secondary btn-sm shrink-0"
        >
          <Plus class="h-3.5 w-3.5 text-accent" />
          Nueva tarjeta personal
        </button>
      </header>

      {deletedCard && (
        <div
          role="status"
          aria-live="polite"
          class="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-warn-line bg-warn-soft px-4 py-3 text-sm"
        >
          <span class="text-strong">
            Tarjeta eliminada:{" "}
            <strong class="font-medium">{deletedCard.front}</strong>
          </span>
          <button
            type="button"
            onClick={handleUndoDelete}
            class="btn btn-secondary btn-sm"
          >
            <RotateCcw class="h-3.5 w-3.5 text-accent" />
            Deshacer
          </button>
        </div>
      )}

      {showAdd && (
        <form
          onSubmit={addCustomCard}
          class="panel grid gap-3 p-4 sm:grid-cols-2"
        >
          <div>
            <label
              for="new-card-front"
              class="mb-1.5 block text-xs font-medium text-muted"
            >
              Frente (español o pista)
            </label>
            <input
              id="new-card-front"
              type="text"
              aria-label="Frente de la tarjeta en español o pista"
              value={newFront}
              onInput={(e) => {
                setNewFront((e.target as HTMLInputElement).value)
                if (formError) setFormError("")
              }}
              placeholder="Ej. Quedarse sin batería..."
              class="field"
            />
          </div>
          <div>
            <label
              for="new-card-back"
              class="mb-1.5 block text-xs font-medium text-muted"
            >
              Reverso (frase real en inglés)
            </label>
            <input
              id="new-card-back"
              type="text"
              aria-label="Reverso de la tarjeta en inglés"
              value={newBack}
              onInput={(e) => {
                setNewBack((e.target as HTMLInputElement).value)
                if (formError) setFormError("")
              }}
              placeholder="Ej. My phone ran out of battery."
              class="field"
            />
          </div>
          {formError && (
            <p
              role="alert"
              class="text-xs font-medium text-err sm:col-span-2"
            >
              {formError}
            </p>
          )}
          <div class="flex justify-end gap-2 sm:col-span-2">
            <button
              type="button"
              onClick={() => {
                setShowAdd(false)
                setFormError("")
              }}
              class="btn btn-ghost btn-sm"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="btn btn-primary btn-sm"
            >
              Guardar en mazo
            </button>
          </div>
        </form>
      )}

      <div class="flex flex-wrap items-center justify-between gap-3">
        <div
          class="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filtrar por mazo"
        >
          <button
            type="button"
            aria-pressed={selectedDeck === "ALL"}
            onClick={() => setSelectedDeck("ALL")}
            class={`chip ${selectedDeck === "ALL" ? "chip-active" : ""}`}
          >
            Todas ({cardList.length})
          </button>
          {decks.map((deck) => (
            <button
              key={deck}
              type="button"
              aria-pressed={selectedDeck === deck}
              onClick={() => setSelectedDeck(deck)}
              class={`chip ${selectedDeck === deck ? "chip-active" : ""}`}
            >
              {deck}
            </button>
          ))}
        </div>

        <label class="flex cursor-pointer items-center gap-2 text-xs font-medium text-muted select-none">
          <input
            type="checkbox"
            checked={showAllMode}
            onChange={(e) =>
              setShowAllMode((e.target as HTMLInputElement).checked)
            }
            class="accent-accent"
          />
          Práctica libre (incluir no vencidas)
        </label>
      </div>

      {cardList.length === 0 ? (
        <section class="panel-xl overflow-hidden">
          <div class="panel-chrome">
            <span class="panel-chrome-title">
              <Layers class="h-4 w-4 text-accent" />
              Carga un mazo práctico en 1 clic
            </span>
            <span class="font-mono text-xs text-faint">Inicio rápido</span>
          </div>
          <div class="p-5 sm:p-6">
            <p class="max-w-[58ch] text-sm text-muted">
              También puedes guardar cualquier término desde el Diccionario, el
              Traductor o la fase de memoria activa de cada módulo.
            </p>
            <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {Object.entries(starterDecks).map(([name, items]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => loadStarterDeck(name)}
                  class="panel-surface group p-4 text-left transition-colors hover:border-accent-line hover:bg-raised"
                >
                  <p class="text-sm font-semibold text-strong group-hover:text-accent">
                    {name}
                  </p>
                  <p class="mt-1 font-mono text-xs text-faint">
                    {items.length} tarjetas · Cargar
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : !current ? (
        <section class="panel-xl p-8 text-center">
          <CheckCircle2 class="mx-auto h-9 w-9 text-ok" />
          <h2 class="mt-3 text-xl font-semibold text-strong">
            ¡Repaso de hoy completado!
          </h2>
          <p class="mt-1.5 text-sm text-muted">
            Tienes {cardList.length} tarjetas en memoria espaciada y 0
            pendientes en este filtro.
          </p>
          <div class="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setShowAllMode(true)}
              class="btn btn-primary btn-sm"
            >
              Seguir en práctica libre
            </button>
            {Object.keys(starterDecks).map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => loadStarterDeck(name)}
                class="btn btn-outline btn-sm"
              >
                + Añadir {name}
              </button>
            ))}
          </div>
        </section>
      ) : (
        <div class="mx-auto max-w-2xl space-y-4">
          <div class="flex items-center justify-between font-mono text-xs text-faint">
            <span>
              En cola: <strong class="text-strong">{queue.length}</strong> (hoy:{" "}
              {dueCount})
            </span>
            <span>
              {current.deck} ·{" "}
              <span style={{ color: CEFR_COLOR_VAR[current.level] }}>
                {current.level}
              </span>{" "}
              · Rep. {current.repetitions}
            </span>
          </div>

          <div
            ref={cardRef}
            class="panel-xl flex min-h-72 flex-col justify-between overflow-hidden transition-colors hover:border-accent-line"
          >
            <div class="panel-chrome">
              <span class="panel-chrome-title">
                {flipped ? "Respuesta en inglés" : "Produce en inglés"}
              </span>

              <div class="flex items-center gap-1.5">
                {flipped && (
                  <button
                    type="button"
                    onClick={() =>
                      speakEnglish(current.audioText ?? current.back, {
                        accent
                      })
                    }
                    aria-label="Escuchar pronunciación en inglés"
                    class="btn btn-secondary btn-sm"
                  >
                    <Volume2 class="h-3.5 w-3.5 text-accent" />
                    <span>Escuchar</span>
                  </button>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={flipCard}
              aria-label={
                flipped
                  ? "Voltear tarjeta al frente en español"
                  : "Mostrar respuesta en inglés"
              }
              class="my-2 flex flex-1 flex-col items-center justify-center px-6 py-8 text-center transition-colors hover:bg-raised/40"
            >
              <p class="text-xl leading-snug font-semibold tracking-tight text-strong sm:text-2xl">
                {flipped ? current.back : current.front}
              </p>
              {current.hint && (
                <p class="mt-3 text-sm text-muted">
                  {flipped
                    ? `Original: ${current.front}`
                    : `Pista: ${current.hint}`}
                </p>
              )}
            </button>

            <div class="flex flex-wrap items-center justify-between gap-2 border-t border-line-soft bg-bg px-4 py-2 text-xs text-faint">
              <span class="inline-flex items-center gap-1.5">
                <RotateCw class="h-3.5 w-3.5" />
                {flipped
                  ? "Califica qué tan fácil fue recordarla"
                  : "Toca la tarjeta o pulsa Espacio para ver la respuesta"}
              </span>

              <button
                type="button"
                onClick={handleDeleteCurrent}
                aria-label="Eliminar esta tarjeta del mazo"
                class="btn btn-ghost btn-sm text-faint hover:text-err"
              >
                <Trash2 class="h-3.5 w-3.5" />
                <span>Eliminar</span>
              </button>
            </div>
          </div>

          {flipped ? (
            <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {(
                [
                  {
                    grade: "again",
                    label: "Otra vez",
                    key: "1",
                    tone: "hover:border-err-line hover:bg-err-soft",
                    labelCls: "text-err"
                  },
                  {
                    grade: "hard",
                    label: "Difícil",
                    key: "2",
                    tone: "hover:border-warn-line hover:bg-warn-soft",
                    labelCls: "text-warn"
                  },
                  {
                    grade: "good",
                    label: "Bien",
                    key: "3",
                    tone: "border-accent-line bg-active",
                    labelCls: "text-accent-strong"
                  },
                  {
                    grade: "easy",
                    label: "Fácil",
                    key: "4",
                    tone: "hover:border-ok-line hover:bg-ok-soft",
                    labelCls: "text-ok"
                  }
                ] as const
              ).map((btn) => (
                <button
                  key={btn.grade}
                  type="button"
                  onClick={() => handleGrade(btn.grade)}
                  class={`panel p-3 text-center transition-colors ${btn.tone}`}
                >
                  <div class="flex items-center justify-center gap-1.5 text-xs font-semibold">
                    <span class={btn.labelCls}>{btn.label}</span>
                    <kbd class="kbd">{btn.key}</kbd>
                  </div>
                  <div class="mt-1 font-mono text-[11px] text-faint">
                    {formatNextInterval(current, btn.grade)}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={flipCard}
              class="btn btn-primary btn-lg w-full"
            >
              Mostrar respuesta (Espacio)
            </button>
          )}

          <div class="border-t border-line pt-4">
            <p class="mb-2.5 text-xs font-medium text-muted">
              Añadir mazos curados adicionales:
            </p>
            <div class="flex flex-wrap gap-1.5">
              {Object.entries(starterDecks).map(([name, items]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => loadStarterDeck(name)}
                  class="chip text-xs"
                >
                  + {name}{" "}
                  <span class="font-mono text-faint">({items.length})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
