import { Square, Volume2 } from "lucide-preact"
import { useEffect, useState } from "preact/hooks"
import {
  type SpeechAccent,
  type SpeechState,
  speakEnglish,
  subscribeSpeechState
} from "@/libs/speech"
import { loadProgress, subscribeProgress } from "@/libs/storage"

/** 0 = palabra débil, 1 = media, 2 = la que lleva el acento de la frase. */
type Stress = 0 | 1 | 2

interface DemoItem {
  id: string
  label: string
  avoid: string
  words: Array<[word: string, stress: Stress]>
  ipa: string
  es: string
  why: string
}

const DEMO_ITEMS: DemoItem[] = [
  {
    id: "day",
    label: "Día a día",
    avoid: "I'm going to leave it for today",
    words: [
      ["I'm", 0],
      ["gonna", 0],
      ["call", 1],
      ["it", 0],
      ["a", 0],
      ["day", 2]
    ],
    ipa: "/aɪm ˈɡʌnə kɔːl ɪt ə deɪ/",
    es: "Voy a dejarlo por hoy",
    why: "«Call it a day» es la expresión nativa estándar para cerrar la jornada."
  },
  {
    id: "work",
    label: "Trabajo",
    avoid: "I want to put myself up to date",
    words: [
      ["I", 0],
      ["just", 0],
      ["want", 1],
      ["to", 0],
      ["catch", 1],
      ["up", 2]
    ],
    ipa: "/aɪ dʒʌst ˈwɒnə kætʃ ʌp/",
    es: "Solo quiero ponerme al día",
    why: "«Catch up» reemplaza al calco literal del español en reuniones y chats."
  },
  {
    id: "sense",
    label: "Reacción",
    avoid: "It has a lot of sense",
    words: [
      ["That", 0],
      ["makes", 0],
      ["total", 1],
      ["sense", 2]
    ],
    ipa: "/ðæt meɪks ˈtoʊtəl sens/",
    es: "Eso tiene todo el sentido",
    why: "En inglés el sentido se «hace» (make sense), nunca se «tiene» (have)."
  },
  {
    id: "coffee",
    label: "Viajes",
    avoid: "Give me a coffee to take",
    words: [
      ["Could", 0],
      ["I", 0],
      ["get", 0],
      ["a", 0],
      ["coffee", 1],
      ["to", 0],
      ["go?", 2]
    ],
    ipa: "/kʊd aɪ ɡet ə ˈkɒfi tə ɡoʊ/",
    es: "¿Me das un café para llevar?",
    why: "«Could I get… to go?» suena amable y natural en cualquier cafetería."
  }
]

export default function LandingPhraseDemo() {
  const [activeId, setActiveId] = useState(DEMO_ITEMS[0].id)
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const [speech, setSpeech] = useState<SpeechState | null>(null)

  useEffect(() => {
    setAccent(loadProgress().preferences.accent)
    const offProgress = subscribeProgress((p) =>
      setAccent(p.preferences.accent)
    )
    const offSpeech = subscribeSpeechState(setSpeech)
    return () => {
      offProgress()
      offSpeech()
    }
  }, [])

  const current =
    DEMO_ITEMS.find((item) => item.id === activeId) ?? DEMO_ITEMS[0]
  const natural = current.words.map(([word]) => word).join(" ")
  const sounding = speech?.status === "playing" && speech.text === natural
  const slow = sounding && speech?.rate !== 1

  return (
    <div class="voice-stage">
      <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div
          role="group"
          aria-label="Ejemplos de inglés natural"
          class="flex flex-wrap gap-1 md:gap-1.5"
        >
          {DEMO_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === current.id}
              onClick={() => setActiveId(item.id)}
              class="voice-tab"
            >
              {item.label}
            </button>
          ))}
        </div>
        <p class="text-[0.97rem]">Lo más grande suena más fuerte.</p>
      </div>

      <div
        class="voice-body"
        aria-live="polite"
      >
        <p class="voice-avoid">
          <span class="font-semibold">No digas</span> <s>{current.avoid}</s>
        </p>

        <p
          key={current.id}
          lang="en"
          class="voice-phrase"
          data-sounding={sounding ? (slow ? "slow" : "normal") : undefined}
        >
          <span class="sr-only">{natural}</span>
          <span
            aria-hidden="true"
            class="voice-words"
          >
            {current.words.map(([word, stress], idx) => (
              <span
                key={`${word}-${idx}`}
                class="voice-word"
                data-stress={stress}
                style={`--i: ${idx}`}
              >
                {word}
              </span>
            ))}
          </span>
        </p>
      </div>

      <div class="voice-foot">
        <div class="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => speakEnglish(natural, { accent, rate: 1 })}
            aria-label={
              sounding && !slow ? "Detener" : `Escuchar la frase: ${natural}`
            }
            class="voice-play"
          >
            {sounding && !slow ? (
              <Square class="h-6 w-6 fill-current" />
            ) : (
              <Volume2 class="h-7 w-7" />
            )}
          </button>
          <button
            type="button"
            onClick={() => speakEnglish(natural, { accent, rate: 0.75 })}
            aria-label={`Escuchar lento: ${natural}`}
            class="voice-tab"
          >
            Lento
          </button>
        </div>

        <div class="min-w-0">
          <p class="text-[1.1rem] leading-snug font-semibold">{current.es}</p>
          <p class="mt-1 font-mono text-sm">{current.ipa}</p>
        </div>

        <p class="voice-why">{current.why}</p>
      </div>
    </div>
  )
}
