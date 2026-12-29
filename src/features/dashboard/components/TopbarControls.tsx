import { Moon, Search, Sun, Volume2 } from "lucide-preact"
import { useEffect, useState } from "preact/hooks"
import { OPEN_DICTIONARY_EVENT, THEME_CHANGE_EVENT } from "@/libs/events"
import { type SpeechAccent, getSpeechEngineLabel } from "@/libs/speech"
import {
  loadProgress,
  subscribeProgress,
  updatePreferences
} from "@/libs/storage"

export { OPEN_DICTIONARY_EVENT, THEME_CHANGE_EVENT }

interface Props {
  showAccentToggle?: boolean
  compactSearch?: boolean
}

export default function TopbarControls({
  showAccentToggle = true,
  compactSearch = false
}: Props) {
  const [dark, setDark] = useState(false)
  const [accent, setAccent] = useState<SpeechAccent>("en-US")

  useEffect(() => {
    setDark(document.documentElement.getAttribute("data-theme") === "dark")
    const progress = loadProgress()
    setAccent(progress.preferences.accent)

    return subscribeProgress((next) => {
      setAccent(next.preferences.accent)
    })
  }, [])

  const toggleTheme = () => {
    const nextDark = !dark
    setDark(nextDark)
    const root = document.documentElement
    if (nextDark) {
      root.setAttribute("data-theme", "dark")
      root.classList.add("dark")
    } else {
      root.setAttribute("data-theme", "light")
      root.classList.remove("dark")
    }
    try {
      window.localStorage.setItem("englify:theme", nextDark ? "dark" : "light")
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(
      new CustomEvent(THEME_CHANGE_EVENT, {
        detail: { theme: nextDark ? "dark" : "light" }
      })
    )
  }

  const toggleAccent = () => {
    const next: SpeechAccent = accent === "en-US" ? "en-GB" : "en-US"
    setAccent(next)
    updatePreferences({ accent: next })
  }

  const openDictionary = () => {
    window.dispatchEvent(new CustomEvent(OPEN_DICTIONARY_EVENT))
  }

  return (
    <div class="flex items-center gap-1.5 sm:gap-2">
      <button
        type="button"
        onClick={openDictionary}
        aria-label="Abrir diccionario rápido (Ctrl K)"
        class={`flex h-9 items-center justify-between gap-2.5 rounded-full border border-line bg-panel px-3 text-[0.83rem] text-muted transition-colors hover:border-brand hover:text-strong ${
          compactSearch ? "sm:w-44" : "sm:w-56"
        }`}
      >
        <span class="flex items-center gap-2 truncate">
          <Search class="h-3.5 w-3.5 shrink-0 text-accent" />
          <span class="hidden truncate sm:inline">Buscar...</span>
        </span>
        <kbd class="kbd hidden sm:inline-flex">Ctrl K</kbd>
      </button>

      {showAccentToggle && (
        <button
          type="button"
          onClick={toggleAccent}
          aria-label={`Acento actual ${accent === "en-US" ? "Estados Unidos" : "Reino Unido"}. Cambiar acento de pronunciación`}
          title={`Cambiar acento (US / UK) · ${getSpeechEngineLabel(accent)}`}
          class="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-panel px-3 font-mono text-xs font-semibold text-strong transition-colors hover:border-brand hover:bg-raised"
        >
          <Volume2 class="h-3.5 w-3.5 text-accent" />
          <span>{accent === "en-US" ? "US" : "UK"}</span>
        </button>
      )}

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={dark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
        title={dark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
        class="btn-icon h-9 w-9"
      >
        {dark ? <Sun class="h-4 w-4" /> : <Moon class="h-4 w-4" />}
      </button>
    </div>
  )
}
