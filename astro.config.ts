import { defineConfig } from "astro/config"
import preact from "@astrojs/preact"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  site: "https://nativly.vercel.app",
  output: "static",
  trailingSlash: "never",
  compressHTML: true,
  integrations: [preact()],
  vite: {
    plugins: [tailwindcss()]
  }
})
