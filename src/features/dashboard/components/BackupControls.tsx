import { AlertCircle, CheckCircle2, Download, Upload } from "lucide-preact"
import { useRef, useState } from "preact/hooks"
import {
  type EnglifyProgress,
  exportProgressJson,
  importProgressJson
} from "@/libs/storage"

interface PendingImport {
  raw: string
  modulesCount: number
  cardsCount: number
  fileName: string
}

export default function BackupControls() {
  const [feedback, setFeedback] = useState<{
    ok: boolean
    text: string
  } | null>(null)
  const [pending, setPending] = useState<PendingImport | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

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
        setPending(null)
        setFeedback({
          ok: false,
          text: "Este archivo no es una copia de Englify. Elige el que descargaste con «Guardar copia»."
        })
        return
      }
      setFeedback(null)
      setPending({
        raw: text,
        modulesCount: Array.isArray(parsed.completedModules)
          ? parsed.completedModules.length
          : 0,
        cardsCount: parsed.srsCards ? Object.keys(parsed.srsCards).length : 0,
        fileName: file.name
      })
    } catch {
      setPending(null)
      setFeedback({
        ok: false,
        text: "No se pudo leer el archivo. Verifica que no esté dañado."
      })
    }
  }

  const confirmImport = () => {
    if (!pending) return
    const res = importProgressJson(pending.raw)
    setPending(null)
    setFeedback(
      res.ok
        ? { ok: true, text: "Progreso restaurado." }
        : { ok: false, text: res.error ?? "Error al importar el respaldo." }
    )
  }

  return (
    <div class="space-y-3">
      <div class="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleExport}
          class="btn btn-outline btn-sm"
        >
          <Download class="h-4 w-4 shrink-0" />
          Guardar copia
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          class="btn btn-outline btn-sm"
        >
          <Upload class="h-4 w-4 shrink-0" />
          Restaurar
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          aria-label="Archivo de copia de seguridad"
          onChange={handleFileSelected}
          class="hidden"
        />
      </div>

      {pending && (
        <div class="callout-warn space-y-3 p-3.5 text-sm">
          <p class="text-strong">
            <strong>{pending.fileName}</strong> ({pending.modulesCount}{" "}
            lecciones, {pending.cardsCount} tarjetas) reemplazará tu progreso
            actual.
          </p>
          <div class="flex gap-2">
            <button
              type="button"
              onClick={confirmImport}
              class="btn btn-primary btn-sm"
            >
              Reemplazar
            </button>
            <button
              type="button"
              onClick={() => setPending(null)}
              class="btn btn-ghost btn-sm"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div
        role="status"
        aria-live="polite"
      >
        {feedback && (
          <p
            class={`flex items-start gap-2 text-sm font-medium ${
              feedback.ok ? "text-ok" : "text-err"
            }`}
          >
            {feedback.ok ? (
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle class="mt-0.5 h-4 w-4 shrink-0" />
            )}
            {feedback.text}
          </p>
        )}
      </div>
    </div>
  )
}
