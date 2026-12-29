import type { StarterCard } from "@/features/flashcards/types"
import {
  COLLOQUIALISMS,
  PHRASAL_VERBS,
  REDUCTIONS,
  VERBS
} from "@/features/labs/data"

export function getStarterDecks(): Record<string, StarterCard[]> {
  return {
    "Phrasal Verbs Clave": PHRASAL_VERBS.slice(0, 18).map((p) => ({
      id: `starter-${p.id}`,
      front: p.es,
      back: `${p.phrase} (${p.ipa}) — ${p.example}`,
      hint: p.particleLogic,
      audioText: p.example,
      level: p.level,
      deck: "Phrasal Verbs Clave"
    })),
    "Reducciones (Gonna/Wanna)": REDUCTIONS.slice(0, 16).map((r) => ({
      id: `starter-${r.id}`,
      front: `${r.es} (${r.standard})`,
      back: `${r.spoken} — ${r.spokenSentence}`,
      hint: r.writingRule,
      audioText: r.formalSentence,
      level: r.level,
      deck: "Reducciones (Gonna/Wanna)"
    })),
    "Coloquiales Nativos": COLLOQUIALISMS.slice(0, 16).map((c) => ({
      id: `starter-${c.id}`,
      front: c.es,
      back: `${c.expression} — ${c.example}`,
      hint: `Formal: ${c.formalVersion}`,
      audioText: c.example,
      level: c.level,
      deck: "Coloquiales Nativos"
    })),
    "Irregulares Esenciales": VERBS.filter((v) => v.kind === "irregular")
      .slice(0, 18)
      .map((v) => ({
        id: `starter-${v.id}`,
        front: `${v.es} (${v.base}) → pasado y participio`,
        back: `${v.base} · ${v.past} · ${v.participle}`,
        hint: v.group,
        audioText: `${v.base}, ${v.past}, ${v.participle}`,
        level: v.level,
        deck: "Irregulares Esenciales"
      }))
  }
}
