import { Bookmark, BookmarkCheck, Volume2 } from "lucide-preact"
import { useEffect, useState } from "preact/hooks"
import type { Phrase, PhraseGroup } from "@/features/phrases/types"
import { type SpeechAccent, speakEnglish } from "@/libs/speech"
import {
  loadProgress,
  removeCardFromDeck,
  saveCardToDeck,
  subscribeProgress
} from "@/libs/storage"

interface Props {
  groups: PhraseGroup[]
}

export default function Phrasebook({ groups }: Props) {
  const [groupId, setGroupId] = useState(groups[0].id)
  const [accent, setAccent] = useState<SpeechAccent>("en-US")
  const [saved, setSaved] = useState<Set<string>>(new Set())

  useEffect(() => {
    const sync = () => {
      const p = loadProgress()
      setAccent(p.preferences.accent)
      setSaved(new Set(Object.keys(p.srsCards)))
    }
    sync()
    const fromUrl = window.location.hash.slice(1)
    if (groups.some((g) => g.id === fromUrl)) setGroupId(fromUrl)
    return subscribeProgress(sync)
  }, [groups])

  const group = groups.find((g) => g.id === groupId) ?? groups[0]

  const chooseGroup = (id: string) => {
    setGroupId(id)
    window.history.replaceState(null, "", `#${id}`)
  }

  const toggleSave = (phrase: Phrase) => {
    if (saved.has(phrase.id)) {
      removeCardFromDeck(phrase.id)
      return
    }
    saveCardToDeck({
      id: phrase.id,
      front: phrase.es,
      back: phrase.en,
      audioText: phrase.en,
      level: phrase.level,
      deck: "Frases útiles"
    })
  }

  return (
    <div class="grid gap-6 md:grid-cols-[13.5rem_minmax(0,1fr)] md:gap-8">
      <label class="block md:hidden">
        <span class="mb-1.5 block text-sm font-semibold text-strong">
          Situación
        </span>
        <select
          value={groupId}
          onChange={(e) => chooseGroup((e.target as HTMLSelectElement).value)}
          class="field"
        >
          {groups.map((g) => (
            <option
              key={g.id}
              value={g.id}
            >
              {g.title}
            </option>
          ))}
        </select>
      </label>

      <ul
        aria-label="Situaciones"
        class="hidden space-y-0.5 md:block"
      >
        {groups.map((g) => (
          <li key={g.id}>
            <button
              type="button"
              aria-pressed={g.id === groupId}
              onClick={() => chooseGroup(g.id)}
              class={`w-full rounded-xl px-3.5 py-2 text-left text-[0.95rem] transition-colors ${
                g.id === groupId
                  ? "bg-active font-semibold text-accent-strong"
                  : "text-muted hover:bg-raised hover:text-strong"
              }`}
            >
              {g.title}
            </button>
          </li>
        ))}
      </ul>

      <section aria-label={group.title}>
        <h2 class="section-title mb-3 hidden md:block">{group.title}</h2>
        <ul class="row-list">
          {group.phrases.map((phrase) => {
            const isSaved = saved.has(phrase.id)
            return (
              <li
                key={phrase.id}
                class="flex items-center pr-3"
              >
                <button
                  type="button"
                  onClick={() => speakEnglish(phrase.en, { accent })}
                  class="row-link"
                >
                  <Volume2 class="h-5 w-5 shrink-0 text-accent" />
                  <span class="min-w-0">
                    <span
                      lang="en"
                      class="row-link-title"
                    >
                      {phrase.en}
                    </span>
                    <span class="row-link-line">{phrase.es}</span>
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed={isSaved}
                  onClick={() => toggleSave(phrase)}
                  aria-label={
                    isSaved
                      ? `Quitar de tus tarjetas: ${phrase.en}`
                      : `Guardar en tus tarjetas: ${phrase.en}`
                  }
                  class="btn-icon shrink-0"
                >
                  {isSaved ? (
                    <BookmarkCheck class="h-4.5 w-4.5" />
                  ) : (
                    <Bookmark class="h-4.5 w-4.5" />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
