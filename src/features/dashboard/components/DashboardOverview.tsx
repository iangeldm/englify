import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  GraduationCap,
  Languages,
  Layers,
  Upload
} from "lucide-preact"
import { useEffect, useMemo, useRef, useState } from "preact/hooks"
import { CEFR_COLOR_VAR, CEFR_LEVELS, type CefrLevel } from "@/libs/cefr"
import { isCardDue } from "@/libs/srs"
import {
  type EnglifyProgress,
  exportProgressJson,
  getDefaultProgress,
  importProgressJson,
  loadProgress,
  subscribeProgress
} from "@/libs/storage"

interface ModuleSummary {
  slug: string
  title: string
  shortTitle: string
  level: CefrLevel
  category: string
  estimatedMinutes: number
  featured: boolean
}

interface Props {
  modules: ModuleSummary[]
  stats: {
    dictionaryCount: number
    phrasalCount: number
    verbCount: number
    reductionCount: number
    colloquialCount: number
    examCount: number
  }
}

interface PendingImport {
  raw: string
  modulesCount: number
  cardsCount: number
  fileName: string
}

export default function DashboardOverview({ modules }: Props) {
  const [progress, setProgress] =
    useState<EnglifyProgress>(getDefaultProgress())
  const [selectedLevel, setSelectedLevel] = useState<CefrLevel>("A1")
  const [importFeedback, setImportFeedback] = useState<{
    ok: boolean
    text: string
  } | null>(null)
  const [pendingImport, setPendingImport] = useState<PendingImport | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const studyModules = useMemo(
    () => modules.filter((m) => m.slug !== "how-to-never-forget"),
    [modules]
  )

  useEffect(() => {
    const p = loadProgress()
    setProgress(p)
    const done = new Set(p.completedModules)
    const next = studyModules.find((m) => !done.has(m.slug))
    if (next) setSelectedLevel(next.level)
    return subscribeProgress(setProgress)
  }, [studyModules])

  const allCards = Object.values(progress.srsCards)
  const dueCardsCount = allCards.filter((c) => isCardDue(c)).length
  const completedSet = useMemo(
    () => new Set(progress.completedModules),
    [progress.completedModules]
  )
  const completedStudyCount = studyModules.filter((m) =>
    completedSet.has(m.slug)
  ).length
  const allCompleted =
    studyModules.length > 0 && completedStudyCount === studyModules.length
  const nextModule =
    studyModules.find((m) => !completedSet.has(m.slug)) ?? studyModules[0]
  const overallPct =
    studyModules.length > 0
      ? Math.round((completedStudyCount / studyModules.length) * 100)
      : 0

  const lastExam = progress.examHistory[0]

  const activeLevelMeta =
    CEFR_LEVELS.find((l) => l.level === selectedLevel) ?? CEFR_LEVELS[0]
  const activeLevelModules = useMemo(
    () => studyModules.filter((m) => m.level === selectedLevel),
    [studyModules, selectedLevel]
  )

  const handleExport = () => {
    const blob = new Blob([exportProgressJson()], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `englify-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleFileSelected = async (e: Event) => {
    const input = e.target as HTMLInputElement
    const file = input.files?.[0]
    input.value = ""
    if (!file) return

    try {
      const text = await file.text()
      const parsed = JSON.parse(text) as Partial<EnglifyProgress>
      if (parsed.version !== 1) {
        setPendingImport(null)
        setImportFeedback({
          ok: false,
          text: "El archivo no es un respaldo compatible de Englify (versión inválida)."
        })
        return
      }
      setImportFeedback(null)
      setPendingImport({
        raw: text,
        modulesCount: Array.isArray(parsed.completedModules)
          ? parsed.completedModules.length
          : 0,
        cardsCount: parsed.srsCards ? Object.keys(parsed.srsCards).length : 0,
        fileName: file.name
      })
    } catch {
      setPendingImport(null)
      setImportFeedback({
        ok: false,
        text: "No se pudo leer el archivo JSON. Verifica que no esté dañado."
      })
    }
  }

  const confirmImport = () => {
    if (!pendingImport) return
    const res = importProgressJson(pendingImport.raw)
    setPendingImport(null)
    setImportFeedback(
      res.ok
        ? { ok: true, text: "Progreso restaurado correctamente." }
        : { ok: false, text: res.error ?? "Error al importar el respaldo." }
    )
    setTimeout(() => setImportFeedback(null), 5000)
  }

  const handleLevelTabKeyDown = (e: KeyboardEvent, idx: number) => {
    let next: number
    if (e.key === "ArrowRight") next = (idx + 1) % CEFR_LEVELS.length
    else if (e.key === "ArrowLeft")
      next = (idx - 1 + CEFR_LEVELS.length) % CEFR_LEVELS.length
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = CEFR_LEVELS.length - 1
    else return

    e.preventDefault()
    setSelectedLevel(CEFR_LEVELS[next].level)
    tabRefs.current[next]?.focus()
  }

  return (
    <div class="mx-auto max-w-[46rem] space-y-12">
      {/* 1 · Foco único del día */}
      <section aria-label="Siguiente paso hoy">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h1 class="font-display text-[1.95rem] leading-tight font-semibold tracking-[-0.03em] text-strong sm:text-[2.25rem]">
            Tu sesión de hoy
          </h1>
          <span class="font-mono text-xs font-medium text-faint">
            {completedStudyCount} de {studyModules.length} lecciones
          </span>
        </div>

        <div class="study-sheet mt-5 p-6 sm:p-8">
          {allCompleted ? (
            <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div class="flex items-start gap-3.5">
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ok-soft text-ok">
                  <Award class="h-5 w-5" />
                </span>
                <div>
                  <h2 class="font-display text-xl font-semibold text-strong">
                    Completaste los {studyModules.length} módulos A1 → C2
                  </h2>
                  <p class="mt-1.5 text-sm leading-relaxed text-muted">
                    Mantén tu reflejo activo repasando tus Flashcards SRS o con
                    los exámenes de oído.
                  </p>
                </div>
              </div>
              <a
                href="/dashboard/practice"
                class="btn btn-primary btn-lg shrink-0"
              >
                <span>Practicar exámenes</span>
                <ArrowRight class="h-4 w-4" />
              </a>
            </div>
          ) : (
            nextModule && (
              <div>
                <div class="flex flex-wrap items-center gap-2.5 text-xs">
                  <span
                    class="cefr-badge"
                    style={`--level-color: ${CEFR_COLOR_VAR[nextModule.level]}`}
                  >
                    {nextModule.level}
                  </span>
                  <span class="inline-flex items-center gap-1 font-mono text-faint">
                    <Clock class="h-3.5 w-3.5" />
                    {nextModule.estimatedMinutes} min
                  </span>
                  <span class="text-line-strong">·</span>
                  <span class="text-muted">Siguiente lección recomendada</span>
                </div>

                <div class="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                  <div class="min-w-0">
                    <h2 class="font-display text-[1.45rem] leading-snug font-semibold tracking-[-0.025em] text-strong sm:text-[1.7rem]">
                      {nextModule.title}
                    </h2>
                    <p class="mt-2 text-sm leading-relaxed text-muted">
                      Entender el patrón · Practicar al instante · Fijar en tu
                      memoria.
                    </p>
                  </div>

                  <a
                    href={`/dashboard/modules/${nextModule.slug}`}
                    class="btn btn-primary btn-lg shrink-0"
                  >
                    <span>Continuar lección</span>
                    <ArrowRight class="h-4 w-4" />
                  </a>
                </div>
              </div>
            )
          )}

          <div class="mt-7 border-t border-line-soft pt-5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium text-muted">Avance de tu ruta</span>
              <span class="font-mono font-semibold text-strong">
                {overallPct}%
              </span>
            </div>
            <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-raised">
              <div
                class="h-full rounded-full bg-brand transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Accesos cotidianos discretos sin competir con el paso principal */}
        <div class="mt-4 flex flex-wrap items-center gap-2">
          <a
            href="/dashboard/flashcards"
            class="chip"
          >
            <Layers class="h-3.5 w-3.5 text-accent" />
            <span>
              Repaso SRS:{" "}
              <strong class="font-semibold text-strong">
                {dueCardsCount > 0
                  ? `${dueCardsCount} pendientes`
                  : `${allCards.length} guardadas`}
              </strong>
            </span>
          </a>

          <a
            href="/dashboard/translator"
            class="chip"
          >
            <Languages class="h-3.5 w-3.5 text-accent" />
            <span>Traductor EN ↔ ES</span>
          </a>

          <a
            href="/dashboard/practice?exam=exam-diagnostic"
            class="chip"
          >
            <GraduationCap class="h-3.5 w-3.5 text-accent" />
            <span>
              {lastExam
                ? `Último examen: ${lastExam.percent}%`
                : "Diagnóstico A1–C2"}
            </span>
          </a>
        </div>
      </section>

      {/* 2 · Selector horizontal limpio por nivel A1 → C2 */}
      <section aria-label="Explorador de ruta por nivel">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h2 class="font-display text-[1.35rem] font-semibold tracking-[-0.024em] text-strong">
            Tu ruta por nivel
          </h2>
          <a
            href="/dashboard/modules"
            class="text-xs font-semibold text-accent hover:underline"
          >
            Ver catálogo completo →
          </a>
        </div>

        <div
          role="tablist"
          aria-label="Niveles CEFR"
          class="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6"
        >
          {CEFR_LEVELS.map((item, idx) => {
            const levelMods = studyModules.filter((m) => m.level === item.level)
            const doneCount = levelMods.filter((m) =>
              completedSet.has(m.slug)
            ).length
            const active = selectedLevel === item.level
            return (
              <button
                key={item.level}
                ref={(el) => {
                  tabRefs.current[idx] = el
                }}
                type="button"
                role="tab"
                id={`dash-tab-${item.level}`}
                aria-controls={`dash-panel-${item.level}`}
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelectedLevel(item.level)}
                onKeyDown={(e) => handleLevelTabKeyDown(e, idx)}
                class={`flex items-center justify-between rounded-full border px-3.5 py-2 text-xs transition-colors ${
                  active
                    ? "border-transparent bg-brand font-semibold text-brand-ink"
                    : "border-line bg-panel text-muted hover:border-line-strong hover:text-strong"
                }`}
              >
                <span
                  class="font-mono text-[0.82rem] font-bold"
                  style={
                    active ? undefined : { color: CEFR_COLOR_VAR[item.level] }
                  }
                >
                  {item.level}
                </span>
                <span
                  class={`font-mono text-[11px] ${
                    active ? "text-brand-ink/90" : "text-faint"
                  }`}
                >
                  {doneCount}/{levelMods.length}
                </span>
              </button>
            )
          })}
        </div>

        <div
          id={`dash-panel-${selectedLevel}`}
          role="tabpanel"
          aria-labelledby={`dash-tab-${selectedLevel}`}
          class="mt-6"
        >
          <p class="mb-4 text-sm leading-relaxed text-muted">
            <strong class="font-semibold text-strong">
              {activeLevelMeta.level} · {activeLevelMeta.name}
            </strong>{" "}
            — {activeLevelMeta.focus}
          </p>

          <ol class="strip-list">
            {activeLevelModules.map((mod, idx) => {
              const isDone = completedSet.has(mod.slug)
              return (
                <li
                  key={mod.slug}
                  class="strip-row py-2"
                >
                  <a
                    href={`/dashboard/modules/${mod.slug}`}
                    class="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-panel"
                  >
                    <div class="flex min-w-0 items-center gap-3">
                      {isDone ? (
                        <CheckCircle2 class="h-4 w-4 shrink-0 text-ok" />
                      ) : (
                        <Circle class="h-4 w-4 shrink-0 text-control-border group-hover:text-accent" />
                      )}
                      <span class="font-mono text-xs text-faint">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span class="truncate text-[0.96rem] font-medium text-strong group-hover:text-accent">
                        {mod.title}
                      </span>
                    </div>
                    <span class="shrink-0 font-mono text-xs text-faint">
                      {mod.estimatedMinutes} min
                    </span>
                  </a>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* Pie discreto de respaldo local */}
      <section class="space-y-3 border-t border-line pt-6 text-xs text-muted">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <span>Progreso guardado localmente en este navegador.</span>

          <div class="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleExport}
              class="btn btn-ghost btn-sm text-xs"
            >
              <Download class="h-3.5 w-3.5" />
              Exportar
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              class="btn btn-ghost btn-sm text-xs"
            >
              <Upload class="h-3.5 w-3.5" />
              Importar
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              onChange={handleFileSelected}
              class="hidden"
            />
          </div>
        </div>

        {pendingImport && (
          <div class="callout-warn flex flex-wrap items-center justify-between gap-3 p-4">
            <p class="text-xs leading-relaxed text-strong">
              Restaurar <strong>{pendingImport.fileName}</strong> (
              {pendingImport.modulesCount} módulos y {pendingImport.cardsCount}{" "}
              tarjetas SRS) reemplazará tu progreso actual.
            </p>
            <div class="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPendingImport(null)}
                class="btn btn-ghost btn-sm"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={confirmImport}
                class="btn btn-primary btn-sm"
              >
                Confirmar restauración
              </button>
            </div>
          </div>
        )}

        <div
          role="status"
          aria-live="polite"
        >
          {importFeedback && (
            <p
              class={`flex items-center gap-1.5 font-medium ${
                importFeedback.ok ? "text-ok" : "text-err"
              }`}
            >
              {importFeedback.ok ? (
                <CheckCircle2 class="h-3.5 w-3.5" />
              ) : (
                <AlertCircle class="h-3.5 w-3.5" />
              )}
              {importFeedback.text}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
