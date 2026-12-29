import type { CefrLevel } from "@/libs/cefr"

export interface StarterCard {
  id: string
  front: string
  back: string
  hint?: string
  audioText?: string
  level: CefrLevel
  deck: string
}
