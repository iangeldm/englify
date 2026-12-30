import type { DictionaryEntry } from "@/features/dictionary/types"
import type { DictTopic } from "@/libs/cefr"
import rawDictionary from "./dictionary.json"
import rawExtraVocabulary from "./extra-vocabulary.json"
import rawTopicVocabulary from "./topic-vocabulary.json"

type RawDictionaryEntry = Omit<DictionaryEntry, "related"> & {
  related?: string[]
}

/** Tema de las palabras anteriores a `topic-vocabulary.json`. */
const TOPIC_WORDS: Partial<Record<DictTopic, string[]>> = {
  food: ["hungry", "thirsty", "breakfast", "groceries", "recipe"],
  home: ["cozy", "chore", "carpet"],
  body: ["sleepy"],
  clothes: ["fabric"],
  city: ["nearby", "neighborhood", "crowded", "rush hour", "commute"],
  nature: ["weather", "chilly", "heavy rain"],
  work: ["schedule", "deadline", "feedback", "career", "resume", "errand"],
  study: ["library", "fluent"],
  money: ["receipt", "cheap", "expensive", "affordable", "afford"],
  feelings: ["proud", "grateful", "awkward", "overwhelmed", "embarrassed"],
  people: ["neighbor", "miss", "hang out"],
  time: ["early", "late", "lately", "on time vs. in time"],
  ideas: ["argument", "suggest", "recommend", "realize"]
}

const TOPIC_BY_TERM = new Map(
  Object.entries(TOPIC_WORDS).flatMap(([topic, terms]) =>
    terms.map((term) => [term, topic as DictTopic] as const)
  )
)

export const DICTIONARY_ENTRIES: DictionaryEntry[] = [
  ...(rawDictionary as RawDictionaryEntry[]),
  ...(rawExtraVocabulary as RawDictionaryEntry[]),
  ...(rawTopicVocabulary as RawDictionaryEntry[])
].map((entry) => ({
  ...entry,
  topic: entry.topic ?? TOPIC_BY_TERM.get(entry.term),
  related: entry.related ?? []
}))
