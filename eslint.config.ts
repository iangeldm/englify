import jseslint from "@eslint/js"
import type { Linter } from "eslint"
import astro from "eslint-plugin-astro"
import tseslint from "typescript-eslint"

const config: Linter.Config[] = [
  {
    ignores: [
      "dist/**",
      ".astro/**",
      ".vercel/**",
      "node_modules/**",
      ".agents/**",
      ".claude/**",
      ".codex/**",
      ".github/skills/**",
      ".impeccable/**"
    ]
  },
  jseslint.configs.recommended,
  ...(tseslint.configs.recommended as Linter.Config[]),
  ...(astro.configs.recommended as Linter.Config[]),
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }
      ]
    }
  }
]

export default config
