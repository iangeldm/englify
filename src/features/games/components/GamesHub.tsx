import { Box, Gamepad2, GitBranch, Sparkles, Zap } from "lucide-preact"
import { useState } from "preact/hooks"
import type {
  PhrasalItem,
  ReductionItem,
  VerbItem
} from "@/features/labs/types"
import ParticleLab from "@/features/labs/components/ParticleLab"
import ReductionDecoder from "@/features/labs/components/ReductionDecoder"
import SpatialSandbox3D from "@/features/labs/components/SpatialSandbox3D"
import VerbTrainer from "@/features/labs/components/VerbTrainer"

interface Props {
  phrasals: PhrasalItem[]
  verbs: VerbItem[]
  reductions: ReductionItem[]
}

type GameKey =
  "particle-rush" | "spatial-3d" | "conjugator" | "ed-sorter" | "street-decoder"

export default function GamesHub({ phrasals, verbs, reductions }: Props) {
  const [active, setActive] = useState<GameKey>("particle-rush")

  const tabs: Array<{
    key: GameKey
    label: string
    desc: string
    icon: typeof Gamepad2
    color: string
  }> = [
    {
      key: "particle-rush",
      label: "Particle Rush 60s",
      desc: "Completa phrasal verbs contrarreloj",
      icon: GitBranch,
      color: "var(--syn-violet)"
    },
    {
      key: "spatial-3d",
      label: "Quiz Espacial 3D",
      desc: "Adivina in/on/at/into viendo el movimiento",
      icon: Box,
      color: "var(--syn-cyan)"
    },
    {
      key: "conjugator",
      label: "Speed Conjugator",
      desc: "Pasado y participio de irregulares",
      icon: Sparkles,
      color: "var(--syn-green)"
    },
    {
      key: "ed-sorter",
      label: "Sonido -ed (/t/ /d/ /ɪd/)",
      desc: "Pronunciación real de regulares",
      icon: Gamepad2,
      color: "var(--syn-pink)"
    },
    {
      key: "street-decoder",
      label: "Street Decoder",
      desc: "Decodifica gonna, wanna y shoulda",
      icon: Zap,
      color: "var(--syn-amber)"
    }
  ]

  const onTabKeyDown = (e: KeyboardEvent, idx: number) => {
    let nextIdx: number
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + tabs.length) % tabs.length
    else if (e.key === "Home") nextIdx = 0
    else if (e.key === "End") nextIdx = tabs.length - 1
    else return
    e.preventDefault()
    const nextTab = tabs[nextIdx]
    setActive(nextTab.key)
    document.getElementById(`hub-tab-${nextTab.key}`)?.focus()
  }

  return (
    <div class="space-y-7">
      <header class="border-b border-line pb-6">
        <h1 class="text-[1.7rem] leading-tight font-semibold tracking-[-0.03em] text-strong sm:text-[2rem]">
          Laboratorios y Retos Interactivos
        </h1>
        <p class="mt-2 max-w-[60ch] text-[0.95rem] leading-relaxed text-muted">
          Cinco entrenadores rápidos para convertir reglas de inglés en reflejos
          automáticos. Cada reto abre directo en modo práctica.
        </p>
      </header>

      <div
        role="tablist"
        aria-label="Retos interactivos"
        class="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
      >
        {tabs.map((t, idx) => {
          const Icon = t.icon
          const isCurrent = active === t.key
          return (
            <button
              key={t.key}
              id={`hub-tab-${t.key}`}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-controls="hub-tabpanel"
              tabIndex={isCurrent ? 0 : -1}
              onClick={() => setActive(t.key)}
              onKeyDown={(e) => onTabKeyDown(e, idx)}
              class={`flex flex-col items-start rounded-lg border p-3.5 text-left transition-colors ${
                isCurrent
                  ? "border-accent-line bg-active"
                  : "border-line bg-panel hover:border-line-strong hover:bg-raised"
              }`}
            >
              <Icon
                class="h-4 w-4"
                style={{ color: t.color }}
              />
              <span class="mt-2 text-[0.84rem] font-semibold text-strong">
                {t.label}
              </span>
              <span class="mt-1 text-xs leading-snug text-muted">{t.desc}</span>
            </button>
          )
        })}
      </div>

      <div
        id="hub-tabpanel"
        role="tabpanel"
        aria-labelledby={`hub-tab-${active}`}
        class="pt-1"
      >
        {active === "particle-rush" && (
          <ParticleLab
            items={phrasals}
            startInGame={true}
          />
        )}
        {active === "spatial-3d" && (
          <SpatialSandbox3D
            initialMode="preposition"
            startInQuiz={true}
          />
        )}
        {active === "conjugator" && (
          <VerbTrainer
            verbs={verbs}
            initialMode="conjugator"
          />
        )}
        {active === "ed-sorter" && (
          <VerbTrainer
            verbs={verbs}
            initialMode="ed-sorter"
          />
        )}
        {active === "street-decoder" && (
          <ReductionDecoder
            items={reductions}
            compact={false}
            startInQuiz={true}
          />
        )}
      </div>
    </div>
  )
}
