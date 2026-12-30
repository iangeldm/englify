import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  HelpCircle,
  Search,
  Volume2,
  X
} from "lucide-preact"
import { useEffect, useMemo, useRef, useState } from "preact/hooks"
import {
  CEFR_COLOR_VAR,
  CEFR_LEVELS,
  type CefrLevel,
  DICT_CATEGORY_LABELS,
  DICT_TOPIC_LABELS,
  REGISTER_LABELS,
  type UnifiedDictEntry
} from "@/libs/cefr"
import { searchDictionary } from "@/libs/dictionary-search"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import {
  loadProgress,
  removeCardFromDeck,
  saveCardToDeck,
  subscribeProgress
} from "@/libs/storage"

interface Props {
  entries: UnifiedDictEntry[]
}

const IPA_QUICK_GUIDE = [
  { sym: "/ə/", hint: "vocal neutra muy corta (schwa: about, gonna)" },
  { sym: "/ɪ/", hint: "«i» corta relajada (sit, in, pick)" },
  { sym: "/iː/", hint: "«i» larga tensa (see, meet)" },
  { sym: "/θ/ · /ð/", hint: "lengua entre dientes (think vs. this)" },
  { sym: "/ˈ/", hint: "marca la sílaba fuerte que sigue" }
]

export default function DictionaryExplorer({ entries }: Props) {
  const [query, setQuery] = useState("")
  const [level, setLevel] = useState<CefrLevel | "ALL">("ALL")
  const [category, setCategory] = useState<string>("ALL")
  const [topic, setTopic] = useState<string>("ALL")
  const [limit, setLimit] = useState(50)
  const [selectedId, setSelectedId] = useState<string>(entries[0]?.id ?? "")
  const [showIpaHelp, setShowIpaHelp] = useState(false)
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({})
  const [accent, setAccent] = useState<SpeechAccent>("en-US")

  const detailRef = useRef<HTMLElement>(null)
  const listTopRef = useRef<HTMLDivElement>(null)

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
    return subscribeProgress(sync)
  }, [])

  useEffect(() => {
    setLimit(50)
  }, [query, level, category, topic])

  const filtered = useMemo(() => {
    const pool = entries.filter(
      (e) =>
        (level === "ALL" || e.level === level) &&
        (category === "ALL" || e.category === category) &&
        (topic === "ALL" || e.topic === topic)
    )
    return searchDictionary(pool, query)
  }, [entries, query, level, category, topic])

  const selected = useMemo(
    () => filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? null,
    [filtered, selectedId]
  )

  const handleSelectEntry = (id: string) => {
    setSelectedId(id)
    if (window.innerWidth < 1024) {
      window.setTimeout(() => {
        detailRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        })
      }, 30)
    }
  }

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

  const jumpToRelated = (word: string) => {
    setLevel("ALL")
    setCategory("ALL")
    setTopic("ALL")
    setQuery(word)
    const match = entries.find(
      (e) => e.term.toLowerCase() === word.toLowerCase()
    )
    if (match) handleSelectEntry(match.id)
  }

  const visibleEntries = filtered.slice(0, limit)
  const hasMore = filtered.length > visibleEntries.length

  return (
    <div class="space-y-7">
      <h1 class="page-title">¿Qué palabra buscas?</h1>

      <section class="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:flex lg:items-center">
        <div class="relative sm:col-span-3 lg:flex-1">
          <Search class="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-accent" />
          <input
            type="text"
            aria-label="Buscar palabra o expresión en el diccionario"
            value={query}
            onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
            placeholder="Escribe en inglés o español"
            class="field pr-10 pl-10"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Limpiar búsqueda"
              class="absolute top-1/2 right-3 -translate-y-1/2 text-faint hover:text-strong"
            >
              <X class="h-4 w-4" />
            </button>
          )}
        </div>

        <select
          aria-label="Filtrar por tema"
          value={topic}
          onChange={(e) => setTopic((e.target as HTMLSelectElement).value)}
          class="field lg:w-44"
        >
          <option value="ALL">Todos los temas</option>
          {Object.entries(DICT_TOPIC_LABELS).map(([key, label]) => (
            <option
              key={key}
              value={key}
            >
              {label}
            </option>
          ))}
        </select>

        <select
          aria-label="Filtrar por nivel CEFR"
          value={level}
          onChange={(e) =>
            setLevel((e.target as HTMLSelectElement).value as CefrLevel | "ALL")
          }
          class="field lg:w-44"
        >
          <option value="ALL">Todos los niveles</option>
          {CEFR_LEVELS.map((l) => (
            <option
              key={l.level}
              value={l.level}
            >
              {l.level} · {l.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Filtrar por categoría"
          value={category}
          onChange={(e) => setCategory((e.target as HTMLSelectElement).value)}
          class="field lg:w-44"
        >
          <option value="ALL">Todos los tipos</option>
          {Object.entries(DICT_CATEGORY_LABELS).map(([key, label]) => (
            <option
              key={key}
              value={key}
            >
              {label}
            </option>
          ))}
        </select>
      </section>

      {filtered.length === 0 ? (
        <div
          role="status"
          aria-live="polite"
          class="border-t border-line py-12 text-center"
        >
          <p class="text-sm font-semibold text-strong">
            No hay coincidencias con esos filtros.
          </p>
          <p class="mt-1 text-xs text-muted">
            Prueba quitando un filtro o buscando una palabra más corta.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("")
              setLevel("ALL")
              setCategory("ALL")
              setTopic("ALL")
            }}
            class="btn btn-secondary btn-sm mt-4"
          >
            Ver todo el diccionario
          </button>
        </div>
      ) : (
        <div
          ref={listTopRef}
          class="grid grid-cols-1 items-start gap-8 border-t border-line pt-6 lg:grid-cols-12"
        >
          {/* Lista izquierda escaneable */}
          <div class="min-w-0 lg:col-span-5">
            <div
              role="status"
              aria-live="polite"
              class="mb-2 flex items-center justify-between text-xs text-faint"
            >
              <span>{filtered.length} palabras y expresiones</span>
            </div>

            <ul class="max-h-[65vh] divide-y divide-line-soft overflow-y-auto pr-1">
              {visibleEntries.map((entry) => {
                const isSelected = selected?.id === entry.id
                const isSaved = Boolean(savedIds[entry.id])
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      aria-current={isSelected ? "true" : undefined}
                      onClick={() => handleSelectEntry(entry.id)}
                      class={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isSelected ? "bg-active" : "hover:bg-panel"
                      }`}
                    >
                      <div class="min-w-0">
                        <div class="flex items-center gap-2">
                          <span
                            class={`truncate text-[0.94rem] font-semibold ${
                              isSelected ? "text-accent-strong" : "text-strong"
                            }`}
                          >
                            {entry.term}
                          </span>
                          {isSaved && (
                            <BookmarkCheck
                              class={`h-3.5 w-3.5 shrink-0 ${
                                isSelected ? "text-accent-strong" : "text-ok"
                              }`}
                            />
                          )}
                        </div>
                        <p
                          class={`mt-0.5 truncate text-sm ${
                            isSelected ? "text-body" : "text-muted"
                          }`}
                        >
                          {entry.es}
                        </p>
                      </div>
                      <span
                        class="cefr-badge shrink-0"
                        style={`--level-color: ${CEFR_COLOR_VAR[entry.level]}`}
                      >
                        {entry.level}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            {hasMore && (
              <button
                type="button"
                onClick={() => setLimit((n) => n + 50)}
                class="btn btn-outline btn-sm mt-3 w-full"
              >
                Cargar más ({filtered.length - visibleEntries.length} restantes)
              </button>
            )}
          </div>

          {/* Ficha de lectura derecha (con salto suave en móvil) */}
          {selected && (
            <article
              ref={detailRef}
              class="study-sheet min-w-0 scroll-mt-20 space-y-6 p-6 sm:p-7 lg:sticky lg:top-[5.25rem] lg:col-span-7"
            >
              <button
                type="button"
                onClick={() =>
                  listTopRef.current?.scrollIntoView({ behavior: "smooth" })
                }
                class="btn btn-ghost btn-sm lg:hidden"
              >
                <ArrowLeft class="h-3.5 w-3.5" />
                Volver a la lista
              </button>

              <div class="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span
                      class="cefr-badge"
                      style={`--level-color: ${CEFR_COLOR_VAR[selected.level]}`}
                    >
                      {selected.level}
                    </span>
                    <span class="text-xs font-medium text-muted">
                      {DICT_CATEGORY_LABELS[selected.category]}
                    </span>
                    <span class="text-xs text-faint">
                      · {REGISTER_LABELS[selected.register]}
                    </span>
                  </div>
                  <h2 class="mt-3 text-2xl font-semibold tracking-tight text-strong sm:text-[1.75rem]">
                    {selected.term}
                  </h2>
                  <div class="mt-1 flex items-center gap-2">
                    <p class="font-mono text-sm text-info">{selected.ipa}</p>
                    <button
                      type="button"
                      aria-expanded={showIpaHelp}
                      onClick={() => setShowIpaHelp((v) => !v)}
                      class="inline-flex items-center gap-1 text-xs text-faint hover:text-strong"
                    >
                      <HelpCircle class="h-3.5 w-3.5" />
                      <span>Guía IPA</span>
                    </button>
                  </div>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      speakEnglish(
                        selected.term.split("(")[0].split("·")[0].trim(),
                        { accent, rate: 1 }
                      )
                    }
                    class="btn btn-primary btn-sm"
                  >
                    <Volume2 class="h-3.5 w-3.5" />
                    Escuchar
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      speakEnglish(
                        selected.exampleEn ||
                          selected.term.split("(")[0].trim(),
                        { accent, rate: 0.75 }
                      )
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
                      savedIds[selected.id] ? "btn-secondary" : "btn-outline"
                    }`}
                  >
                    {savedIds[selected.id] ? (
                      <BookmarkCheck class="h-3.5 w-3.5 text-ok" />
                    ) : (
                      <Bookmark class="h-3.5 w-3.5" />
                    )}
                    {savedIds[selected.id] ? "Guardada" : "Guardar"}
                  </button>
                </div>
              </div>

              {showIpaHelp && (
                <div class="panel space-y-1.5 p-3.5 text-xs">
                  <p class="font-semibold text-strong">
                    Cómo leer los símbolos de pronunciación (IPA):
                  </p>
                  <ul class="grid gap-1 sm:grid-cols-2">
                    {IPA_QUICK_GUIDE.map((item) => (
                      <li
                        key={item.sym}
                        class="text-muted"
                      >
                        <span class="mr-1.5 font-mono text-info">
                          {item.sym}
                        </span>
                        {item.hint}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div class="space-y-1.5">
                <p class="text-lg font-semibold text-strong">{selected.es}</p>
                <p class="text-[0.94rem] leading-relaxed text-muted">
                  {selected.detail}
                </p>
              </div>

              {selected.examples.length > 0 && (
                <div class="space-y-2">
                  <h3 class="text-sm font-semibold text-strong">Ejemplos</h3>
                  <div class="strip-list">
                    {selected.examples.map((ex, i) => (
                      <div
                        key={i}
                        class="strip-row flex items-start justify-between gap-3"
                      >
                        <div>
                          <p class="text-[0.98rem] font-medium text-strong">
                            {ex.en}
                          </p>
                          <p class="mt-0.5 text-sm text-muted">{ex.es}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(ex.en, { accent })}
                          aria-label={`Escuchar ejemplo: ${ex.en}`}
                          class="btn-icon shrink-0"
                        >
                          <Volume2 class="h-3.5 w-3.5 text-accent" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div class="callout-note p-4 text-[0.9rem] leading-relaxed text-body">
                <strong class="font-semibold text-accent-strong">
                  Clave de uso:{" "}
                </strong>
                {selected.tip}
              </div>

              {selected.related && selected.related.length > 0 && (
                <div class="flex flex-wrap items-center gap-2 pt-1">
                  <span class="font-mono text-xs text-faint">
                    Relacionados:
                  </span>
                  {selected.related.map((rel) => (
                    <button
                      key={rel}
                      type="button"
                      onClick={() => jumpToRelated(rel)}
                      class="chip text-xs"
                    >
                      <span>{rel}</span>
                      <ArrowRight class="h-3 w-3 text-accent" />
                    </button>
                  ))}
                </div>
              )}
            </article>
          )}
        </div>
      )}
    </div>
  )
}
