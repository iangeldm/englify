import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  Download,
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
    <div class="mx-auto max-w-[54rem] space-y-11">
      {/* 1 · Tu sesión de hoy (foco único sin redundancia con el sidebar) */}
      <section aria-label="Siguiente paso hoy">
        <div class="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 class="text-[1.75rem] leading-tight font-semibold tracking-[-0.03em] text-strong sm:text-[2rem]">
              Tu sesión de hoy
            </h1>
            <p class="mt-1 text-sm text-muted">
              Continúa tu siguiente módulo o repasa tus tarjetas pendientes.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <a
              href="/dashboard/flashcards"
              class="btn btn-secondary btn-sm"
            >
              <Layers class="h-3.5 w-3.5 text-accent" />
              <span>
                SRS:{" "}
                {dueCardsCount > 0
                  ? `${dueCardsCount} hoy`
                  : `${allCards.length}`}
              </span>
            </a>
            <a
              href="/dashboard/translator"
              class="btn btn-outline btn-sm"
            >
              <Languages class="h-3.5 w-3.5 text-accent" />
              <span>Traductor</span>
            </a>
          </div>
        </div>

        <div class="panel-xl overflow-hidden">
          <div class="panel-chrome">
            <span class="panel-chrome-title">
              {allCompleted
                ? "Ruta A1–C2 completada"
                : "Siguiente módulo en tu ruta"}
            </span>
            {!allCompleted && nextModule && (
              <div class="flex items-center gap-2">
                <span
                  class="cefr-badge"
                  style={`--level-color: ${CEFR_COLOR_VAR[nextModule.level]}`}
                >
                  {nextModule.level}
                </span>
                <span class="font-mono text-xs text-faint">
                  {nextModule.estimatedMinutes} min
                </span>
              </div>
            )}
          </div>

          <div class="p-6">
            {allCompleted ? (
              <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div class="flex items-start gap-3">
                  <Award class="mt-0.5 h-6 w-6 shrink-0 text-ok" />
                  <div>
                    <h2 class="text-xl font-semibold text-strong">
                      Completaste los {studyModules.length} módulos A1 → C2
                    </h2>
                    <p class="mt-1 text-sm text-muted">
                      Mantén tu fluidez repasando Flashcards SRS o afinando tu
                      oído en los exámenes interactivos.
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
                <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div class="min-w-0">
                    <h2 class="text-xl leading-snug font-semibold text-strong sm:text-[1.35rem]">
                      {nextModule.title}
                    </h2>
                    <p class="mt-1.5 text-sm text-muted">
                      3 pasos claros: 1 · Entender → 2 · Practicar → 3 ·
                      Retener.
                    </p>
                  </div>
                  <a
                    href={`/dashboard/modules/${nextModule.slug}`}
                    class="btn btn-primary btn-lg shrink-0"
                  >
                    <span>Continuar</span>
                    <ArrowRight class="h-4 w-4" />
                  </a>
                </div>
              )
            )}

            <div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line-soft pt-4 text-xs">
              <div class="flex min-w-[14rem] flex-1 items-center gap-3">
                <span class="shrink-0 text-muted">Progreso total</span>
                <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-bg">
                  <div
                    class="h-full rounded-full bg-accent transition-all duration-300"
                    style={{ width: `${overallPct}%` }}
                  />
                </div>
                <span class="shrink-0 font-mono text-strong">
                  {completedStudyCount}/{studyModules.length}
                </span>
              </div>

              <div class="flex items-center gap-3 font-mono text-faint">
                {lastExam && (
                  <span>
                    Último examen:{" "}
                    <strong class="text-strong">{lastExam.percent}%</strong>
                  </span>
                )}
                <a
                  href="/dashboard/practice?exam=exam-diagnostic"
                  class="font-sans font-medium text-accent hover:underline"
                >
                  Diagnóstico A1–C2 →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · Selector interactivo A1 → C2 (ARIA tabs completo) */}
      <section aria-label="Explorador de ruta por nivel">
        <div class="section-head">
          <h2 class="section-head-title">Ruta A1 → C2</h2>
          <span class="section-head-rule" />
          <a
            href="/dashboard/modules"
            class="text-xs font-medium text-accent hover:underline"
          >
            Ver los {studyModules.length} módulos →
          </a>
        </div>

        <div
          role="tablist"
          aria-label="Niveles CEFR"
          class="grid grid-cols-3 gap-2 sm:grid-cols-6"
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
                class={`flex flex-col items-start rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  active
                    ? "border-accent-line bg-active"
                    : "border-line bg-panel hover:border-control-border hover:bg-raised"
                }`}
              >
                <div class="flex w-full items-center justify-between">
                  <span
                    class="font-mono text-sm font-semibold"
                    style={{ color: CEFR_COLOR_VAR[item.level] }}
                  >
                    {item.level}
                  </span>
                  <span class="font-mono text-[11px] text-faint">
                    {doneCount}/{levelMods.length}
                  </span>
                </div>
                <span class="mt-0.5 truncate text-xs text-muted">
                  {item.name}
                </span>
              </button>
            )
          })}
        </div>

        <div
          id={`dash-panel-${selectedLevel}`}
          role="tabpanel"
          aria-labelledby={`dash-tab-${selectedLevel}`}
          class="mt-5"
        >
          <p class="mb-3 text-sm text-muted">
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
                  class="strip-row py-2.5"
                >
                  <a
                    href={`/dashboard/modules/${mod.slug}`}
                    class="group flex items-center justify-between gap-3 rounded-md px-2.5 py-1.5 transition-colors hover:bg-panel"
                  >
                    <div class="flex min-w-0 items-center gap-3">
                      {isDone ? (
                        <CheckCircle2 class="h-4 w-4 shrink-0 text-ok" />
                      ) : (
                        <Circle class="h-4 w-4 shrink-0 text-control-border group-hover:text-accent" />
                      )}
                      <span class="font-mono text-xs text-accent">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span class="truncate text-[0.94rem] font-medium text-strong group-hover:text-accent">
                        {mod.title}
                      </span>
                    </div>
                    <span class="shrink-0 font-mono text-xs text-faint">
                      {mod.estimatedMinutes}m
                    </span>
                  </a>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* Pie discreto de respaldo local con confirmación antes de sobrescribir */}
      <section class="space-y-3 border-t border-line pt-5 text-xs text-muted">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <BookOpen class="h-3.5 w-3.5 text-accent" />
            <span>Progreso 100% local en este navegador.</span>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              class="btn btn-ghost btn-sm text-xs"
            >
              <Download class="h-3.5 w-3.5" />
              Exportar JSON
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
          <div class="callout-warn flex flex-wrap items-center justify-between gap-3 p-3.5">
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
