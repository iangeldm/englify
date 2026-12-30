import type { ModuleEntry } from "@/features/modules/types"
import { A1_MODULES } from "./a1"
import { A2_MODULES } from "./a2"
import { B1_MODULES } from "./b1"
import { B2_MODULES } from "./b2"
import { C1_MODULES } from "./c1"
import { C2_MODULES } from "./c2"
import { EXTRA_ADVANCED_MODULES } from "./extra-advanced"
import { EXTRA_EVERYDAY_MODULES } from "./extra-everyday"
import { EXTRA_FOUNDATION_MODULES } from "./extra-foundations"
import { EXTRA_PRACTICAL_MODULES } from "./extra-practical"
import { EXTRA_UNIVERSITY_MODULES } from "./extra-university"
import { META_MODULES } from "./meta"

export const MODULES: ModuleEntry[] = [
  ...META_MODULES,
  ...A1_MODULES,
  ...A2_MODULES,
  ...B1_MODULES,
  ...B2_MODULES,
  ...C1_MODULES,
  ...C2_MODULES,
  ...EXTRA_FOUNDATION_MODULES,
  ...EXTRA_ADVANCED_MODULES,
  ...EXTRA_EVERYDAY_MODULES,
  ...EXTRA_PRACTICAL_MODULES,
  ...EXTRA_UNIVERSITY_MODULES
].sort((a, b) => a.order - b.order)

export const STUDY_MODULES: ModuleEntry[] = MODULES.filter(
  (m) => m.slug !== "how-to-never-forget"
)

export function getModuleBySlug(slug: string): ModuleEntry | undefined {
  return MODULES.find((m) => m.slug === slug)
}

export function getModuleStaticPaths() {
  return MODULES.map((entry, idx) => ({
    params: { slug: entry.slug },
    props: {
      entry,
      prevModule: idx > 0 ? MODULES[idx - 1] : null,
      nextModule: idx < MODULES.length - 1 ? MODULES[idx + 1] : null
    }
  }))
}
