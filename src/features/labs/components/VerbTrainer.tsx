import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Volume2,
  XCircle
} from "lucide-preact"
import { useEffect, useMemo, useState } from "preact/hooks"
import type { CefrLevel } from "@/libs/cefr"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import { loadProgress, subscribeProgress } from "@/libs/storage"

export interface VerbItem {
  id: string
  base: string
  past: string
  participle: string
  es: string
  ipa: string
  level: CefrLevel
  kind: "irregular" | "regular"
  group: string
  edSound?: "/t/" | "/d/" | "/ɪd/"
  example: string
  exampleEs: string
}

interface Props {
  verbs: VerbItem[]
  initialMode?: "table" | "conjugator" | "ed-sorter"
}

function shuffleList<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function VerbTrainer({ verbs, initialMode = "table" }: Props) {
  const [mode, setMode] = useState<"table" | "conjugator" | "ed-sorter">(
    initialMode
  )
  const [kindFilter, setKindFilter] = useState<"irregular" | "regular">(
    "irregular"
  )
  const [groupFilter, setGroupFilter] = useState("")
  const [accent, setAccent] = useState<SpeechAccent>("en-US")

  const irregulars = useMemo(
    () => verbs.filter((v) => v.kind === "irregular"),
    [verbs]
  )
  const regulars = useMemo(
    () => verbs.filter((v) => v.kind === "regular"),
    [verbs]
  )

  const [irregDeck, setIrregDeck] = useState<VerbItem[]>(() =>
    shuffleList(verbs.filter((v) => v.kind === "irregular"))
  )
  const [regDeck, setRegDeck] = useState<VerbItem[]>(() =>
    shuffleList(verbs.filter((v) => v.kind === "regular"))
  )

  const [conjIdx, setConjIdx] = useState(0)
  const [pastInput, setPastInput] = useState("")
  const [partInput, setPartInput] = useState("")
  const [conjChecked, setConjChecked] = useState(false)
  const [conjScore, setConjScore] = useState(0)

  const [edIdx, setEdIdx] = useState(0)
  const [edPick, setEdPick] = useState<string | null>(null)
  const [edScore, setEdScore] = useState(0)

  useEffect(() => {
    setAccent(loadProgress().preferences.accent)
    return subscribeProgress((p) => setAccent(p.preferences.accent))
  }, [])

  const groups = useMemo(() => {
    const list = kindFilter === "irregular" ? irregulars : regulars
    return [...Array.from(new Set(list.map((v) => v.group))), "ALL"]
  }, [kindFilter, irregulars, regulars])

  const activeGroup =
    groupFilter && groups.includes(groupFilter)
      ? groupFilter
      : (groups[0] ?? "ALL")

  const groupedVerbs = useMemo(() => {
    const list = kindFilter === "irregular" ? irregulars : regulars
    const filtered =
      activeGroup === "ALL" ? list : list.filter((v) => v.group === activeGroup)
    const map = new Map<string, VerbItem[]>()
    for (const v of filtered) {
      const key = v.edSound ? `Sonido ${v.edSound} · ${v.group}` : v.group
      const arr = map.get(key) ?? []
      arr.push(v)
      map.set(key, arr)
    }
    return Array.from(map.entries())
  }, [kindFilter, activeGroup, irregulars, regulars])

  const currentIrreg =
    irregDeck.length > 0 ? irregDeck[conjIdx % irregDeck.length] : null
  const currentReg = regDeck.length > 0 ? regDeck[edIdx % regDeck.length] : null

  const normalize = (s: string) => s.trim().toLowerCase()
  const matchesTarget = (input: string, target: string) =>
    target
      .toLowerCase()
      .split("/")
      .map((t) => t.trim())
      .includes(normalize(input))

  const canCheckConj = Boolean(pastInput.trim() && partInput.trim())

  const checkConjugation = (e: Event) => {
    e.preventDefault()
    if (!currentIrreg || conjChecked || !canCheckConj) return
    const ok =
      matchesTarget(pastInput, currentIrreg.past) &&
      matchesTarget(partInput, currentIrreg.participle)
    setConjChecked(true)
    if (ok) setConjScore((s) => s + 1)
  }

  const nextConjugation = () => {
    const nextI = conjIdx + 1
    if (irregDeck.length > 0 && nextI % irregDeck.length === 0) {
      setIrregDeck(shuffleList(irregulars))
    }
    setConjIdx(nextI)
    setPastInput("")
    setPartInput("")
    setConjChecked(false)
  }

  const pickEdSound = (sound: "/t/" | "/d/" | "/ɪd/") => {
    if (!currentReg || edPick) return
    setEdPick(sound)
    if (sound === currentReg.edSound) {
      setEdScore((s) => s + 1)
    }
    speakEnglish(currentReg.past, { accent })
  }

  const nextEd = () => {
    const nextI = edIdx + 1
    if (regDeck.length > 0 && nextI % regDeck.length === 0) {
      setRegDeck(shuffleList(regulars))
    }
    setEdIdx(nextI)
    setEdPick(null)
  }

  // Atajos de teclado: Enter avanza tras comprobar; 1-3 elige sonido -ed
  useEffect(() => {
    if (mode === "table") return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (document.querySelector('[aria-modal="true"]')) return
      const target = e.target as HTMLElement | null

      if (mode === "conjugator" && conjChecked && e.key === "Enter") {
        if (target?.closest("button, a")) return
        e.preventDefault()
        nextConjugation()
      } else if (mode === "ed-sorter") {
        if (
          target?.closest("input, textarea, select, [contenteditable='true']")
        ) {
          return
        }
        if (!edPick) {
          if (e.key === "1") pickEdSound("/t/")
          else if (e.key === "2") pickEdSound("/d/")
          else if (e.key === "3") pickEdSound("/ɪd/")
        } else if (e.key === "Enter" && !target?.closest("button, a")) {
          e.preventDefault()
          nextEd()
        }
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [mode, conjChecked, edPick, conjIdx, edIdx, currentReg, accent])

  return (
    <div class="space-y-7">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <Sparkles class="h-4 w-4 text-ok" />
          <h2 class="text-lg font-semibold text-strong">
            Entrenador de Verbos ({verbs.length})
          </h2>
        </div>

        <div
          class="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Modo de verbos"
        >
          {(
            [
              { key: "table", label: "Familias Fonéticas" },
              { key: "conjugator", label: "Speed Conjugator" },
              { key: "ed-sorter", label: "Sonido -ed" }
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              type="button"
              aria-pressed={mode === t.key}
              onClick={() => setMode(t.key)}
              class={`chip ${mode === t.key ? "chip-active" : ""}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {mode === "conjugator" && currentIrreg ? (
        <form
          onSubmit={checkConjugation}
          class="panel-xl mx-auto max-w-xl overflow-hidden"
        >
          <div class="panel-chrome font-mono text-xs">
            <span class="text-muted">Familia: {currentIrreg.group}</span>
            <span class="text-muted">
              Aciertos: <strong class="text-ok">{conjScore}</strong>
            </span>
          </div>

          <div class="space-y-5 p-6">
            <div class="text-center">
              <p class="text-3xl font-semibold tracking-tight text-strong">
                {currentIrreg.base}
              </p>
              <p class="mt-1 text-sm text-muted">{currentIrreg.es}</p>
            </div>

            <div class="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  for="verb-past"
                  class="mb-1.5 block text-xs font-medium text-muted"
                >
                  Pasado simple
                </label>
                <input
                  id="verb-past"
                  type="text"
                  value={pastInput}
                  disabled={conjChecked}
                  onInput={(e) =>
                    setPastInput((e.target as HTMLInputElement).value)
                  }
                  placeholder="Ej. went, bought..."
                  class="field"
                />
              </div>
              <div>
                <label
                  for="verb-part"
                  class="mb-1.5 block text-xs font-medium text-muted"
                >
                  Participio pasado
                </label>
                <input
                  id="verb-part"
                  type="text"
                  value={partInput}
                  disabled={conjChecked}
                  onInput={(e) =>
                    setPartInput((e.target as HTMLInputElement).value)
                  }
                  placeholder="Ej. gone, bought..."
                  class="field"
                />
              </div>
            </div>

            {conjChecked ? (
              <div
                role="status"
                aria-live="polite"
                class={`space-y-3 p-4 text-xs ${
                  matchesTarget(pastInput, currentIrreg.past) &&
                  matchesTarget(partInput, currentIrreg.participle)
                    ? "callout-ok"
                    : "callout-err"
                }`}
              >
                <div class="flex items-center justify-between gap-2">
                  <p class="flex items-center gap-1.5 font-mono text-sm font-semibold text-strong">
                    {matchesTarget(pastInput, currentIrreg.past) &&
                    matchesTarget(partInput, currentIrreg.participle) ? (
                      <>
                        <CheckCircle2 class="h-4 w-4 text-ok" />
                        ¡Perfecto!
                      </>
                    ) : (
                      <>
                        <XCircle class="h-4 w-4 text-err" />
                        {currentIrreg.base} → {currentIrreg.past} →{" "}
                        {currentIrreg.participle}
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      speakEnglish(
                        `${currentIrreg.base}, ${currentIrreg.past}, ${currentIrreg.participle}`,
                        { accent }
                      )
                    }
                    class="btn btn-secondary btn-sm"
                  >
                    <Volume2 class="h-3.5 w-3.5 text-accent" />
                    Escuchar
                  </button>
                </div>
                <p class="text-muted">
                  {currentIrreg.example} — {currentIrreg.exampleEs}
                </p>
                <button
                  type="button"
                  onClick={nextConjugation}
                  class="btn btn-primary btn-sm w-full"
                >
                  Siguiente verbo irregular (Enter)
                </button>
              </div>
            ) : (
              <button
                type="submit"
                disabled={!canCheckConj}
                class="btn btn-primary w-full"
              >
                Comprobar conjugación
              </button>
            )}
          </div>
        </form>
      ) : mode === "ed-sorter" && currentReg ? (
        <div class="panel-xl mx-auto max-w-xl overflow-hidden text-center">
          <div class="panel-chrome font-mono text-xs">
            <span class="text-muted">Pronunciación real de -ed</span>
            <span class="text-muted">
              Aciertos: <strong class="text-ok">{edScore}</strong>
            </span>
          </div>

          <div class="space-y-5 p-6">
            <div>
              <p class="text-3xl font-semibold tracking-tight text-strong">
                {currentReg.past}
              </p>
              <p class="mt-1 text-sm text-muted">
                Base: {currentReg.base} ({currentReg.es})
              </p>
            </div>

            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {(
                [
                  {
                    s: "/t/",
                    key: "1",
                    desc: "Sin sílaba extra (tras p, k, f, s, sh, ch)"
                  },
                  {
                    s: "/d/",
                    key: "2",
                    desc: "Sin sílaba extra (con vibración)"
                  },
                  {
                    s: "/ɪd/",
                    key: "3",
                    desc: "Añade sílaba (tras t / d)"
                  }
                ] as const
              ).map((opt) => {
                const right = opt.s === currentReg.edSound
                const picked = edPick === opt.s
                let cls =
                  "border-line bg-bg hover:border-accent-line hover:bg-raised"
                if (edPick) {
                  if (right) cls = "callout-ok"
                  else if (picked) cls = "callout-err"
                  else cls = "border-line-soft bg-bg opacity-55"
                }
                return (
                  <button
                    key={opt.s}
                    type="button"
                    disabled={Boolean(edPick)}
                    onClick={() => pickEdSound(opt.s)}
                    class={`rounded-lg border p-3.5 transition-colors ${cls}`}
                  >
                    <div class="flex items-center justify-center gap-1.5 font-mono text-lg font-semibold text-strong">
                      <span>{opt.s}</span>
                      <kbd class="kbd text-[10px]">{opt.key}</kbd>
                    </div>
                    <div class="mt-1 text-[11px] leading-snug text-muted">
                      {opt.desc}
                    </div>
                  </button>
                )
              })}
            </div>

            {edPick && (
              <div
                role="status"
                aria-live="polite"
                class={`space-y-3 p-4 text-xs ${
                  edPick === currentReg.edSound ? "callout-ok" : "callout-err"
                }`}
              >
                <p class="font-semibold text-strong">
                  {currentReg.past} se pronuncia{" "}
                  <span class="font-mono text-info">{currentReg.ipa}</span> (
                  <span class="font-mono">{currentReg.edSound}</span>)
                </p>
                <button
                  type="button"
                  onClick={nextEd}
                  class="btn btn-primary btn-sm"
                >
                  Siguiente verbo regular (Enter)
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div class="space-y-8">
          <div class="space-y-3">
            <div class="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={kindFilter === "irregular"}
                onClick={() => {
                  setKindFilter("irregular")
                  setGroupFilter("")
                }}
                class={`chip ${kindFilter === "irregular" ? "chip-active" : ""}`}
              >
                Irregulares ({irregulars.length})
              </button>
              <button
                type="button"
                aria-pressed={kindFilter === "regular"}
                onClick={() => {
                  setKindFilter("regular")
                  setGroupFilter("")
                }}
                class={`chip ${kindFilter === "regular" ? "chip-active" : ""}`}
              >
                Regulares -ed ({regulars.length})
              </button>
            </div>

            <div class="flex flex-wrap gap-1.5">
              {groups.map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={activeGroup === g}
                  onClick={() => setGroupFilter(g)}
                  class={`chip text-xs ${activeGroup === g ? "chip-active" : ""}`}
                >
                  {g === "ALL" ? "Ver todas las familias" : g}
                </button>
              ))}
            </div>
          </div>

          {/* Vista por familias fonéticas en franjas limpias (sin tabla densa) */}
          <div class="space-y-9">
            {groupedVerbs.map(([familyTitle, list]) => (
              <section key={familyTitle}>
                <div class="section-head">
                  <h3 class="section-head-title text-base">{familyTitle}</h3>
                  <span class="section-head-rule" />
                  <span class="section-head-meta">{list.length} verbos</span>
                </div>

                <div class="strip-list">
                  {list.map((v) => (
                    <div
                      key={v.id}
                      class="strip-row grid grid-cols-1 items-center gap-3 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)_auto]"
                    >
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="text-[0.98rem] font-semibold text-strong">
                          {v.base}
                        </span>
                        <ArrowRight class="h-3.5 w-3.5 text-faint" />
                        <span class="font-mono text-[0.95rem] font-semibold text-accent">
                          {v.past}
                        </span>
                        {v.kind === "irregular" && (
                          <>
                            <ArrowRight class="h-3.5 w-3.5 text-faint" />
                            <span class="font-mono text-[0.95rem] text-ok">
                              {v.participle}
                            </span>
                          </>
                        )}
                      </div>

                      <div class="min-w-0">
                        <div class="flex flex-wrap items-baseline gap-2">
                          <span class="text-sm font-medium text-body">
                            {v.es}
                          </span>
                          <span class="font-mono text-xs text-info">
                            {v.ipa}
                          </span>
                        </div>
                        <p class="mt-0.5 text-xs text-muted">
                          {v.example}{" "}
                          <span class="text-faint">— {v.exampleEs}</span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          speakEnglish(
                            v.kind === "regular"
                              ? `${v.base}, ${v.past}. ${v.example}`
                              : `${v.base}, ${v.past}, ${v.participle}`,
                            { accent }
                          )
                        }
                        aria-label={`Escuchar ${v.base}`}
                        class="btn-icon shrink-0 justify-self-start md:justify-self-end"
                      >
                        <Volume2 class="h-3.5 w-3.5 text-accent" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
