import gsap from "gsap"
import { Clock, Volume2 } from "lucide-preact"
import { useEffect, useRef, useState } from "preact/hooks"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import { loadProgress, subscribeProgress } from "@/libs/storage"

interface TenseItem {
  id: string
  name: string
  formula: string
  leftPct: number
  widthPct: number
  example: string
  es: string
  when: string
}

const TENSES: TenseItem[] = [
  {
    id: "past-perfect",
    name: "Past Perfect",
    formula: "had + V3",
    leftPct: 8,
    widthPct: 16,
    example: "The plane had already taken off when I arrived.",
    es: "El avión ya había despegado cuando llegué (pasado del pasado).",
    when: "Acción #1 ocurrida ANTES de otro evento en el pasado."
  },
  {
    id: "past-simple",
    name: "Past Simple",
    formula: "V2 / did + V1",
    leftPct: 24,
    widthPct: 10,
    example: "I watched that interview yesterday.",
    es: "Vi esa entrevista ayer (ventana cerrada).",
    when: "Momento pasado terminado (yesterday, last week, in 2022, ago)."
  },
  {
    id: "present-perfect",
    name: "Present Perfect",
    formula: "have/has + V3",
    leftPct: 28,
    widthPct: 24,
    example: "I've lived here since 2023. / I've already finished.",
    es: "Vivo aquí desde 2023 / Ya he terminado (puente al ahora).",
    when: "Experiencia de vida o acción pasada cuyo resultado sigue vivo HOY."
  },
  {
    id: "present-perfect-cont",
    name: "Present Perfect Cont.",
    formula: "have/has been + V-ing",
    leftPct: 22,
    widthPct: 30,
    example: "I've been studying for two hours straight.",
    es: "Llevo dos horas seguidas estudiando (duración + esfuerzo).",
    when: "Acción que empezó atrás, dura hasta hoy y enfatiza el proceso."
  },
  {
    id: "present-simple",
    name: "Present Simple",
    formula: "V1 (+s)",
    leftPct: 44,
    widthPct: 14,
    example: "I practice flashcards every morning.",
    es: "Practico flashcards cada mañana.",
    when: "Hábitos, verdades generales y horarios oficiales."
  },
  {
    id: "going-to",
    name: "Future (going to)",
    formula: "am/is/are going to + V1",
    leftPct: 58,
    widthPct: 16,
    example: "I'm gonna master phrasal verbs this month.",
    es: "Voy a dominar los phrasal verbs este mes.",
    when: "Plan ya decidido en tu cabeza o predicción con evidencia visible."
  },
  {
    id: "will",
    name: "Future (will)",
    formula: "will / 'll + V1",
    leftPct: 74,
    widthPct: 16,
    example: "Don't worry, I'll send you the notes right now.",
    es: "No te preocupes, te mando las notas ahora mismo.",
    when: "Decisión espontánea en el instante, promesa u ofrecimiento."
  }
]

interface Props {
  preset?: string
}

export default function TenseTimelineLab({ preset }: Props) {
  const initial =
    preset === "future"
      ? "going-to"
      : preset === "advanced-tenses"
        ? "past-perfect"
        : "present-perfect"
  const [activeId, setActiveId] = useState(initial)
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const spanRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setAccent(loadProgress().preferences.accent)
    return subscribeProgress((p) => setAccent(p.preferences.accent))
  }, [])

  const active = TENSES.find((t) => t.id === activeId) ?? TENSES[2]

  useEffect(() => {
    if (!spanRef.current) return
    gsap.to(spanRef.current, {
      left: `${active.leftPct}%`,
      width: `${active.widthPct}%`,
      duration: 0.32,
      ease: "power2.out"
    })
  }, [active])

  return (
    <section class="panel-xl overflow-hidden">
      <div class="panel-chrome">
        <span class="panel-chrome-title">
          <Clock class="h-4 w-4 text-accent" />
          Línea de Tiempo Interactiva
        </span>
        <span class="font-mono text-xs text-ok">{active.formula}</span>
      </div>

      <div class="space-y-5 p-5">
        <div class="flex flex-wrap gap-1.5">
          {TENSES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveId(t.id)}
              class={`chip text-xs ${active.id === t.id ? "chip-active" : ""}`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div class="rounded-lg border border-line bg-code p-4">
          <div class="relative h-10 w-full">
            <div class="absolute top-1/2 right-0 left-0 h-px bg-line-strong" />
            <div
              class="absolute top-1 bottom-1 w-0.5 bg-strong"
              style={{ left: "50%" }}
            />
            <div
              ref={spanRef}
              class="absolute top-1/2 h-4 -translate-y-1/2 rounded-full bg-accent"
              style={{
                left: `${active.leftPct}%`,
                width: `${active.widthPct}%`,
                opacity: 0.82
              }}
            />
          </div>
          <div class="mt-2 flex justify-between font-mono text-[11px] font-medium text-faint">
            <span>PASADO</span>
            <span class="text-strong">AHORA</span>
            <span>FUTURO</span>
          </div>
        </div>

        <div class="flex flex-col justify-between gap-4 rounded-lg border border-line bg-bg p-4 sm:flex-row sm:items-center">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-base font-semibold text-strong">
                {active.name}
              </span>
              <code class="rounded border border-line bg-code px-2 py-0.5 font-mono text-xs text-ok">
                {active.formula}
              </code>
            </div>
            <p class="mt-2 text-[0.95rem] font-medium text-strong">
              {active.example}
            </p>
            <p class="mt-0.5 text-xs text-muted">{active.es}</p>
            <p class="mt-2.5 text-xs leading-relaxed text-muted">
              <strong class="font-semibold text-strong">Cuándo usarlo: </strong>
              {active.when}
            </p>
          </div>
          <button
            type="button"
            onClick={() => speakEnglish(active.example, { accent })}
            class="btn btn-secondary btn-sm shrink-0"
          >
            <Volume2 class="h-3.5 w-3.5 text-accent" />
            Escuchar
          </button>
        </div>
      </div>
    </section>
  )
}
