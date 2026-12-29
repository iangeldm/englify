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
  }> = [
    {
      key: "particle-rush",
      label: "Particle Rush 60s",
      desc: "Completa phrasal verbs contrarreloj",
      icon: GitBranch
    },
    {
      key: "spatial-3d",
      label: "Quiz Espacial 3D",
      desc: "Adivina in/on/at/into viendo el movimiento",
      icon: Box
    },
    {
      key: "conjugator",
      label: "Speed Conjugator",
      desc: "Pasado y participio de irregulares",
      icon: Sparkles
    },
    {
      key: "ed-sorter",
      label: "Sonido -ed",
      desc: "Pronunciación real de regulares (/t/ /d/ /ɪd/)",
      icon: Gamepad2
    },
    {
      key: "street-decoder",
      label: "Street Decoder",
      desc: "Decodifica gonna, wanna y shoulda",
      icon: Zap
    }
  ]

  const activeTab = tabs.find((t) => t.key === active) ?? tabs[0]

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
        <h1 class="font-display text-[1.85rem] leading-tight font-semibold tracking-[-0.03em] text-strong sm:text-[2.15rem]">
          Laboratorios y Retos Interactivos
        </h1>
        <p class="mt-2 max-w-[58ch] text-[0.95rem] leading-relaxed text-muted">
          Cinco entrenadores cortos para convertir reglas de inglés en reflejos
          automáticos.
        </p>
      </header>

      <div class="space-y-3">
        <div
          role="tablist"
          aria-label="Retos interactivos"
          class="flex flex-wrap items-center gap-2"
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
                class={`chip ${isCurrent ? "chip-active" : ""}`}
              >
                <Icon
                  class={`h-3.5 w-3.5 ${isCurrent ? "text-brand-ink" : "text-accent"}`}
                />
                <span>{t.label}</span>
              </button>
            )
          })}
        </div>
        <p class="text-sm text-muted">{activeTab.desc}</p>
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
