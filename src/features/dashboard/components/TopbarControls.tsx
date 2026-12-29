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
}

export default function TopbarControls({ showAccentToggle = true }: Props) {
  const [light, setLight] = useState(false)
  const [accent, setAccent] = useState<SpeechAccent>("en-US")

  useEffect(() => {
    setLight(document.documentElement.getAttribute("data-theme") === "light")
    const progress = loadProgress()
    setAccent(progress.preferences.accent)

    return subscribeProgress((next) => {
      setAccent(next.preferences.accent)
    })
  }, [])

  const toggleTheme = () => {
    const nextLight = !light
    setLight(nextLight)
    const root = document.documentElement
    if (nextLight) {
      root.setAttribute("data-theme", "light")
      root.classList.remove("dark")
    } else {
      root.removeAttribute("data-theme")
      root.classList.add("dark")
    }
    try {
      window.localStorage.setItem("englify:theme", nextLight ? "light" : "dark")
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(
      new CustomEvent(THEME_CHANGE_EVENT, {
        detail: { theme: nextLight ? "light" : "dark" }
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
    <div class="flex items-center gap-2">
      <button
        type="button"
        onClick={openDictionary}
        aria-label="Abrir diccionario rápido (Ctrl K)"
        class="flex h-9 items-center justify-between gap-3 rounded-md border border-control-border bg-panel pr-2 pl-2.5 text-[0.84rem] text-faint transition-colors hover:border-accent-line hover:text-strong sm:w-60"
      >
        <span class="flex items-center gap-2 truncate">
          <Search class="h-3.5 w-3.5 shrink-0 text-accent" />
          <span class="hidden truncate sm:inline">Buscar término...</span>
        </span>
        <kbd class="kbd hidden sm:inline-flex">Ctrl K</kbd>
      </button>

      {showAccentToggle && (
        <button
          type="button"
          onClick={toggleAccent}
          aria-label={`Acento actual ${accent === "en-US" ? "Estados Unidos" : "Reino Unido"}. Cambiar acento de pronunciación`}
          title={`Cambiar acento (US / UK) · ${getSpeechEngineLabel(accent)}`}
          class="inline-flex h-9 items-center gap-1.5 rounded-md border border-control-border bg-panel px-2.5 font-mono text-xs font-medium text-strong transition-colors hover:border-accent-line hover:bg-raised"
        >
          <Volume2 class="h-3.5 w-3.5 text-accent" />
          <span>{accent === "en-US" ? "US" : "UK"}</span>
        </button>
      )}

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={light ? "Cambiar a tema oscuro" : "Cambiar a tema claro"}
        title={light ? "Cambiar a tema oscuro" : "Cambiar a tema claro"}
        class="btn-icon h-9 w-9"
      >
        {light ? <Moon class="h-4 w-4" /> : <Sun class="h-4 w-4" />}
      </button>
    </div>
  )
}
