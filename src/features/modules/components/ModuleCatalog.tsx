import {
  Check,
  ChevronRight,
  Compass,
  Search,
  SlidersHorizontal,
  X
} from "lucide-preact"
import { useEffect, useMemo, useState } from "preact/hooks"
import { CATEGORY_LABELS, CEFR_LEVELS, type CefrLevel } from "@/libs/cefr"
import { loadProgress, subscribeProgress } from "@/libs/storage"

export interface ModuleCardData {
  slug: string
  title: string
  shortTitle: string
  summary: string
  level: CefrLevel
  category: string
  estimatedMinutes: number
}

interface Props {
  modules: ModuleCardData[]
}

const LEVEL_KEYS = [...CEFR_LEVELS.map((l) => l.level), "ALL"] as const

type LevelKey = (typeof LEVEL_KEYS)[number]

/** Minúsculas y sin tildes, para que «articulos» encuentre «Artículos». */
const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")

export default function ModuleCatalog({ modules }: Props) {
  const [query, setQuery] = useState("")
  const [level, setLevel] = useState<LevelKey>("A1")
  const [category, setCategory] = useState("ALL")
  const [onlyPending, setOnlyPending] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [completed, setCompleted] = useState<Set<string>>(new Set())

  useEffect(() => {
    const done = new Set(loadProgress().completedModules)
    setCompleted(done)

    const param = new URLSearchParams(window.location.search).get("level")
    const fromUrl = LEVEL_KEYS.find((k) => k === param)
    const next = modules.find((m) => !done.has(m.slug))
    if (fromUrl) setLevel(fromUrl)
    else if (next) setLevel(next.level)

    return subscribeProgress((p) => setCompleted(new Set(p.completedModules)))
  }, [modules])

  const nextSlug = modules.find((m) => !completed.has(m.slug))?.slug
  const searching = query.trim() !== ""
  const activeLevel: LevelKey = searching ? "ALL" : level
  const activeFilters = (category !== "ALL" ? 1 : 0) + (onlyPending ? 1 : 0)

  const groups = useMemo(() => {
    const q = fold(query.trim())
    const visible = modules.filter((m) => {
      if (activeLevel !== "ALL" && m.level !== activeLevel) return false
      if (category !== "ALL" && m.category !== category) return false
      if (onlyPending && completed.has(m.slug)) return false
      if (!q) return true
      return fold(
        `${m.title} ${m.shortTitle} ${m.summary} ${CATEGORY_LABELS[m.category] ?? ""}`
      ).includes(q)
    })
    return CEFR_LEVELS.map((meta) => ({
      ...meta,
      items: visible.filter((m) => m.level === meta.level)
    })).filter((g) => g.items.length > 0)
  }, [modules, activeLevel, category, onlyPending, completed, query])

  const reset = () => {
    setQuery("")
    setCategory("ALL")
    setOnlyPending(false)
    setLevel("ALL")
  }

  return (
    <div>
      <h1 class="page-title">Lecciones</h1>

      <div class="mt-6 flex gap-2">
        <div class="relative flex-1">
          <Search class="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-accent" />
          <input
            type="text"
            aria-label="Buscar una lección"
            value={query}
            onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
            placeholder="Buscar un tema"
            class="field pr-11 pl-11"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Limpiar búsqueda"
              class="absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-muted hover:text-strong"
            >
              <X class="h-4.5 w-4.5" />
            </button>
          )}
        </div>
        <button
          type="button"
          aria-expanded={showFilters}
          aria-controls="filtros"
          onClick={() => setShowFilters((v) => !v)}
          class={`btn btn-outline h-11 ${activeFilters > 0 ? "chip-active" : ""}`}
        >
          <SlidersHorizontal class="h-4.5 w-4.5" />
          <span class="sr-only sm:not-sr-only">
            Filtrar{activeFilters > 0 ? ` (${activeFilters})` : ""}
          </span>
        </button>
      </div>

      {showFilters && (
        <div
          id="filtros"
          class="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[var(--radius-lg)] bg-raised p-3"
        >
          <select
            aria-label="Área"
            value={category}
            onChange={(e) => setCategory((e.target as HTMLSelectElement).value)}
            class="field sm:w-56"
          >
            <option value="ALL">Todas las áreas</option>
            {Object.entries(CATEGORY_LABELS)
              .filter(([key]) => modules.some((m) => m.category === key))
              .map(([key, label]) => (
                <option
                  key={key}
                  value={key}
                >
                  {label}
                </option>
              ))}
          </select>
          <label class="flex min-h-10 cursor-pointer items-center gap-2.5 text-[0.95rem] text-strong select-none">
            <input
              type="checkbox"
              checked={onlyPending}
              onChange={(e) =>
                setOnlyPending((e.target as HTMLInputElement).checked)
              }
              class="h-4.5 w-4.5 accent-accent"
            />
            Solo pendientes
          </label>
        </div>
      )}

      <div
        role="group"
        aria-label="Nivel"
        class="segmented mt-4 flex w-full"
      >
        {LEVEL_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={activeLevel === key}
            onClick={() => {
              setQuery("")
              setLevel(key)
            }}
            class="!px-1"
          >
            {key === "ALL" ? "Todas" : key}
          </button>
        ))}
      </div>

      <div
        role="status"
        aria-live="polite"
        class="sr-only"
      >
        {groups.reduce((n, g) => n + g.items.length, 0)} lecciones encontradas
      </div>

      {groups.length === 0 ? (
        <div class="py-16 text-center">
          <p class="font-semibold text-strong">Ninguna lección coincide.</p>
          <button
            type="button"
            onClick={reset}
            class="btn btn-secondary mt-4"
          >
            Ver todas
          </button>
        </div>
      ) : (
        <div class="mt-9 space-y-12">
          {groups.map((group) => {
            const inLevel = modules.filter((m) => m.level === group.level)
            const done = inLevel.filter((m) => completed.has(m.slug)).length
            return (
              <section
                key={group.level}
                aria-label={`Nivel ${group.level}`}
              >
                <div class="mb-3 flex items-baseline justify-between gap-3">
                  <h2 class="section-title">
                    {group.level} · {group.name}
                  </h2>
                  <span class="shrink-0 text-sm text-muted">
                    {done} de {inLevel.length}
                  </span>
                </div>

                <ol class="row-list">
                  {group.items.map((mod) => {
                    const isDone = completed.has(mod.slug)
                    const isNext = mod.slug === nextSlug
                    return (
                      <li key={mod.slug}>
                        <a
                          href={`/dashboard/modules/${mod.slug}`}
                          class={`row-link ${isNext ? "bg-active hover:bg-active" : ""}`}
                        >
                          <span
                            class={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                              isDone
                                ? "bg-ok-soft text-ok"
                                : "border-2 border-control-border"
                            }`}
                          >
                            {isDone && (
                              <Check
                                aria-label="Completada"
                                class="h-4 w-4"
                                strokeWidth={3}
                              />
                            )}
                          </span>
                          <span class="min-w-0 flex-1">
                            <span class="row-link-title">{mod.shortTitle}</span>
                            {(isNext || searching) && (
                              <span class="row-link-line">{mod.summary}</span>
                            )}
                          </span>
                          <span class="shrink-0 text-sm text-muted">
                            {mod.estimatedMinutes} min
                          </span>
                          <ChevronRight class="hidden h-5 w-5 shrink-0 text-faint sm:block" />
                        </a>
                      </li>
                    )
                  })}
                </ol>
              </section>
            )
          })}
        </div>
      )}

      <a
        href="/dashboard/modules/how-to-never-forget"
        class="back-link mt-10"
      >
        <Compass class="h-4.5 w-4.5 text-accent" />
        Guía: cómo estudiar para no olvidar
      </a>
    </div>
  )
}
