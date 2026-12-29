import type { DictionaryEntry } from "@/features/dictionary/types"
import rawDictionary from "./dictionary.json"
import rawExtraVocabulary from "./extra-vocabulary.json"

type RawDictionaryEntry = Omit<DictionaryEntry, "related"> & {
  related?: string[]
}

export const DICTIONARY_ENTRIES: DictionaryEntry[] = [
  ...(rawDictionary as RawDictionaryEntry[]),
  ...(rawExtraVocabulary as RawDictionaryEntry[])
].map((entry) => ({
  ...entry,
  related: entry.related ?? []
}))
