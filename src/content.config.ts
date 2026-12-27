import { file, glob } from "astro/loaders"
import { z } from "astro/zod"
import { defineCollection } from "astro:content"

const cefrLevel = z.enum(["A1", "A2", "B1", "B2", "C1", "C2"])

const moduleCategory = z.enum([
  "meta-learning",
  "core-grammar",
  "tenses",
  "verbs",
  "phrasal-particles",
  "prepositions",
  "spoken-real",
  "colloquial",
  "pronunciation"
])

const modules = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/modules" }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    summary: z.string(),
    level: cefrLevel,
    order: z.number(),
    category: moduleCategory,
    featured: z.boolean().default(false),
    estimatedMinutes: z.number(),
    labType: z
      .enum([
        "none",
        "prepositions-3d",
        "particles-3d",
        "tense-timeline",
        "reduction-morph",
        "register-compare"
      ])
      .default("none"),
    labPreset: z.string().optional(),
    realHooks: z.array(
      z.object({
        en: z.string(),
        es: z.string(),
        highlight: z.string(),
        note: z.string().optional()
      })
    ),
    spanishTraps: z.array(
      z.object({
        wrong: z.string(),
        right: z.string(),
        why: z.string()
      })
    ),
    useCases: z
      .array(
        z.object({
          situation: z.string(),
          context: z.string(),
          en: z.string(),
          es: z.string(),
          takeaway: z.string()
        })
      )
      .default([]),
    quickDrills: z.array(
      z.object({
        id: z.string(),
        type: z.enum(["choice", "cloze", "order", "error"]),
        prompt: z.string(),
        sentence: z.string().optional(),
        options: z.array(z.string()).optional(),
        answer: z.string(),
        explanation: z.string()
      })
    ),
    neverForget: z.object({
      mnemonicTitle: z.string(),
      mnemonicRule: z.string(),
      visualAnchor: z.string(),
      recallCards: z.array(
        z.object({
          front: z.string(),
          back: z.string(),
          hint: z.string().optional()
        })
      )
    }),
    dailyPractice: z.object({
      duration: z.string(),
      habits: z.array(
        z.object({
          id: z.string(),
          title: z.string(),
          action: z.string(),
          frequency: z.string()
        })
      )
    })
  })
})

const dictionary = defineCollection({
  loader: file("./src/content/data/dictionary.json"),
  schema: z.object({
    id: z.string(),
    term: z.string(),
    ipa: z.string(),
    level: cefrLevel,
    category: z.enum([
      "phrasal-verb",
      "preposition",
      "reduction",
      "colloquial",
      "verb",
      "connector",
      "false-friend",
      "collocation",
      "vocabulary"
    ]),
    register: z.enum(["formal", "neutral", "casual", "slang"]),
    es: z.string(),
    enDefinition: z.string(),
    examples: z.array(
      z.object({
        en: z.string(),
        es: z.string()
      })
    ),
    tip: z.string(),
    falseFriendOf: z.string().optional(),
    particle: z.string().optional(),
    related: z.array(z.string()).default([])
  })
})

const phrasalVerbs = defineCollection({
  loader: file("./src/content/data/phrasal-verbs.json"),
  schema: z.object({
    id: z.string(),
    verb: z.string(),
    particle: z.string(),
    phrase: z.string(),
    ipa: z.string(),
    level: cefrLevel,
    separable: z.enum(["separable", "inseparable", "three-word"]),
    es: z.string(),
    particleLogic: z.string(),
    example: z.string(),
    exampleEs: z.string(),
    pronounRight: z.string(),
    pronounWrong: z.string().optional(),
    register: z.enum(["neutral", "casual", "formal"]).default("neutral")
  })
})

const verbs = defineCollection({
  loader: file("./src/content/data/verbs.json"),
  schema: z.object({
    id: z.string(),
    base: z.string(),
    past: z.string(),
    participle: z.string(),
    es: z.string(),
    ipa: z.string(),
    level: cefrLevel,
    kind: z.enum(["irregular", "regular"]),
    group: z.string(),
    edSound: z.enum(["/t/", "/d/", "/ɪd/"]).optional(),
    example: z.string(),
    exampleEs: z.string()
  })
})

const reductions = defineCollection({
  loader: file("./src/content/data/reductions.json"),
  schema: z.object({
    id: z.string(),
    spoken: z.string(),
    standard: z.string(),
    ipa: z.string(),
    level: cefrLevel,
    category: z.enum([
      "contraction",
      "connected-speech",
      "casual-short",
      "modal-past"
    ]),
    es: z.string(),
    formalSentence: z.string(),
    spokenSentence: z.string(),
    sentenceEs: z.string(),
    writingRule: z.string()
  })
})

const colloquialisms = defineCollection({
  loader: file("./src/content/data/colloquialisms.json"),
  schema: z.object({
    id: z.string(),
    expression: z.string(),
    ipa: z.string(),
    level: cefrLevel,
    situation: z.enum([
      "daily",
      "work-casual",
      "reactions",
      "emotions",
      "decisions",
      "modern-slang"
    ]),
    es: z.string(),
    formalVersion: z.string(),
    naturalVersion: z.string(),
    casualVersion: z.string(),
    example: z.string(),
    exampleEs: z.string(),
    note: z.string()
  })
})

const exams = defineCollection({
  loader: file("./src/content/data/exams.json"),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    level: z.union([cefrLevel, z.literal("ALL")]),
    topic: z.string(),
    questions: z.array(
      z.object({
        id: z.string(),
        type: z.enum([
          "sentence-builder",
          "cloze",
          "native-choice",
          "listening",
          "spot-error",
          "pair-match"
        ]),
        prompt: z.string(),
        sentence: z.string().optional(),
        audioText: z.string().optional(),
        options: z.array(z.string()).optional(),
        tokens: z.array(z.string()).optional(),
        pairs: z
          .array(
            z.object({
              left: z.string(),
              right: z.string()
            })
          )
          .optional(),
        answer: z.string(),
        explanation: z.string(),
        termToSave: z
          .object({
            front: z.string(),
            back: z.string(),
            hint: z.string().optional()
          })
          .optional()
      })
    )
  })
})

export const collections = {
  modules,
  dictionary,
  phrasalVerbs,
  verbs,
  reductions,
  colloquialisms,
  exams
}
