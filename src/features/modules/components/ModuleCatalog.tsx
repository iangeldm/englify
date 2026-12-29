import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  FlaskConical,
  Search,
  Sparkles,
  X
} from "lucide-preact"
import { useEffect, useMemo, useState } from "preact/hooks"
import {
  CATEGORY_LABELS,
  CEFR_COLOR_VAR,
  CEFR_LEVELS,
  type CefrLevel
} from "@/libs/cefr"
import { loadProgress, subscribeProgress } from "@/libs/storage"

export interface ModuleCardData {
  slug: string
  title: string
  shortTitle: string
  summary: string
  level: CefrLevel
  order: number
  category: string
  featured: boolean
  estimatedMinutes: number
  labType: string
}

interface Props {
  modules: ModuleCardData[]
}

const LAB_LABELS: Record<string, string> = {
  "prepositions-3d": "Lab 3D",
  "particles-3d": "Lab 3D",
  "tense-timeline": "Línea de tiempo",
  "reduction-morph": "Decodificador",
  "register-compare": "3 Registros"
}

const padNum = (n: number) => String(n).padStart(2, "0")

export default function ModuleCatalog({ modules }: Props) {
  const studyModules = useMemo(
    () => modules.filter((m) => m.slug !== "how-to-never-forget"),
    [modules]
  )

  const [query, setQuery] = useState("")
  const [level, setLevel] = useState<CefrLevel | "ALL">("A1")
  const [category, setCategory] = useState<string>("ALL")
  const [onlyPending, setOnlyPending] = useState(false)
  const [completed, setCompleted] = useState<string[]>([])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const paramLevel = params.get("level") as CefrLevel | "ALL" | null
    if (
      paramLevel === "ALL" ||
      (paramLevel && CEFR_LEVELS.some((item) => item.level === paramLevel))
    ) {
      setLevel(paramLevel)
    }
    const p = loadProgress()
    setCompleted(p.completedModules)
    if (!paramLevel) {
      const doneSet = new Set(p.completedModules)
      const next = studyModules.find((m) => !doneSet.has(m.slug))
      if (next) setLevel(next.level)
    }
    return subscribeProgress((prog) => setCompleted(prog.completedModules))
  }, [studyModules])

  const completedSet = useMemo(() => new Set(completed), [completed])
  const completedCount = studyModules.filter((m) =>
    completedSet.has(m.slug)
  ).length
  const pct =
    studyModules.length > 0
      ? Math.round((completedCount / studyModules.length) * 100)
      : 0

  const effectiveLevel = query.trim() ? "ALL" : level

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return studyModules.filter((m) => {
      if (effectiveLevel !== "ALL" && m.level !== effectiveLevel) return false
      if (category !== "ALL" && m.category !== category) return false
      if (onlyPending && completedSet.has(m.slug)) return false
      if (!q) return true
      return (
        m.title.toLowerCase().includes(q) ||
        m.shortTitle.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        (CATEGORY_LABELS[m.category] ?? "").toLowerCase().includes(q)
      )
    })
  }, [studyModules, effectiveLevel, category, onlyPending, completedSet, query])

  const groupedByLevel = useMemo(() => {
    const groups: Array<{
      level: CefrLevel
      name: string
      stage: string
      focus: string
      items: ModuleCardData[]
    }> = []
    for (const meta of CEFR_LEVELS) {
      const items = filtered.filter((m) => m.level === meta.level)
      if (items.length > 0) {
        groups.push({
          level: meta.level,
          name: meta.name,
          stage: meta.stage,
          focus: meta.focus,
          items
        })
      }
    }
    return groups
  }, [filtered])

  return (
    <div class="mx-auto max-w-[48rem] space-y-9">
      <header class="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 class="font-display text-[1.9rem] leading-tight font-semibold tracking-[-0.03em] text-strong sm:text-[2.2rem]">
            Ruta de aprendizaje A1 → C2
          </h1>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            {studyModules.length} lecciones ordenadas paso a paso. Elige un
            nivel o busca cualquier tema.
          </p>
        </div>

        <div class="shrink-0 sm:min-w-[12.5rem]">
          <div class="flex items-center justify-between text-xs">
            <span class="text-muted">Avance total</span>
            <span class="font-mono font-semibold text-strong">
              {completedCount}/{studyModules.length} ({pct}%)
            </span>
          </div>
          <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-raised">
            <div
              class="h-full rounded-full bg-brand transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </header>

      <section
        aria-label="Selector de nivel y búsqueda"
        class="space-y-4"
      >
        <div class="flex flex-wrap items-center gap-1.5">
          {CEFR_LEVELS.map((l) => {
            const lvlMods = studyModules.filter((m) => m.level === l.level)
            const lvlDone = lvlMods.filter((m) =>
              completedSet.has(m.slug)
            ).length
            const active = effectiveLevel === l.level
            return (
              <button
                key={l.level}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setQuery("")
                  setLevel(l.level)
                }}
                class={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs transition-colors ${
                  active
                    ? "border-transparent bg-brand font-semibold text-brand-ink"
                    : "border-line bg-panel text-muted hover:border-line-strong hover:text-strong"
                }`}
              >
                <span
                  class="font-mono font-bold"
                  style={
                    active ? undefined : { color: CEFR_COLOR_VAR[l.level] }
                  }
                >
                  {l.level}
                </span>
                <span
                  class={`font-mono text-[11px] ${
                    active ? "text-brand-ink/75" : "text-faint"
                  }`}
                >
                  {lvlDone}/{lvlMods.length}
                </span>
              </button>
            )
          })}

          <button
            type="button"
            aria-pressed={effectiveLevel === "ALL"}
            onClick={() => setLevel("ALL")}
            class={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs transition-colors ${
              effectiveLevel === "ALL"
                ? "border-transparent bg-brand font-semibold text-brand-ink"
                : "border-line bg-panel text-muted hover:border-line-strong hover:text-strong"
            }`}
          >
            <span>Todos</span>
            <span
              class={`font-mono text-[11px] ${
                effectiveLevel === "ALL" ? "text-brand-ink/75" : "text-faint"
              }`}
            >
              {studyModules.length}
            </span>
          </button>
        </div>

        <div class="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div class="relative flex-1">
            <Search class="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-accent" />
            <input
              type="text"
              aria-label="Buscar módulo por tema"
              value={query}
              onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
              placeholder={`Buscar en las ${studyModules.length} lecciones (ej. reuniones, phrasal, IPA)...`}
              class="field pr-9 pl-10"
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
            aria-label="Filtrar por área"
            value={category}
            onChange={(e) => setCategory((e.target as HTMLSelectElement).value)}
            class="field sm:w-44"
          >
            <option value="ALL">Todas las áreas</option>
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <option
                key={key}
                value={key}
              >
                {label}
              </option>
            ))}
          </select>

          <label class="flex shrink-0 cursor-pointer items-center gap-2 px-1 text-xs font-medium text-muted select-none">
            <input
              type="checkbox"
              checked={onlyPending}
              onChange={(e) =>
                setOnlyPending((e.target as HTMLInputElement).checked)
              }
              class="accent-brand"
            />
            Solo pendientes
          </label>
        </div>
      </section>

      {groupedByLevel.length === 0 ? (
        <div
          role="status"
          aria-live="polite"
          class="border-t border-line py-12 text-center"
        >
          <p class="text-sm font-semibold text-strong">
            No hay lecciones con esos filtros.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("")
              setCategory("ALL")
              setOnlyPending(false)
              setLevel("ALL")
            }}
            class="btn btn-secondary btn-sm mt-3"
          >
            Mostrar todas
          </button>
        </div>
      ) : (
        <div class="space-y-12">
          {groupedByLevel.map((group) => {
            const groupDone = group.items.filter((m) =>
              completedSet.has(m.slug)
            ).length
            return (
              <section key={group.level}>
                <div class="mb-2 flex flex-wrap items-center gap-2.5">
                  <span
                    class="cefr-badge"
                    style={`--level-color: ${CEFR_COLOR_VAR[group.level]}`}
                  >
                    {group.level}
                  </span>
                  <h2 class="font-display text-lg font-semibold text-strong">
                    {group.name}
                  </h2>
                  <span class="text-xs text-faint">· {group.stage}</span>
                  <span class="hidden h-px flex-1 bg-line-soft sm:block" />
                  <span class="font-mono text-xs text-faint">
                    {groupDone}/{group.items.length} listos
                  </span>
                </div>
                <p class="mb-4 text-sm leading-relaxed text-muted">
                  {group.focus}
                </p>

                <ol class="strip-list">
                  {group.items.map((mod, idx) => {
                    const isDone = completedSet.has(mod.slug)
                    const labLabel = LAB_LABELS[mod.labType]
                    return (
                      <li
                        key={mod.slug}
                        class="strip-row py-2"
                      >
                        <a
                          href={`/dashboard/modules/${mod.slug}`}
                          class="group grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-x-3 gap-y-1.5 rounded-xl px-3 py-2.5 transition-colors hover:bg-panel sm:grid-cols-[1.5rem_2rem_minmax(0,1fr)_auto] sm:items-center"
                        >
                          <span class="mt-0.5 sm:mt-0">
                            {isDone ? (
                              <CheckCircle2 class="h-4 w-4 text-ok" />
                            ) : (
                              <Circle class="h-4 w-4 text-control-border group-hover:text-accent" />
                            )}
                          </span>

                          <span class="hidden font-mono text-xs text-faint sm:inline">
                            {padNum(idx + 1)}
                          </span>

                          <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                              <h3 class="text-[0.98rem] font-semibold text-strong group-hover:text-accent">
                                {mod.title}
                              </h3>
                              {mod.featured && (
                                <span class="inline-flex items-center gap-1 rounded-full bg-active px-2 py-0.5 text-[11px] font-semibold text-accent-strong">
                                  <Sparkles class="h-3 w-3 text-accent" />
                                  Clave
                                </span>
                              )}
                              {labLabel && (
                                <span class="inline-flex items-center gap-1 rounded-full bg-info-soft px-2 py-0.5 font-mono text-[11px] text-info">
                                  <FlaskConical class="h-3 w-3" />
                                  {labLabel}
                                </span>
                              )}
                            </div>
                            <p class="mt-0.5 line-clamp-1 text-xs text-muted">
                              {mod.summary}
                            </p>
                          </div>

                          <div class="col-start-2 flex items-center gap-3 text-xs sm:col-start-4">
                            <span class="inline-flex items-center gap-1 font-mono text-faint">
                              <Clock class="h-3 w-3" />
                              {mod.estimatedMinutes}m
                            </span>
                            <ArrowRight class="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5" />
                          </div>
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
    </div>
  )
}
