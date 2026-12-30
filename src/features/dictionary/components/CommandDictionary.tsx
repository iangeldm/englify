import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Search,
  Volume2,
  X
} from "lucide-preact"
import { useEffect, useMemo, useRef, useState } from "preact/hooks"
import {
  CEFR_COLOR_VAR,
  DICT_CATEGORY_LABELS,
  type UnifiedDictEntry
} from "@/libs/cefr"
import { OPEN_DICTIONARY_EVENT } from "@/libs/events"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import {
  loadProgress,
  removeCardFromDeck,
  saveCardToDeck,
  subscribeProgress
} from "@/libs/storage"

type LoadStatus = "idle" | "loading" | "ready" | "error"

export default function CommandDictionary() {
  const [entries, setEntries] = useState<UnifiedDictEntry[]>([])
  const [status, setStatus] = useState<LoadStatus>("idle")
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const [mobileView, setMobileView] = useState<"list" | "detail">("list")
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({})
  const [accent, setAccent] = useState<SpeechAccent>("en-US")

  const dialogRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const sync = () => {
      const p = loadProgress()
      const map: Record<string, boolean> = {}
      Object.keys(p.srsCards).forEach((k) => {
        map[k] = true
      })
      setSavedIds(map)
      setAccent(p.preferences.accent)
    }
    sync()
    const unsub = subscribeProgress(sync)

    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((prev) => {
          if (!prev) {
            previousFocusRef.current =
              document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null
          }
          return !prev
        })
      } else if (e.key === "Escape") {
        setOpen(false)
      }
    }
    const onOpenEvent = () => {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null
      setOpen(true)
    }

    window.addEventListener("keydown", onKey)
    window.addEventListener(OPEN_DICTIONARY_EVENT, onOpenEvent)
    return () => {
      unsub()
      window.removeEventListener("keydown", onKey)
      window.removeEventListener(OPEN_DICTIONARY_EVENT, onOpenEvent)
    }
  }, [])

  // El diccionario se descarga la primera vez que se abre el buscador.
  const loadEntries = async () => {
    setStatus("loading")
    try {
      const res = await fetch("/dictionary.json")
      if (!res.ok) throw new Error(String(res.status))
      setEntries((await res.json()) as UnifiedDictEntry[])
      setStatus("ready")
    } catch {
      setStatus("error")
    }
  }

  useEffect(() => {
    if (open && (status === "idle" || status === "error")) void loadEntries()
  }, [open])

  // Bloqueo de scroll, enfoque inicial, trampa de Tab y restauración de foco al cerrar.
  useEffect(() => {
    if (!open) {
      document.body.style.overflow = ""
      setQuery("")
      setActiveIndex(0)
      setMobileView("list")
      previousFocusRef.current?.focus()
      return
    }

    document.body.style.overflow = "hidden"
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20)

    const trapFocus = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !dialogRef.current) return
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      )
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", trapFocus)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener("keydown", trapFocus)
      document.body.style.overflow = ""
    }
  }, [open])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return entries.slice(0, 14)
    return entries
      .filter(
        (e) =>
          e.term.toLowerCase().includes(q) ||
          e.es.toLowerCase().includes(q) ||
          e.detail.toLowerCase().includes(q) ||
          (e.particle && e.particle.toLowerCase() === q)
      )
      .slice(0, 20)
  }, [entries, query])

  useEffect(() => {
    setActiveIndex(0)
    setMobileView("list")
  }, [query])

  // Desplazar automáticamente el elemento activo a la vista con flechas.
  useEffect(() => {
    const el = itemRefs.current[activeIndex]
    el?.scrollIntoView({ block: "nearest" })
  }, [activeIndex])

  const selected = results[activeIndex] ?? results[0]

  const toggleSave = (entry: UnifiedDictEntry) => {
    if (savedIds[entry.id]) {
      removeCardFromDeck(entry.id)
    } else {
      saveCardToDeck({
        id: entry.id,
        front: entry.es,
        back: `${entry.term} (${entry.ipa}) — ${entry.exampleEn}`,
        hint: entry.tip,
        audioText: entry.term.split("(")[0].split("·")[0].trim(),
        level: entry.level,
        deck: DICT_CATEGORY_LABELS[entry.category] ?? "Diccionario"
      })
    }
  }

  if (!open) return null

  return (
    <div
      class="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[8vh]"
      style={{ backgroundColor: "var(--backdrop)" }}
      role="dialog"
      aria-modal="true"
      aria-label="Diccionario rápido"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false)
      }}
    >
      <div
        ref={dialogRef}
        class="flex max-h-[82vh] w-full max-w-[46rem] flex-col overflow-hidden rounded-2xl border border-line bg-panel"
        style={{ boxShadow: "var(--shadow-lg)" }}
      >
        <div class="flex items-center gap-3 border-b border-line bg-bg px-4 py-3">
          <Search class="h-4 w-4 shrink-0 text-accent" />
          <input
            ref={inputRef}
            type="text"
            aria-label="Buscar en el diccionario rápido"
            value={query}
            onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault()
                setActiveIndex((i) =>
                  Math.min(i + 1, Math.max(0, results.length - 1))
                )
              } else if (e.key === "ArrowUp") {
                e.preventDefault()
                setActiveIndex((i) => Math.max(i - 1, 0))
              } else if (e.key === "Enter" && selected) {
                e.preventDefault()
                setMobileView("detail")
                speakEnglish(selected.exampleEn || selected.term, { accent })
              }
            }}
            placeholder="Busca en inglés o español"
            class="w-full bg-transparent text-[0.95rem] text-strong outline-none placeholder:text-faint"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Cerrar diccionario rápido"
            class="btn-icon"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <div class="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-12 md:divide-x md:divide-line">
          <ul
            aria-label="Resultados de búsqueda"
            class={`max-h-[56vh] overflow-y-auto bg-panel p-2 md:col-span-5 ${
              mobileView === "detail" ? "hidden md:block" : "block"
            }`}
          >
            {status === "error" ? (
              <li
                role="alert"
                class="space-y-3 p-4 text-sm text-muted"
              >
                <p>No se pudo cargar el diccionario. Revisa tu conexión.</p>
                <button
                  type="button"
                  onClick={() => void loadEntries()}
                  class="btn btn-secondary btn-sm"
                >
                  Reintentar
                </button>
              </li>
            ) : status !== "ready" ? (
              <li
                role="status"
                class="p-4 text-sm text-muted"
              >
                Cargando diccionario…
              </li>
            ) : results.length === 0 ? (
              <li
                role="status"
                aria-live="polite"
                class="p-4 text-sm text-muted"
              >
                Sin resultados para &ldquo;{query}&rdquo;. Prueba con{" "}
                <strong class="text-strong">up</strong>,{" "}
                <strong class="text-strong">off</strong> o{" "}
                <strong class="text-strong">gonna</strong>.
              </li>
            ) : (
              results.map((item, idx) => (
                <li key={item.id}>
                  <button
                    ref={(el) => {
                      itemRefs.current[idx] = el
                    }}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      setActiveIndex(idx)
                      setMobileView("detail")
                    }}
                    class={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                      idx === activeIndex
                        ? "bg-active font-semibold text-accent-strong"
                        : "text-body hover:bg-raised hover:text-strong"
                    }`}
                  >
                    <div class="min-w-0">
                      <div class="truncate font-medium">{item.term}</div>
                      <div class="truncate text-xs font-normal text-muted">
                        {item.es}
                      </div>
                    </div>
                    <span
                      class="cefr-badge shrink-0"
                      style={`--level-color: ${CEFR_COLOR_VAR[item.level]}`}
                    >
                      {item.level}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>

          <div
            class={`overflow-y-auto bg-bg p-5 md:col-span-7 ${
              mobileView === "list" ? "hidden md:block" : "block"
            }`}
          >
            <button
              type="button"
              onClick={() => setMobileView("list")}
              class="btn btn-ghost btn-sm mb-3 md:hidden"
            >
              <ArrowLeft class="h-3.5 w-3.5" />
              Volver a resultados
            </button>

            {selected ? (
              <div class="space-y-4">
                <div class="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div class="flex items-center gap-2">
                      <span
                        class="cefr-badge"
                        style={`--level-color: ${CEFR_COLOR_VAR[selected.level]}`}
                      >
                        {selected.level}
                      </span>
                      <span class="text-xs text-muted">
                        {DICT_CATEGORY_LABELS[selected.category]}
                      </span>
                    </div>
                    <h3 class="mt-2 text-xl font-semibold tracking-tight text-strong">
                      {selected.term}
                    </h3>
                    <p class="mt-0.5 font-mono text-xs text-info">
                      {selected.ipa}
                    </p>
                  </div>

                  <div class="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(
                          selected.term.split("(")[0].split("·")[0],
                          {
                            accent,
                            rate: 1
                          }
                        )
                      }
                      class="btn btn-secondary btn-sm"
                    >
                      <Volume2 class="h-3.5 w-3.5 text-accent" />
                      Escuchar
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(selected.exampleEn || selected.term, {
                          accent,
                          rate: 0.75
                        })
                      }
                      class="btn btn-outline btn-sm"
                    >
                      Lento
                    </button>
                    <button
                      type="button"
                      aria-pressed={Boolean(savedIds[selected.id])}
                      onClick={() => toggleSave(selected)}
                      class={`btn btn-sm ${
                        savedIds[selected.id] ? "btn-primary" : "btn-outline"
                      }`}
                    >
                      {savedIds[selected.id] ? (
                        <BookmarkCheck class="h-3.5 w-3.5" />
                      ) : (
                        <Bookmark class="h-3.5 w-3.5" />
                      )}
                      {savedIds[selected.id] ? "Guardada" : "Guardar"}
                    </button>
                  </div>
                </div>

                <div>
                  <p class="text-[0.95rem] font-semibold text-strong">
                    {selected.es}
                  </p>
                  <p class="mt-1 text-sm leading-relaxed text-muted">
                    {selected.detail}
                  </p>
                </div>

                {selected.exampleEn && (
                  <div class="voice-quote flex items-start justify-between gap-2">
                    <div>
                      <p class="font-medium text-strong">
                        {selected.exampleEn}
                      </p>
                      <p class="mt-1 text-xs text-muted">
                        {selected.exampleEs}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(selected.exampleEn, { accent })
                      }
                      aria-label="Escuchar ejemplo"
                      class="btn-icon shrink-0"
                    >
                      <Volume2 class="h-3.5 w-3.5 text-accent" />
                    </button>
                  </div>
                )}

                <p class="text-sm leading-relaxed text-muted">
                  <strong class="font-semibold text-strong">
                    Clave práctica:{" "}
                  </strong>
                  {selected.tip}
                </p>
              </div>
            ) : (
              <p class="text-sm text-muted">
                Aquí verás la pronunciación, un ejemplo y cómo usarlo.
              </p>
            )}
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 border-t border-line-soft bg-panel px-4 py-2.5 text-xs text-faint">
          <div class="hidden items-center gap-3 sm:flex">
            <span class="inline-flex items-center gap-1">
              <kbd class="kbd">↑↓</kbd> navegar
            </span>
            <span class="inline-flex items-center gap-1">
              <kbd class="kbd">Enter</kbd> escuchar
            </span>
            <span class="inline-flex items-center gap-1">
              <kbd class="kbd">Esc</kbd> cerrar
            </span>
          </div>
          <a
            href="/dashboard/dictionary"
            onClick={() => setOpen(false)}
            class="font-medium text-accent hover:underline"
          >
            Abrir diccionario completo
          </a>
        </div>
      </div>
    </div>
  )
}
