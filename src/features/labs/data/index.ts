import type {
  ColloquialItem,
  PhrasalItem,
  ReductionItem,
  VerbItem
} from "@/features/labs/types"
import rawColloquialisms from "./colloquialisms.json"
import rawPhrasalVerbs from "./phrasal-verbs.json"
import rawReductions from "./reductions.json"
import rawVerbs from "./verbs.json"

type RawPhrasalItem = Omit<PhrasalItem, "register"> & {
  register?: PhrasalItem["register"]
}

export const PHRASAL_VERBS: PhrasalItem[] = (
  rawPhrasalVerbs as RawPhrasalItem[]
).map((item) => ({
  ...item,
  register: item.register ?? "neutral"
}))

export const VERBS: VerbItem[] = rawVerbs as VerbItem[]

export const REDUCTIONS: ReductionItem[] = rawReductions as ReductionItem[]

export const COLLOQUIALISMS: ColloquialItem[] =
  rawColloquialisms as ColloquialItem[]
