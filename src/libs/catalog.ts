import { DICTIONARY_ENTRIES } from "@/features/dictionary/data"
import {
  COLLOQUIALISMS,
  PHRASAL_VERBS,
  REDUCTIONS,
  VERBS
} from "@/features/labs/data"
import type { UnifiedDictEntry } from "@/libs/cefr"

let cachedDictionary: UnifiedDictEntry[] | null = null

export function getUnifiedDictionary(): UnifiedDictEntry[] {
  if (cachedDictionary) return cachedDictionary

  cachedDictionary = [
    ...DICTIONARY_ENTRIES.map((e) => ({
      id: e.id,
      term: e.term,
      ipa: e.ipa,
      level: e.level,
      category: e.category,
      register: e.register,
      topic: e.topic,
      es: e.es,
      detail: e.enDefinition,
      exampleEn: e.examples[0]?.en ?? "",
      exampleEs: e.examples[0]?.es ?? "",
      examples: e.examples,
      tip: e.falseFriendOf
        ? `Falso amigo de "${e.falseFriendOf}". ${e.tip}`
        : e.tip,
      particle: e.particle,
      related: e.related
    })),
    ...PHRASAL_VERBS.map((e) => ({
      id: e.id,
      term: e.phrase,
      ipa: e.ipa,
      level: e.level,
      category: "phrasal-verb" as const,
      register: e.register,
      es: e.es,
      detail: `${e.separable === "separable" ? "Separable" : e.separable === "three-word" ? "3 palabras (inseparable)" : "Inseparable"} · ${e.particleLogic}`,
      exampleEn: e.example,
      exampleEs: e.exampleEs,
      examples: [
        { en: e.example, es: e.exampleEs },
        {
          en: e.pronounRight,
          es: e.pronounWrong
            ? `Forma correcta con pronombre (nunca "${e.pronounWrong}")`
            : "Uso correcto con pronombre"
        }
      ],
      tip: e.pronounWrong
        ? `Con pronombre: "${e.pronounRight}" (nunca "${e.pronounWrong}").`
        : `Con pronombre: "${e.pronounRight}".`,
      particle: e.particle
    })),
    ...REDUCTIONS.map((e) => ({
      id: e.id,
      term: `${e.spoken} (${e.standard})`,
      ipa: e.ipa,
      level: e.level,
      category: "reduction" as const,
      register: "casual" as const,
      es: e.es,
      detail: `Forma estándar: "${e.standard}" · Hablado: "${e.spoken}"`,
      exampleEn: e.spokenSentence,
      exampleEs: e.sentenceEs,
      examples: [
        { en: e.spokenSentence, es: `Hablado real: ${e.sentenceEs}` },
        { en: e.formalSentence, es: "Forma escrita / estándar" }
      ],
      tip: e.writingRule
    })),
    ...COLLOQUIALISMS.map((e) => ({
      id: e.id,
      term: e.expression,
      ipa: e.ipa,
      level: e.level,
      category: "colloquial" as const,
      register:
        e.situation === "modern-slang"
          ? ("slang" as const)
          : ("casual" as const),
      es: e.es,
      detail: `Natural: "${e.naturalVersion}" · Formal: "${e.formalVersion}"`,
      exampleEn: e.example,
      exampleEs: e.exampleEs,
      examples: [
        { en: e.example, es: e.exampleEs },
        { en: e.formalVersion, es: "Equivalente formal" },
        { en: e.casualVersion, es: "Equivalente casual / street" }
      ],
      tip: e.note
    })),
    ...VERBS.map((e) => ({
      id: e.id,
      term: `${e.base} · ${e.past} · ${e.participle}`,
      ipa: e.ipa,
      level: e.level,
      category: "verb" as const,
      register: "neutral" as const,
      es: e.es,
      detail:
        e.kind === "regular"
          ? `Verbo regular · Sonido -ed: ${e.edSound ?? "/d/"}`
          : `Verbo irregular · Familia ${e.group}`,
      exampleEn: e.example,
      exampleEs: e.exampleEs,
      examples: [{ en: e.example, es: e.exampleEs }],
      tip:
        e.kind === "regular"
          ? `Terminación -ed suena ${e.edSound}.`
          : `Memorízalo junto a su familia fonética: ${e.group}.`
    }))
  ]

  return cachedDictionary
}
