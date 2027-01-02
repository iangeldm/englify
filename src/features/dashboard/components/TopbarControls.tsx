import { Search, Settings2 } from "lucide-preact"
import { useEffect, useRef, useState } from "preact/hooks"
import BackupControls from "@/features/dashboard/components/BackupControls"
import { OPEN_DICTIONARY_EVENT, THEME_CHANGE_EVENT } from "@/libs/events"
import type { SpeechAccent } from "@/libs/speech"
import {
  loadProgress,
  subscribeProgress,
  updatePreferences
} from "@/libs/storage"

export default function TopbarControls() {
  const [dark, setDark] = useState(false)
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setDark(document.documentElement.getAttribute("data-theme") === "dark")
    setAccent(loadProgress().preferences.accent)
    return subscribeProgress((next) => setAccent(next.preferences.accent))
  }, [])

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      triggerRef.current?.focus()
    }
    window.addEventListener("pointerdown", onPointer)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("pointerdown", onPointer)
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  const setTheme = (nextDark: boolean) => {
    setDark(nextDark)
    const theme = nextDark ? "dark" : "light"
    const root = document.documentElement
    root.setAttribute("data-theme", theme)
    root.classList.toggle("dark", nextDark)
    try {
      window.localStorage.setItem("nativly:theme", theme)
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(
      new CustomEvent(THEME_CHANGE_EVENT, { detail: { theme } })
    )
  }

  const changeAccent = (next: SpeechAccent) => {
    setAccent(next)
    updatePreferences({ accent: next })
  }

  return (
    <div class="flex items-center gap-2">
      <button
        type="button"
        onClick={() =>
          window.dispatchEvent(new CustomEvent(OPEN_DICTIONARY_EVENT))
        }
        aria-label="Buscar una palabra (Ctrl K)"
        class="btn-icon lg:gap-2 lg:px-4"
      >
        <Search class="h-4.5 w-4.5" />
        <span class="hidden text-sm font-medium lg:inline">Buscar</span>
      </button>

      <div
        ref={rootRef}
        class="relative"
      >
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="ajustes"
          aria-label="Ajustes"
          class="btn-icon"
        >
          <Settings2 class="h-4.5 w-4.5" />
        </button>

        {open && (
          <div
            id="ajustes"
            role="group"
            aria-label="Ajustes"
            class="popover absolute right-0 z-40 mt-2 w-[21rem] max-w-[calc(100vw-2rem)] space-y-5 p-5"
          >
            <div>
              <p class="mb-2 text-sm font-semibold text-strong">Acento</p>
              <div class="segmented w-full">
                <button
                  type="button"
                  aria-pressed={accent === "en-US"}
                  onClick={() => changeAccent("en-US")}
                >
                  Americano
                </button>
                <button
                  type="button"
                  aria-pressed={accent === "en-GB"}
                  onClick={() => changeAccent("en-GB")}
                >
                  Británico
                </button>
              </div>
            </div>

            <div>
              <p class="mb-2 text-sm font-semibold text-strong">Tema</p>
              <div class="segmented w-full">
                <button
                  type="button"
                  aria-pressed={!dark}
                  onClick={() => setTheme(false)}
                >
                  Claro
                </button>
                <button
                  type="button"
                  aria-pressed={dark}
                  onClick={() => setTheme(true)}
                >
                  Oscuro
                </button>
              </div>
            </div>

            <div>
              <p class="text-sm font-semibold text-strong">Tu progreso</p>
              <p class="mb-2.5 text-sm text-muted">
                Se guarda solo en este navegador.
              </p>
              <BackupControls />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
