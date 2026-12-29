import { Volume2 } from "lucide-preact"
import { useEffect, useState } from "preact/hooks"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import {
  loadProgress,
  subscribeProgress,
  updatePreferences
} from "@/libs/storage"

interface DemoItem {
  id: string
  label: string
  avoid: string
  natural: string
  ipa: string
  es: string
  why: string
}

const DEMO_ITEMS: DemoItem[] = [
  {
    id: "work",
    label: "Trabajo",
    avoid: "I want to put myself up to date",
    natural: "I just want to catch up",
    ipa: "/aɪ dʒʌst ˈwɒnə kætʃ ʌp/",
    es: "Solo quiero ponerme al día",
    why: "«Catch up» reemplaza al calco literal del español en reuniones y chats."
  },
  {
    id: "sense",
    label: "Reacción",
    avoid: "It has a lot of sense",
    natural: "That makes total sense",
    ipa: "/ðæt meɪks ˈtoʊtəl sens/",
    es: "Eso tiene todo el sentido",
    why: "En inglés el sentido se «hace» (make sense), nunca se «tiene» (have)."
  },
  {
    id: "day",
    label: "Día a día",
    avoid: "I'm going to leave it for today",
    natural: "I'm gonna call it a day",
    ipa: "/aɪm ˈɡʌnə kɔːl ɪt ə deɪ/",
    es: "Voy a dejarlo por hoy",
    why: "«Call it a day» es la expresión nativa estándar para cerrar la jornada."
  },
  {
    id: "coffee",
    label: "Viajes",
    avoid: "Give me a coffee to take",
    natural: "Could I get a coffee to go?",
    ipa: "/kʊd aɪ ɡet ə ˈkɒfi tə ɡoʊ/",
    es: "¿Me das un café para llevar?",
    why: "«Could I get… to go?» suena amable y natural en cualquier cafetería."
  }
]

export default function LandingPhraseDemo() {
  const [activeId, setActiveId] = useState(DEMO_ITEMS[0].id)
  const [accent, setAccent] = useState<SpeechAccent>("en-US")

  useEffect(() => {
    setAccent(loadProgress().preferences.accent)
    return subscribeProgress((p) => setAccent(p.preferences.accent))
  }, [])

  const current =
    DEMO_ITEMS.find((item) => item.id === activeId) ?? DEMO_ITEMS[0]

  const toggleAccent = () => {
    const next: SpeechAccent = accent === "en-US" ? "en-GB" : "en-US"
    setAccent(next)
    updatePreferences({ accent: next })
  }

  return (
    <div class="study-sheet p-6 sm:p-7">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-5">
        <div
          role="tablist"
          aria-label="Ejemplos de inglés natural"
          class="flex flex-wrap items-center gap-1.5"
        >
          {DEMO_ITEMS.map((item) => {
            const active = item.id === current.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(item.id)}
                class={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-brand text-brand-ink"
                    : "bg-raised text-muted hover:text-strong"
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={toggleAccent}
          aria-label={`Cambiar acento de audio (actual ${accent === "en-US" ? "US" : "UK"})`}
          class="rounded-full border border-line bg-bg px-2.5 py-1 font-mono text-[11px] font-semibold text-muted transition-colors hover:border-brand hover:text-strong"
        >
          {accent === "en-US" ? "US" : "UK"}
        </button>
      </div>

      <div class="space-y-4">
        <div class="rounded-xl bg-err-soft/75 px-4 py-3">
          <p class="text-[11px] font-semibold tracking-wide text-err">
            Evita el calco del español
          </p>
          <p class="mt-1 text-[0.95rem] text-muted line-through decoration-err/55">
            {current.avoid}
          </p>
        </div>

        <div class="rounded-2xl border border-accent-line bg-brand-wash px-4 py-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="text-[11px] font-semibold tracking-wide text-accent-strong">
                Di natural
              </p>
              <p class="mt-1 font-display text-[1.35rem] leading-snug font-semibold tracking-[-0.02em] text-strong sm:text-[1.5rem]">
                {current.natural}
              </p>
              <p class="mt-1 font-mono text-xs text-accent">{current.ipa}</p>
            </div>

            <button
              type="button"
              onClick={() => speakEnglish(current.natural, { accent, rate: 1 })}
              aria-label={`Escuchar: ${current.natural}`}
              title="Escuchar pronunciación real (1.0x)"
              class="audio-disc mt-0.5"
            >
              <Volume2 class="h-4 w-4" />
            </button>
          </div>

          <div class="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-line-soft pt-3">
            <p class="text-sm font-medium text-body">{current.es}</p>
            <button
              type="button"
              onClick={() =>
                speakEnglish(current.natural, { accent, rate: 0.75 })
              }
              aria-label={`Escuchar lento: ${current.natural}`}
              class="rounded-full bg-panel px-2.5 py-1 font-mono text-xs font-medium text-muted transition-colors hover:bg-raised hover:text-strong"
            >
              Escuchar 0.75x
            </button>
          </div>
        </div>

        <p class="text-[0.86rem] leading-relaxed text-muted">{current.why}</p>
      </div>
    </div>
  )
}
