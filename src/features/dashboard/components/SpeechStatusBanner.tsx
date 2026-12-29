import { AlertCircle, Loader2, Square, Volume2 } from "lucide-preact"
import { useEffect, useState } from "preact/hooks"
import {
  type SpeechState,
  getSpeechState,
  stopSpeaking,
  subscribeSpeechState
} from "@/libs/speech"

export default function SpeechStatusBanner() {
  const [state, setState] = useState<SpeechState>(getSpeechState())

  useEffect(() => subscribeSpeechState(setState), [])

  if (state.status === "idle") {
    return (
      <div
        role="status"
        aria-live="polite"
        class="sr-only"
      />
    )
  }

  const isError = state.status === "error"
  const isLoading = state.status === "loading"

  return (
    <div
      role="status"
      aria-live="polite"
      class="fixed right-4 bottom-4 z-40 max-w-sm"
    >
      <div
        class={`flex items-center gap-3 rounded-2xl px-4 py-3 text-xs ${
          isError ? "callout-err" : "border border-accent-line bg-panel"
        }`}
        style={{ boxShadow: "var(--shadow-md)" }}
      >
        {isError ? (
          <AlertCircle class="h-4 w-4 shrink-0 text-err" />
        ) : isLoading ? (
          <Loader2 class="h-4 w-4 shrink-0 animate-spin text-accent" />
        ) : (
          <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-brand-ink">
            <Volume2 class="h-3.5 w-3.5" />
          </span>
        )}

        <div class="min-w-0 flex-1">
          {isError ? (
            <p class="leading-snug font-medium text-strong">
              {state.errorMessage}
            </p>
          ) : (
            <>
              <p class="font-mono text-[11px] font-medium text-accent">
                {isLoading ? "Cargando audio" : "Escuchando"} ·{" "}
                {state.accent === "en-GB" ? "UK" : "US"} ({state.rate}x)
              </p>
              <p class="mt-0.5 truncate font-medium text-strong">
                {state.text}
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={stopSpeaking}
          aria-label={isError ? "Cerrar aviso de audio" : "Detener audio"}
          class="btn btn-secondary btn-sm shrink-0"
        >
          <Square class="h-3 w-3" />
          <span>{isError ? "Cerrar" : "Detener"}</span>
        </button>
      </div>
    </div>
  )
}
