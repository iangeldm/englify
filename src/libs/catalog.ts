import { getCollection } from "astro:content"
import type { UnifiedDictEntry } from "@/libs/cefr"

export async function getUnifiedDictionary(): Promise<UnifiedDictEntry[]> {
  const [dict, phrasals, reductions, colloquials, verbs] = await Promise.all([
    getCollection("dictionary"),
    getCollection("phrasalVerbs"),
    getCollection("reductions"),
    getCollection("colloquialisms"),
    getCollection("verbs")
  ])

  const entries: UnifiedDictEntry[] = [
    ...dict.map((e) => ({
      id: e.data.id,
      term: e.data.term,
      ipa: e.data.ipa,
      level: e.data.level,
      category: e.data.category,
      register: e.data.register,
      es: e.data.es,
      detail: e.data.enDefinition,
      exampleEn: e.data.examples[0]?.en ?? "",
      exampleEs: e.data.examples[0]?.es ?? "",
      examples: e.data.examples,
      tip: e.data.falseFriendOf
        ? `Falso amigo de "${e.data.falseFriendOf}". ${e.data.tip}`
        : e.data.tip,
      particle: e.data.particle,
      related: e.data.related
    })),
    ...phrasals.map((e) => ({
      id: e.data.id,
      term: e.data.phrase,
      ipa: e.data.ipa,
      level: e.data.level,
      category: "phrasal-verb" as const,
      register: e.data.register,
      es: e.data.es,
      detail: `${e.data.separable === "separable" ? "Separable" : e.data.separable === "three-word" ? "3 palabras (inseparable)" : "Inseparable"} · ${e.data.particleLogic}`,
      exampleEn: e.data.example,
      exampleEs: e.data.exampleEs,
      examples: [
        { en: e.data.example, es: e.data.exampleEs },
        {
          en: e.data.pronounRight,
          es: e.data.pronounWrong
            ? `Forma correcta con pronombre (nunca "${e.data.pronounWrong}")`
            : "Uso correcto con pronombre"
        }
      ],
      tip: e.data.pronounWrong
        ? `Con pronombre: "${e.data.pronounRight}" (nunca "${e.data.pronounWrong}").`
        : `Con pronombre: "${e.data.pronounRight}".`,
      particle: e.data.particle
    })),
    ...reductions.map((e) => ({
      id: e.data.id,
      term: `${e.data.spoken} (${e.data.standard})`,
      ipa: e.data.ipa,
      level: e.data.level,
      category: "reduction" as const,
      register: "casual" as const,
      es: e.data.es,
      detail: `Forma estándar: "${e.data.standard}" · Hablado: "${e.data.spoken}"`,
      exampleEn: e.data.spokenSentence,
      exampleEs: e.data.sentenceEs,
      examples: [
        { en: e.data.spokenSentence, es: `Hablado real: ${e.data.sentenceEs}` },
        { en: e.data.formalSentence, es: "Forma escrita / estándar" }
      ],
      tip: e.data.writingRule
    })),
    ...colloquials.map((e) => ({
      id: e.data.id,
      term: e.data.expression,
      ipa: e.data.ipa,
      level: e.data.level,
      category: "colloquial" as const,
      register:
        e.data.situation === "modern-slang"
          ? ("slang" as const)
          : ("casual" as const),
      es: e.data.es,
      detail: `Natural: "${e.data.naturalVersion}" · Formal: "${e.data.formalVersion}"`,
      exampleEn: e.data.example,
      exampleEs: e.data.exampleEs,
      examples: [
        { en: e.data.example, es: e.data.exampleEs },
        { en: e.data.formalVersion, es: "Equivalente formal" },
        { en: e.data.casualVersion, es: "Equivalente casual / street" }
      ],
      tip: e.data.note
    })),
    ...verbs.map((e) => ({
      id: e.data.id,
      term: `${e.data.base} · ${e.data.past} · ${e.data.participle}`,
      ipa: e.data.ipa,
      level: e.data.level,
      category: "verb" as const,
      register: "neutral" as const,
      es: e.data.es,
      detail:
        e.data.kind === "regular"
          ? `Verbo regular · Sonido -ed: ${e.data.edSound ?? "/d/"}`
          : `Verbo irregular · Familia ${e.data.group}`,
      exampleEn: e.data.example,
      exampleEs: e.data.exampleEs,
      examples: [{ en: e.data.example, es: e.data.exampleEs }],
      tip:
        e.data.kind === "regular"
          ? `Terminación -ed suena ${e.data.edSound}.`
          : `Memorízalo junto a su familia fonética: ${e.data.group}.`
    }))
  ]

  return entries
}
